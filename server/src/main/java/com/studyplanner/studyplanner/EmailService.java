
package com.studyplanner.studyplanner;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String senderEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendPasswordResetEmail(
            String recipientEmail, String resetLink) {

        try {
            SimpleMailMessage message = new SimpleMailMessage();

            message.setFrom(senderEmail);
            message.setTo(recipientEmail);
            message.setSubject(
                    "Study Planner - Password Reset");

            message.setText(
                    "Hello,\n\n" +
                    "We received a request to reset your Study Planner password.\n\n" +
                    "Click the link below to reset your password:\n" +
                    resetLink + "\n\n" +
                    "If you did not request this, you can ignore this email.\n\n" +
                    "Study Planner Team"
            );

            mailSender.send(message);

            System.out.println(
                    "Password reset email sent successfully!");

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to send password reset email", e);
        }
    }
}
