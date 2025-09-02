// Google Analytics gtag type declarations
declare global {
  interface Window {
    gtag: (
      command: "config" | "event" | "js" | "set" | "consent",
      targetId: string,
      config?: {
        page_path?: string;
        analytics_storage?: string;
        [key: string]: string | number | boolean | undefined;
      }
    ) => void;
  }
}

export const pageview = (GA_MEASUREMENT_ID: string, url: string) => {
  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: url,
  });
};
