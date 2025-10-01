import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { Patient } from '../patients/entities/patient.entity';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(private readonly mailerService: MailerService) {}

  async sendRegistrationConfirmation(patient: Patient): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to: patient.email,
        subject: 'Registration Confirmation - Patient Portal',
        html: this.getRegistrationEmailTemplate(patient),
      });

      this.logger.log(`Confirmation email sent to ${patient.email}`);
    } catch (error) {
      this.logger.error(
        `Failed to send email to ${patient.email}`,
        error.stack,
      );
      throw error;
    }
  }

  // Prepared for future SMS implementation
  async sendSmsNotification(
    phoneNumber: string,
    message: string,
  ): Promise<void> {
    this.logger.log(`SMS notification prepared for: ${phoneNumber}`);
    // TODO: Implement SMS service integration (Twilio, AWS SNS, etc.)
  }

  private getRegistrationEmailTemplate(patient: Patient): string {
    return `
              Welcome to Patient Portal!

              Hello ${patient.name},
              Thank you for registering with our Patient Portal. Your registration has been successfully completed.
              Registration Details:
                Name: ${patient.name}
                Email: ${patient.email}
                Address: ${patient.address}
                Phone: ${patient.phoneNumber}
                Registration Date: ${new Date(patient.createdAt).toLocaleDateString()}
              If you have any questions, please don't hesitate to contact us.

              &copy; ${new Date().getFullYear()} Patient Portal. All rights reserved.
    `;
  }
}
