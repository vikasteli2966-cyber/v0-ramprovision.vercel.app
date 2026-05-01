import Link from "next/link"
import { WhatsAppIcon } from "./whatsapp-icon"

const decorItems = [
  { emoji: "&#127806;", label: "Dal & Rice" },
  { emoji: "&#127798;", label: "Spices" },
  { emoji: "&#129379;", label: "Pure Oil" },
  { emoji: "&#127871;", label: "Snacks" },
]

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-gradient-to-br from-forest via-[#2d5a1b] to-[#1a3d0f]">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative flex min-h-[92vh] items-center px-6 py-16 md:px-10">
        <div className="max-w-xl animate-fade-up">
          <div className="mb-5 inline-block rounded-full bg-turmeric px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-foreground">
            <span className="mr-1">&#128725;</span> Ahmedabad&apos;s Trusted Store
          </div>
          
          <h1 className="font-serif text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
            Shree Ram<br />
            <span className="text-turmeric">Provision</span>
          </h1>
          
          <p className="mt-2 text-sm font-light text-white/75 md:text-base">
            Fresh &bull; Pure &bull; Affordable
          </p>
          
          <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">
            Your one-stop shop for fresh groceries, aromatic spices, pure oils, and daily essentials — delivered with love and trust.
          </p>
          
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="https://wa.me/916375977996?text=Hello!%20I%20want%20to%20order%20from%20Shree%20Ram%20Provision"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-whatsapp/40 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-whatsapp/50"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Order on WhatsApp
            </Link>
            <Link
              href="#categories"
              className="inline-flex items-center rounded-full border-2 border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              View Products
            </Link>
          </div>
        </div>
        
        {/* Floating Decor Items - Hidden on mobile */}
        <div className="absolute right-[5%] top-1/2 hidden -translate-y-1/2 grid-cols-2 gap-5 lg:grid" style={{ animationDelay: "0.3s" }}>
          {decorItems.map((item, index) => (
            <div
              key={index}
              className="animate-fade-up rounded-2xl border border-white/15 bg-white/[0.08] p-6 text-center backdrop-blur-sm transition-transform hover:scale-105"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <span className="text-4xl" dangerouslySetInnerHTML={{ __html: item.emoji }} />
              <p className="mt-2 text-xs font-medium text-white/70">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
