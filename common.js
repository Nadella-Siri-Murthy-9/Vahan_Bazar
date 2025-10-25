// =============================
// 🌍 common.js — Shared helpers + Multi-language system
// =============================

// -----------------------------
// 🚲 Basic Shared Utilities
// -----------------------------
(function () {
  // Get query parameter from URL
  window.getQueryParam = function (key) {
    const params = new URLSearchParams(location.search);
    return params.get(key);
  };

  // Find a bike by ID
  window.findBikeById = function (id) {
    return (window.BIKES || []).find(b => b.id === id || b.name === id);
  };

  // Find a bike by Name
  window.findBikeByName = function (name) {
    return (window.BIKES || []).find(b => b.name === name || b.id === name);
  };

  // Format price with ₹ and commas
  window.formatPrice = function (num) {
    if (typeof num !== "number") return num || "-";
    return "₹" + num.toLocaleString();
  };

  // Navigate to bike details
  window.goToDetails = function (bikeId) {
    location.href = `Details.html?bike=${encodeURIComponent(bikeId)}`;
  };

  // Render a consistent bike card
  window.renderBikeCard = function (bike, showViewBtn = true) {
    return `
      <div class="card-or-cardlike">
        <img src="${bike.images && bike.images[0] ? bike.images[0] : (bike.img || 'placeholder.jpg')}" 
             alt="${bike.name}" style="width:100%;height:160px;object-fit:cover;border-radius:8px;">
        <div style="padding:12px;">
          <h3 style="margin:6px 0;color:#06d6a0;">${bike.name}</h3>
          <p style="margin:4px 0;color:#ccc;"><b>Brand:</b> ${bike.brand}</p>
          <p style="margin:4px 0;color:#ccc;"><b>Price:</b> ${window.formatPrice(bike.price)}</p>
          <p style="margin:4px 0;color:#ccc;"><b>Fuel:</b> ${bike.fuel || '-'}</p>
          ${
            showViewBtn
              ? `<button onclick="goToDetails('${bike.id}')" 
                  style="margin-top:8px;padding:8px 10px;border:none;border-radius:6px;
                         background:#e63946;color:#fff;cursor:pointer;font-weight:bold;">
                  View Details
                </button>`
              : ""
          }
        </div>
      </div>
    `;
  };
})();

// -----------------------------
// 🧩 Merge User Listings
// -----------------------------


// -----------------------------
// 🌐 Multi-Language Translation System
// -----------------------------
const translations = {
  hi: {
    "Home": "होम",
    "Vehicles": "वाहन",
    "Used Bikes": "पुरानी बाइक्स",
    "Sell": "बेचें",
    "AIBot": "एआई बॉट",
    "EVsCharge": "ईवी चार्जिंग",
    "Cart": "कार्ट",
    "Bike Customization Tool": "बाइक अनुकूलन उपकरण",
    "Confirm Customization": "अनुकूलन की पुष्टि करें"
  },
  te: {
    "Home": "హోమ్",
    "Vehicles": "వాహనాలు",
    "Used Bikes": "ఉపయోగించిన బైక్‌లు",
    "Sell": "అమ్మండి",
    "AIBot": "ఏఐ బాట్",
    "EVsCharge": "ఈవీ ఛార్జ్",
    "Cart": "కార్ట్",
    "Bike Customization Tool": "బైక్ అనుకూలీకరణ సాధనం",
    "Confirm Customization": "అనుకూలీకరణను నిర్ధారించండి"
  },
  ta: {
    "Home": "முகப்பு",
    "Vehicles": "வாகனங்கள்",
    "Used Bikes": "பயன்படுத்திய பைக்குகள்",
    "Sell": "விற்பனை",
    "AIBot": "ஏஐ பாட்டு",
    "EVsCharge": "மின்சார சார்ஜ்",
    "Cart": "வண்டி",
    "Bike Customization Tool": "பைக் தனிப்பயனாக்கல் கருவி",
    "Confirm Customization": "தனிப்பயனாக்கலை உறுதிப்படுத்தவும்"
  }
};

// Store the original (English) text for restoration
const originalTextMap = new Map();

/**
 * 🈯 changeLanguage(lang)
 * Dynamically switches website language for all text elements.
 */
window.changeLanguage = function (lang) {
  const elements = document.querySelectorAll("a, h1, h2, h3, p, button, label, option, span");

  // Save original text only once
  if (originalTextMap.size === 0) {
    elements.forEach(el => {
      originalTextMap.set(el, el.innerText.trim());
    });
  }

  if (lang === "en") {
    // Restore English
    elements.forEach(el => {
      if (originalTextMap.has(el)) el.innerText = originalTextMap.get(el);
    });
  } else {
    // Apply translation if available
    elements.forEach(el => {
      const original = originalTextMap.get(el)?.trim();
      if (translations[lang] && translations[lang][original]) {
        el.innerText = translations[lang][original];
      }
    });
  }

  // Save selected language
  localStorage.setItem("preferredLang", lang);
};

/**
 * 🪄 Auto-load saved language on page load
 */
window.addEventListener("load", () => {
  const savedLang = localStorage.getItem("preferredLang");
  if (savedLang && savedLang !== "en") {
    const langSelect = document.getElementById("languageSelect");
    if (langSelect) langSelect.value = savedLang;
    changeLanguage(savedLang);
  }
});
