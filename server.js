import http from "node:http";
import { readFile, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import { promisify } from "node:util";
import { constants as zlibConstants, gzipSync } from "node:zlib";
import availabilityHandler from "./api/availability.js";

const readFileAsync = promisify(readFile);
const staticFiles = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/app.js", "app.js"],
  ["/styles.css", "styles.css"],
]);
const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
]);

function loadEnvironment() {
  let contents;
  try {
    contents = readFileSync(new URL("./.env.local", import.meta.url), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error("Create .env.local with the Google Sheets settings before starting the local server.");
    }
    throw error;
  }

  const lines = contents.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) {
      continue;
    }

    const name = match[1];
    let value = match[2].trim();
    const quote = value[0];
    if (quote === '"' || quote === "'") {
      while (value.length < 2 || value[value.length - 1] !== quote) {
        index += 1;
        if (index >= lines.length) {
          throw new Error(`Unterminated quoted value for ${name} in .env.local.`);
        }
        value += `\n${lines[index]}`;
      }
      value = value.slice(1, -1);
      if (quote === '"') {
        value = value.replace(/\\n/g, "\n").replace(/\\"/g, '"');
      }
    } else {
      value = value.replace(/\s+#.*$/, "").trim();
    }

    if (process.env[name] === undefined) {
      process.env[name] = value;
    }
  }

  const missing = ["GOOGLE_SHEET_ID", "GOOGLE_SERVICE_ACCOUNT_EMAIL", "GOOGLE_PRIVATE_KEY"]
    .filter((name) => !process.env[name]);
  if (missing.length > 0) {
    throw new Error(`Missing ${missing.join(", ")} in .env.local.`);
  }
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(body));
}

function acceptsGzip(header = "") {
  const encodings = header.split(",").map((entry) => {
    const [encoding, ...parameters] = entry.trim().toLowerCase().split(";");
    const quality = parameters
      .map((parameter) => parameter.trim())
      .find((parameter) => parameter.startsWith("q="));
    return { encoding, quality: quality === undefined ? 1 : Number(quality.slice(2)) };
  });
  const selectedEncoding = encodings.find(({ encoding }) => encoding === "gzip")
    || encodings.find(({ encoding }) => encoding === "*");
  return selectedEncoding !== undefined && selectedEncoding.quality > 0;
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 65536) {
      throw new Error("request_too_large");
    }
    chunks.push(chunk);
  }

  if (size === 0) {
    return undefined;
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function createApiResponse(response) {
  return {
    setHeader(name, value) {
      response.setHeader(name, value);
      return this;
    },
    status(statusCode) {
      response.statusCode = statusCode;
      return this;
    },
    json(body) {
      response.setHeader("Content-Type", "application/json; charset=utf-8");
      response.end(JSON.stringify(body));
      return this;
    },
  };
}

async function handleRequest(request, response) {
  const url = new URL(request.url, "http://localhost");
  if (url.pathname === "/api/availability") {
    let body;
    if (request.method === "POST") {
      try {
        body = await readJsonBody(request);
      } catch (error) {
        const statusCode = error.message === "request_too_large" ? 413 : 400;
        sendJson(response, statusCode, { error: "invalid_body" });
        return;
      }
    }

    try {
      await availabilityHandler(
        { method: request.method, url: request.url, body },
        createApiResponse(response),
      );
    } catch (error) {
      console.error("Local API request failed:", error.message);
      if (!response.writableEnded) {
        sendJson(response, 500, { error: "server_error" });
      }
    }
    return;
  }

  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET" });
    response.end("Method not allowed");
    return;
  }

  const file = staticFiles.get(url.pathname);
  if (!file) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  try {
    const contents = await readFileAsync(resolve(file));
    const headers = {
      "Cache-Control": "no-store",
      "Content-Type": contentTypes.get(extname(file)),
      Vary: "Accept-Encoding",
    };
    let responseContents = contents;
    if (contents.length >= 1024 && acceptsGzip(request.headers["accept-encoding"])) {
      responseContents = gzipSync(contents, { level: zlibConstants.Z_BEST_SPEED });
      headers["Content-Encoding"] = "gzip";
    }
    headers["Content-Length"] = responseContents.length;
    response.writeHead(200, headers);
    response.end(responseContents);
  } catch (error) {
    console.error("Local file request failed:", error.message);
    response.writeHead(500);
    response.end("Could not load the application.");
  }
}

try {
  loadEnvironment();
  const port = Number(process.env.PORT) || 3000;
  http.createServer(handleRequest).listen(port, "127.0.0.1", () => {
    console.log(`Local app running at http://localhost:${port}`);
  });
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
