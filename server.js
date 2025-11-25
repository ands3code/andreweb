const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });

  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My Info Page</title>
      <style>
        :root {
          --team-color: #0d6efd;
        }
        body {
          font-family: Arial, sans-serif;
          background: #f0f2f5;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .card {
          background: var(--team-color);
          color: #ffffff;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.20);
          width: 400px;
          text-align: center;
          transition: transform 0.3s;
        }
        .card:hover {
          transform: translateY(-5px);
        }
        h1 {
          margin-bottom: 10px;
        }
        p {
          color: rgba(255,255,255,0.9);
          font-size: 18px;
          margin: 5px 0;
        }
        .quote {
          margin-top: 20px;
          font-style: italic;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>John Andrew B. De Vera</h1>
        <p>Class Section: BSIT-BA 4101</p>
        <p class="quote">"It always seems impossible until it’s done."</p>
      </div>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
