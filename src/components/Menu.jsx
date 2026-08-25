const ITEMS = [
  {
    name: 'Espresso',
    desc: 'A concentrated shot with a rich, velvety crema.',
    price: '$3.50',
  },
  {
    name: 'Cappuccino',
    desc: 'Equal parts espresso, steamed milk and airy foam.',
    price: '$4.50',
  },
  {
    name: 'Cold Brew',
    desc: 'Steeped for 18 hours for a smooth, low-acid finish.',
    price: '$4.75',
  },
  {
    name: 'Caramel Latte',
    desc: 'Espresso, steamed milk and house-made caramel.',
    price: '$5.25',
  },
  {
    name: 'Butter Croissant',
    desc: 'Laminated daily, flaky outside and soft within.',
    price: '$3.75',
  },
  {
    name: 'Chocolate Cake',
    desc: 'Dense dark-chocolate cake with a silky ganache.',
    price: '$5.50',
  },
]

export default function Menu() {
  return (
    <section id="menu" className="bg-espresso py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-ember">
            The Counter
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl">
            A short menu, done properly.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <div
              key={item.name}
              className="group relative overflow-hidden rounded-2xl border border-cream/10 bg-espresso-light p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/40 hover:shadow-2xl hover:shadow-black/40"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-ember/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative flex items-start justify-between gap-4">
                <h3 className="font-display text-xl text-cream">{item.name}</h3>
                <span className="whitespace-nowrap font-body text-sm font-semibold text-ember-light">
                  {item.price}
                </span>
              </div>
              <p className="relative mt-3 font-body text-sm leading-relaxed text-cream/60">
                {item.desc}
              </p>
              <div className="relative mt-5 h-px w-10 bg-ember/50 transition-all duration-300 group-hover:w-16" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
