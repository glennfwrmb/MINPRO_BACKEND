import transporter from "../../../lib/transporter.lib";
import { prisma } from "../../../config/prisma-client.config";
import { Prisma, NotificationType } from "../../../generated/prisma/client";

export class NotificationsService {
  static async sendPaymentAccepted(email: string) {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Payment Accepted - Jövlen",
      text: "Your payment has been accepted. Thank you for purchasing a ticket on Jövlen.",
    });
  }

  static async sendPaymentRejected(email: string) {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Payment Rejected - Jövlen",
      text: "Your payment has been rejected. Please check your transaction details on Jövlen.",
    });
  }
}