
package com.studyplanner.studyplanner;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://192.168.0.114:5173"
})
public class PasswordResetController {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    public PasswordResetController(
            UserRepository userRepository,
            PasswordResetTokenRepository tokenRepository,
            EmailService emailService,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(
            @RequestBody Map<String, String> data) {

        String email = data.get("email");

        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Please enter your email.")
            );
        }

        String cleanEmail = email.trim().toLowerCase();

        User user = userRepository.findByEmail(cleanEmail)
                .orElse(null);

        if (user == null) {
            return ResponseEntity.ok(Map.of(
                    "message",
                    "If an account exists, a reset email will be sent."
            ));
        }

        tokenRepository.deleteByEmail(cleanEmail);

        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = new PasswordResetToken(
                token,
                cleanEmail,
                LocalDateTime.now().plusMinutes(15)
        );

        tokenRepository.save(resetToken);

        String resetLink = frontendUrl.replaceAll("/+$", "")
                + "/reset-password?token=" + token;

        emailService.sendPasswordResetEmail(cleanEmail, resetLink);

        return ResponseEntity.ok(Map.of(
                "message",
                "If an account exists, a reset email will be sent."
        ));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @RequestBody Map<String, String> data) {

        String token = data.get("token");
        String newPassword = data.get("newPassword");

        if (token == null || newPassword == null ||
                token.isBlank() || newPassword.isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message",
                            "Token and new password are required.")
            );
        }

        if (newPassword.length() < 8) {
            return ResponseEntity.badRequest().body(
                    Map.of("message",
                            "Password must be at least 8 characters.")
            );
        }

        PasswordResetToken resetToken = tokenRepository
                .findByToken(token)
                .orElse(null);

        if (resetToken == null ||
                !resetToken.getExpiryDate().isAfter(LocalDateTime.now())) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Invalid or expired reset link.")
            );
        }

        User user = userRepository
                .findByEmail(resetToken.getEmail())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "User not found.")
            );
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        tokenRepository.deleteByEmail(resetToken.getEmail());

        return ResponseEntity.ok(Map.of(
                "message", "Password reset successfully!"
        ));
    }
}
