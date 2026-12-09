"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export function ContactSection() {
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Load reCAPTCHA script
  useEffect(() => {
    const loadRecaptcha = () => {
      if (!document.querySelector('script[src*="recaptcha"]')) {
        const script = document.createElement('script');
        script.src = `https://www.google.com/recaptcha/enterprise.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}&badge=inline`;
        script.onload = () => {
          if (window.grecaptcha?.enterprise) {
            window.grecaptcha.enterprise.ready(() => setRecaptchaLoaded(true));
          }
        };
        document.body.appendChild(script);
      } else if (window.grecaptcha?.enterprise) {
        window.grecaptcha.enterprise.ready(() => setRecaptchaLoaded(true));
      }
    };
    loadRecaptcha();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!recaptchaLoaded) {
      alert("reCAPTCHA not yet loaded. Please try again.");
      return;
    }

    setIsSending(true);

    try {
      const token = await window.grecaptcha.enterprise.execute(
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "",
        { action: "contact_form_submission" }
      );

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, captcha: token }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        console.error("Form submission error:", response.statusText);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-24 sm:py-32 border-t border-black/[0.07] dark:border-white/10 bg-theme-bg-light dark:bg-theme-bg-dark text-theme-text-light dark:text-theme-text-dark"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          {submitted ? (
            <div className="min-h-[300px]">
              <div className="text-xl">
                Thank you for your message!
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-medium font-ibmPlexMono mb-10">
                Get in touch
              </h2>
              <div className="gap-4 items-center">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-black/15 dark:border-white/20 focus:outline-none focus:border-black/40 dark:focus:border-white/50 placeholder:opacity-60"
                  required
                />
              </div>
              <div className="gap-4 items-center">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-black/15 dark:border-white/20 focus:outline-none focus:border-black/40 dark:focus:border-white/50 placeholder:opacity-60"
                  required
                />
              </div>
              <div className="gap-4 items-center">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-black/15 dark:border-white/20 focus:outline-none focus:border-black/40 dark:focus:border-white/50 placeholder:opacity-60"
                />
              </div>
              <div className="gap-4 items-center">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-black/15 dark:border-white/20 focus:outline-none focus:border-black/40 dark:focus:border-white/50 placeholder:opacity-60"
                  rows={6}
                  required
                />
              </div>
              <div id="recaptcha-container" style={{ display: "none" }}></div>
              <div className="gap-4 items-center">
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-md text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Send"}
                </button>
              </div>
            </form>
          )}
        </div>
        <Image
          alt=""
          src="/images/index/contact.svg"
          width={550}
          height={550}
          className="max-lg:hidden w-full h-auto"
        />
      </div>
    </section>
  );
}
