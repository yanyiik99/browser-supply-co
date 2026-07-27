"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerItem, EASE_OUT } from "@/lib/animations";
import { templates } from "@/data/templates";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    template: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace with your actual form submission logic
      console.log("Form submitted:", formData);
      // You can send this to your backend API here
      alert("Thank you for your message! We'll get back to you soon.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        template: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Badge */}
      <motion.div variants={staggerItem} transition={{ duration: 0.6, ease: EASE_OUT }}>
        <span className="inline-block px-3 py-1.5 text-xs font-bold tracking-widest uppercase text-blue-300 bg-blue-900/40 border border-blue-500/30 rounded-lg backdrop-blur-sm">I WANT TO TALK TO SOMEONE</span>
      </motion.div>

      {/* Heading */}
      <motion.div variants={staggerItem} transition={{ duration: 0.6, ease: EASE_OUT }}>
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl">
          Still unsure?
          <br />
          Send me a message.
        </h2>
      </motion.div>

      {/* Form */}
      <motion.form variants={staggerItem} transition={{ duration: 0.6, ease: EASE_OUT }} onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 space-y-6">
        {/* Name Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-white/80">First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Bruce"
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors duration-200"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-white/80">Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Wayne"
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors duration-200"
            />
          </div>
        </div>

        {/* Email and Template Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-white/80">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="bruce@wayneenterprise.com"
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors duration-200"
            />
          </div>

          {/* Template Dropdown */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-white/80">Which template are you using? *</label>
            <select
              name="template"
              value={formData.template}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors duration-200 appearance-none cursor-pointer"
            >
              <option value="">Select...</option>
              {templates.map((tpl) => (
                <option key={tpl.id} value={tpl.id}>
                  {tpl.tagline}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message Textarea */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-white/80">Provide a detailed explanation of your problem/question *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Gotham needs me..."
            required
            rows={6}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors duration-200 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={isSubmitting} className="w-full px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 mt-8">
          {isSubmitting ? "Sending..." : "Submit"}
        </button>
      </motion.form>
    </div>
  );
}
