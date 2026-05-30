// ============================================================
// Shiv Modular Kitchen & Interior Design - Main JavaScript
// Clean, modern ES6+ vanilla JS — no frameworks or libraries
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------------------------
  // 1. NAVBAR SCROLL EFFECT
  // Adds 'scrolled' class to .navbar when page is scrolled
  // past 50px, enabling background/shadow transitions in CSS.
  // ----------------------------------------------------------
  const navbar = document.querySelector('.navbar');

  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  // Run once on load in case page is already scrolled
  handleNavbarScroll();


  // ----------------------------------------------------------
  // 2. MOBILE HAMBURGER MENU
  // Toggles .mobile-menu visibility on hamburger click and
  // closes it when a link inside the menu is clicked.
  // ----------------------------------------------------------
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
      // Prevent body scroll when menu is open
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when any link inside it is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }


  // ----------------------------------------------------------
  // 10. SMOOTH SCROLL FOR ANCHOR LINKS
  // Intercepts all anchor links and smoothly scrolls to the
  // target section with an offset for the fixed navbar.
  // ----------------------------------------------------------
  const NAVBAR_HEIGHT = navbar ? navbar.offsetHeight : 70;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();

      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });


  // ----------------------------------------------------------
  // 11. ACTIVE NAV LINK HIGHLIGHTING
  // Highlights the nav link corresponding to the currently
  // visible section based on scroll position.
  // ----------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar a[href^="#"], .mobile-menu a[href^="#"]');

  const highlightActiveNav = () => {
    const scrollPos = window.scrollY + NAVBAR_HEIGHT + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveNav, { passive: true });
  highlightActiveNav();


  // ----------------------------------------------------------
  // 3. SCROLL REVEAL ANIMATIONS
  // Uses IntersectionObserver to add 'active' class to
  // elements with class 'reveal' when they enter the viewport.
  // ----------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Stop observing once revealed (one-time animation)
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }


  // ----------------------------------------------------------
  // 4. ANIMATED COUNTERS
  // Animates numbers from 0 to their data-target value when
  // the .stats-container enters the viewport.
  // ----------------------------------------------------------
  const statsContainer = document.querySelector('.stats-container');
  let countersAnimated = false;

  /**
   * Animates a single counter element from 0 to its data-target value.
   * @param {HTMLElement} counter - The counter DOM element
   * @param {number} duration - Animation duration in milliseconds
   */
  const animateCounter = (counter, duration = 2000) => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for smooth deceleration
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easedProgress * target);

      counter.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        // Ensure final value is exact
        counter.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(updateCounter);
  };

  if (statsContainer) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;

          const counters = statsContainer.querySelectorAll('[data-target]');
          counters.forEach((counter, index) => {
            // Stagger the start of each counter slightly
            setTimeout(() => animateCounter(counter), index * 150);
          });

          statsObserver.unobserve(statsContainer);
        }
      });
    }, {
      threshold: 0.3
    });

    statsObserver.observe(statsContainer);
  }


  // ----------------------------------------------------------
  // 5. GALLERY LIGHTBOX
  // Click on a .gallery-item img to open a fullscreen lightbox.
  // Close via X button, clicking outside, or pressing Escape.
  // ----------------------------------------------------------
  const galleryImages = document.querySelectorAll('.gallery-item img');

  if (galleryImages.length > 0) {
    // Create the lightbox overlay dynamically
    const lightboxOverlay = document.createElement('div');
    lightboxOverlay.classList.add('lightbox-overlay');
    lightboxOverlay.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
        <img class="lightbox-image" src="" alt="Gallery image enlarged" />
      </div>
    `;
    document.body.appendChild(lightboxOverlay);

    const lightboxImage = lightboxOverlay.querySelector('.lightbox-image');
    const lightboxClose = lightboxOverlay.querySelector('.lightbox-close');

    /** Opens the lightbox with the given image source */
    const openLightbox = (src, alt) => {
      lightboxImage.src = src;
      lightboxImage.alt = alt || 'Gallery image enlarged';
      lightboxOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    /** Closes the lightbox */
    const closeLightbox = () => {
      lightboxOverlay.classList.remove('active');
      document.body.style.overflow = '';
      // Clear src after transition to free memory
      setTimeout(() => { lightboxImage.src = ''; }, 300);
    };

    // Attach click handlers to each gallery image
    galleryImages.forEach(img => {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        openLightbox(img.src, img.alt);
      });
    });

    // Close button
    lightboxClose.addEventListener('click', closeLightbox);

    // Click outside image to close
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay) {
        closeLightbox();
      }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxOverlay.classList.contains('active')) {
        closeLightbox();
      }
    });
  }


  // ----------------------------------------------------------
  // 6. REVIEWS CAROUSEL
  // Auto-rotating review carousel with prev/next buttons.
  // Displays one review at a time with a fade transition.
  // ----------------------------------------------------------
  const reviewsData = [
    {
      name: 'Rahul Sharma',
      stars: 5,
      text: 'Excellent work by Shiv Modular Kitchen! They transformed our old kitchen into a modern masterpiece. Very professional team and the quality of materials used is top-notch.'
    },
    {
      name: 'Priya Deshmukh',
      stars: 5,
      text: 'We got our full home interior done from here. The modular kitchen, wardrobes, and TV unit all look amazing. Great value for money and timely delivery.'
    },
    {
      name: 'Amit Patil',
      stars: 4,
      text: 'Good quality work on our modular kitchen. The design team was helpful and the installation was done neatly. Would recommend for kitchen renovations.'
    },
    {
      name: 'Sneha Joshi',
      stars: 5,
      text: 'Best modular kitchen shop in Kurla! Mr. Shiv personally ensures quality at every step. Our kitchen looks like it belongs in a magazine. Very happy with the result.'
    },
    {
      name: 'Vikram Mehta',
      stars: 5,
      text: 'Had our complete home interiors done - kitchen, wardrobes, TV unit, and shoe rack. Everything was delivered on time and the finish quality is excellent. Highly recommended!'
    },
    {
      name: 'Anjali Kulkarni',
      stars: 4,
      text: 'Professional service and good quality materials. The modular kitchen design they suggested was practical and beautiful. Minor delays in delivery but overall satisfied.'
    }
  ];

  const carouselContainer = document.querySelector('.reviews-carousel');

  if (carouselContainer) {
    let currentReview = 0;
    let autoRotateInterval = null;

    /**
     * Generates star icons HTML for a given rating.
     * @param {number} count - Number of filled stars (1-5)
     * @returns {string} HTML string of star icons
     */
    const generateStars = (count) => {
      let starsHTML = '';
      for (let i = 1; i <= 5; i++) {
        starsHTML += `<span class="star ${i <= count ? 'filled' : ''}">★</span>`;
      }
      return starsHTML;
    };

    /**
     * Renders the review at the given index with a fade transition.
     * @param {number} index - Index of the review to display
     */
    const showReview = (index) => {
      const review = reviewsData[index];
      const reviewContent = carouselContainer.querySelector('.review-content');

      if (!reviewContent) return;

      // Fade out
      reviewContent.classList.remove('fade-in');
      reviewContent.classList.add('fade-out');

      setTimeout(() => {
        reviewContent.innerHTML = `
          <div class="review-stars">${generateStars(review.stars)}</div>
          <p class="review-text">"${review.text}"</p>
          <div class="review-author">
            <div class="review-author-avatar">${review.name.charAt(0)}</div>
            <div class="review-author-info">
              <h4>${review.name}</h4>
              <span class="review-source">
                <img src="https://www.google.com/favicon.ico" alt="Google" width="14" height="14" />
                Google Review
              </span>
            </div>
          </div>
        `;
        // Fade in
        reviewContent.classList.remove('fade-out');
        reviewContent.classList.add('fade-in');
      }, 300);

      // Update dots indicator
      const dots = carouselContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    };

    /** Navigate to the next review */
    const nextReview = () => {
      currentReview = (currentReview + 1) % reviewsData.length;
      showReview(currentReview);
    };

    /** Navigate to the previous review */
    const prevReview = () => {
      currentReview = (currentReview - 1 + reviewsData.length) % reviewsData.length;
      showReview(currentReview);
    };

    /** Start auto-rotation every 5 seconds */
    const startAutoRotate = () => {
      stopAutoRotate();
      autoRotateInterval = setInterval(nextReview, 5000);
    };

    /** Stop auto-rotation */
    const stopAutoRotate = () => {
      if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
      }
    };

    // Build carousel DOM structure if not already present
    if (!carouselContainer.querySelector('.review-content')) {
      // Create dots
      let dotsHTML = '<div class="carousel-dots">';
      reviewsData.forEach((_, i) => {
        dotsHTML += `<button class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to review ${i + 1}"></button>`;
      });
      dotsHTML += '</div>';

      carouselContainer.innerHTML = `
        <button class="carousel-btn carousel-prev" aria-label="Previous review">&#10094;</button>
        <div class="review-content fade-in"></div>
        <button class="carousel-btn carousel-next" aria-label="Next review">&#10095;</button>
        ${dotsHTML}
      `;
    }

    // Attach event listeners for prev/next buttons
    const prevBtn = carouselContainer.querySelector('.carousel-prev');
    const nextBtn = carouselContainer.querySelector('.carousel-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevReview();
        startAutoRotate(); // Reset timer on manual navigation
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextReview();
        startAutoRotate(); // Reset timer on manual navigation
      });
    }

    // Dot navigation
    carouselContainer.querySelectorAll('.carousel-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        currentReview = parseInt(dot.getAttribute('data-index'), 10);
        showReview(currentReview);
        startAutoRotate();
      });
    });

    // Pause auto-rotation on hover
    carouselContainer.addEventListener('mouseenter', stopAutoRotate);
    carouselContainer.addEventListener('mouseleave', startAutoRotate);

    // Show first review and start rotating
    showReview(0);
    startAutoRotate();
  }


  // ----------------------------------------------------------
  // 12. INTERACTIVE STAR RATING (Feedback Form)
  // Click-to-select 1–5 stars for the feedback form.
  // ----------------------------------------------------------
  const starRatingContainer = document.querySelector('.star-rating');
  let selectedRating = 0;

  if (starRatingContainer) {
    // Build star buttons if not already present
    if (!starRatingContainer.querySelector('.star-btn')) {
      let starsHTML = '';
      for (let i = 1; i <= 5; i++) {
        starsHTML += `<button type="button" class="star-btn" data-value="${i}" aria-label="${i} star${i > 1 ? 's' : ''}">★</button>`;
      }
      starsHTML += '<input type="hidden" name="rating" id="ratingInput" value="0" />';
      starRatingContainer.innerHTML = starsHTML;
    }

    const starButtons = starRatingContainer.querySelectorAll('.star-btn');
    const ratingInput = starRatingContainer.querySelector('#ratingInput') || starRatingContainer.querySelector('input[name="rating"]');

    /** Updates the visual state of the star buttons */
    const updateStarsDisplay = (activeCount, isHover = false) => {
      starButtons.forEach((btn, index) => {
        if (index < activeCount) {
          btn.classList.add(isHover ? 'hover' : 'selected');
        } else {
          btn.classList.remove(isHover ? 'hover' : 'selected');
        }
      });
    };

    starButtons.forEach(btn => {
      // Click to select
      btn.addEventListener('click', () => {
        selectedRating = parseInt(btn.getAttribute('data-value'), 10);
        if (ratingInput) ratingInput.value = selectedRating;

        // Clear all then set selected
        starButtons.forEach(b => { b.classList.remove('selected', 'hover'); });
        updateStarsDisplay(selectedRating, false);
      });

      // Hover preview
      btn.addEventListener('mouseenter', () => {
        const hoverValue = parseInt(btn.getAttribute('data-value'), 10);
        starButtons.forEach(b => b.classList.remove('hover'));
        updateStarsDisplay(hoverValue, true);
      });

      btn.addEventListener('mouseleave', () => {
        starButtons.forEach(b => b.classList.remove('hover'));
      });
    });
  }


  // ----------------------------------------------------------
  // 7. ENQUIRY FORM SUBMISSION TO GOOGLE SHEETS
  // Validates and sends enquiry form data via fetch POST to
  // a Google Apps Script Web App URL.
  // ----------------------------------------------------------
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyuWrENnshR-cCXo_5y8YDPVN-GMGJjr0DxiybMHEns7K2JBIQws5IO7yQYLPeZ_uA/exec';

  const enquiryForm = document.querySelector('#enquiry-form');

  /**
   * Displays a status message (success/error) near a form.
   * @param {HTMLElement} form - The form element
   * @param {string} message - Message text
   * @param {'success'|'error'} type - Message type
   */
  const showFormMessage = (form, message, type = 'success') => {
    // Remove any existing message
    const existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    const msgEl = document.createElement('div');
    msgEl.classList.add('form-message', `form-message--${type}`);
    msgEl.textContent = message;
    form.appendChild(msgEl);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      msgEl.classList.add('fade-out');
      setTimeout(() => msgEl.remove(), 300);
    }, 5000);
  };

  /**
   * Sets the loading state on a submit button.
   * @param {HTMLButtonElement} button - The submit button
   * @param {boolean} isLoading - Whether to show loading state
   */
  const setButtonLoading = (button, isLoading) => {
    if (!button) return;
    const btnText = button.querySelector('.btn-text');
    if (isLoading) {
      if (btnText) {
        btnText.dataset.originalText = btnText.textContent;
        btnText.textContent = 'Sending...';
      }
      button.disabled = true;
      button.classList.add('loading');
    } else {
      if (btnText) {
        btnText.textContent = btnText.dataset.originalText || 'Submit';
      }
      button.disabled = false;
      button.classList.remove('loading');
    }
  };

  /**
   * Validates required form fields and returns an error message or null.
   * @param {FormData} formData - The form data to validate
   * @param {string[]} requiredFields - Array of required field names
   * @returns {string|null} Error message or null if valid
   */
  const validateFormData = (formData, requiredFields) => {
    for (const field of requiredFields) {
      const value = formData.get(field);
      if (!value || value.toString().trim() === '') {
        // Pretty-print the field name
        const label = field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1');
        return `Please fill in the ${label} field.`;
      }
    }

    // Validate email format if email field is present
    const email = formData.get('email');
    if (email && email.toString().trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.toString().trim())) {
        return 'Please enter a valid email address.';
      }
    }

    // Validate phone number (Indian 10-digit format)
    const phone = formData.get('phone');
    if (phone && phone.toString().trim() !== '') {
      const phoneClean = phone.toString().replace(/[\s\-()]/g, '');
      const phoneRegex = /^(\+91)?[6-9]\d{9}$/;
      if (!phoneRegex.test(phoneClean)) {
        return 'Please enter a valid 10-digit phone number.';
      }
    }

    return null;
  };

if (enquiryForm) {
    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(enquiryForm);
      const submitBtn = enquiryForm.querySelector('button[type="submit"]');

      // 1. Validate using the correct HTML name attributes
      const validationError = validateFormData(formData, ['fullName', 'mobile']);
      if (validationError) {
        showFormMessage(enquiryForm, validationError, 'error');
        return;
      }

      // 2. Build payload matching HTML exactly
      const payload = {
        source: 'Website Form',
        fullName: formData.get('fullName')?.toString().trim(),
        mobile: formData.get('mobile')?.toString().trim(),
        email: formData.get('email')?.toString().trim() || '',
        city: formData.get('city')?.toString().trim() || '',
        projectType: formData.get('projectType')?.toString().trim() || '',
        propertyType: formData.get('propertyType')?.toString().trim() || '',
        budget: formData.get('budget')?.toString().trim() || '',
        timeline: formData.get('timeline')?.toString().trim() || '',
        details: formData.get('details')?.toString().trim() || '',
        // Use getAll for checkboxes to capture multiple selections
        contactMethod: Array.from(formData.getAll('contactMethod')).join(', ') || 'Phone',
        pageUrl: window.location.href,
        timestamp: new Date().toISOString()
      };

      setButtonLoading(submitBtn, true);

      try {
        // Convert payload object to URL-encoded form data
        const formParams = new URLSearchParams(payload);

        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          // Drop the 'no-cors' mode and headers entirely, let the browser handle it natively
          body: formParams 
        });

        showFormMessage(enquiryForm, 'Thank you! Your enquiry has been submitted. We will contact you soon.', 'success');
        enquiryForm.reset();
      } catch (error) {
        console.error('Enquiry form submission error:', error);
        showFormMessage(enquiryForm, 'Something went wrong. Please try again or call us at 8425902007.', 'error');
      } finally {
        setButtonLoading(submitBtn, false);
      }
    });
  }


  // ----------------------------------------------------------
  // 8. FEEDBACK FORM SUBMISSION
  // Handles the review/feedback form with star rating.
  // ----------------------------------------------------------
  const feedbackForm = document.querySelector('#feedback-form');

  if (feedbackForm) {
    feedbackForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(feedbackForm);
      const submitBtn = feedbackForm.querySelector('button[type="submit"]');

      // Get rating from the star selector
      const rating = selectedRating || parseInt(formData.get('rating'), 10) || 0;

      // Validate required fields
      const validationError = validateFormData(formData, ['name']);
      if (validationError) {
        showFormMessage(feedbackForm, validationError, 'error');
        return;
      }

      if (rating === 0) {
        showFormMessage(feedbackForm, 'Please select a star rating.', 'error');
        return;
      }

      const message = formData.get('message')?.toString().trim() || '';
      if (!message) {
        showFormMessage(feedbackForm, 'Please write your feedback message.', 'error');
        return;
      }

      // Build payload
      const payload = {
        formType: 'feedback',
        name: formData.get('name')?.toString().trim(),
        rating: rating,
        message: message,
        timestamp: new Date().toISOString()
      };

      setButtonLoading(submitBtn, true);

      try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify(payload)
        });

        showFormMessage(feedbackForm, 'Thank you for your feedback! We appreciate your review.', 'success');
        feedbackForm.reset();

        // Reset star rating display
        selectedRating = 0;
        const starBtns = document.querySelectorAll('.star-rating .star-btn');
        starBtns.forEach(btn => btn.classList.remove('selected', 'hover'));
        const ratingInput = document.querySelector('#ratingInput') || document.querySelector('input[name="rating"]');
        if (ratingInput) ratingInput.value = 0;
      } catch (error) {
        console.error('Feedback form submission error:', error);
        showFormMessage(feedbackForm, 'Something went wrong. Please try again later.', 'error');
      } finally {
        setButtonLoading(submitBtn, false);
      }
    });
  }


  // ----------------------------------------------------------
  // 9. WHATSAPP BUTTON
  // Sets up the WhatsApp floating button link.
  // ----------------------------------------------------------
  const whatsappBtn = document.querySelector('.whatsapp-btn');

  if (whatsappBtn) {
    const whatsappURL = 'https://wa.me/918425902007?text=Hi%2C%20I%20am%20interested%20in%20your%20modular%20kitchen%20and%20interior%20design%20services.%20Please%20share%20more%20details.';

    // Set href if it's an anchor tag
    if (whatsappBtn.tagName === 'A') {
      whatsappBtn.href = whatsappURL;
      whatsappBtn.target = '_blank';
      whatsappBtn.rel = 'noopener noreferrer';
    } else {
      // If it's a button or div, add click handler
      whatsappBtn.addEventListener('click', () => {
        window.open(whatsappURL, '_blank', 'noopener,noreferrer');
      });
    }
  }


  // ----------------------------------------------------------
  // UTILITY: Throttle function for scroll-heavy listeners
  // ----------------------------------------------------------
  // Note: The scroll listeners above use { passive: true }
  // for performance. For additional throttling if needed:
  /*
  const throttle = (fn, delay) => {
    let lastCall = 0;
    return (...args) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        fn(...args);
      }
    };
  };
  */

}); // End DOMContentLoaded
