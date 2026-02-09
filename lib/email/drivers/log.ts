import { logger } from "@/lib/logger";
import { EmailDriver, EmailOptions } from "@/lib/types/email";

export class LogDriver implements EmailDriver {
  async send(options: EmailOptions): Promise<void> {
    logger.info(
      {
        to: options.to,
        subject: options.subject,
        html: options.html,
      },
      "Email sent",
    );

    console.log("\n========== EMAIL LOG ==========");
    console.log("To:", options.to);
    console.log("Subject:", options.subject);
    console.log("HTML Content:", options.html);
    console.log("===============================\n");
  }
}
