import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact Us | Richmond",
  description:
    "Send us your property details and we'll get back to you with a quote within 24 hours. No pressure, no obligation.",
}

const contactDetails = [
  { label: "Phone", value: "914-893-9794" },
  { label: "Email", value: "amveraresearch@gmail.com" },
  { label: "Location", value: "Austin, Texas" },
  { label: "Response Time", value: "Within 24 hours" },
]

export default function ContactPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-120px)]">
      {/* Left Side */}
      <div className="px-5 md:px-12 py-12 md:py-16 md:border-r border-border">
        <p className="text-[0.62rem] tracking-[0.32em] uppercase text-primary mb-3">Get in Touch</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-4">
          Let&apos;s get your
          <br />
          space <em className="italic text-primary-light">cleaned.</em>
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-10">
          Send us your property details and we&apos;ll get back to you with a quote within 24 hours. No pressure, no
          obligation.
        </p>

        {contactDetails.map((detail) => (
          <div key={detail.label} className="mb-6">
            <div className="text-[0.62rem] tracking-[0.25em] uppercase text-primary mb-1">{detail.label}</div>
            <div className="text-sm text-foreground">{detail.value}</div>
          </div>
        ))}
      </div>

      {/* Right Side - Form */}
      <div className="px-5 md:px-12 py-12 md:py-16 bg-background-secondary border-t md:border-t-0 border-border">
        <h2 className="font-serif text-2xl md:text-3xl font-light mb-8">Request a Quote</h2>
        <ContactForm />
      </div>
    </div>
  )
}
