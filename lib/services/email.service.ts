import fs from "fs";
import path from "path";
import { mail } from "@/lib/email";

export class EmailService {
  private static async loadTemplate(templateName: string): Promise<string> {
    const templatePath = path.join(
      process.cwd(),
      "lib",
      "email",
      "templates",
      `${templateName}.html`,
    );
    try {
      return await fs.promises.readFile(templatePath, "utf-8");
    } catch {
      throw new Error(`Email template ${templateName} not found`);
    }
  }

  private static replacePlaceholders(
    template: string,
    data: Record<string, string>,
  ): string {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] || "");
  }

  private static async renderTemplate(
    templateName: string,
    data: Record<string, string>,
  ): Promise<string> {
    const layout = await this.loadTemplate("layout");
    const content = await this.loadTemplate(templateName);

    const contentFilled = this.replacePlaceholders(content, data);

    const layoutFilled = this.replacePlaceholders(layout, {
      content: contentFilled,
      year: new Date().getFullYear().toString(),
      ...data,
    });

    return layoutFilled;
  }

  static async sendVerificationEmail(to: string, token: string) {
    const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`;
    const html = await this.renderTemplate("verify-email", { url });

    await mail.send({
      to,
      subject: "Verify Your Email",
      html,
    });
  }

  static async sendPasswordResetEmail(to: string, url: string) {
    const html = await this.renderTemplate("reset-password", { url });

    await mail.send({
      to,
      subject: "Reset Your Password",
      html,
    });
  }
}
