const categories = [
  {
    emoji: "&#127806;",
    title: "Groceries & Dal",
    description: "Toor dal, chana dal, moong dal, basmati rice, atta and all daily essentials.",
    tag: "30+ Items",
    bgClass: "bg-gradient-to-br from-orange-50 to-orange-100",
  },
  {
    emoji: "&#127798;",
    title: "Spices & Masala",
    description: "Fresh haldi, jeera, dhaniya, garam masala, and premium spice blends.",
    tag: "50+ Items",
    bgClass: "bg-gradient-to-br from-red-50 to-red-100",
  },
  {
    emoji: "&#129379;",
    title: "Oil & Ghee",
    description: "Pure groundnut oil, mustard oil, sunflower oil, and desi cow ghee.",
    tag: "20+ Items",
    bgClass: "bg-gradient-to-br from-yellow-50 to-yellow-100",
  },
  {
    emoji: "&#127871;",
    title: "Snacks & Beverages",
    description: "Namkeen, biscuits, chakli, tea, coffee and your favourite drinks.",
    tag: "100+ Items",
    bgClass: "bg-gradient-to-br from-green-50 to-green-100",
  },
]

export function Categories() {
  return (
    <section id="categories" className="px-6 py-20 md:px-10">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl text-forest md:text-4xl">Our Categories</h2>
        <p className="mt-2 text-muted-foreground">Everything your kitchen needs, all in one place</p>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-saffron" />
      </div>
      
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => (
          <div
            key={index}
            className="animate-fade-up cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:-translate-y-1.5 hover:shadow-xl"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`px-5 py-10 text-center text-5xl ${category.bgClass}`}>
              <span dangerouslySetInnerHTML={{ __html: category.emoji }} />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-foreground">{category.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
              <span className="mt-3 inline-block rounded-full border border-green-200 bg-cream px-3 py-1 text-xs font-semibold text-forest">
                {category.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
