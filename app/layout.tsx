import type { Metadata } from 'next'
import { Poppins, Yatra_One } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins"
});

const yatraOne = Yatra_One({ 
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yatra"
});

export const metadata: Metadata = {
  title: 'Shree Ram Provision Store | Fresh Groceries in Ahmedabad',
  description: 'Your one-stop shop for fresh groceries, aromatic spices, pure oils, and daily essentials in Ahmedabad. Order on WhatsApp for fast delivery.',
  keywords: ['grocery store', 'Ahmedabad', 'spices', 'dal', 'rice', 'ghee', 'provision store'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${poppins.variable} ${yatraOne.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
