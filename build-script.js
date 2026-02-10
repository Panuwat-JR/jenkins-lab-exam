const fs = require('fs');
const path = require('path');

// สร้าง folder ชื่อ 'dist' (Simulate build artifact)
const distPath = path.join(__dirname, 'dist');

if (!fs.existsSync(distPath)){
    fs.mkdirSync(distPath);
}

// สร้างไฟล์ index.html ใน dist (Simulate compile process)
const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jenkins Lab Pass!</title>
    <style>
        body { font-family: sans-serif; text-align: center; padding-top: 50px; background-color: #f0f8ff; }
        h1 { color: #0070f3; font-size: 3rem; }
        .box { border: 2px solid #0070f3; padding: 20px; display: inline-block; border-radius: 10px; background: white; }
    </style>
</head>
<body>
    <div class="box">
        <h1>Mission Complete! 🚀</h1>
        <p>Lab Quiz Jenkins: <b>PASS</b></p>
        <p>Deploy time: ${new Date().toLocaleString()}</p>
    </div>
</body>
</html>
`;

// เขียนไฟล์ลงไปที่ public/index.html และ dist/index.html
const publicPath = path.join(__dirname, 'public');
if (!fs.existsSync(publicPath)){
    fs.mkdirSync(publicPath);
}

fs.writeFileSync(path.join(publicPath, 'index.html'), htmlContent);
fs.writeFileSync(path.join(distPath, 'index.html'), htmlContent);

console.log("Build Success! Artifacts created in /dist");