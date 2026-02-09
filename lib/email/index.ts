import { LogDriver } from "./drivers/log";
import { EmailDriver, EmailOptions } from "@/lib/types/email";

const drivers: Record<string, EmailDriver> = {
  log: new LogDriver(),
};

import { mailConfig } from "@/lib/config/mail";

export const mail = {
  send: async (options: EmailOptions) => {
    const driverName = mailConfig.driver;
    const driver = drivers[driverName] ?? drivers.log;

    if (!driver) {
      throw new Error(
        `Email driver not found. Defaulting to log driver failed.`,
      );
    }

    return driver.send(options);
  },
};
