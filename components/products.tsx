"use client"

import Image from "next/image"
import { useState } from "react"
import { ShoppingCart, Plus, Minus } from "lucide-react"
import { useCart } from "@/context/cart-context"

const dalProducts = [
  { name: "Madhi Kori Toor Dal", price: 130, image: "/images/toor-dal.jpg" },
  { name: "Chana Dal", price: 90, image: "/images/chana-dal.jpg" },
  { name: "Moong Dal Chilka", price: 110, image: "/images/moong-dal-chilka.jpg" },
  { name: "Moong Mogar Dal", price: 120, image: "/images/moong-mogar-dal.jpg" },
  { name: "Massore Dal", price: 100, image: "/images/masoor-dal.jpg" },
  { name: "Madhi Toor Dal Oily", price: 140, image: "/images/toor-dal-oily.jpg" },
  { name: "Urad Dal Chilka", price: 110, image: "/images/urad-dal-chilka.jpg" },
  { name: "Urad Dal White", price: 140, image: "/images/urad-dal-white.jpg" },
]

const riceProducts = [
  { name: "Khichdi Chokha", price: 40, image: "/images/khichdi-rice.jpg" },
  { name: "Jeerasar Old", price: 50, image: "/images/jeerasar-rice.jpg" },
  { name: "Basmati 1121", price: 100, image: "/images/basmati-1121.jpg" },
  { name: "Basmati Supreme Kohinoor", price: 140, image: "/images/basmati-kohinoor.jpg" },
  { name: "Boiled Rice", price: 45, image: "/images/boiled-rice.jpg" },
]

const essentialsProducts = [
  { name: "Aata (Wheat Flour)", price: 35, image: "/images/aata.jpg" },
  { name: "Rangoli Poha", price: 60, image: "/images/poha.jpg" },
  { name: "Jwar (Sorghum)", price: 35, image: "/images/jwar.jpg" },
  { name: "Bajri (Pearl Millet)", price: 35, image: "/images/bajri.jpg" },
  { name: "Sugar", price: 45, image: "/images/sugar.jpg" },
]

interface ProductCardProps {
  product: { name: string; price: number; image: string }
  category: string
  index: number
}

function ProductCard({ product, category, index }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      category,
    })
    setQuantity(1)
  }

  const increaseQty = () => {
    if (quantity < 50) setQuantity(quantity + 1)
  }

  const decreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  return (
    <div
      className="animate-fade-up overflow-hidden rounded-2xl border border-border bg-[#FFF8F0] transition-all hover:-translate-y-1 hover:border-[#F5A623] hover:bg-white hover:shadow-lg"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform hover:scale-105"
        />
      </div>
      <div className="p-3 text-center">
        <h4 className="text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem]">{product.name}</h4>
        <p className="mt-1 text-lg font-bold text-[#1B5E20]">
          ₹{product.price}<span className="text-xs font-normal text-muted-foreground">/kg</span>
        </p>
        
        {/* Quantity Selector */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            onClick={decreaseQty}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition hover:bg-gray-300"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-12 text-center font-semibold text-sm">{quantity} kg</span>
          <button
            onClick={increaseQty}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition hover:bg-gray-300"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B5E20] py-2 text-sm font-semibold text-white transition hover:bg-[#2E7D32]"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export function Products() {
  return (
    <section id="products" className="bg-white px-6 py-20 md:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Dal Section */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="font-serif text-3xl text-[#1B5E20] md:text-4xl">Dal / Pulses</h2>
            <p className="mt-2 text-muted-foreground">Premium quality dals - Rate per KG</p>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#FF6B00]" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {dalProducts.map((product, index) => (
              <ProductCard key={product.name} product={product} category="Dal" index={index} />
            ))}
          </div>
        </div>

        {/* Rice Section */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="font-serif text-3xl text-[#1B5E20] md:text-4xl">Rice</h2>
            <p className="mt-2 text-muted-foreground">Finest quality rice - Rate per KG</p>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#FF6B00]" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {riceProducts.map((product, index) => (
              <ProductCard key={product.name} product={product} category="Rice" index={index} />
            ))}
          </div>
        </div>

        {/* Essentials Section */}
        <div>
          <div className="mb-8 text-center">
            <h2 className="font-serif text-3xl text-[#1B5E20] md:text-4xl">Essentials</h2>
            <p className="mt-2 text-muted-foreground">Daily essentials - Rate per KG</p>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#FF6B00]" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {essentialsProducts.map((product, index) => (
              <ProductCard key={product.name} product={product} category="Essentials" index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
