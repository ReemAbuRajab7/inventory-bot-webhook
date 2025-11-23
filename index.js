import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// صفحة رئيسية بس عشان تفحصي إن السيرفر شغال
app.get("/", (req, res) => {
  res.send("Reem Inventory Webhook Running ✅");
});

// Webhook verification (لـ Meta Threads)
app.get("/webhook", (req, res) => {
  const verifyToken = process.env.VERIFY_TOKEN || "reem_inventory_token";

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token && mode === "subscribe" && token === verifyToken) {
    return res.status(200).send(challenge);
  } else {
    return res.sendStatus(403);
  }
});

// استقبال أحداث الويبهوك (رسائل Threads)
app.post("/webhook", (req, res) => {
  console.log("Webhook event received:", JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
