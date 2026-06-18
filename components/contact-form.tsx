"use client"

import { useState } from "react"

const serviceOptions = [
  "Pre-Occupancy / Move-In Clean",
  "Warehouse Cleaning",
  "Tech & Data Center Cleaning",
  "Luxury Home Cleaning",
  "Junk Removal",
  "Other / Not Sure",
]

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    propertySize: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          company: formData.propertySize,
          service: formData.service,
          message: formData.message,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

      setSubmitted(true)
    } catch {
      setError("Something went wrong. Please try again or email us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="font-serif text-2xl text-foreground mb-3">Thank you!</div>
        <p className="text-sm text-muted-foreground">
          We&apos;ve received your request and will get back to you within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" suppressHydrationWarning>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">
            First Name
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Chris"
            required
            className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary placeholder:text-muted-foreground/50"
          />
        </div>
        <div>
          <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Smith"
            required
            className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      <div>
        <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@company.com"
          required
          className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary placeholder:text-muted-foreground/50"
        />
      </div>

      <div>
        <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="(512) 000-0000"
          className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary placeholder:text-muted-foreground/50"
        />
      </div>

      <div>
        <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">
          Service Needed
        </label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary appearance-none cursor-pointer"
        >
          <option value="" className="bg-background-secondary text-foreground">
            Select a service...
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option} className="bg-background-secondary text-foreground">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">
          Property Size (SF)
        </label>
        <input
          type="text"
          name="propertySize"
          value={formData.propertySize}
          onChange={handleChange}
          placeholder="e.g. 4,900 SF"
          className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary placeholder:text-muted-foreground/50"
        />
      </div>

      <div>
        <label className="block text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mb-2">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your property and any special requirements..."
          rows={4}
          className="w-full bg-input border border-input-border text-foreground px-4 py-3 text-sm font-light outline-none transition-colors focus:border-primary resize-y min-h-[110px] placeholder:text-muted-foreground/50"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm text-center">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-primary-foreground px-10 py-3.5 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Sending..." : "Send Request"}
      </button>
    </form>
  )
}
