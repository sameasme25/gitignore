import Link from "next/link"

export function Footer() {
  return (
    <footer className="px-5 md:px-12 py-7 border-t border-border flex flex-col md:flex-row justify-between items-center gap-3">
      <Link href="/" className="font-serif text-lg text-primary tracking-wider">
        Richmond
      </Link>
      <div className="text-[0.7rem] text-muted-foreground text-center md:text-right leading-relaxed">
        Commercial Cleaning Services
        <br />
        Austin, Texas · 914-893-9794
      </div>
    </footer>
  )
}
