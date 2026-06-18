"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="flex justify-between items-center px-5 md:px-12 py-4 bg-background border-b border-border sticky top-0 z-50">
      <Link href="/" className="font-serif text-xl tracking-wider text-foreground">
        Richmond
      </Link>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex list-none gap-0">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "text-muted-foreground text-[0.7rem] tracking-[0.18em] uppercase px-4 py-1.5 transition-colors hover:text-primary",
                pathname === link.href && "text-primary"
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <Link
        href="/contact"
        className="hidden md:block border border-primary text-primary px-5 py-2 text-[0.7rem] tracking-[0.15em] uppercase transition-all hover:bg-primary hover:text-primary-foreground"
      >
        Get a Quote
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-foreground p-2"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-5 py-3 text-muted-foreground text-sm tracking-[0.15em] uppercase transition-colors hover:text-primary",
                    pathname === link.href && "text-primary"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="px-5 pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center border border-primary text-primary px-5 py-3 text-sm tracking-[0.15em] uppercase transition-all hover:bg-primary hover:text-primary-foreground"
              >
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
