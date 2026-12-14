"use client";
import { Analytics, type BeforeSend } from "@vercel/analytics/next";

// Automated browsers (Puppeteer, Playwright, Selenium) set navigator.webdriver; each event they send is billed.
// Defined at module scope because <Analytics> re-registers beforeSend whenever its identity changes.
const dropAutomatedBrowsers: BeforeSend = (event) => (navigator.webdriver ? null : event);

export default function SiteAnalytics() {
  return <Analytics beforeSend={dropAutomatedBrowsers} />;
}
