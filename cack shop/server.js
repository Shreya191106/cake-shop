// server.js
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Replace these with your Gmail and App Password
const MAIL_USER = "shreya.hambir2006@gmail.com";
const MAIL_PASS = "vqnt yqoy pjne tego";

app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: MAIL_USER,
        pass: MAIL_PASS,
      },
    });

    const mailOptions = {
      from: MAIL_USER,
      to: email,
      subject: `Cake Shop ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #fff5f8; padding: 20px; border-radius: 8px; color: #333;">
          <h2 style="color: #d63384;">🎂 Welcome to cakeshop ${name}</h2>
          <div style="padding: 10px; background-color: #fff; border-left: 4px solid #d63384; margin-top: 5px;">
            ${message.replace(/\n/g, "<br>")}
          </div>
          <hr style="margin-top: 30px; border: none; border-top: 1px solid #eee;" />
          <p style="font-size: 12px; color: #888;">You received this email from your Cake Shop website contact form.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ message: "Message sent successfully!" });
  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ error: "Failed to send message." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
