const stats = [
  { value: "500+", label: "Happy Customers" },
  { value: "200+", label: "Products" },
  { value: "1", label: "Year of Trust" },
  { value: "Fast", label: "WhatsApp Delivery", icon: "&#9889;" },
]

export function StatsBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 bg-saffron px-6 py-5 md:gap-16 md:px-10">
      {stats.map((stat, index) => (
        <div key={index} className="text-center text-white">
          <strong className="block text-2xl font-bold md:text-3xl">
            {stat.icon ? (
              <span>
                <span dangerouslySetInnerHTML={{ __html: stat.icon }} /> {stat.value}
              </span>
            ) : (
              stat.value
            )}
          </strong>
          <span className="text-xs opacity-90 md:text-sm">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
