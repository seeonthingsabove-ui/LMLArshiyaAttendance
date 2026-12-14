import { google } from "googleapis";

const sheetTab = "LML_Arshiya_XMas&NewYear";
const expectedHeaders = [
  "Block",
  "Flat No",
  "Dec20 Availability",
  "Number of adults",
  "Number of children",
  "Lunch Food Preference",
  "Carols Interest",
  "Carols Prefered Date",
];
const allowedAvailability = new Set(["Yes", "No"]);
const allowedCarolsInterest = new Set(["Yes", "No"]);
const allowedFoodPreferences = new Set(["Vegetarian", "Non-vegetarian", "Mixed"]);
const allowedCarolsDates = new Set(["18 December", "19 December", "20 December"]);
const mixedFoodPreferencePattern = /^Mixed \(Vegetarian: (\d+), Non-vegetarian: (\d+)\)$/;

export function readSubmission(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "invalid_body" };
  }

  const block = typeof body.block === "string" ? body.block.trim() : "";
  const flatNo = typeof body.flatNo === "string" ? body.flatNo.trim() : "";
  const dec20Availability = typeof body.dec20Availability === "string" ? body.dec20Availability : "";
  const foodPreference = typeof body.foodPreference === "string" ? body.foodPreference : "";
  const carolsInterest = typeof body.carolsInterest === "string" ? body.carolsInterest : "";

  if (!block || block.length > 30) {
    return { error: "invalid_block" };
  }
  if (!flatNo || flatNo.length > 30) {
    return { error: "invalid_flat" };
  }
  if (!allowedAvailability.has(dec20Availability)) {
    return { error: "invalid_lunch_availability" };
  }
  if (dec20Availability === "Yes" && !allowedFoodPreferences.has(foodPreference)) {
    return { error: "invalid_food_preference" };
  }
  if (!allowedCarolsInterest.has(carolsInterest)) {
    return { error: "invalid_carols_interest" };
  }

  let numberOfAdults = "";
  let numberOfChildren = "";
  let vegetarianMeals = "";
  let nonVegetarianMeals = "";
  if (dec20Availability === "Yes") {
    numberOfAdults = Number(body.numberOfAdults);
    numberOfChildren = Number(body.numberOfChildren);
    if (
      body.numberOfAdults === "" || body.numberOfAdults === null || body.numberOfAdults === undefined
      || body.numberOfChildren === "" || body.numberOfChildren === null || body.numberOfChildren === undefined
      || !Number.isSafeInteger(numberOfAdults) || numberOfAdults < 0
      || !Number.isSafeInteger(numberOfChildren) || numberOfChildren < 0
      || numberOfAdults + numberOfChildren < 1
    ) {
      return { error: "invalid_attendee_counts" };
    }

    if (foodPreference === "Mixed") {
      vegetarianMeals = Number(body.vegetarianMeals);
      nonVegetarianMeals = Number(body.nonVegetarianMeals);
      const attendeeTotal = numberOfAdults + numberOfChildren;
      const mealTotal = vegetarianMeals + nonVegetarianMeals;
      if (
        body.vegetarianMeals === "" || body.vegetarianMeals === null || body.vegetarianMeals === undefined
        || body.nonVegetarianMeals === "" || body.nonVegetarianMeals === null || body.nonVegetarianMeals === undefined
        || !Number.isSafeInteger(vegetarianMeals) || vegetarianMeals < 0
        || !Number.isSafeInteger(nonVegetarianMeals) || nonVegetarianMeals < 0
        || !Number.isSafeInteger(attendeeTotal)
        || !Number.isSafeInteger(mealTotal)
        || mealTotal !== attendeeTotal
      ) {
        return { error: "invalid_mixed_meal_counts" };
      }
    }
  }

  let carolsPreferredDate = "";
  if (carolsInterest === "Yes") {
    carolsPreferredDate = typeof body.carolsPreferredDate === "string" ? body.carolsPreferredDate : "";
    if (!allowedCarolsDates.has(carolsPreferredDate)) {
      return { error: "invalid_carols_date" };
    }
  }

  return {
    submission: {
      block,
      flatNo,
      dec20Availability,
      numberOfAdults,
      numberOfChildren,
      foodPreference: dec20Availability === "Yes" ? foodPreference : "",
      vegetarianMeals: foodPreference === "Mixed" ? vegetarianMeals : "",
      nonVegetarianMeals: foodPreference === "Mixed" ? nonVegetarianMeals : "",
      carolsInterest,
      carolsPreferredDate,
    },
  };
}

function readStoredFoodPreference(value) {
  const storedValue = value === undefined ? "" : String(value);
  const mixedMatch = storedValue.match(mixedFoodPreferencePattern);
  if (!mixedMatch) {
    return {
      foodPreference: storedValue,
      vegetarianMeals: "",
      nonVegetarianMeals: "",
    };
  }
  return {
    foodPreference: "Mixed",
    vegetarianMeals: mixedMatch[1],
    nonVegetarianMeals: mixedMatch[2],
  };
}

function quoteSheetTab(name) {
  return `'${name.replace(/'/g, "''")}'`;
}

export function checkHeaders(rows) {
  const headers = rows[0] || [];
  return expectedHeaders.every((header, index) => headers[index] === header);
}

export function getHouseholds(rows) {
  let currentBlock = "";
  const households = [];
  const seen = new Set();

  for (let index = 1; index < rows.length; index += 1) {
    const row = rows[index];
    const rowBlock = row[0] === undefined ? "" : String(row[0]).trim();
    if (rowBlock) {
      currentBlock = rowBlock;
    }

    const flatNo = row[1] === undefined ? "" : String(row[1]).trim();
    if (!currentBlock || !flatNo) {
      continue;
    }

    const key = `${currentBlock.toLowerCase()}\u0000${flatNo.toLowerCase()}`;
    if (!seen.has(key)) {
      households.push({ block: currentBlock, flatNo });
      seen.add(key);
    }
  }

  return households;
}

function findHouseholdRows(rows, block, flatNo) {
  let currentBlock = "";
  const matches = [];

  for (let index = 1; index < rows.length; index += 1) {
    const row = rows[index];
    const rowBlock = row[0] === undefined ? "" : String(row[0]).trim();
    if (rowBlock) {
      currentBlock = rowBlock;
    }

    const rowFlatNo = row[1] === undefined ? "" : String(row[1]).trim();
    if (
      currentBlock.toLowerCase() === block.toLowerCase()
      && rowFlatNo.toLowerCase() === flatNo.toLowerCase()
    ) {
      matches.push({ sheetRow: index + 1, values: row });
    }
  }

  return matches;
}

export function readExistingResponse(row) {
  const values = row.values;
  const foodPreference = readStoredFoodPreference(values[5]);
  return {
    hasResponse: values.slice(2, 8).some((value) => value !== undefined && String(value).trim() !== ""),
    response: {
      dec20Availability: values[2] === undefined ? "" : String(values[2]),
      numberOfAdults: values[3] === undefined ? "" : String(values[3]),
      numberOfChildren: values[4] === undefined ? "" : String(values[4]),
      foodPreference: foodPreference.foodPreference,
      vegetarianMeals: foodPreference.vegetarianMeals,
      nonVegetarianMeals: foodPreference.nonVegetarianMeals,
      carolsInterest: values[6] === undefined ? "" : String(values[6]),
      carolsPreferredDate: values[7] === undefined ? "" : String(values[7]),
    },
  };
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "GET" && request.method !== "POST") {
    response.setHeader("Allow", "GET, POST");
    return response.status(405).json({ error: "method_not_allowed" });
  }

  const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = process.env;
  if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
    console.error("Google Sheets environment variables are not configured.");
    return response.status(500).json({ error: "configuration" });
  }

  const tabRange = quoteSheetTab(sheetTab);

  try {
    const auth = new google.auth.JWT({
      email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ version: "v4", auth });

    if (request.method === "GET") {
      const requestUrl = new URL(request.url || "/", "http://localhost");
      const block = requestUrl.searchParams.get("block");
      const flatNo = requestUrl.searchParams.get("flatNo");
      const sheetData = await sheets.spreadsheets.values.get({
        spreadsheetId: GOOGLE_SHEET_ID,
        range: `${tabRange}!A:H`,
      });
      const rows = sheetData.data.values || [];

      if (!checkHeaders(rows)) {
        console.error("Google Sheet tab or headers do not match the configured layout.");
        return response.status(500).json({ error: "sheet_layout" });
      }

      if (block === null && flatNo === null) {
        return response.status(200).json({ households: getHouseholds(rows) });
      }
      if (!block || !flatNo) {
        return response.status(400).json({ error: "select_household" });
      }

      const matchingRows = findHouseholdRows(rows, block.trim(), flatNo.trim());
      if (matchingRows.length === 0) {
        return response.status(404).json({ error: "household_not_found" });
      }
      if (matchingRows.length > 1) {
        console.error("Multiple matching household rows found in the response sheet.");
        return response.status(409).json({ error: "ambiguous_household" });
      }

      return response.status(200).json(readExistingResponse(matchingRows[0]));
    }

    const { submission, error } = readSubmission(request.body);
    if (error) {
      return response.status(400).json({ error });
    }

    const sheetData = await sheets.spreadsheets.values.get({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: `${tabRange}!A:H`,
    });
    const rows = sheetData.data.values || [];

    if (!checkHeaders(rows)) {
      console.error("Google Sheet tab or headers do not match the configured layout.");
      return response.status(500).json({ error: "sheet_layout" });
    }

    const matchingRows = findHouseholdRows(rows, submission.block, submission.flatNo);
    if (matchingRows.length === 0) {
      return response.status(404).json({ error: "household_not_found" });
    }
    if (matchingRows.length > 1) {
      console.error("Multiple matching household rows found in the response sheet.");
      return response.status(409).json({ error: "ambiguous_household" });
    }

    await sheets.spreadsheets.values.update({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: `${tabRange}!C${matchingRows[0].sheetRow}:H${matchingRows[0].sheetRow}`,
      valueInputOption: "RAW",
      requestBody: {
        values: [[
          submission.dec20Availability,
          submission.numberOfAdults,
          submission.numberOfChildren,
          submission.foodPreference === "Mixed"
            ? `Mixed (Vegetarian: ${submission.vegetarianMeals}, Non-vegetarian: ${submission.nonVegetarianMeals})`
            : submission.foodPreference,
          submission.carolsInterest,
          submission.carolsPreferredDate,
        ]],
      },
    });

    return response.status(200).json({ message: "saved" });
  } catch (error) {
    console.error("Google Sheets request failed:", error.message);
    return response.status(502).json({ error: "sheet_unavailable" });
  }
}
