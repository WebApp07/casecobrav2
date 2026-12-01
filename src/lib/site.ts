const configuredUrl = process.env.NEXT_PUBLIC_SERVER_URL;

const isPublicUrl =
  configuredUrl &&
  /^https?:\/\//.test(configuredUrl) &&
  !/localhost|127\.0\.0\.1/.test(configuredUrl);

export const SITE_URL = isPublicUrl
  ? configuredUrl.replace(/\/+$/, "")
  : "https://customizephonecase.vercel.app";
