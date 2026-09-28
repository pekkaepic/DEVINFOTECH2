/**
 * ==============================================================================
 * CONTACT JAVASCRIPT (contact.js)
 * ==============================================================================
 * Manages Google Maps embed injection, contact info rendering, and handles
 * pre-filled WhatsApp enquiry links based on URL query parameters.
 */

document.addEventListener("DOMContentLoaded", () => {
  initContactInfo();
  handleProductUrlParam();
});

/**
 * Injects Google Maps iframe from SITE_CONFIG
 */
function initContactInfo() {
  if (typeof SITE_CONFIG === "undefined") return;

  const mapContainer = document.getElementById("map-embed-container");
  const mapSection = document.getElementById("contact-map-section");

  if (mapContainer && mapSection) {
    if (SITE_CONFIG.features?.showGoogleMap && SITE_CONFIG.contact.mapEmbedUrl) {
      mapContainer.innerHTML = `
        <iframe
          src="${SITE_CONFIG.contact.mapEmbedUrl}"
          width="100%"
          height="400"
          style="border:0; border-radius: var(--radius-lg);"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Dev Infotech Business Location Map">
        </iframe>
      `;
      mapSection.style.display = "block";
    } else {
      mapSection.style.display = "none";
    }
  }
}

/**
 * If user navigated with a ?product= query parameter, customize the WhatsApp enquiry buttons
 */
function handleProductUrlParam() {
  const urlParams = new URLSearchParams(window.location.search);
  const productName = urlParams.get("product");

  if (productName) {
    const decodedName = decodeURIComponent(productName);
    const bName = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG.businessName : "Dev Infotech";
    const wa1 = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG.contact.whatsapp : "918899682598";
    const wa2 = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG.contact.whatsappSecondary : "918506060900";

    const customMsg = encodeURIComponent(`Hello ${bName}! I am interested in inquiring about the *${decodedName}*. Please let me know its availability, price, and specs.`);

    document.querySelectorAll("a[href*='wa.me']").forEach((link) => {
      if (link.href.includes(wa1) || link.href.includes("8899682598")) {
        link.href = `https://wa.me/${wa1}?text=${customMsg}`;
      } else if (link.href.includes(wa2) || link.href.includes("8506060900")) {
        link.href = `https://wa.me/${wa2}?text=${customMsg}`;
      }
    });
  }
}
