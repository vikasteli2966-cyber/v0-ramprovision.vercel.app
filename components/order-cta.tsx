import Link from "next/link"
import { WhatsAppIcon } from "./whatsapp-icon"

export function OrderCTA() {
  return (
    <section id="order" className="bg-gradient-to-br from-saffron to-deep-red px-6 py-20 text-center text-white md:px-10">
      <h2 className="font-serif text-3xl md:text-4xl">
        Ready to Order? <span>&#128725;</span>
      </h2>
      <p className="mx-auto mt-3 max-w-md text-lg opacity-90">
        Just send us a WhatsApp message and we&apos;ll take care of the rest!
      </p>
      <Link
        href="https://wa.me/916375977996?text=Hello%20Shree%20Ram%20Provision!%20I%20want%20to%20place%20an%20order."
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex animate-pulse-glow items-center gap-3 rounded-full bg-whatsapp px-11 py-4.5 text-lg font-bold text-white shadow-xl transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" />
        Chat on WhatsApp
      </Link>
    </section>
  )
}
