import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Mailjet from 'node-mailjet';

@Injectable()
export class MailService {
    private mailjet: any;
    private readonly logger = new Logger(MailService.name);

    constructor(private configService: ConfigService) {
        const apiKey = this.configService.get<string>('MAILJET_API_KEY');
        const apiSecret = this.configService.get<string>('MAILJET_API_SECRET');

        // Initialize Mailjet only if keys are present
        if (apiKey && apiSecret) {
            this.mailjet = new Mailjet({
                apiKey: apiKey,
                apiSecret: apiSecret,
            });
        } else {
            this.logger.warn('Mailjet API keys not found. Email sending will be disabled.');
        }
    }

    async sendEmail(to: string, subject: string, text: string, html?: string): Promise<void> {
        if (!this.mailjet) {
            this.logger.warn('Mailjet client not initialized. Cannot send email.');
            return;
        }

        const senderEmail = this.configService.get<string>('MAILJET_SENDER_EMAIL');

        try {
            const result = await this.mailjet.post('send', { version: 'v3.1' }).request({
                Messages: [
                    {
                        From: {
                            Email: senderEmail,
                            Name: 'App Name', // You can customize this
                        },
                        To: [
                            {
                                Email: to,
                            },
                        ],
                        Subject: subject,
                        TextPart: text,
                        HTMLPart: html || text,
                    },
                ],
            });
            this.logger.log(`Email sent to ${to}. Status: ${result.response.status}`);
        } catch (error) {
            this.logger.error(`Failed to send email to ${to}`, error.stack);
            throw error;
        }
    }
}
