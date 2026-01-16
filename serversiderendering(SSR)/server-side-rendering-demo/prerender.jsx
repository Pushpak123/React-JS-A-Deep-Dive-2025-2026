const puppeteer = require('puppeteer'); 
const fs = require('fs'); 
const path = require('path'); 
 
const distFolder = path.join(__dirname, 'build'); 
const routes = [ 
  '/', // list all routes you want to pre-render 
]; 
 
(async () => { 
  const browser = await puppeteer.launch(); 
  const page = await browser.newPage(); 
 
  for (const route of routes) { 
    const url = `http://localhost:3000${route}`;  // <-- use HTTP URL here 
    await page.goto(url, { waitUntil: 'networkidle0' }); 
 
    const html = await page.content(); 
    let filePath = path.join(distFolder, route, 'index.html'); 
 
    if (route === '/') { 
      filePath = path.join(distFolder, 'index.html'); 
    } else { 
      fs.mkdirSync(path.dirname(filePath), { recursive: true }); 
    } 
 
    fs.writeFileSync(filePath, html); 
    console.log(`Pre-rendered: ${route}`); 
  } 
 
  await browser.close(); 
})(); 