const reasons = [
  {
    icon: "&#9989;",
    title: "Fresh & Pure",
    description: "All products are fresh, unadulterated and sourced from trusted suppliers.",
  },
  {
    icon: "&#128176;",
    title: "Best Prices",
    description: "Competitive pricing so every family can afford quality groceries.",
  },
  {
    icon: "&#9889;",
    title: "Quick Delivery",
    description: "Order on WhatsApp and get fast home delivery in Ahmedabad.",
  },
  {
    icon: "&#128591;",
    title: "1 Year Trust",
    description: "Serving our community with honesty and dedication since day one.",
  },
]

export function WhyUs() {
  return (
    <section id="why" className="bg-forest px-6 py-20 md:px-10">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl text-white md:text-4xl">Why Choose Us?</h2>
        <p className="mt-2 text-white/70">Trusted by hundreds of families in Ahmedabad</p>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-saffron" />
      </div>
      
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason, index) => (
          <div key={index} className="text-center text-white">
            <div className="mx-auto mb-4 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white/20 bg-white/10 text-3xl">
              <span dangerouslySetInnerHTML={{ __html: reason.icon }} />
            </div>
            <h3 className="font-bold text-turmeric">{reason.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
