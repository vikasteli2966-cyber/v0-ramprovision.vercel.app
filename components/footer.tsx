import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground px-6 py-10 text-center text-white/70">
      <div className="font-serif text-2xl text-turmeric">
        <span className="mr-2">&#127807;</span>
        Shree Ram Provision
      </div>
      <p className="mt-3 text-sm leading-loose">
        <span>&#128205;</span> Shop no. 14, Ashray Platina, Behind Aarya Villa, New Ranip, Ahmedabad, Gujarat
        <span className="mx-2">|</span>
        <span>&#128222;</span>{" "}
        <Link href="tel:+916375977996" className="text-whatsapp hover:underline">
          +91 6375977996
        </Link>
        <span className="mx-2">|</span>
        <span>&#128172;</span>{" "}
        <Link href="https://wa.me/916375977996" target="_blank" rel="noopener noreferrer" className="text-whatsapp hover:underline">
          WhatsApp Us
        </Link>
      </p>
      <p className="mt-3 text-xs opacity-50">
        &copy; 2026 Shree Ram Provision. All rights reserved.
      </p>
    </footer>
  )
}
