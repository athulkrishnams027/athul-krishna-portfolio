import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Check, 
  Plus, 
  MessageSquare, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Copy, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { 
  calculatorData, 
  calculateQuote, 
  generateWhatsAppQuoteUrl 
} from '../data/calculatorData';
import './QuotationCalculator.css';

export default function QuotationCalculator({ onOpenEnquiry }) {
  const [selectedType, setSelectedType] = useState('pro');
  const [pageCount, setPageCount] = useState(7);
  const [selectedAddOns, setSelectedAddOns] = useState(['whatsapp', 'analytics']);
  const [selectedMaintenance, setSelectedMaintenance] = useState('standard');
  const [copiedEstimate, setCopiedEstimate] = useState(false);

  // When website type changes, reset default page count if lower than included
  const handleTypeSelect = (typeId) => {
    setSelectedType(typeId);
    const typeObj = calculatorData.websiteTypes.find(t => t.id === typeId);
    if (typeObj && pageCount < typeObj.includedPages) {
      setPageCount(typeObj.includedPages);
    }
  };

  const toggleAddOn = (addOnId) => {
    setSelectedAddOns(prev => 
      prev.includes(addOnId) 
        ? prev.filter(id => id !== addOnId) 
        : [...prev, addOnId]
    );
  };

  const quote = useMemo(() => {
    return calculateQuote({
      websiteTypeId: selectedType,
      pageCount: pageCount,
      selectedAddOnIds: selectedAddOns,
      maintenanceTierId: selectedMaintenance
    });
  }, [selectedType, pageCount, selectedAddOns, selectedMaintenance]);

  const whatsappUrl = useMemo(() => {
    return generateWhatsAppQuoteUrl(quote);
  }, [quote]);

  const handleCopyQuote = () => {
    const text = [
      `CODE BRO Project Quotation Estimate`,
      `Website Tier: ${quote.websiteType.name}`,
      `Total Pages: ${quote.effectivePages} (${quote.extraPages} additional pages)`,
      `Add-ons: ${quote.selectedAddOns.map(a => a.name).join(', ') || 'None'}`,
      `Maintenance: ${quote.maintenanceTier.name} (₹${quote.maintenanceTier.price.toLocaleString('en-IN')}/mo)`,
      `Estimated One-Time Cost: ₹${quote.oneTimeTotal.toLocaleString('en-IN')}`,
      `Estimated Timeline: ${quote.timelineEstimate}`
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopiedEstimate(true);
    setTimeout(() => setCopiedEstimate(false), 2000);
  };

  return (
    <div className="cb-calculator-container" id="calculator">
      <div className="cb-calc-header">
        <span className="cb-calc-badge">
          <Calculator size={15} /> Interactive Pricing Estimator
        </span>
        <h2 className="cb-calc-title">Instant Quotation Calculator</h2>
        <p className="cb-calc-subtitle">
          Configure your exact project scope, select custom integrations, and get an immediate transparent cost and delivery estimate.
        </p>
      </div>

      <div className="cb-calc-grid">
        {/* Left Config Panel */}
        <div className="cb-calc-config-panel">
          {/* Step 1: Website Type */}
          <div className="calc-step-group">
            <label className="step-label">
              <span className="step-num">1</span>
              <span>Select Project Type</span>
            </label>
            <div className="type-options-grid">
              {calculatorData.websiteTypes.map(t => {
                const isSelected = selectedType === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleTypeSelect(t.id)}
                    className={`type-option-card ${isSelected ? 'active' : ''}`}
                  >
                    <div className="type-card-top">
                      <span className="type-name">{t.name}</span>
                      {t.popular && <span className="type-pop-tag">Popular</span>}
                    </div>
                    <div className="type-price">
                      ₹{t.basePrice.toLocaleString('en-IN')}
                    </div>
                    <p className="type-desc">{t.description}</p>
                    <div className="type-features-hint">
                      Includes {t.includedPages} pages • {t.timelineDays}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Page Count Slider */}
          <div className="calc-step-group">
            <div className="step-label-row">
              <label className="step-label">
                <span className="step-num">2</span>
                <span>Total Number of Pages</span>
              </label>
              <span className="pages-count-pill">{pageCount} Pages</span>
            </div>
            <div className="slider-container">
              <input
                type="range"
                min="1"
                max="25"
                value={pageCount}
                onChange={(e) => setPageCount(parseInt(e.target.value, 10))}
                className="calc-range-slider"
              />
              <div className="slider-ticks">
                <span>1 page</span>
                <span>5</span>
                <span>10</span>
                <span>15</span>
                <span>20</span>
                <span>25 pages</span>
              </div>
            </div>
            {quote.extraPages > 0 && (
              <div className="extra-pages-hint">
                Includes {quote.websiteType.includedPages} base pages + {quote.extraPages} extra pages (₹{quote.extraPagesCost.toLocaleString('en-IN')} at ₹{calculatorData.extraPagePrice}/page)
              </div>
            )}
          </div>

          {/* Step 3: Add-On Features */}
          <div className="calc-step-group">
            <label className="step-label">
              <span className="step-num">3</span>
              <span>Add-on Integrations &amp; Features</span>
            </label>
            <div className="addons-grid">
              {calculatorData.addOns.map(addon => {
                const isChecked = selectedAddOns.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddOn(addon.id)}
                    className={`addon-chip-card ${isChecked ? 'active' : ''}`}
                  >
                    <div className="addon-checkbox">
                      {isChecked && <Check size={13} />}
                    </div>
                    <div className="addon-info">
                      <div className="addon-title-row">
                        <span className="addon-name">{addon.name}</span>
                        <span className="addon-cost">+₹{addon.price.toLocaleString('en-IN')}</span>
                      </div>
                      <p className="addon-description">{addon.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 4: Maintenance Tier */}
          <div className="calc-step-group">
            <label className="step-label">
              <span className="step-num">4</span>
              <span>Monthly Care &amp; Maintenance</span>
            </label>
            <div className="maintenance-options-grid">
              {calculatorData.maintenanceTiers.map(m => {
                const isSelected = selectedMaintenance === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMaintenance(m.id)}
                    className={`maintenance-card ${isSelected ? 'active' : ''}`}
                  >
                    <div className="m-title-row">
                      <span className="m-name">{m.name}</span>
                      <span className="m-price">
                        {m.price === 0 ? '₹0' : `₹${m.price.toLocaleString('en-IN')}/mo`}
                      </span>
                    </div>
                    <p className="m-desc">{m.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Summary Card (Sticky) */}
        <div className="cb-calc-summary-wrapper">
          <div className="cb-calc-summary-card">
            <div className="summary-card-header">
              <span className="summary-eyebrow">Estimated Project Total</span>
              <div className="total-price-display">
                <span className="currency-mark">₹</span>
                <span className="price-digits">
                  {quote.oneTimeTotal.toLocaleString('en-IN')}
                </span>
                <span className="tax-note">one-time</span>
              </div>

              {quote.recurringTotal > 0 && (
                <div className="recurring-tag">
                  + ₹{quote.recurringTotal.toLocaleString('en-IN')} / month ({quote.maintenanceTier.name})
                </div>
              )}
            </div>

            <div className="summary-breakdown">
              <h4 className="breakdown-heading">Itemized Breakdown:</h4>
              <div className="breakdown-row">
                <span>{quote.websiteType.name} (Base)</span>
                <span>₹{quote.websiteType.basePrice.toLocaleString('en-IN')}</span>
              </div>

              {quote.extraPages > 0 && (
                <div className="breakdown-row">
                  <span>Additional Pages ({quote.extraPages} × ₹{calculatorData.extraPagePrice})</span>
                  <span>₹{quote.extraPagesCost.toLocaleString('en-IN')}</span>
                </div>
              )}

              {quote.selectedAddOns.length > 0 && (
                <div className="breakdown-addons">
                  <span className="addons-subhead">Selected Add-ons ({quote.selectedAddOns.length}):</span>
                  {quote.selectedAddOns.map(a => (
                    <div key={a.id} className="breakdown-subrow">
                      <span>• {a.name}</span>
                      <span>+₹{a.price.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="breakdown-row delivery-row">
                <span className="delivery-label">
                  <Clock size={14} /> Estimated Delivery:
                </span>
                <span className="delivery-val">{quote.timelineEstimate}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="summary-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cb-calc-btn whatsapp-quote-btn"
              >
                <MessageSquare size={16} />
                <span>Discuss on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyQuote}
                className="cb-calc-btn copy-quote-btn"
              >
                {copiedEstimate ? (
                  <>
                    <Check size={15} /> Copied Estimate
                  </>
                ) : (
                  <>
                    <Copy size={15} /> Copy Itemized Quote
                  </>
                )}
              </button>

              {onOpenEnquiry && (
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(quote)}
                  className="cb-calc-btn email-quote-btn"
                >
                  <span>Send Enquiry Form</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>

            {/* Disclaimer */}
            <div className="calc-disclaimer">
              <ShieldCheck size={14} className="disclaimer-icon" />
              <span>
                <strong>Transparent Pricing Promise:</strong> Estimates are calculated directly from standard package scopes. Final formal quote is confirmed upon technical scope alignment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
