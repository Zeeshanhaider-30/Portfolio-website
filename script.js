// --- CONFIGURATION ---
const WHATSAPP_NUMBER = "923001234567"; 

const whatsappLinkElement = document.getElementById('whatsappLink');
if (whatsappLinkElement) {
    whatsappLinkElement.href = `https://wa.me/${WHATSAPP_NUMBER}`;
}

// --- AUTOMATED TEXT TYPING ENGINE VIA SCRIPT ---
const targetDisplaySpan = document.getElementById("typed-text");
const engineeringRoles = ["Frontend Web Developer", "Data Analyst", "UI/UX Designer"];

let roleArrayIndex = 0;
let charIndex = 0;
let isDeleting = false;
let autoTypingSpeed = 100;

function executeTypingLoop() {
    const currentFullString = engineeringRoles[roleArrayIndex];
    
    if (isDeleting) {
        // Slice text backward
        targetDisplaySpan.textContent = currentFullString.substring(0, charIndex - 1);
        charIndex--;
        autoTypingSpeed = 50; // Deletes quicker than it types
    } else {
        // Slice text forward
        targetDisplaySpan.textContent = currentFullString.substring(0, charIndex + 1);
        charIndex++;
        autoTypingSpeed = 120; // Natural typing pace
    }

    // Checking string cycle bounds
    if (!isDeleting && charIndex === currentFullString.length) {
        autoTypingSpeed = 2000; // Let the reader view the full title for 2 seconds
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleArrayIndex = (roleArrayIndex + 1) % engineeringRoles.length; // Jump cleanly to the next role title
        autoTypingSpeed = 400; // Small delay before typing the next string
    }

    setTimeout(executeTypingLoop, autoTypingSpeed);
}

// Fire the text engine when DOM finishes compiling
document.addEventListener("DOMContentLoaded", () => {
    if (targetDisplaySpan) {
        executeTypingLoop();
    }
});

// --- NAVIGATION MENU LINK HIGHLIGHTS ---
const navigationLinks = document.querySelectorAll('.nav-links a');

navigationLinks.forEach(link => {
    link.addEventListener('click', function() {
        navigationLinks.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
    });
});

// --- DYNAMIC ACTIVE LINK INTERSECTION OBSERVER ---
const sections = document.querySelectorAll('section, main');
const navItems = document.querySelectorAll('.nav-links a');

const observerOptions = {
    root: null,
    threshold: 0.3, 
    rootMargin: "-10% 0px -40% 0px"
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            let activeId = entry.target.getAttribute('id');
            if(entry.target.tagName === 'MAIN') activeId = 'home';
            
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${activeId}`) {
                    item.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// --- CAROUSEL SLIDER CONTROLLER ---
let currentSlideIndex = 0;

function updateCarouselDisplay() {
    const slides = document.querySelectorAll('.skill-slide');
    const dots = document.querySelectorAll('.slider-dot');

    if (currentSlideIndex >= slides.length) { currentSlideIndex = 0; }
    if (currentSlideIndex < 0) { currentSlideIndex = slides.length - 1; }

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active-dot'));

    if(slides[currentSlideIndex]) slides[currentSlideIndex].classList.add('active');
    if(dots[currentSlideIndex]) dots[currentSlideIndex].classList.add('active-dot');
}

function moveSlide(directionStep) {
    currentSlideIndex += directionStep;
    updateCarouselDisplay();
}

function currentSlide(targetIndex) {
    currentSlideIndex = targetIndex;
    updateCarouselDisplay();
}
document.addEventListener('DOMContentLoaded', () => {
  const filterButtonGroup = document.getElementById('filter-button-group');
  const buttons = filterButtonGroup.querySelectorAll('.filter-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // 1. Remove 'active' class from all buttons
      buttons.forEach(btn => btn.classList.remove('active'));
      
      // 2. Add 'active' class to the clicked button
      button.classList.add('active');
      
      // 3. Optional logic: capture the filter target value for later project sorting
      const filterValue = button.getAttribute('data-filter');
      console.log(`Filtering projects by: ${filterValue}`);
      
      // You can trigger your portfolio grid filter function here!
    });
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const filterButtonGroup = document.getElementById('filter-button-group');
  const buttons = filterButtonGroup.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // 1. Switch Active Class on Buttons
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // 2. Get Filter Value
      const filterValue = button.getAttribute('data-filter');
      
      // 3. Filter the Project Cards
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || filterValue === cardCategory) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
});