/* ============================================================
   THREE ROCK ROVERS HOCKEY CLUB — main.js
   ============================================================ */

/* --- Navigation HTML --- */
const NAV_HTML = `
<header class="site-header">
  <div class="container">
    <nav class="nav-inner">
      <a href="index.html" class="nav-logo">
        <div class="nav-logo-text">
          Three Rock Rovers
          <span>Hockey Club · Est. 1893</span>
        </div>
      </a>
      <button class="nav-toggle" aria-label="Toggle menu" id="navToggle">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-menu" id="navMenu">
        <li class="nav-item"><a href="index.html" class="nav-link">Home</a></li>
        <li class="nav-item">
          <a href="about.html" class="nav-link">About Us <span class="chevron">▼</span></a>
          <ul class="nav-dropdown">
            <li><a href="join.html">Join TRRHC</a></li>
            <li><a href="facilities.html">Our Facilities</a></li>
            <li><a href="support-network.html">Our Support Network</a></li>
            <li><a href="governance.html">Three Rock Governance</a></li>
          </ul>
        </li>
        <li class="nav-item"><a href="news.html" class="nav-link">News</a></li>
        <li class="nav-item">
          <a href="teams.html" class="nav-link">Teams <span class="chevron">▼</span></a>
          <ul class="nav-dropdown">
            <li><a href="mens.html">Men's Section</a></li>
            <li><a href="ladies.html">Ladies' Section</a></li>
            <li><a href="juniors.html">Junior Section</a></li>
            <li><a href="vets.html">Vets Section</a></li>
            <li><a href="rockets.html">Three Rock Rockets</a></li>
          </ul>
        </li>
        <li class="nav-item"><a href="gallery.html" class="nav-link">Gallery</a></li>
        <li class="nav-item">
          <a href="info.html" class="nav-link">Info <span class="chevron">▼</span></a>
          <ul class="nav-dropdown">
            <li><a href="kit.html">Kit</a></li>
            <li><a href="child-protection.html">Child Protection</a></li>
            <li><a href="other-docs.html">Other Docs</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a href="contact.html" class="nav-link">Contact <span class="chevron">▼</span></a>
          <ul class="nav-dropdown">
            <li><a href="subs.html">Subs</a></li>
            <li><a href="faq.html">FAQ</a></li>
          </ul>
        </li>
        <li class="nav-item"><a href="support-us.html" class="nav-link">Support Us</a></li>
        <li class="nav-item"><a href="sustainability.html" class="nav-link nav-pill">Sustainability</a></li>
      </ul>
    </nav>
  </div>
</header>`;

/* --- Footer HTML --- */
const FOOTER_HTML = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo-text">Three Rock Rovers HC</div>
        <p>One of Ireland's most storied hockey clubs, rooted in community and driven by ambition since 1893.</p>
        <div class="social-links">
          <a href="https://instagram.com/trrhc" target="_blank" class="social-link" title="Instagram">&#x1F4F8;</a>
          <a href="https://facebook.com" target="_blank" class="social-link" title="Facebook">f</a>
          <a href="#" class="social-link" title="X / Twitter">𝕏</a>
          <a href="#" class="social-link" title="LinkedIn">in</a>
        </div>
        <p style="margin-top:16px; font-size:0.8rem;">
          Family &middot; Respect &middot; Teamwork &middot; Inclusiveness &middot; Excellence
        </p>
      </div>
      <div class="footer-col">
        <h4>The Club</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="join.html">Join TRRHC</a></li>
          <li><a href="facilities.html">Our Facilities</a></li>
          <li><a href="governance.html">Governance</a></li>
          <li><a href="support-network.html">Our Sponsors</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Teams</h4>
        <ul>
          <li><a href="mens.html">Men's Section</a></li>
          <li><a href="ladies.html">Ladies' Section</a></li>
          <li><a href="juniors.html">Junior Section</a></li>
          <li><a href="vets.html">Vets Section</a></li>
          <li><a href="rockets.html">Three Rock Rockets</a></li>
        </ul>
      </div>
      <div class="footer-col footer-contact">
        <h4>Contact</h4>
        <p>Grange Road, Rathfarnham<br>Dublin 16, D16 PT82</p>
        <p><a href="tel:+353876575297">087 657 5297</a></p>
        <p><a href="mailto:club.manager@threerockrovershc.com">club.manager@threerockrovershc.com</a></p>
        <p style="margin-top:12px;"><a href="subs.html" style="color:rgba(255,255,255,0.75);">Membership &rarr;</a></p>
        <p><a href="sustainability.html" style="color:rgba(255,255,255,0.75);">Sustainability &rarr;</a></p>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2026 Three Rock Rovers Hockey Club. All rights reserved.</span>
      <span class="footer-values">Est. 1893 · Grange Road, Dublin 16</span>
    </div>
  </div>
</footer>`;

/* --- Inject nav & footer --- */
document.addEventListener('DOMContentLoaded', () => {
  // Inject
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = NAV_HTML;
  if (footerPlaceholder) footerPlaceholder.outerHTML = FOOTER_HTML;

  // Mobile toggle
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
  }

  // Mobile dropdown toggles
  document.querySelectorAll('.nav-link .chevron').forEach(chevron => {
    chevron.closest('.nav-link').addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const dropdown = e.currentTarget.closest('.nav-item').querySelector('.nav-dropdown');
        if (dropdown) dropdown.classList.toggle('open');
      }
    });
  });

  // Active nav link
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .nav-dropdown a').forEach(link => {
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
      link.closest('.nav-item')?.querySelector('.nav-link')?.classList.add('active');
    }
  });

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

/* --- Smooth hero parallax --- */
window.addEventListener('scroll', () => {
  const heroBg = document.querySelector('.hero .hero-bg');
  if (heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
});
