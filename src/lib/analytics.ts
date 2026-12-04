import { settings } from "./content";

/*
  Visitor counts with GoatCounter: free, privacy friendly, no cookies.
  Turned on by adding your GoatCounter code in the admin Settings page.
*/
type GoatCounter = { count?: (opts: { path: string }) => void };

export function startAnalytics() {
  const code = settings.goatcounter;
  if (!code || document.querySelector("script[data-goatcounter]")) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  script.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
  script.onload = () => countPage();
  document.head.appendChild(script);
}

/** Counts a page view; called on every page change. */
export function countPage() {
  const counter = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
  counter?.count?.({ path: window.location.pathname + window.location.hash });
}
