/**
 * Honexe lead backend
 * Receives form submissions and forwards details to WhatsApp (owner number).
 *
 * Setup CallMeBot (free WhatsApp notifications to your phone):
 * 1. On WhatsApp, message the CallMeBot number (see https://www.callmebot.com/blog/free-api-whatsapp-messages/)
 *    with: I allow callmebot to send me messages
 * 2. Copy the API key you receive into lead-config.json → callmebotApiKey
 * 3. Run: node server/lead-server.js
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const ROOT = path.join(__dirname, "..");
const CONFIG_PATH = path.join(ROOT, "lead-config.json");
const LEADS_PATH = path.join(ROOT, "server", "leads.json");

function loadConfig() {
  const raw = fs.readFileSync(CONFIG_PATH, "utf8");
  return JSON.parse(raw);
}

function readBody(req) {
  return new Promise(function (resolve, reject) {
    const chunks = [];
    req.on("data", function (c) {
      chunks.push(c);
    });
    req.on("end", function () {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function saveLead(lead) {
  let list = [];
  if (fs.existsSync(LEADS_PATH)) {
    try {
      list = JSON.parse(fs.readFileSync(LEADS_PATH, "utf8"));
      if (!Array.isArray(list)) list = [];
    } catch (e) {
      list = [];
    }
  }
  list.push(lead);
  fs.writeFileSync(LEADS_PATH, JSON.stringify(list, null, 2), "utf8");
}

function buildWhatsAppText(lead) {
  return [
    "New Honexe enquiry",
    "",
    "Name: " + (lead.fullName || "-"),
    "Phone: +91 " + (lead.phone || "-"),
    "",
    "Tell Us Your Design Needs:",
    lead.designNeeds || "-",
    "",
    "Source: " + (lead.source || "-"),
    "Page: " + (lead.page || "-"),
    "Time: " + (lead.receivedAt || "-"),
  ].join("\n");
}

function sendWhatsApp(config, text) {
  return new Promise(function (resolve) {
    const key = (config.callmebotApiKey || "").trim();
    if (!key || key.indexOf("REPLACE") === 0) {
      console.warn(
        "[lead] CallMeBot API key not set in lead-config.json — lead saved, WhatsApp not sent."
      );
      resolve({ sent: false, reason: "missing_api_key" });
      return;
    }

    const phone = String(config.whatsappNumber || "919494855188").replace(/\D/g, "");
    const apiUrl = new URL("https://api.callmebot.com/whatsapp.php");
    apiUrl.searchParams.set("phone", phone);
    apiUrl.searchParams.set("text", text);
    apiUrl.searchParams.set("apikey", key);

    httpsGet(apiUrl.toString())
      .then(function (body) {
        console.log("[lead] WhatsApp API response:", body.slice(0, 200));
        resolve({ sent: true, body: body });
      })
      .catch(function (err) {
        console.error("[lead] WhatsApp send failed:", err.message);
        resolve({ sent: false, reason: err.message });
      });
  });
}

function httpsGet(url) {
  const https = require("https");
  return new Promise(function (resolve, reject) {
    https
      .get(url, function (res) {
        const chunks = [];
        res.on("data", function (c) {
          chunks.push(c);
        });
        res.on("end", function () {
          resolve(Buffer.concat(chunks).toString("utf8"));
        });
      })
      .on("error", reject);
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

const config = loadConfig();
const port = Number(config.port) || 3789;

const server = http.createServer(async function (req, res) {
  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }

  if (req.method === "POST" && req.url === "/api/lead") {
    try {
      const data = await readBody(req);
      const lead = {
        fullName: String(data.fullName || "").trim(),
        phone: String(data.phone || "").trim(),
        designNeeds: String(data.designNeeds || "").trim(),
        source: String(data.source || "").trim(),
        page: String(data.page || "").trim(),
        receivedAt: new Date().toISOString(),
      };

      if (!lead.fullName || !lead.phone || !lead.designNeeds) {
        sendJson(res, 400, { ok: false, error: "Missing fields" });
        return;
      }

      saveLead(lead);
      const wa = await sendWhatsApp(config, buildWhatsAppText(lead));
      sendJson(res, 200, { ok: true, whatsapp: wa });
    } catch (err) {
      console.error("[lead] Error:", err);
      sendJson(res, 500, { ok: false, error: "Server error" });
    }
    return;
  }

  if (req.method === "GET" && req.url === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  sendJson(res, 404, { ok: false, error: "Not found" });
});

server.listen(port, function () {
  console.log("Honexe lead server running on http://localhost:" + port);
  console.log("WhatsApp notify number:", config.whatsappNumber);
  console.log("POST leads to http://localhost:" + port + "/api/lead");
});
