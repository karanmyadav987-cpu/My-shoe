// My Shoes Hub - Main Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // Check if config loaded successfully
  if (typeof CONFIG === "undefined") {
    console.error("Configuration file (js/config.js) failed to load.");
    return;
  }

  // Initializing Lucide Icons
  lucide.createIcons();

  // Dynamic Year in Footer
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Centralized WhatsApp link helper
  function getWhatsAppUrl(messageText) {
    const cleanMsg = encodeURIComponent(messageText);
    return `https://wa.me/${CONFIG.business.whatsappNumber}?text=${cleanMsg}`;
  }

  // Initialize all static contact WhatsApp buttons
  function initializeWhatsAppButtons() {
    const heroBtn = document.getElementById("hero-whatsapp-btn");
    const navBtn = document.getElementById("nav-whatsapp-btn");
    const mobileBtn = document.getElementById("mobile-whatsapp-btn");
    const contactBtn = document.getElementById("contact-whatsapp-btn");

    const defaultMsg = `Hello My Shoes Hub, I visited your website and would like to make an enquiry about your shoes.`;

    if (heroBtn) heroBtn.href = getWhatsAppUrl(defaultMsg);
    if (navBtn) navBtn.href = getWhatsAppUrl(defaultMsg);
    if (mobileBtn) mobileBtn.href = getWhatsAppUrl(defaultMsg);
    if (contactBtn) contactBtn.href = getWhatsAppUrl(defaultMsg);
  }
  initializeWhatsAppButtons();

  /* ==========================================================================
     MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function toggleMobileMenu() {
    const isHidden = mobileDrawer.classList.contains("hidden");
    if (isHidden) {
      mobileDrawer.classList.remove("hidden");
      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
      document.body.style.overflow = "hidden"; // Lock background scroll
    } else {
      mobileDrawer.classList.add("hidden");
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      document.body.style.overflow = ""; // Unlock background scroll
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);
  }

  // Close menu when clicking links
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (!mobileDrawer.classList.contains("hidden")) {
        toggleMobileMenu();
      }
    });
  });

  /* ==========================================================================
     STICKY NAVBAR & ACTIVE NAV HIGHLIGHT
     ========================================================================== */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("glass-nav-scrolled");
      navbar.classList.remove("py-1");
    } else {
      navbar.classList.remove("glass-nav-scrolled");
      navbar.classList.add("py-1");
    }
  });

  // Active Section Observer for ScrollSpy
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -55% 0px", // Detect when section covers middle of viewport
    threshold: 0
  };

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.classList.remove("text-primary", "border-primary");
          link.classList.add("border-transparent");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("text-primary", "border-primary");
            link.classList.remove("border-transparent");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    activeObserver.observe(section);
  });

  /* ==========================================================================
     SCROLL-REVEAL ANIMATIONS
     ========================================================================== */
  const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
  });

  reveals.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     ANIMATED STATS COUNTER
     ========================================================================== */
  const counters = document.querySelectorAll(".counter");
  const statsSection = document.querySelector(".counter")?.closest("section");

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => {
          const target = +counter.getAttribute("data-target");
          const duration = 2000; // Animation duration in ms
          const increment = target / (duration / 16); // 60fps frame rate (~16.7ms per frame)
          
          let count = 0;
          const updateCount = () => {
            count += increment;
            if (count < target) {
              counter.innerText = Math.ceil(count);
              setTimeout(updateCount, 16);
            } else {
              counter.innerText = target;
            }
          };
          updateCount();
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (statsSection) {
    counterObserver.observe(statsSection);
  }

  /* ==========================================================================
     DYNAMIC PRODUCTS LIST & FILTERING
     ========================================================================== */
  const productsContainer = document.getElementById("products-grid-container");
  const filterTabs = document.querySelectorAll(".filter-tab");

  function renderProducts(categoryFilter = "all") {
    if (!productsContainer) return;
    
    productsContainer.innerHTML = ""; // Clear existing grid
    const filteredProducts = categoryFilter === "all" 
      ? CONFIG.products 
      : CONFIG.products.filter(p => p.category === categoryFilter);

    filteredProducts.forEach((product, idx) => {
      const card = document.createElement("div");
      card.className = `card-premium rounded-premium overflow-hidden flex flex-col justify-between opacity-0 translate-y-4 transition-all duration-500`;
      card.style.transitionDelay = `${idx * 75}ms`;
      card.setAttribute("data-product-category", product.category);

      // Features bullet rendering
      const featuresHTML = product.features.map(f => `
        <li class="flex items-center text-xs text-gray-500">
          <i data-lucide="check" class="w-3.5 h-3.5 text-accent mr-1.5 shrink-0"></i>
          <span>${f}</span>
        </li>
      `).join("");

      // Badges block
      const bestSellerBadge = product.isBestSeller 
        ? `<span class="absolute top-4 left-4 bg-accent text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">Best Seller</span>` 
        : "";

      // Rental information block
      const rentalBadge = product.rentalPricePerDay 
        ? `<div class="bg-primary/5 border border-primary/10 rounded-button p-2 text-center text-xs font-semibold text-primary">
            Rental Available: ₹${product.rentalPricePerDay}/Day
           </div>`
        : "";

      // Construct WhatsApp message links
      const newWaMessage = `Hello My Shoes Hub, I would like to check availability for a NEW pair of "${product.name}" in size ______ (Specify size).`;
      const refurbWaMessage = `Hello My Shoes Hub, I am interested in a REFURBISHED pair of "${product.name}" in size ______ (Specify size).`;

      card.innerHTML = `
        <div class="relative image-zoom-parent h-60 w-full bg-cream-dark">
          ${bestSellerBadge}
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
        </div>
        
        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="text-[10px] uppercase font-bold text-primary tracking-widest">${product.category}</span>
              <span class="text-xs text-green-700 font-semibold bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">100% Quality</span>
            </div>
            <h3 class="text-lg font-bold text-gray-900 leading-snug">${product.name}</h3>
            <p class="text-xs text-gray-500 line-clamp-2 leading-relaxed">${product.description}</p>
          </div>

          <ul class="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-1 border-t border-warm">
            ${featuresHTML}
          </ul>

          <div class="space-y-3 pt-3">
            <div class="flex justify-between items-end">
              <div>
                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Brand New</p>
                <p class="text-lg font-black text-gray-900">₹${product.priceNew.toLocaleString('en-IN')}</p>
              </div>
              <div class="text-right">
                <p class="text-[10px] font-bold text-green-600 uppercase tracking-wide">Refurbished</p>
                <p class="text-lg font-black text-green-700">₹${product.priceRefurbished.toLocaleString('en-IN')}</p>
              </div>
            </div>

            ${rentalBadge}

            <!-- CTA Buttons Stack -->
            <div class="grid grid-cols-2 gap-2 pt-2 text-xs">
              <a href="${getWhatsAppUrl(newWaMessage)}" target="_blank" class="py-2.5 px-2 bg-primary text-white font-bold rounded-button text-center hover:bg-primary-light transition-colors flex items-center justify-center">
                <i data-lucide="shopping-cart" class="w-3.5 h-3.5 mr-1.5"></i>
                Buy New
              </a>
              <a href="${getWhatsAppUrl(refurbWaMessage)}" target="_blank" class="py-2.5 px-2 bg-green-100 text-green-800 border border-green-200 font-bold rounded-button text-center hover:bg-green-200 transition-colors flex items-center justify-center">
                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 mr-1.5 text-green-700"></i>
                Buy Refurbished
              </a>
            </div>
            
            <button onclick="scrollToContactForm('${product.category}', '${product.name}')" class="w-full py-2 bg-gray-50 text-gray-600 border border-gray-200 text-center font-semibold rounded-button text-[11px] hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center justify-center">
              <i data-lucide="mail" class="w-3 h-3 mr-1"></i>
              Send Custom Enquiry
            </button>
          </div>
        </div>
      `;

      productsContainer.appendChild(card);
      
      // Animate card entries
      setTimeout(() => {
        card.classList.remove("opacity-0", "translate-y-4");
      }, 50);
    });

    lucide.createIcons();
  }

  // Pre-fill form and scroll helper
  window.scrollToContactForm = function(category, productName) {
    const contactSection = document.getElementById("contact");
    const formInterest = document.getElementById("form-interest");
    const formMessage = document.getElementById("form-message");

    if (formInterest) {
      // Find matching interest dropdown value
      if (category === "Formal Shoes") {
        formInterest.value = "Formal Shoes - Buy";
      } else {
        // Find matching option or default to category
        const options = Array.from(formInterest.options).map(o => o.value);
        if (options.includes(category)) {
          formInterest.value = category;
        } else {
          formInterest.value = "Other enquiry";
        }
      }
    }

    if (formMessage) {
      formMessage.value = `Hello Kritesh Bhai, I would like to check availability and details for "${productName}" in size ______ (Specify your size).`;
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Focus on the name field
      setTimeout(() => {
        document.getElementById("form-name")?.focus();
      }, 800);
    }
  };

  // Filter clicks binding
  filterTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      // Remove active class
      filterTabs.forEach(t => {
        t.classList.remove("active", "bg-primary", "text-white", "border-primary");
        t.classList.add("bg-white", "text-gray-700", "border-warm");
      });

      // Add active state to current tab
      tab.classList.add("active", "bg-primary", "text-white", "border-primary");
      tab.classList.remove("bg-white", "text-gray-700", "border-warm");

      const category = tab.getAttribute("data-category");
      renderProducts(category);
    });
  });

  // Render products first load
  renderProducts();

  /* ==========================================================================
     TESTIMONIALS RENDER
     ========================================================================== */
  const testimonialsContainer = document.getElementById("testimonials-grid-container");

  function renderTestimonials() {
    if (!testimonialsContainer) return;
    testimonialsContainer.innerHTML = "";

    CONFIG.testimonials.forEach((t, idx) => {
      const card = document.createElement("div");
      card.className = `card-premium rounded-premium p-8 relative flex flex-col justify-between reveal`;
      
      const starsHTML = Array(5).fill("").map((_, starIdx) => {
        const starColor = starIdx < t.rating ? "text-accent fill-accent" : "text-gray-300";
        return `<i data-lucide="star" class="w-4 h-4 ${starColor}"></i>`;
      }).join("");

      card.innerHTML = `
        <div class="space-y-4">
          <div class="flex space-x-1">
            ${starsHTML}
          </div>
          <p class="text-sm text-gray-600 italic leading-relaxed">
            "${t.quote}"
          </p>
        </div>
        
        <div class="flex items-center space-x-3.5 pt-6 mt-6 border-t border-warm">
          <div class="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm shrink-0">
            ${t.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <h4 class="font-bold text-gray-900 text-sm">${t.name}</h4>
            <p class="text-[11px] text-gray-500 font-semibold">${t.role} &bull; ${t.location}</p>
          </div>
        </div>
      `;

      testimonialsContainer.appendChild(card);
    });
    lucide.createIcons();
  }
  renderTestimonials();

  /* ==========================================================================
     INTERACTIVE RENTAL CALCULATOR
     ========================================================================== */
  const rentalSelect = document.getElementById("rental-shoe-select");
  const rentalSlider = document.getElementById("rental-days-slider");
  const rentalDaysDisplay = document.getElementById("rental-days-display");
  const calcRate = document.getElementById("calc-rate");
  const calcDays = document.getElementById("calc-days");
  const calcRawTotal = document.getElementById("calc-raw-total");
  const calcDiscountRow = document.getElementById("calc-discount-row");
  const calcDiscountVal = document.getElementById("calc-discount-val");
  const calcFinalTotal = document.getElementById("calc-final-total");
  const calcRentBtn = document.getElementById("calc-rent-btn");

  // Populate Selector with Rental Eligible Products
  const rentalProducts = CONFIG.products.filter(p => p.rentalPricePerDay);
  if (rentalSelect) {
    rentalSelect.innerHTML = rentalProducts.map(p => `
      <option value="${p.id}" data-rate="${p.rentalPricePerDay}">${p.name} (₹${p.rentalPricePerDay}/day)</option>
    `).join("");
  }

  function runRentalCalculation() {
    if (!rentalSelect || !rentalSlider) return;

    const selectedOption = rentalSelect.options[rentalSelect.selectedIndex];
    const dailyRate = parseInt(selectedOption.getAttribute("data-rate"));
    const days = parseInt(rentalSlider.value);
    
    // Config properties
    const configSettings = CONFIG.rental;
    const deposit = configSettings.securityDeposit;

    // Base math
    let rawTotal = dailyRate * days;
    let discountPercent = 0;
    
    if (days >= 7) {
      discountPercent = configSettings.discountTier7Days;
    } else if (days >= 3) {
      discountPercent = configSettings.discountTier3Days;
    }

    let discountAmount = Math.round(rawTotal * discountPercent);
    let finalPayable = (rawTotal - discountAmount) + deposit;

    // Update UI elements
    if (rentalDaysDisplay) rentalDaysDisplay.innerText = `${days} Day${days > 1 ? 's' : ''}`;
    if (calcRate) calcRate.innerText = `₹${dailyRate}`;
    if (calcDays) calcDays.innerText = days;
    if (calcRawTotal) calcRawTotal.innerText = `₹${rawTotal.toLocaleString('en-IN')}`;

    if (discountPercent > 0) {
      if (calcDiscountRow) calcDiscountRow.classList.remove("hidden");
      if (calcDiscountVal) calcDiscountVal.innerText = `-₹${discountAmount.toLocaleString('en-IN')}`;
      if (calcDiscountRow) {
        calcDiscountRow.querySelector("span").innerText = `Multi-day Discount (${discountPercent * 100}% Off)`;
      }
    } else {
      if (calcDiscountRow) calcDiscountRow.classList.add("hidden");
    }

    if (calcFinalTotal) calcFinalTotal.innerText = `₹${finalPayable.toLocaleString('en-IN')}`;

    // Update dynamic WhatsApp deep link
    if (calcRentBtn) {
      const selectedName = selectedOption.text.split(" (")[0];
      const enquiryText = `Hello My Shoes Hub, I would like to book a rental for the "${selectedName}" for ${days} days starting from _________ (Specify Date). Total rental charges: ₹${rawTotal - discountAmount} + refundable security deposit: ₹${deposit}.`;
      
      // Clear previous event listener or directly assign href
      calcRentBtn.onclick = () => {
        window.open(getWhatsAppUrl(enquiryText), "_blank");
      };
    }
  }

  // Bind Listeners
  if (rentalSelect) rentalSelect.addEventListener("change", runRentalCalculation);
  if (rentalSlider) rentalSlider.addEventListener("input", runRentalCalculation);

  // Initialize Calculator on load
  if (rentalSelect && rentalSlider) {
    runRentalCalculation();
  }

  /* ==========================================================================
     ZOD-LIKE ENQUIRY FORM VALIDATION
     ========================================================================== */
  const form = document.getElementById("enquiry-form");
  const fields = {
    name: {
      input: document.getElementById("form-name"),
      error: document.getElementById("error-name"),
      validate: (val) => {
        if (!val || val.trim().length === 0) return "Name is required.";
        if (val.trim().length < 3) return "Name must be at least 3 characters.";
        if (!/^[a-zA-Z\s]+$/.test(val.trim())) return "Name can only contain alphabets and spaces.";
        return null;
      }
    },
    phone: {
      input: document.getElementById("form-phone"),
      error: document.getElementById("error-phone"),
      validate: (val) => {
        if (!val || val.trim().length === 0) return "Phone number is required.";
        const cleanPhone = val.trim().replace(/\s+/g, "");
        if (!/^\d{10}$/.test(cleanPhone)) return "Phone number must be exactly 10 digits (e.g. 1234567892).";
        return null;
      }
    },
    interest: {
      input: document.getElementById("form-interest"),
      error: document.getElementById("error-interest"),
      validate: (val) => {
        if (!val || val === "") return "Please select a product category of interest.";
        return null;
      }
    },
    message: {
      input: document.getElementById("form-message"),
      error: document.getElementById("error-message"),
      validate: (val) => {
        if (!val || val.trim().length === 0) return "Message description is required.";
        if (val.trim().length < 10) return "Please enter at least 10 characters describing your inquiry (e.g. size, duration).";
        return null;
      }
    }
  };

  // Helper: Clear specific field error
  function clearError(fieldKey) {
    const field = fields[fieldKey];
    if (field && field.error) {
      field.error.innerText = "";
      field.error.classList.add("hidden");
      field.input.classList.remove("border-red-500", "focus:border-red-500");
      field.input.classList.add("border-white/15", "focus:border-accent");
    }
  }

  // Helper: Display field error
  function showError(fieldKey, message) {
    const field = fields[fieldKey];
    if (field && field.error) {
      field.error.innerText = message;
      field.error.classList.remove("hidden");
      field.input.classList.add("border-red-500", "focus:border-red-500");
      field.input.classList.remove("border-white/15", "focus:border-accent");
    }
  }

  // Attach blur (focus out) listeners for instant validation
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    if (field.input) {
      field.input.addEventListener("blur", () => {
        const errorMsg = field.validate(field.input.value);
        if (errorMsg) {
          showError(key, errorMsg);
        } else {
          clearError(key);
        }
      });

      // Clear errors on direct key inputs
      field.input.addEventListener("input", () => {
        const errorMsg = field.validate(field.input.value);
        if (!errorMsg) {
          clearError(key);
        }
      });
    }
  });

  // Handle Form Submission
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      let hasErrors = false;
      const formData = {};

      // Validate all fields
      Object.keys(fields).forEach(key => {
        const field = fields[key];
        const val = field.input.value;
        const errorMsg = field.validate(val);
        
        if (errorMsg) {
          showError(key, errorMsg);
          hasErrors = true;
        } else {
          clearError(key);
          formData[key] = val.trim();
        }
      });

      if (hasErrors) {
        showToast("error", "Please correct the highlighted errors before submitting.");
        return;
      }

      // Propose submitting form details to placeholder backend
      try {
        // Disable button during network state
        const submitBtn = form.querySelector("button[type='submit']");
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 mr-2 animate-spin"></i> Submitting...`;
        lucide.createIcons();

        // Perform request
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });

        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        lucide.createIcons();

        if (response.ok || response.status === 404) {
          // If 404, we're likely in a static environment (no active backend).
          // We will still treat it as successful mock submission for static preview,
          // but write a warning in log.
          if (response.status === 404) {
            console.warn("Backend /api/contact not found. Simulating client-side success.");
          }

          showToast("success", `Thank you ${formData.name}! Your enquiry for ${formData.interest} was submitted successfully. Kritesh bhai will contact you shortly.`);
          form.reset();
          
          // Clear any dynamic default dropdown choices
          if (fields.interest.input) {
            fields.interest.input.value = "";
          }
        } else {
          throw new Error("Server responded with error status");
        }

      } catch (err) {
        console.error("Submission failed: ", err);
        showToast("error", "Oops! Connection failed. Please try calling us directly or chat on WhatsApp.");
      }
    });
  }

  /* ==========================================================================
     CUSTOM PREMIUM TOAST NOTIFICATIONS
     ========================================================================== */
  const toastContainer = document.getElementById("toast-container");

  function showToast(type, message) {
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `p-4 rounded-premium shadow-xl border flex items-start space-x-3 max-w-sm transition-all duration-300 transform translate-y-2 opacity-0 select-none`;
    
    if (type === "success") {
      toast.className += " bg-green-50 border-green-200 text-green-800";
    } else {
      toast.className += " bg-red-50 border-red-200 text-red-800";
    }

    const iconName = type === "success" ? "check-circle-2" : "alert-triangle";
    
    toast.innerHTML = `
      <i data-lucide="${iconName}" class="w-5 h-5 shrink-0 ${type === 'success' ? 'text-green-600' : 'text-red-600'}"></i>
      <div class="flex-1 text-xs font-semibold leading-relaxed">
        ${message}
      </div>
      <button class="text-gray-400 hover:text-gray-600" onclick="this.parentElement.remove()" aria-label="Close Notification">
        <i data-lucide="x" class="w-3.5 h-3.5"></i>
      </button>
    `;

    toastContainer.appendChild(toast);
    lucide.createIcons();

    // Trigger slide-in animation
    setTimeout(() => {
      toast.classList.remove("translate-y-2", "opacity-0");
    }, 50);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      toast.classList.add("translate-y-2", "opacity-0");
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4500);
  }
});
