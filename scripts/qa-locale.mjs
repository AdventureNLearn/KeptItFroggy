#!/usr/bin/env node
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

mkdirSync("/workspace/screenshots", { recursive: true });

const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await context.addInitScript(() => localStorage.removeItem("kept-locale"));
const page = await context.newPage();

async function shot(path, extra = {}) {
  const select = page.locator('select[aria-label="Language"]');
  const info = {
    title: await page.title(),
    h1: await page.locator("header p").first().innerText(),
    tagline: await page.locator("header p").nth(1).innerText(),
    nav: (await page.locator("header nav").innerText()).replace(/\s+/g, " ").trim(),
    options: await select.evaluate((el) => [...el.options].map((o) => ({ value: o.value, label: o.text, selected: o.selected }))),
    ...extra,
  };
  await page.screenshot({ path, fullPage: false });
  console.log(JSON.stringify({ path, ...info }, null, 2));
  return info;
}

await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
const homeEn = await shot("/workspace/screenshots/locale-home-en.png");

await page.selectOption('select[aria-label="Language"]', "native");
await page.waitForTimeout(300);
const homeNative = await shot("/workspace/screenshots/locale-home-native.png");

await page.selectOption('select[aria-label="Language"]', "en");
await page.goto("http://127.0.0.1:8080/desk/kr", { waitUntil: "networkidle" });
const krEn = await shot("/workspace/screenshots/locale-kr-en.png");

await page.selectOption('select[aria-label="Language"]', "native");
await page.waitForTimeout(400);
const krNative = await shot("/workspace/screenshots/locale-kr-native.png");

await page.selectOption('select[aria-label="Language"]', "en");
await page.goto("http://127.0.0.1:8080/desk/jp", { waitUntil: "networkidle" });
const jpEn = await shot("/workspace/screenshots/locale-jp-en.png");
await page.selectOption('select[aria-label="Language"]', "native");
await page.waitForTimeout(400);
const jpNative = await shot("/workspace/screenshots/locale-jp-native.png");

await page.selectOption('select[aria-label="Language"]', "en");
await page.goto("http://127.0.0.1:8080/desk/us", { waitUntil: "networkidle" });
const usEn = await shot("/workspace/screenshots/locale-us-en.png");

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
await mobile.addInitScript(() => localStorage.removeItem("kept-locale"));
const mpage = await mobile.newPage();
await mpage.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await mpage.screenshot({ path: "/workspace/screenshots/locale-home-en-mobile.png" });
const mobileTitle = await mpage.locator("header p").first().innerText();
const mobileSelect = await mpage.locator('select[aria-label="Language"]').evaluate((el) => ({
  value: el.value,
  options: [...el.options].map((o) => o.text),
}));
console.log(JSON.stringify({ mobile: { title: mobileTitle, select: mobileSelect } }, null, 2));

await browser.close();

const fail = [];
if (homeEn.h1 !== "Kept") fail.push(`home default is ${homeEn.h1}, want Kept`);
if (homeEn.options[0]?.label !== "English" || !homeEn.options[0]?.selected) fail.push("English not first/selected");
if (homeEn.nav.includes("목록") || homeEn.h1.includes("지켰")) fail.push("Korean chrome on English startup");
if (homeNative.h1 !== "지켰나") fail.push(`home native is ${homeNative.h1}, want 지켰나`);
if (krEn.options.some((o) => o.value === "native" && o.label !== "Korean")) fail.push(`KR native label ${JSON.stringify(krEn.options)}`);
if (krNative.h1 !== "지켰나") fail.push(`KR native masthead ${krNative.h1}`);
if (jpEn.options.some((o) => o.value === "native" && o.label !== "Japanese")) fail.push(`JP native label ${JSON.stringify(jpEn.options)}`);
if (usEn.h1 !== "Kept") fail.push(`US English masthead ${usEn.h1}`);
if (mobileTitle !== "Kept") fail.push(`mobile startup ${mobileTitle}`);
if (fail.length) {
  console.error("FAIL\n" + fail.join("\n"));
  process.exit(1);
}
console.log("PASS");
