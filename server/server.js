import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();
console.log({
  emailConfigured: !!process.env.EMAIL_USER,
  passwordConfigured: !!process.env.EMAIL_PASS,
  passwordLength: process.env.EMAIL_PASS?.length,
});
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
    //transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
// In-memory messages store (can be connected to MongoDB / PostgreSQL)
const contactMessages = [];

// Root route (friendly landing if opened directly in browser)
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Tadese Portfolio API</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px; background: #0f172a; color: #f8fafc; line-height: 1.6; }
        .card { max-width: 600px; margin: 0 auto; background: #1e293b; padding: 32px; border-radius: 16px; border: 1px solid #334155; }
        h1 { color: #818cf8; margin-top: 0; }
        .btn { display: inline-block; background: #4f46e5; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 16px 0; }
        .btn:hover { background: #4338ca; }
        code { background: #0f172a; padding: 2px 6px; border-radius: 4px; font-family: monospace; color: #38bdf8; }
        ul { padding-left: 20px; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🚀 Portfolio Express Backend</h1>
        <p>This is the <strong>Node.js & Express API server</strong> running on port <code>5000</code>.</p>
        <p>Your interactive <strong>React website</strong> is running on port <code>5173</code>:</p>
        <a href="http://localhost:5173" class="btn">👉 Open React Website (http://localhost:5173)</a>
        <h3>Available API Endpoints:</h3>
        <ul>
          <li><code>GET /api/health</code> - Server health check</li>
          <li><code>GET /api/profile</code> - Developer profile metadata</li>
          <li><code>POST /api/contact</code> - Contact form endpoint</li>
          <li><code>GET /api/messages</code> - Stored contact messages</li>
        </ul>
      </div>
    </body>
    </html>
  `);
});

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Tadese Portfolio API'
  });
});

// Get profile details
app.get('/api/profile', (req, res) => {
  res.json({
    name: 'Tadese',
    title: 'Full Stack Software Engineer',
    bio: 'Building full-stack web applications (MERN & NestJS), machine learning & deep learning systems, and mobile apps.',
    availableForHire: true,
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      email: 'contact@tadese.dev'
    }
  });
});

// Handle contact form submissions
// app.post('/api/contact', (req, res) => {
//   const { name, email, subject, message } = req.body;

//   if (!name || !email || !message) {
//     return res.status(400).json({
//       error: 'Please provide name, email, and message.'
//     });
//   }

//   // Simple email validation regex
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) {
//     return res.status(400).json({
//       error: 'Invalid email address.'
//     });
//   }

//   const newMessage = {
//     id: Date.now().toString(),
//     name,
//     email,
//     subject: subject || 'General Inquiry',
//     message,
//     receivedAt: new Date().toISOString()
//   };

//   contactMessages.push(newMessage);
//   console.log(`[Contact Form] New message from ${name} (${email}): ${message.slice(0, 50)}...`);

//   return res.status(201).json({
//     success: true,
//     message: 'Thank you! Your message has been received.',
//     messageId: newMessage.id
//   });
// });

// // List received messages (for admin/developer testing)
// app.get('/api/messages', (req, res) => {
//   res.json({
//     count: contactMessages.length,
//     messages: contactMessages
//   });
// });

// // app.listen(PORT, () => {
//   console.log(`🚀 Portfolio backend server running on http://localhost:${PORT}`);
// });

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Please provide name, email, and message.',
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Invalid email address.',
      });
    }

    // Create email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: subject || `Portfolio Contact: ${name}`,

      text: `
You have received a new message from your portfolio.

Name: ${name}
Email: ${email}
Subject: ${subject || 'General Inquiry'}

Message:
${message}
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);

    // Store message temporarily
    const newMessage = {
      id: Date.now().toString(),
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
      receivedAt: new Date().toISOString(),
    };

    contactMessages.push(newMessage);

    console.log('Contact email sent:', info.messageId);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
    });

  } catch (error) {
    console.error('Contact form error:', error);

    return res.status(500).json({
      error: 'Unable to send your message. Please try again later.',
    });
  }
});

app.listen(PORT, () => {
 console.log(`🚀 Portfolio backend server running on http://localhost:${PORT}`);
});