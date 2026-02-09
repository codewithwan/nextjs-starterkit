export const mailConfig = {
  driver: process.env.MAIL_DRIVER || "log",
  host: process.env.MAIL_HOST || "smtp.example.com",
  port: parseInt(process.env.MAIL_PORT || "587"),
  username: process.env.MAIL_USERNAME,
  password: process.env.MAIL_PASSWORD,
  from: {
    address: process.env.MAIL_FROM_ADDRESS || "noreply@example.com",
    name: process.env.MAIL_FROM_NAME || "NextJS Starter",
  },
  encryption: process.env.MAIL_ENCRYPTION || "tls",
} as const;
