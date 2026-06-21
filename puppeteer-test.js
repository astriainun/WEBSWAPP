import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  page.on('pageerror', error => {
    console.error('Page Error:', error.message);
    console.error(error.stack);
  });
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.error('Console Error:', msg.text());
    }
  });

  try {
    await page.goto('http://localhost:3000/ecosort', { waitUntil: 'networkidle2' });
  } catch (err) {
    console.error('Navigation error:', err.message);
  }
  
  await browser.close();
})();
