import puppeteer from 'puppeteer';
import { createObjectCsvWriter } from 'csv-writer';

let browser;

const launchBrowser = async () => {
  if (!browser) {
    browser = await puppeteer.launch({
      headless: false,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--window-size=1280,800',
        '--enable-features=NetworkService,NetworkServiceInProcess',
        '--disable-blink-features=AutomationControlled'
      ]
    });
  }
  return browser;
};

const getPlayerGameLogUrl = async (playerCode, year) => {
  const browser = await launchBrowser();
  const page = await browser.newPage();

  let playerURL = null;
  if (playerCode) {
    playerURL = `https://www.basketball-reference.com/players/${playerCode.charAt(0)}/${playerCode}/gamelog/${year}`;
    try {
      await page.goto(playerURL, { waitUntil: 'domcontentloaded', timeout: 10000 });

      const exists = await page.evaluate(() => {
        return !document.title.includes("Page Not Found");
      });

      if (!exists) {
        playerURL = null;
      }
    } catch (err) {
      playerURL = null;
    }
  }
  await page.close();
  return playerURL; 
};



const run = async () => {
  const url = await getPlayerGameLogUrl("allenja01", 2024);
  console.log(url);
};

run();
