export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Static (hardcoded) app configuration values
export const APP_TITLE = "App"; // or e.g. "My Cool App"

// Use a static logo URL
export const APP_LOGO = "https://placehold.co/128x128/E1E7EF/1F2937?text=App";

// OAuth configuration (hardcoded)
const OAUTH_PORTAL_URL = "https://your-oauth-portal.com";
const APP_ID = "your-app-id-here";

// Generate login URL at runtime
export const getLoginUrl = () => {
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${OAUTH_PORTAL_URL}/app-auth`);
  url.searchParams.set("appId", APP_ID);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
