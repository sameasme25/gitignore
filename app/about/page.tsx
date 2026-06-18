import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Richmond",
  description:
    "Richmond is an Austin-based commercial cleaning company focused on delivering exceptional results for property managers, landlords, and business owners across Central Texas.",
}

const values = [
  {
    title: "Reliability",
    text: "We show up on time, every time. Your schedule matters — we work around it, not the other way around.",
  },
  {
    title: "Precision",
    text: "Every job is treated as if it's our most important one. We don't cut corners — we clean them.",
  },
  {
    title: "Transparency",
    text: "Clear pricing, honest timelines, and no surprises. You'll always know exactly what you're getting.",
  },
]

const details = [
  { label: "Location", value: "Austin, Texas" },
  { label: "Service Area", value: "Central TX" },
  { label: "Speciality", value: "Commercial & Warehouse" },
  { label: "Phone", value: "914-893-9794" },
  { label: "Email", value: "amveraresearch@gmail.com" },
  { label: "Guarantee", value: "100% Satisfaction" },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center border-b border-border">
        <div>
          <p className="text-[0.62rem] tracking-[0.32em] uppercase text-primary mb-3">About Us</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            Built on
            <br />
            <em className="italic text-primary-light">
              precision
              <br />& trust.
            </em>
          </h1>
        </div>
        <div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Richmond is an Austin-based commercial cleaning company focused on delivering exceptional results for
            property managers, landlords, and business owners across Central Texas. We show up, we do the work, and we
            stand behind it — every time.
          </p>
        </div>
      </section>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
        {values.map((value) => (
          <div key={value.title} className="bg-background p-9">
            <div className="w-8 h-0.5 bg-primary mb-5" />
            <div className="text-[0.78rem] tracking-[0.12em] uppercase font-normal text-foreground mb-3">
              {value.title}
            </div>
            <p className="text-[0.82rem] text-muted-foreground leading-relaxed">{value.text}</p>
          </div>
        ))}
      </div>

      {/* Story */}
      <section className="px-5 md:px-12 py-12 md:py-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 border-t border-border">
        <div>
          <p className="text-[0.62rem] tracking-[0.32em] uppercase text-primary mb-3">Our Story</p>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light leading-snug mb-6">
            A local company
            <br />
            that takes pride in the work.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            We started Richmond to fill a gap in the Austin commercial cleaning market — companies that are
            responsive, detail-oriented, and actually care about the result. We&apos;re not a franchise, and we&apos;re
            not a call center. We&apos;re a small, focused team that treats every property like it&apos;s our own.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            From single-room offices to 5,000 SF warehouses, we&apos;ve built a reputation on doing what we say
            we&apos;ll do — and doing it well.
          </p>
          <Link
            href="/contact"
            className="inline-block border border-primary text-primary px-10 py-3.5 text-[0.75rem] tracking-[0.18em] uppercase transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Work With Us
          </Link>
        </div>
        <div className="bg-background-secondary p-8 self-start">
          {details.map((detail, index) => (
            <div
              key={detail.label}
              className={`flex justify-between py-3 text-[0.82rem] ${index !== details.length - 1 ? "border-b border-border-subtle" : ""}`}
            >
              <span className="text-muted-foreground">{detail.label}</span>
              <span className="text-foreground font-normal">{detail.value}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
