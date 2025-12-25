const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "build")));

// Email configuration using Gmail's SMTP
const transporter = nodemailer.createTransporter({
  service: "gmail",
  auth: {
    user: "farhananoushad1212@gmail.com",
    pass: "your-app-password", // You'll need to set up an app password
  },
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    // Send email to you
    const mailOptions = {
      from: "farhananoushad1212@gmail.com",
      to: "farhananoushad1212@gmail.com",
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><em>Sent from Farhana's Portfolio Website</em></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    // Send confirmation email to the user
    const confirmationOptions = {
      from: "farhananoushad1212@gmail.com",
      to: email,
      subject: "Thank you for contacting Farhana",
      html: `
        <h2>Thank You for Your Message!</h2>
        <p>Dear ${name},</p>
        <p>I have received your message and will get back to you as soon as possible.</p>
        <p><strong>Your message:</strong></p>
        <p>${message}</p>
        <br>
        <p>Best regards,<br>Farhana P</p>
        <p><em>Junior MERN Stack Developer | UAE</em></p>
      `,
    };

    await transporter.sendMail(confirmationOptions);

    res.json({
      success: true,
      message: "Message sent successfully! I will get back to you soon.",
    });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again.",
    });
  }
});

// Serve React app
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Email service ready for farhananoushad1212@gmail.com`);
});
