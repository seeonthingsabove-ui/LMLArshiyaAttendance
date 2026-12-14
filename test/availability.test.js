import assert from "node:assert/strict";
import test from "node:test";
import {
  checkHeaders,
  getHouseholds,
  readExistingResponse,
  readSubmission,
} from "../api/availability.js";
import availabilityHandler from "../api/availability.js";

const headers = [
  "Block",
  "Flat No",
  "Dec20 Availability",
  "Number of adults",
  "Number of children",
  "Lunch Food Preference",
  "Carols Interest",
  "Carols Prefered Date",
];

function submission(overrides = {}) {
  return {
    block: "A",
    flatNo: "101",
    dec20Availability: "No",
    carolsInterest: "No",
    ...overrides,
  };
}

test("rejects malformed or incomplete submissions", () => {
  assert.deepEqual(readSubmission(null), { error: "invalid_body" });
  assert.deepEqual(readSubmission([]), { error: "invalid_body" });
  assert.deepEqual(readSubmission(submission({ block: " " })), { error: "invalid_block" });
  assert.deepEqual(readSubmission(submission({ dec20Availability: "Maybe" })), {
    error: "invalid_lunch_availability",
  });
});

test("normalizes a no-lunch, no-carols submission", () => {
  assert.deepEqual(readSubmission(submission()), {
    submission: {
      block: "A",
      flatNo: "101",
      dec20Availability: "No",
      numberOfAdults: "",
      numberOfChildren: "",
      foodPreference: "",
      vegetarianMeals: "",
      nonVegetarianMeals: "",
      carolsInterest: "No",
      carolsPreferredDate: "",
    },
  });
});

test("allows zero children when at least one adult attends", () => {
  const result = readSubmission(submission({
    dec20Availability: "Yes",
    numberOfAdults: 1,
    numberOfChildren: 0,
    foodPreference: "Vegetarian",
    carolsInterest: "Yes",
    carolsPreferredDate: "18 December",
  }));

  assert.equal(result.submission.numberOfAdults, 1);
  assert.equal(result.submission.numberOfChildren, 0);
  assert.equal(result.submission.carolsPreferredDate, "18 December");
});

test("rejects zero total attendees and mismatched mixed counts", () => {
  assert.deepEqual(readSubmission(submission({
    dec20Availability: "Yes",
    numberOfAdults: 0,
    numberOfChildren: 0,
    foodPreference: "Vegetarian",
  })), { error: "invalid_attendee_counts" });

  assert.deepEqual(readSubmission(submission({
    dec20Availability: "Yes",
    numberOfAdults: 2,
    numberOfChildren: 0,
    foodPreference: "Mixed",
    vegetarianMeals: 1,
    nonVegetarianMeals: 0,
  })), { error: "invalid_mixed_meal_counts" });
});

test("rejects invalid food, carol, and attendee values", () => {
  assert.deepEqual(readSubmission(submission({
    dec20Availability: "Yes",
    numberOfAdults: 1,
    numberOfChildren: 0,
    foodPreference: "Unknown",
  })), { error: "invalid_food_preference" });
  assert.deepEqual(readSubmission(submission({ carolsInterest: "Maybe" })), {
    error: "invalid_carols_interest",
  });
  assert.deepEqual(readSubmission(submission({
    dec20Availability: "Yes",
    numberOfAdults: -1,
    numberOfChildren: 2,
    foodPreference: "Vegetarian",
  })), { error: "invalid_attendee_counts" });
});

test("rejects unavailable carol dates", () => {
  assert.deepEqual(readSubmission(submission({
    carolsInterest: "Yes",
    carolsPreferredDate: "December 21",
  })), { error: "invalid_carols_date" });
});

test("returns method-not-allowed before requiring Google Sheets configuration", async () => {
  const headersReceived = {};
  let statusCode;
  let responseBody;
  const response = {
    setHeader(name, value) {
      headersReceived[name] = value;
      return this;
    },
    status(code) {
      statusCode = code;
      return this;
    },
    json(body) {
      responseBody = body;
      return this;
    },
  };

  await availabilityHandler({ method: "DELETE" }, response);

  assert.equal(statusCode, 405);
  assert.equal(headersReceived.Allow, "GET, POST");
  assert.deepEqual(responseBody, { error: "method_not_allowed" });
});

test("validates the expected sheet header order", () => {
  assert.equal(checkHeaders([headers]), true);
  assert.equal(checkHeaders([headers.slice().reverse()]), false);
});

test("carries block names through merged rows and deduplicates households", () => {
  assert.deepEqual(getHouseholds([
    headers,
    ["A", "101"],
    ["", "102"],
    ["a", "101"],
    ["B", "201"],
  ]), [
    { block: "A", flatNo: "101" },
    { block: "A", flatNo: "102" },
    { block: "B", flatNo: "201" },
  ]);
});

test("reads existing mixed meal counts from the stored preference", () => {
  assert.deepEqual(readExistingResponse({
    values: [
      "A",
      "101",
      "Yes",
      "2",
      "0",
      "Mixed (Vegetarian: 1, Non-vegetarian: 1)",
      "Yes",
      "18 December",
    ],
  }), {
    hasResponse: true,
    response: {
      dec20Availability: "Yes",
      numberOfAdults: "2",
      numberOfChildren: "0",
      foodPreference: "Mixed",
      vegetarianMeals: "1",
      nonVegetarianMeals: "1",
      carolsInterest: "Yes",
      carolsPreferredDate: "18 December",
    },
  });
});

test("reports an empty household row as having no saved response", () => {
  assert.deepEqual(readExistingResponse({ values: ["A", "101"] }), {
    hasResponse: false,
    response: {
      dec20Availability: "",
      numberOfAdults: "",
      numberOfChildren: "",
      foodPreference: "",
      vegetarianMeals: "",
      nonVegetarianMeals: "",
      carolsInterest: "",
      carolsPreferredDate: "",
    },
  });
});
