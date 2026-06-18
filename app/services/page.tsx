import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services | Richmond",
  description:
    "From post-renovation deep cleans to ongoing warehouse maintenance — we handle it all with precision and care.",
}

const services = [
  {
    num: "01",
    name: "Pre-Occupancy Clean",
    description:
      "The most thorough clean we offer — designed for post-renovation and move-in ready preparation. We go surface to surface, top to bottom, so your space is spotless before tenants or clients arrive.",
    includes: [
      "Deep scrub of all floors",
      "Wipe down of walls, baseboards & windowsills",
      "Interior window cleaning",
      "Restroom deep clean",
      "Dust vents, fixtures & overhead surfaces",
      "Debris removal from construction",
    ],
  },
  {
    num: "02",
    name: "Warehouse Cleaning",
    description:
      "Industrial-grade cleaning built for large commercial and warehouse spaces. We handle the entire footprint — floors, offices, common areas, and everything in between.",
    includes: [
      "Sweeping & mopping all floor surfaces",
      "Office suite cleaning",
      "Break room & common area service",
      "Trash removal throughout",
      "High dusting — racking, beams, vents",
      "Restroom sanitation",
    ],
  },
  {
    num: "03",
    name: "Tech & Data Center Cleaning",
    description:
      "Specialized cleaning for server rooms, data centers, and tech facilities. We use ESD-safe equipment and follow strict protocols to protect your critical infrastructure.",
    includes: [
      "ESD-safe vacuuming & dusting",
      "Raised floor cleaning & maintenance",
      "Server rack exterior cleaning",
      "Cable management area cleaning",
      "Air filtration system maintenance",
      "Anti-static surface treatment",
    ],
  },
  {
    num: "04",
    name: "Luxury Home Cleaning",
    description:
      "White-glove cleaning for high-end residences, estates, and luxury properties. We understand the care required for fine finishes — marble, hardwood, custom millwork, and designer fixtures. Discreet, detail-oriented service for homeowners who expect the best.",
    includes: [
      "Marble, granite & natural stone care",
      "Hardwood floor cleaning & restoration",
      "Custom cabinetry & millwork detailing",
      "High-end appliance cleaning",
      "Chandeliers & specialty lighting",
      "Wine cellar & home theater cleaning",
      "Move-in/move-out for luxury properties",
    ],
  },
  {
    num: "05",
    name: "Junk Removal",
    description:
      "Add-on junk and debris removal for post-construction sites or tenant turnovers. We haul it out so you don't have to coordinate a separate crew.",
    includes: [
      "Construction debris & scrap removal",
      "Furniture & equipment haul-out",
      "Full or partial load options",
      "Can be bundled with any cleaning service",
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 md:px-12 py-12 md:py-16 border-b border-border">
        <p className="text-[0.62rem] tracking-[0.32em] uppercase text-primary mb-3">Our Services</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight max-w-[600px] text-balance">
          Everything your
          <br />
          <em className="italic text-primary-light">property needs.</em>
        </h1>
        <p className="text-sm text-muted-foreground max-w-[480px] leading-relaxed mt-4">
          From post-renovation deep cleans to ongoing warehouse maintenance — we handle it all with precision and care.
        </p>
      </section>

      {/* Services List */}
      <section className="px-5 md:px-12 py-12 md:py-14">
        {services.map((service, index) => (
          <div
            key={service.num}
            className={`grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12 py-12 ${index !== 0 ? "border-t border-border-subtle" : ""} ${index === 0 ? "pt-0" : ""} ${index === services.length - 1 ? "pb-0" : ""}`}
          >
            <div>
              <div className="font-serif text-5xl md:text-6xl text-primary/20 leading-none">{service.num}</div>
              <h3 className="font-serif text-2xl font-light mt-2 text-foreground">{service.name}</h3>
            </div>
            <div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{service.description}</p>
              <ul className="list-none">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="text-[0.8rem] text-muted-foreground py-1.5 border-b border-border-subtle flex items-center gap-3"
                  >
                    <span className="w-[18px] h-px bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-block mt-5 text-[0.7rem] tracking-[0.2em] uppercase text-primary border border-primary/30 px-4 py-1.5 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <div className="px-5 md:px-12 py-14 bg-background-secondary text-center">
        <h3 className="font-serif text-2xl md:text-3xl font-light mb-3">Not sure what you need?</h3>
        <p className="text-sm text-muted-foreground mb-7">
          Reach out and we&apos;ll put together a custom quote for your property.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-primary text-primary-foreground px-10 py-3.5 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-primary-light"
        >
          Get a Free Quote
        </Link>
      </div>
    </>
  )
}
