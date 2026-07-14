const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>My Kubernetes App</title>
      <style>
        body { font-family: Arial; text-align: center; margin-top: 50px; }
        .container { background: #3498db; color: white; padding: 40px; border-radius: 10px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎉 App Running on Azure Kubernetes!</h1>
        <p>Version: 1.0</p>
        <p>Pod: ${process.env.HOSTNAME}</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ App running on port ${PORT}`);
});