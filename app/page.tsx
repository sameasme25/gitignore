import Link from "next/link"

const services = [
  {
    num: "01",
    name: "Pre-Occupancy Clean",
    desc: "Post-renovation and move-in ready cleaning for commercial properties. Deep detail work from floor to ceiling.",
  },
  {
    num: "02",
    name: "Warehouse Cleaning",
    desc: "Industrial-grade cleaning for warehouse and flex spaces. Floors, high surfaces, offices, and common areas.",
  },
  {
    num: "03",
    name: "Tech & Data Center",
    desc: "Specialized cleaning for server rooms and data centers. ESD-safe equipment and strict protocols.",
  },
  {
    num: "04",
    name: "Luxury Home Cleaning",
    desc: "White-glove service for high-end residences and estates. Discreet, detail-oriented care for fine finishes.",
  },
  {
    num: "05",
    name: "Junk Removal",
    desc: "Add-on debris and junk removal for post-construction or tenant turnover sites. Fast and affordable.",
  },
]

const stats = [
  { value: "100%", label: "Satisfaction Guarantee" },
  { value: "24hr", label: "Response Time" },
  { value: "ATX", label: "Based in Austin, TX" },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="px-5 md:px-12 py-16 md:py-20 text-center">
        <p className="text-[0.62rem] tracking-[0.32em] uppercase text-primary mb-5">
          Commercial Cleaning — Austin, TX
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[6rem] font-light leading-[1.06] mb-5 text-balance">
          Your space,
          <br />
          <em className="italic text-primary-light">immaculate.</em>
        </h1>
        <p className="text-sm text-muted-foreground max-w-[400px] mx-auto mb-9 leading-relaxed">
          Professional commercial and warehouse cleaning for businesses that demand precision. Move-in ready. Every
          time.
        </p>
        <div className="flex gap-5 justify-center flex-wrap">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground px-10 py-3.5 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-primary-light"
          >
            Request a Quote
          </Link>
          <Link
            href="/services"
            className="text-muted-foreground text-[0.75rem] tracking-[0.15em] uppercase underline underline-offset-4 py-3.5"
          >
            View Services
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-border">
        {services.map((service) => (
          <div key={service.num} className="bg-background p-9 transition-colors hover:bg-background-secondary">
            <div className="font-serif text-4xl text-primary/20 mb-4">{service.num}</div>
            <div className="text-[0.78rem] tracking-[0.12em] uppercase font-normal text-foreground mb-2.5">
              {service.name}
            </div>
            <p className="text-[0.82rem] text-muted-foreground leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="flex flex-col md:flex-row border-t border-b border-border">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex-1 py-10 px-4 text-center ${index !== stats.length - 1 ? "border-b md:border-b-0 md:border-r border-border" : ""}`}
          >
            <div className="font-serif text-5xl font-light text-primary leading-none mb-1.5">{stat.value}</div>
            <div className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="px-5 md:px-12 py-16 md:py-18 text-center">
        <p className="font-serif text-2xl md:text-3xl lg:text-4xl italic font-light leading-snug max-w-[600px] mx-auto mb-9">
          Ready to make your space <span className="text-primary-light">move-in ready?</span> Let&apos;s talk.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-primary text-primary-foreground px-10 py-3.5 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-primary-light"
        >
          Get a Free Quote
        </Link>
      </section>
    </>
  )
}
