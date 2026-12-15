import { BUSINESS_PHONE } from "@/lib/site";

/**
 * Google Ads yapılandırması. NEXT_PUBLIC_* değişkenleri build sırasında koda gömülür,
 * bu yüzden process.env.X ifadeleri birebir yazılmalıdır.
 */
const DEFAULT_GADS_ID = "AW-18254676615";

export const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID?.trim() || DEFAULT_GADS_ID;
export const GADS_CALL_LABEL = process.env.NEXT_PUBLIC_GADS_CALL_LABEL?.trim() || "";
export const GADS_TEL_CLICK_LABEL = process.env.NEXT_PUBLIC_GADS_TEL_CLICK_LABEL?.trim() || "";
export const GADS_WA_CLICK_LABEL = process.env.NEXT_PUBLIC_GADS_WA_CLICK_LABEL?.trim() || "";

export const GADS_ENABLED = GADS_ID !== "";

export function buildGtagInitScript(): string {
  const lines = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "window.gtag = gtag;",
    "gtag('js', new Date());",
    `gtag('config', ${JSON.stringify(GADS_ID)});`,
  ];
  if (GADS_CALL_LABEL) {
    lines.push(
      `gtag('config', ${JSON.stringify(`${GADS_ID}/${GADS_CALL_LABEL}`)}, { phone_conversion_number: ${JSON.stringify(BUSINESS_PHONE)} });`,
    );
  }
  return lines.join("\n");
}
