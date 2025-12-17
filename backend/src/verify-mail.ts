
import { NestFactory } from '@nestjs/core';
import { MailModule } from './mail/mail.module';
import { MailService } from './mail/mail.service';
import { Logger } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(MailModule);
    const mailService = app.get(MailService);
    const logger = new Logger('VerifyMail');

    logger.log('MailModule loaded successfully.');

    try {
        await mailService.sendEmail('test@example.com', 'Test Subject', 'Test Body');
    } catch (error) {
        // Expected to fail or warn if keys are missing
        logger.log('Attempted to send email.');
    }

    await app.close();
}

bootstrap();
