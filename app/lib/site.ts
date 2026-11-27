export const siteUrl = "https://www.misagh-khateri.info/";
export const name = "Misagh Khateri";
export const jobTitle = "Financial Adviser";
export const description =
  "Misagh Khateri is a San Francisco financial adviser with experience in banking, trading, financial market analysis, and client portfolio management.";

export const profiles = {
  linkedIn: "https://www.linkedin.com/in/misagh-khateri",
  tradingView: "https://www.tradingview.com/u/misagh17/",
};

export const noIndex =
  process.env.SITE_NOINDEX === "1" ||
  process.env.VERCEL_ENV === "preview";

export function assetPath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
}

export const cvPath = assetPath("/misagh-khateri-cv.pdf");
