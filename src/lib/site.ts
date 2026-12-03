const configuredUrl = process.env.NEXT_PUBLIC_SERVER_URL;
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;
const vercelDeploymentUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : undefined;

const isPublicUrl = (url: string | undefined): url is string =>
  Boolean(
    url &&
      /^https?:\/\//.test(url) &&
      !/localhost|127\.0\.0\.1/.test(url),
  );

export const SITE_URL =
  [configuredUrl, vercelProductionUrl, vercelDeploymentUrl]
    .map((url) => url?.replace(/\/+$/, ""))
    .find(isPublicUrl) ?? "https://customizephonecase.vercel.app";
