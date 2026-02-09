export const appConfig = {
  name: "NextJS Starter Kit",
  env: process.env.NODE_ENV || "development",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  debug: process.env.NODE_ENV === "development",
};
