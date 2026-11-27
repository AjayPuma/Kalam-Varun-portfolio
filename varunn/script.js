// Smooth Scrolling Navigation Interceptor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.onclick = function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
});

// Dynamic Active Link Tracker on Scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let scrollY = window.pageYOffset;
  
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 120;
    const sectionId = current.getAttribute('id');
    const targetNavLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);
    
    if (targetNavLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        targetNavLink.classList.add('active');
      } else {
        targetNavLink.classList.remove('active');
      }
    }
  });
});

// ==========================================================================
// Dark Mode Toggle Logic
// ==========================================================================
const themeToggleBtn = document.querySelector('.theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

themeToggleBtn.addEventListener('click', () => {
  // Toggle the dark theme class on the body
  document.body.classList.toggle('dark-theme');
  
  // Change the icon accordingly
  if (document.body.classList.contains('dark-theme')) {
    themeIcon.classList.remove('ri-moon-line');
    themeIcon.classList.add('ri-sun-line');
  } else {
    themeIcon.classList.remove('ri-sun-line');
    themeIcon.classList.add('ri-moon-line');
  }
});

// ==========================================================================
// Accordion Interaction Mechanism
// ==========================================================================
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const currentItem = header.parentElement;
    const isAlreadyActive = currentItem.classList.contains('active');
    
    // Reset all items first to fold down open panels
    document.querySelectorAll('.accordion-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Toggle state if the card clicked wasn't already open
    if (!isAlreadyActive) {
      currentItem.classList.add('active');
    }
  });
});

// ==========================================================================
// Foolproof Scroll Reveal Animation Monitor
// ==========================================================================
const revealElements = document.querySelectorAll('.scroll-reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-active');
      observer.unobserve(entry.target); // Stops observing once it fades in beautifully
    }
  });
}, {
  root: null,
  threshold: 0.15, // Triggers when 15% of the section is visible
  rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});