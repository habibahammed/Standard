import { Flame, Leaf, Clock3 } from 'lucide-react'

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Freshly Roasted',
    text: 'Small batches roasted in-house every week for peak flavor.',
  },
  {
    icon: Leaf,
    title: 'Locally Sourced',
    text: 'Beans, milk and pastries sourced from growers we know by name.',
  },
  {
    icon: Clock3,
    title: 'Made Daily',
    text: 'Everything on the counter is baked and brewed fresh each morning.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-ember-dark">
              Our Story
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">
              A neighborhood counter, built on patience.
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-5 font-body text-espresso/75 leading-relaxed">
            <p>
              Ember &amp; Bean opened on a quiet corner of Market Street with a
              simple idea: coffee tastes better when nobody is rushing you.
              What started as a single espresso machine and a borrowed oven
              has grown into a neighborhood counter where regulars know their
              order before they reach the till.
            </p>
            <p>
              We roast in small batches, bake before sunrise, and keep the
              room warm enough to linger in. Whether you're here for a fast
              cortado or a slow Sunday with a book, this counter was built
              for you.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-espresso/10 bg-white/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ember/30 hover:shadow-xl hover:shadow-ember/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ember/10 text-ember-dark transition-colors group-hover:bg-ember group-hover:text-cream">
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-lg text-espresso">{title}</h3>
              <p className="mt-2 font-body text-sm text-espresso/65 leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
