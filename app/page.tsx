import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { StatsBar } from "@/components/stats-bar"
import { Categories } from "@/components/categories"
import { Products } from "@/components/products"
import { WhyUs } from "@/components/why-us"
import { OrderCTA } from "@/components/order-cta"
import { Footer } from "@/components/footer"
import { CartButton } from "@/components/cart-button"
import { CartProvider } from "@/context/cart-context"

export default function Home() {
  return (
    <CartProvider>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <StatsBar />
        <Categories />
        <Products />
        <WhyUs />
        <OrderCTA />
        <Footer />
        <CartButton />
      </main>
    </CartProvider>
  )
}
