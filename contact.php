<?php
require_once 'config.php';
$page_title = "Contact Forever Young Tours | Get in Touch";
$page_description = "Contact Forever Young Tours for inquiries, bookings, custom tours, and travel support. We're here to help plan your perfect journey.";
$active_nav = "contact";
require __DIR__ . "/includes/header.php";
?>

<style>
.contact-hero {
    background: linear-gradient(135deg, rgba(14, 165, 233, 0.9), rgba(6, 182, 212, 0.85)), url('public/images/news letter 2.jpg');
    background-size: cover;
    background-position: center;
    padding: 100px 24px 80px;
    text-align: center;
    color: var(--white);
    margin-bottom: 60px;
}

.contact-hero h1 {
    font-size: 3rem;
    font-weight: 900;
    margin-bottom: 20px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.contact-hero p {
    font-size: 1.2rem;
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.8;
    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.2);
}

.contact-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 40px;
    align-items: start;
}

.contact-form-card {
    background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%);
    border: 2px solid rgba(14, 165, 233, 0.15);
    border-radius: 1.5rem;
    padding: 2.5rem;
    box-shadow: 0 10px 40px rgba(14, 165, 233, 0.08);
}

.contact-info-card {
    background: linear-gradient(135deg, rgba(14, 165, 233, 0.08), rgba(6, 182, 212, 0.08));
    border: 2px solid rgba(14, 165, 233, 0.2);
    border-radius: 1.5rem;
    padding: 2rem;
}

.contact-info-card h3 {
    font-size: 1.5rem;
    color: var(--primary-blue);
    margin-bottom: 1.5rem;
    font-weight: 800;
}

.info-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 24px;
    padding: 16px;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 12px;
}

.info-icon {
    width: 48px;
    height: 48px;
    background: var(--blue-gradient);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.3rem;
    flex-shrink: 0;
}

.info-content h4 {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 4px;
}

.info-content p {
    font-size: 0.95rem;
    color: var(--text-secondary);
    margin: 0;
}

.social-links {
    display: flex;
    gap: 12px;
    margin-top: 24px;
}

.social-btn {
    width: 48px;
    height: 48px;
    background: var(--blue-gradient);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
    transition: all 0.3s;
    text-decoration: none;
}

.social-btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(14, 165, 233, 0.3);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 8px;
    font-size: 0.95rem;
}

.form-group label i {
    color: var(--primary-blue);
    font-size: 1rem;
}

@media (max-width: 900px) {
    .contact-hero h1 {
        font-size: 2rem;
    }
    
    .contact-grid {
        grid-template-columns: 1fr;
        gap: 30px;
    }
    
    .form-row {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    
    .contact-form-card {
        padding: 1.5rem;
    }
}
</style>

<div class="contact-hero">
    <h1>Get in Touch</h1>
    <p>Have questions about our tours, need help with booking, or want to create a custom travel experience? Our team is here to help you plan your perfect journey.</p>
</div>

<section class="container section">
    <div class="contact-grid">
        <div class="contact-form-card">
            <h2 style="margin-bottom: 1.5rem; color: var(--primary-blue);">Send Us a Message</h2>
            <form method="post" action="<?= $base_url ?>contact.php">
                <div class="form-row">
                    <div class="form-group">
                        <label for="name"><i class="fas fa-user"></i> Full Name</label>
                        <input id="name" name="name" required class="input" placeholder="John Doe" />
                    </div>
                    <div class="form-group">
                        <label for="email"><i class="fas fa-envelope"></i> Email Address</label>
                        <input id="email" name="email" type="email" required class="input" placeholder="john@example.com" />
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="phone"><i class="fas fa-phone"></i> Phone Number</label>
                        <input id="phone" name="phone" type="tel" class="input" placeholder="+1 (555) 000-0000" />
                    </div>
                    <div class="form-group">
                        <label for="subject"><i class="fas fa-tag"></i> Subject</label>
                        <select id="subject" name="subject" class="input">
                            <option value="">Select a topic</option>
                            <option value="booking">Tour Booking Inquiry</option>
                            <option value="custom">Custom Tour Request</option>
                            <option value="membership">Membership Information</option>
                            <option value="support">Customer Support</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="message"><i class="fas fa-comment-dots"></i> Your Message</label>
                    <textarea id="message" name="message" required class="input" style="min-height:150px; resize: vertical;" placeholder="Tell us about your travel plans, questions, or how we can help..."></textarea>
                </div>
                <div class="btn-row" style="margin-top: 24px;">
                    <button class="btn primary" type="submit"><i class="fas fa-paper-plane"></i> Send Message</button>
                    <a class="btn secondary" href="<?= $base_url ?>tours.php"><i class="fas fa-map-marked-alt"></i> Browse Tours</a>
                </div>
            </form>
        </div>

        <div>
            <div class="contact-info-card">
                <h3>Contact Information</h3>
                
                <div class="info-item">
                    <div class="info-icon">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <div class="info-content">
                        <h4>Visit Our Office</h4>
                        <p>123 Travel Plaza, Suite 456<br>City, State 12345<br>United States</p>
                    </div>
                </div>

                <div class="info-item">
                    <div class="info-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="info-content">
                        <h4>Email Us</h4>
                        <p>info@iforeveryoungtours.com<br>support@iforeveryoungtours.com</p>
                    </div>
                </div>

                <div class="info-item">
                    <div class="info-icon">
                        <i class="fas fa-phone"></i>
                    </div>
                    <div class="info-content">
                        <h4>Call Us</h4>
                        <p>+1 (555) 123-4567<br>Mon-Fri: 9AM - 6PM EST</p>
                    </div>
                </div>

                <div class="info-item">
                    <div class="info-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="info-content">
                        <h4>Business Hours</h4>
                        <p>Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday: 10:00 AM - 4:00 PM<br>Sunday: Closed</p>
                    </div>
                </div>

                <h4 style="margin-top: 32px; margin-bottom: 16px; color: var(--primary-blue); font-weight: 700;">Follow Us</h4>
                <div class="social-links">
                    <a href="#" class="social-btn" title="Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" class="social-btn" title="Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="#" class="social-btn" title="Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="#" class="social-btn" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="#" class="social-btn" title="YouTube"><i class="fab fa-youtube"></i></a>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="container section">
    <div class="card highlight" style="text-align: center; padding: 3rem 2rem;">
        <h2 style="margin-bottom: 1rem;">Need Immediate Assistance?</h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem; max-width: 700px; margin-left: auto; margin-right: auto;">For urgent travel inquiries or booking support, our team is available to help you right away.</p>
        <div class="btn-row" style="justify-content: center;">
            <a href="tel:+15551234567" class="btn primary"><i class="fas fa-phone-alt"></i> Call Now</a>
            <a href="<?= $base_url ?>membership.php" class="btn secondary"><i class="fas fa-crown"></i> Join Membership</a>
        </div>
    </div>
</section>

<?php require __DIR__ . "/includes/footer.php"; ?>
