/**
 * Richard Tea Clone - Main JavaScript
 * Handling sticky header, mobile nav, feedback drawer, and interactive forms
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- STICKY HEADER ---
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.remove('transparent');
        header.classList.add('solid');
      } else {
        header.classList.remove('solid');
        header.classList.add('transparent');
      }
    });
  }

  // --- MOBILE HAMBURGER MENU ---
  const mobileBtn = document.querySelector('.js-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileBtn.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking links
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });
  }

  // --- FEEDBACK MODAL / DRAWER ---
  const feedbackTriggers = document.querySelectorAll('.modal-popup, [data-target="modal_callback_popup"]');
  const feedbackDrawer = document.getElementById('modal_callback_popup');
  const modalBackdrop = document.getElementById('modal_backdrop');
  const closeDrawerBtn = document.querySelector('.modal-drawer__close');

  function openFeedback() {
    if (feedbackDrawer && modalBackdrop) {
      // Close mobile menu if open
      if (mobileBtn) mobileBtn.classList.remove('active');
      if (mobileMenu) mobileMenu.classList.remove('active');

      feedbackDrawer.classList.add('active');
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    }
  }

  function closeFeedback() {
    if (feedbackDrawer && modalBackdrop) {
      feedbackDrawer.classList.remove('active');
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = ''; // Unlock scroll
      
      // Reset form to initial state if submitted
      setTimeout(resetFeedbackForm, 400);
    }
  }

  feedbackTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openFeedback();
    });
  });

  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeFeedback);
  if (modalBackdrop) modalBackdrop.addEventListener('click', () => {
    closeFeedback();
    closeProductModal();
  });

  // Esc key to close modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFeedback();
      closeProductModal();
    }
  });

  // --- FEEDBACK FORM TAB SWITCHING ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-target');

      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // --- FEEDBACK FORM SUBMISSION & SUCCESS SIMULATION ---
  const feedbackForms = document.querySelectorAll('.modal-drawer form');
  const drawerContent = document.querySelector('.modal-drawer__content');

  feedbackForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple HTML5 validation check
      if (!form.checkValidity()) return;

      // Extract Name for personalized thank you
      const nameInput = form.querySelector('input[name="name"]');
      const clientName = nameInput ? nameInput.value : 'Customer';

      // Show temporary loading state
      const submitBtn = form.querySelector('button');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        // Replace form content with a royal success state
        if (drawerContent) {
          drawerContent.innerHTML = `
            <div class="success-message">
              <div class="success-icon">✓</div>
              <h3>Royal Request Received</h3>
              <p>Thank you, <strong>${clientName}</strong>. Your feedback has been sent to the Richard Tea review board. Our tea experts will respond to you shortly.</p>
              <button class="btn btn-solid" id="js-close-success">Close Window</button>
            </div>
          `;

          // Bind close event to the success button
          const successCloseBtn = document.getElementById('js-close-success');
          if (successCloseBtn) {
            successCloseBtn.addEventListener('click', closeFeedback);
          }
        }
      }, 1200);
    });
  });

  // Reset the drawer content when closed
  const initialDrawerHTML = drawerContent ? drawerContent.innerHTML : '';
  function resetFeedbackForm() {
    if (drawerContent && initialDrawerHTML) {
      drawerContent.innerHTML = initialDrawerHTML;
      // Re-bind all events
      bindFormEvents();
    }
  }

  function bindFormEvents() {
    // Re-bind tabs
    const reTabButtons = document.querySelectorAll('.tab-btn');
    const reTabContents = document.querySelectorAll('.tab-content');
    reTabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-target');
        reTabButtons.forEach(b => b.classList.remove('active'));
        reTabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
      });
    });

    // Re-bind submit forms
    const reFeedbackForms = document.querySelectorAll('.modal-drawer form');
    reFeedbackForms.forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) return;
        const nameInput = form.querySelector('input[name="name"]');
        const clientName = nameInput ? nameInput.value : 'Customer';

        const submitBtn = form.querySelector('button');
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
          if (drawerContent) {
            drawerContent.innerHTML = `
              <div class="success-message">
                <div class="success-icon">✓</div>
                <h3>Royal Request Received</h3>
                <p>Thank you, <strong>${clientName}</strong>. Your feedback has been sent to the Richard Tea review board. Our tea experts will respond to you shortly.</p>
                <button class="btn btn-solid" id="js-close-success">Close Window</button>
              </div>
            `;
            const successCloseBtn = document.getElementById('js-close-success');
            if (successCloseBtn) {
              successCloseBtn.addEventListener('click', closeFeedback);
            }
          }
        }, 1200);
      });
    });
  }

  // --- PRODUCT MODALS (For collection.html) ---
  const productModal = document.getElementById('product_detail_modal');
  const closeProductBtn = document.querySelector('.product-modal__close');

  window.openProductDetails = function(name, category, desc, ingredients, brewing, imgUrl) {
    if (productModal && modalBackdrop) {
      document.getElementById('m_title').innerText = name;
      document.getElementById('m_cat').innerText = category;
      document.getElementById('m_desc').innerText = desc;
      document.getElementById('m_ingredients').innerText = ingredients;
      document.getElementById('m_brewing').innerText = brewing;
      document.getElementById('m_img').src = imgUrl;

      productModal.classList.add('active');
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  function closeProductModal() {
    if (productModal && modalBackdrop) {
      productModal.classList.remove('active');
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (closeProductBtn) closeProductBtn.addEventListener('click', closeProductModal);
});
