/**
 * CODE BRO - Quotation Calculator Configuration
 * Transparent pricing aligned with verified business packages:
 * - Starter: ₹7,999 (1-3 pages)
 * - Professional: ₹17,999 (4-7 pages)
 * - Premium Web App: ₹34,999+ (8+ pages / full-stack application)
 * - Maintenance: ₹499 / ₹999 / ₹1,999 per month
 */

export const calculatorData = {
  currency: "INR",
  currencySymbol: "₹",
  whatsappNumber: "+919207591476",
  contactEmail: "athulkrishnams027@gmail.com",

  websiteTypes: [
    {
      id: "starter",
      name: "Starter Website",
      basePrice: 7999,
      includedPages: 3,
      timelineDays: "3–5 days",
      badge: "Fast Launch",
      description: "Ideal for small businesses, freelancers, and personal brands needing a polished online presence.",
      features: [
        "Up to 3 responsive pages",
        "Mobile-first responsive design",
        "Contact form with email alerts",
        "Fast load speeds (< 1.5s)",
        "Basic search engine metadata"
      ]
    },
    {
      id: "pro",
      name: "Professional Website",
      basePrice: 17999,
      includedPages: 7,
      timelineDays: "7–10 days",
      badge: "Most Popular",
      popular: true,
      description: "Complete business platform with dynamic components, modern UX, and lead generation.",
      features: [
        "Up to 7 custom designed pages",
        "Interactive animations & UI components",
        "Direct WhatsApp & click-to-call integration",
        "Comprehensive on-page SEO setup",
        "Google Maps & social integrations",
        "Social preview cards (Open Graph)"
      ]
    },
    {
      id: "webapp",
      name: "Premium Web Application",
      basePrice: 34999,
      includedPages: 10,
      timelineDays: "14–21 days",
      badge: "Enterprise Grade",
      description: "Custom full-stack web application tailored for businesses with complex workflows and databases.",
      features: [
        "Custom database & REST API architecture",
        "Role-based access control (RBAC)",
        "Interactive dashboard & analytics",
        "Third-party API & webhook integrations",
        "Production-grade security & caching",
        "Full source code & deployment handover"
      ]
    }
  ],

  extraPagePrice: 999,

  addOns: [
    {
      id: "auth",
      name: "Authentication & Role Management",
      price: 3499,
      description: "Secure user signup, JWT/session login, password reset, and granular admin/user permissions."
    },
    {
      id: "payment",
      name: "Payment Gateway Integration",
      price: 3999,
      description: "Seamless checkout with Razorpay, Stripe, or UPI including automated payment receipts."
    },
    {
      id: "admin",
      name: "Custom Admin Management Panel",
      price: 6999,
      description: "Dedicated dashboard to create, update, delete content, view leads, and export reports."
    },
    {
      id: "localization",
      name: "Multilingual Support (i18n)",
      price: 2499,
      description: "Dual or multi-language selector (e.g. English + Malayalam/Hindi) with smooth instant switching."
    },
    {
      id: "analytics",
      name: "Advanced SEO & Google Analytics 4",
      price: 1999,
      description: "Complete Google Tag Manager, GA4 event tracking, Search Console indexing, and rich schema markup."
    },
    {
      id: "whatsapp",
      name: "WhatsApp Business Widget",
      price: 1499,
      description: "Floating interactive chat widget with pre-filled enquiry prompts for higher visitor conversion."
    }
  ],

  maintenanceTiers: [
    {
      id: "none",
      name: "No Ongoing Maintenance",
      price: 0,
      period: "",
      description: "14 days complimentary post-launch support included with all projects."
    },
    {
      id: "basic",
      name: "Basic Care",
      price: 499,
      period: "/month",
      description: "Security patches, weekly uptime monitoring, monthly database backups, and health checks."
    },
    {
      id: "standard",
      name: "Standard Growth",
      price: 999,
      period: "/month",
      popular: true,
      description: "Weekly automated backups, priority bug fixes, up to 2 hours of monthly content updates."
    },
    {
      id: "premium",
      name: "Premium Priority",
      price: 1999,
      period: "/month",
      description: "Daily backups, 24/7 uptime alerting, up to 5 hours monthly development updates, quarterly SEO audits."
    }
  ]
};

/**
 * Calculates itemized project quote
 */
export function calculateQuote({ websiteTypeId, pageCount, selectedAddOnIds = [], maintenanceTierId = "none" }) {
  const type = calculatorData.websiteTypes.find(t => t.id === websiteTypeId) || calculatorData.websiteTypes[0];
  const maintenance = calculatorData.maintenanceTiers.find(m => m.id === maintenanceTierId) || calculatorData.maintenanceTiers[0];

  const effectivePages = Math.max(type.includedPages, Number(pageCount) || type.includedPages);
  const extraPages = Math.max(0, effectivePages - type.includedPages);
  const extraPagesCost = extraPages * calculatorData.extraPagePrice;

  const addOnsCost = selectedAddOnIds.reduce((sum, addOnId) => {
    const item = calculatorData.addOns.find(a => a.id === addOnId);
    return sum + (item ? item.price : 0);
  }, 0);

  const oneTimeTotal = type.basePrice + extraPagesCost + addOnsCost;
  const recurringTotal = maintenance.price;

  return {
    websiteType: type,
    effectivePages,
    extraPages,
    extraPagesCost,
    selectedAddOns: selectedAddOnIds.map(id => calculatorData.addOns.find(a => a.id === id)).filter(Boolean),
    addOnsCost,
    oneTimeTotal,
    maintenanceTier: maintenance,
    recurringTotal,
    timelineEstimate: type.timelineDays
  };
}

/**
 * Generates pre-formatted WhatsApp link for quote sharing
 */
export function generateWhatsAppQuoteUrl(quote) {
  const lines = [
    `*Hello CODE BRO / Athul Krishna!*`,
    `I used your online calculator and would like to discuss my project:`,
    ``,
    `*Package:* ${quote.websiteType.name} (Base: ₹${quote.websiteType.basePrice.toLocaleString('en-IN')})`,
    `*Total Pages:* ${quote.effectivePages} ${quote.extraPages > 0 ? `(+${quote.extraPages} additional pages: ₹${quote.extraPagesCost.toLocaleString('en-IN')})` : ''}`,
    quote.selectedAddOns.length > 0 ? `*Add-ons:* ${quote.selectedAddOns.map(a => a.name).join(', ')} (₹${quote.addOnsCost.toLocaleString('en-IN')})` : null,
    quote.maintenanceTier.price > 0 ? `*Maintenance:* ${quote.maintenanceTier.name} (₹${quote.maintenanceTier.price.toLocaleString('en-IN')}/mo)` : null,
    `*Estimated One-Time Cost:* ₹${quote.oneTimeTotal.toLocaleString('en-IN')}`,
    `*Estimated Timeline:* ${quote.timelineEstimate}`,
    ``,
    `Please let me know when we can discuss this.`
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/919207591476?text=${text}`;
}
