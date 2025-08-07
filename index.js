const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (_, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Thai is god</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Orbitron', sans-serif;
          background: radial-gradient(#000000, #0f0f0f);
          color: #00ff00;
          overflow-x: hidden;
        }

        .container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 2rem;
        }

        h1 {
          font-size: 4rem;
          text-shadow: 0 0 20px #0f0, 0 0 40px #0f0;
          animation: pulse 2s infinite;
        }

        p {
          font-size: 1.3rem;
          margin-top: 1rem;
          color: #ccc;
        }

        a {
          color: #00ff00;
          text-decoration: none;
          font-weight: bold;
          border: 2px solid #00ff00;
          padding: 10px 20px;
          margin-top: 2rem;
          display: inline-block;
          transition: all 0.3s ease;
          border-radius: 10px;
          text-shadow: 0 0 5px #0f0;
        }

        a:hover {
          background: #00ff00;
          color: #000;
          box-shadow: 0 0 20px #0f0;
        }

        .matrix {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
          z-index: -1;
        }

        canvas {
          display: block;
        }

        @keyframes pulse {
          0% { text-shadow: 0 0 10px #0f0; }
          50% { text-shadow: 0 0 40px #0f0; }
          100% { text-shadow: 0 0 10px #0f0; }
        }
      </style>
    </head>
    <body>
      <div class="matrix">
        <canvas id="matrix"></canvas>
      </div>
      <div class="container">
        <h1>THAI IS GOD</h1>
        <p>ทีมแฮกเกอร์ไทยระดับพระเจ้า พร้อมแสดงพลังเหนือขีดจำกัด</p>
        <a href="https://t.me/+ZfjAm-b3Wj5iMTM9" target="_blank">📌 เข้าร่วม Telegram Team</a>
        <br><br>
        <a href="https://t.me/anfra941" target="_blank">📬 ติดต่อแอดมิน</a>
      </div>

      <script>
        const canvas = document.getElementById("matrix");
        const ctx = canvas.getContext("2d");

        canvas.height = window.innerHeight;
        canvas.width = window.innerWidth;

        const letters = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array.from({ length: columns }).fill(1);

        function draw() {
          ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.fillStyle = "#0F0";
          ctx.font = fontSize + "px monospace";

          for (let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
              drops[i] = 0;
            }
            drops[i]++;
          }
        }

        setInterval(draw, 33);
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`🌐 เว็บไซต์พร้อมใช้งานที่ http://localhost:\${PORT}`);
});