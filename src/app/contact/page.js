"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CampaignModal from "@/components/CampaignModal";
import { Mail, MapPin, Clock, ArrowRight, Check, Send, ChevronDown } from "lucide-react";

const BUDGET_OPTIONS = [
  "Under ₦150,000",
  "₦150,000 to ₦500,000",
  "₦500,000 to ₦5M",
  "₦5M+ and above",
  "Not sure yet",
];

function BudgetDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openMenu = () => {
    const currentIdx = BUDGET_OPTIONS.indexOf(value);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  };

  const selectOption = (option) => {
    onChange(option);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % BUDGET_OPTIONS.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? BUDGET_OPTIONS.length - 1 : prev - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < BUDGET_OPTIONS.length) {
        selectOption(BUDGET_OPTIONS[highlightedIndex]);
      }
    } else if (e.key === "Tab") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Target Budget"
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 bg-[#1f1b1c] border-2 border-[#2e2526] focus:border-white focus:outline-none text-left cursor-pointer transition-colors"
      >
        <span
          className={`font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] ${
            value ? "text-white" : "text-[#a9a4a0]"
          }`}
        >
          {value || "Pick a range"}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#a9a4a0] flex-shrink-0 transition-transform duration-150 ${
            isOpen ? "rotate-180 text-[#fed701]" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Target Budget options"
          className="absolute left-0 right-0 mt-1 z-30 bg-[#151213] border-2 border-white list-none m-0 p-0 shadow-[6px_6px_0_0_#2e2526]"
        >
          {BUDGET_OPTIONS.map((option, idx) => {
            const isSelected = value === option;
            const isHighlighted = highlightedIndex === idx;
            return (
              <li
                key={option}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => selectOption(option)}
                className={`px-3 py-2.5 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] cursor-pointer transition-colors border-b border-[#2e2526] last:border-b-0 ${
                  isSelected || isHighlighted
                    ? "bg-[#fed701] text-[#0c0a0b] font-bold"
                    : "bg-[#151213] text-white hover:bg-[#fed701] hover:text-[#0c0a0b]"
                }`}
              >
                {option}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    userType: "brand",
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    message: "",
  });

  const showBudgetField =
    formData.userType === "brand" || formData.userType === "agency";

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#0c0a0b] text-white flex flex-col selection:bg-[#fed701] selection:text-[#0c0a0b]">
      {/* Navigation */}
      <Navbar onOpenCampaign={() => setCampaignModalOpen(true)} />

      {/* Main Content */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {/* Header */}
        <div className="max-w-[840px] mb-14">
          <p className="nano-eyebrow text-[#73887a] text-base tracking-[0.1em] mb-4">
            Connect with Nanosocials
          </p>
          <h1 className="nano-pixel text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-[0.02em] text-white mb-6">
            Get in touch. <span className="text-[#fed701]">Good campaigns deserve to travel.</span>
          </h1>
          <p className="font-['Mona_Sans',sans-serif] text-lg sm:text-xl leading-8 text-[#a9a4a0] m-0">
            Launching a product drop or putting 20 creators on one brief? Tell us what you need, and we&apos;ll reply within 24 hours.
          </p>
        </div>

        {/* Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="nano-window nano-lift">
              <div className="nano-window__bar">
                <span className="nano-window__title">direct_channels.txt</span>
                <div className="nano-window__ctrls">
                  <span className="nano-window__ctrl text-xs font-mono">-</span>
                  <span className="nano-window__ctrl text-xs font-mono">□</span>
                </div>
              </div>
              <div className="nano-window__body p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1f1b1c] border border-[#2e2526] text-[#fed701] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-['VCR_OSD_Mono',monospace] text-xs uppercase tracking-[0.1em] text-[#a9a4a0] m-0 mb-1">
                      General & Inquiries
                    </p>
                    <a
                      href="mailto:info@nanosocials.com"
                      className="font-mono text-base text-white hover:text-[#fed701] transition-colors"
                    >
                      info@nanosocials.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1f1b1c] border border-[#2e2526] text-[#fed701] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-['VCR_OSD_Mono',monospace] text-xs uppercase tracking-[0.1em] text-[#a9a4a0] m-0 mb-1">
                      HQ & Creator Studio
                    </p>
                    <p className="font-['Mona_Sans',sans-serif] text-sm text-white m-0">
                      Lagos, Nigeria
                    </p>
                    <p className="font-['Mona_Sans',sans-serif] text-xs text-[#a9a4a0] m-0 mt-0.5">
                      The Collaboratory Creator Studio
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1f1b1c] border border-[#2e2526] text-[#fed701] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-['VCR_OSD_Mono',monospace] text-xs uppercase tracking-[0.1em] text-[#a9a4a0] m-0 mb-1">
                      Reply Time
                    </p>
                    <p className="font-['Mona_Sans',sans-serif] text-sm text-white m-0">
                      Within 24 Hours
                    </p>
                    <p className="font-['Mona_Sans',sans-serif] text-xs text-[#73887a] m-0 mt-0.5">
                      Monday to Friday, 9am to 6pm WAT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="p-6 bg-[#151213] border-4 border-[#fed701] nano-lift">
              <p className="nano-pixel text-base text-white mb-2">
                Need an immediate quote?
              </p>
              <p className="font-['Mona_Sans',sans-serif] text-sm text-[#a9a4a0] mb-4">
                Launch the campaign brief generator to simulate budget, creator grades, and delivery timeline.
              </p>
              <a
                href="https://app.nanosocials.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="nano-btn nano-btn--primary nano-btn--sm w-full"
              >
                <span>Create a campaign</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Window Form */}
          <div className="lg:col-span-7">
            <div className="nano-window nano-lift">
              <div className="nano-window__bar">
                <span className="nano-window__title">send_message.sh</span>
                <div className="nano-window__ctrls">
                  <span className="nano-window__ctrl text-xs font-mono">-</span>
                  <span className="nano-window__ctrl text-xs font-mono">□</span>
                  <span className="nano-window__ctrl nano-window__ctrl--close text-xs font-mono">×</span>
                </div>
              </div>

              <div className="nano-window__body p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-12 space-y-4 font-['Mona_Sans',sans-serif]">
                    <div className="w-14 h-14 bg-[#3f612d] text-white flex items-center justify-center mx-auto border-2 border-white">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="nano-pixel text-2xl text-white tracking-[0.04em]">
                      Message Received!
                    </h3>
                    <p className="text-base text-[#a9a4a0] max-w-md mx-auto leading-6">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Our campaign team has logged your inquiry. We will reach out to <strong className="text-[#fed701]">{formData.email}</strong> shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="nano-btn nano-btn--primary nano-btn--sm mt-4"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Role Selector */}
                    <div>
                      <label className="nano-field__label block mb-2 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] text-[#a9a4a0]">
                        I am representing:
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: "brand", label: "A Brand" },
                          { id: "agency", label: "An Agency" },
                          { id: "creator", label: "A Creator" },
                          { id: "other", label: "Other" },
                        ].map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() =>
                              setFormData({
                                ...formData,
                                userType: type.id,
                                budget:
                                  type.id === "brand" || type.id === "agency"
                                    ? formData.budget
                                    : "",
                              })
                            }
                            className={`p-2 text-xs font-['VCR_OSD_Mono',monospace] uppercase tracking-[0.08em] border-2 transition-colors cursor-pointer ${
                              formData.userType === type.id
                                ? "bg-[#fed701] text-[#0c0a0b] border-[#fed701] font-bold"
                                : "bg-[#1f1b1c] text-[#a9a4a0] border-[#2e2526] hover:text-white"
                            }`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formData.userType === "creator" ? (
                      <div className="py-10 px-4 bg-[#1f1b1c] border-2 border-[#2e2526] text-center space-y-5">
                        <p className="font-['Mona_Sans',sans-serif] text-base sm:text-lg text-white m-0">
                          Ninjas join on the app. Takes a couple of minutes.
                        </p>
                        <a
                          href="https://app.nanosocials.com/signup"
                          className="nano-btn nano-btn--primary nano-btn--lg inline-flex items-center gap-2"
                        >
                          <span>Join on the app</span>
                          <ArrowRight className="w-5 h-5" />
                        </a>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="nano-field">
                            <label className="nano-field__label block mb-2 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] text-[#a9a4a0]">
                              Full Name
                            </label>
                            <div className="nano-field__box">
                              <input
                                required
                                type="text"
                                placeholder="e.g. Tunde Adeyemi"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="nano-field__input w-full px-3 py-2.5 bg-[#1f1b1c] border-2 border-[#2e2526] focus:border-white focus:outline-none text-sm text-white placeholder:text-[#a9a4a0]/60"
                              />
                            </div>
                          </div>

                          <div className="nano-field">
                            <label className="nano-field__label block mb-2 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] text-[#a9a4a0]">
                              Email Address
                            </label>
                            <div className="nano-field__box">
                              <input
                                required
                                type="email"
                                placeholder="tunde@brand.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="nano-field__input w-full px-3 py-2.5 bg-[#1f1b1c] border-2 border-[#2e2526] focus:border-white focus:outline-none text-sm text-white placeholder:text-[#a9a4a0]/60"
                              />
                            </div>
                          </div>
                        </div>

                        <div className={`grid grid-cols-1 ${showBudgetField ? "sm:grid-cols-2" : ""} gap-4`}>
                          <div className="nano-field">
                            <label className="nano-field__label block mb-2 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] text-[#a9a4a0]">
                              Brand / Organization
                            </label>
                            <div className="nano-field__box">
                              <input
                                type="text"
                                placeholder="Company or Handle"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                className="nano-field__input w-full px-3 py-2.5 bg-[#1f1b1c] border-2 border-[#2e2526] focus:border-white focus:outline-none text-sm text-white placeholder:text-[#a9a4a0]/60"
                              />
                            </div>
                          </div>

                          {showBudgetField && (
                            <div className="nano-field">
                              <label className="nano-field__label block mb-2 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] text-[#a9a4a0]">
                                Target Budget
                              </label>
                              <div className="nano-field__box">
                                <BudgetDropdown
                                  value={formData.budget}
                                  onChange={(val) => setFormData({ ...formData, budget: val })}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="nano-field">
                          <label className="nano-field__label block mb-2 font-['VCR_OSD_Mono',ui-monospace,monospace] text-xs uppercase tracking-[0.08em] text-[#a9a4a0]">
                            Message / Campaign Scope
                          </label>
                          <div className="nano-field__box">
                            <textarea
                              required
                              rows={4}
                              placeholder="Tell us what you want to achieve or what kind of creator wave you need..."
                              value={formData.message}
                              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                              className="nano-field__input w-full px-3 py-2.5 bg-[#1f1b1c] border-2 border-[#2e2526] focus:border-white focus:outline-none text-sm text-white placeholder:text-[#a9a4a0]/60 resize-none"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="nano-btn nano-btn--primary nano-btn--lg w-full"
                        >
                          <span>Transmit Message</span>
                          <Send className="w-4 h-4 ml-2" />
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenCampaign={() => setCampaignModalOpen(true)} />

      {/* Campaign Launcher Modal */}
      <CampaignModal
        isOpen={campaignModalOpen}
        onClose={() => setCampaignModalOpen(false)}
      />
    </main>
  );
}
