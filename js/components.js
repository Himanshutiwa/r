// Shared navigation component
const navHTML = `
<nav class="navbar">
  <a href="index.html" class="nav-brand">
    <div class="logo-icon">AW</div>
    <div class="brand-text">
      <span class="brand-name">Abdul Wahid</span>
      <span class="brand-sub">Digital &amp; Mobile Hub</span>
    </div>
  </a>
  <div class="nav-links">
    <a href="index.html">Home</a>
    <a href="about.html">About Us</a>
    <a href="services.html">Services</a>
    <a href="gallery.html">Gallery</a>
    <a href="contact.html" class="nav-cta">Contact Us</a>
  </div>
  <button class="hamburger" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-menu">
  <a href="index.html">Home</a>
  <a href="about.html">About Us</a>
  <a href="services.html">Services</a>
  <a href="gallery.html">Gallery</a>
  <a href="contact.html">Contact Us</a>
</div>
`;

const footerHTML = `
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="nav-brand" style="margin-bottom:16px">
        <div class="logo-icon">AW</div>
        <div class="brand-text">
          <span class="brand-name">Abdul Wahid</span>
          <span class="brand-sub">Digital &amp; Mobile Hub</span>
        </div>
      </div>
      <p>Your trusted partner for digital services, mobile accessories, and spare parts. Quality products, expert service, and customer satisfaction guaranteed.</p>
      <div class="social-links">
        <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
        <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
        <a href="#" class="social-link"><i class="fab fa-whatsapp"></i></a>
        <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Quick Links</h4>
      <div class="footer-links">
        <a href="index.html"><i class="fas fa-chevron-right"></i> Home</a>
        <a href="about.html"><i class="fas fa-chevron-right"></i> About Us</a>
        <a href="services.html"><i class="fas fa-chevron-right"></i> Services</a>
        <a href="gallery.html"><i class="fas fa-chevron-right"></i> Gallery</a>
        <a href="contact.html"><i class="fas fa-chevron-right"></i> Contact</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Our Services</h4>
      <div class="footer-links">
        <a href="services.html"><i class="fas fa-chevron-right"></i> Digital Signature</a>
        <a href="services.html"><i class="fas fa-chevron-right"></i> PAN Card Service</a>
        <a href="services.html"><i class="fas fa-chevron-right"></i> Mobile Accessories</a>
        <a href="services.html"><i class="fas fa-chevron-right"></i> LCD Replacement</a>
        <a href="services.html"><i class="fas fa-chevron-right"></i> Spare Parts</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Contact Info</h4>
      <div class="footer-contact-item"><i class="fas fa-phone"></i><a href="tel:+919876543210">+91 98765 43210</a></div>
      <div class="footer-contact-item"><i class="fas fa-envelope"></i><a href="mailto:info@abdulwahid.in">info@abdulwahid.in</a></div>
      <div class="footer-contact-item"><i class="fas fa-map-marker-alt"></i><span>123 Main Market, Lucknow, UP 226001</span></div>
      <div class="footer-contact-item"><i class="fas fa-clock"></i><span>Mon–Sat: 9AM – 8PM</span></div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2025 <span>Abdul Wahid</span>. All rights reserved.</p>
    <p>Made with <span>&#9829;</span> in India</p>
  </div>
</footer>
`;

document.addEventListener('DOMContentLoaded', () => {
  const navContainer = document.getElementById('nav-placeholder');
  const footerContainer = document.getElementById('footer-placeholder');
  if (navContainer) navContainer.innerHTML = navHTML;
  if (footerContainer) footerContainer.innerHTML = footerHTML;
});
