import { registerAs } from '@nestjs/config';
import { MailerOptions } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { join } from 'path';

export default registerAs(
  'mail',
  (): MailerOptions => ({
    transport: {
      host: process.env.MAIL_HOST || 'sandbox.smtp.mailtrap.io',
      port: parseInt(process.env.MAIL_PORT || '2525', 10),
      secure: false,
      auth:
        process.env.MAIL_USER && process.env.MAIL_PASSWORD
          ? {
              user: process.env.MAIL_USER,
              pass: process.env.MAIL_PASSWORD,
            }
          : undefined,
    },
    defaults: {
      from: process.env.MAIL_FROM || '"Patient Registration" ',
    },
    // Ultimately unimplemented (check notifications.service), but left here to build upon
    template: {
      dir: join(__dirname, '../..', 'templates'),
      adapter: new HandlebarsAdapter(),
      options: {
        strict: true,
      },
    },
  }),
);
