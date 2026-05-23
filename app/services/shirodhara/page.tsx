import Image from 'next/image'
import Link from 'next/link'

const benefits = [
  {
    icon: '🧠',
    title: 'Deep Stress Relief',
    desc: 'The continuous flow of warm oil activates the parasympathetic nervous system, melting away anxiety and chronic mental tension.',
  },
  {
    icon: '😴',
    title: 'Cures Insomnia',
    desc: 'Regulates sleep hormones naturally — patients experience profound, uninterrupted sleep from the very first session.',
  },
  {
    icon: '🔮',
    title: 'Mental Clarity',
    desc: 'Stimulates the Ajna (third eye) marma point, sharpening focus, memory, and cognitive performance.',
  },
  {
    icon: '🫀',
    title: 'Lowers Blood Pressure',
    desc: 'Clinically observed to normalise BP levels through deep relaxation and nervous system regulation.',
  },
  {
    icon: '🌿',
    title: 'Scalp & Hair Nourishment',
    desc: 'Medicated herbal oils deeply nourish the scalp, combating hair fall, dandruff, and premature greying.',
  },
  {
    icon: '⚡',
    title: 'Migraine & Headache Relief',
    desc: 'Particularly effective for chronic migraines, cluster headaches, and tension-type headaches.',
  },
]

const steps = [
  { step: '01', title: 'Consultation', desc: 'Our BAMS doctor assesses your prakriti (body constitution) and current health state to choose the right medicated oil.' },
  { step: '02', title: 'Preparation', desc: 'You lie comfortably on the therapy table. A gentle head and neck massage prepares your muscles and opens energy channels.' },
  { step: '03', title: 'Shirodhara Stream', desc: 'Warm herbal oil is poured in a steady, rhythmic stream over the forehead for 30–45 minutes. Most patients drift into a meditative state.' },
  { step: '04', title: 'Rest & Recovery', desc: 'After therapy, rest for 15 minutes. The oil is gently removed. You leave feeling lighter, calmer, and deeply refreshed.' },
]

const faqs = [
  { q: 'How many sessions do I need?', a: 'Most conditions require a 7–14 day course for lasting results. Stress and insomnia often show improvement within 3 sessions.' },
  { q: 'Is Shirodhara safe for everyone?', a: 'It is generally safe. Our doctors assess contraindications like fever, severe scalp infections, or recent head injuries before treatment.' },
  { q: 'What oil is used?', a: 'Depending on your constitution and condition — Ksheerabala Tailam, Brahmi Tailam, or a custom compounded herbal oil is selected.' },
  { q: 'Can I drive after the therapy?', a: 'We recommend arranging transport, as many patients feel deeply relaxed and drowsy post-therapy — a sign the treatment is working.' },
]

export default function ShirodharaPage() {
  const whatsapp = `https://wa.me/919789563635?text=${encodeURIComponent('Hello, I would like to book a Shirodhara therapy session at Amudham Ayurvedic Clinic, Velapadi.')}`

  return (
    <main className="min-h-screen bg-[#fbf9f4] text-[#172912]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1d331a] via-[#122410] to-[#0d1c0c] text-white py-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(199,147,66,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.06),transparent_45%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#c79a3f]/20 border border-[#c79a3f]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#ebd7b0]">
              ✨ Classical Panchakarma Therapy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black heading-font leading-tight text-white">
              Shirodhara —<br/>
              <span className="text-[#c79a3f]">The Oil Stream</span><br/>
              Therapy
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-[#dfd7c5] max-w-xl">
              One of Ayurveda&apos;s most revered therapies. A warm, continuous stream of medicated herbal oil flows gently over the forehead, calming the nervous system, curing insomnia, and restoring mental clarity from root to crown.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href={whatsapp} target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold bg-[#c79a3f] text-[#122410] shadow-lg hover:bg-[#d5ad4d] hover:-translate-y-0.5 transition-all text-sm">
                💬 Book via WhatsApp
              </a>
              <Link href="/booking"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold border border-[#c79a3f]/50 text-[#ebd7b0] hover:bg-white/5 hover:text-white transition-all text-sm">
                Book Appointment
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-[#ebd7b0]">
              <div className="flex items-center gap-2"><span className="text-[#c79a3f]">✓</span> 30–45 min session</div>
              <div className="flex items-center gap-2"><span className="text-[#c79a3f]">✓</span> Doctor supervised</div>
              <div className="flex items-center gap-2"><span className="text-[#c79a3f]">✓</span> Medicated herbal oils</div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-2xl">
            <div className="overflow-hidden rounded-[24px] relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
                alt="Shirodhara — Ayurvedic oil stream therapy at Amudham"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Is Shirodhara */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block">
              Ancient Wisdom
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410] leading-tight">
              What is Shirodhara?
            </h2>
            <p className="text-[#5c5545] leading-relaxed text-base md:text-lg">
              <strong className="text-[#122410]">Shiro</strong> means head, <strong className="text-[#122410]">dhara</strong> means flow. This classical Ayurvedic therapy involves pouring a steady, rhythmic stream of warm medicated oil directly onto the <em>Ajna marma</em> — the vital energy point on the forehead between the eyebrows.
            </p>
            <p className="text-[#5c5545] leading-relaxed">
              Documented in classical Ayurvedic texts including <em>Ashtanga Hridayam</em> and <em>Charaka Samhita</em>, Shirodhara is prescribed for Vata and Pitta aggravation — disorders of the mind, nervous system, and sleep. At Amudham, it is performed by trained therapists under direct supervision of our BAMS physicians.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: 'Session Duration', value: '30–45 Min' },
                { label: 'Recommended Course', value: '7–14 Days' },
                { label: 'Oil Type', value: 'Personalised' },
                { label: 'Results', value: 'From Day 3' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-[#faf7f0] border border-[#c79a3f]/15 p-4 space-y-1">
                  <p className="text-xs text-[#736a56] uppercase tracking-wider">{stat.label}</p>
                  <p className="font-bold text-[#122410] text-lg font-serif">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] bg-gradient-to-br from-[#1d331a] to-[#122410] p-10 text-white space-y-6 shadow-xl">
            <span className="text-[#c79a3f] font-bold text-xs uppercase tracking-widest">Conditions Treated</span>
            <h3 className="text-2xl font-bold font-serif text-white">When is Shirodhara prescribed?</h3>
            <ul className="space-y-3">
              {[
                'Chronic insomnia & disturbed sleep',
                'Anxiety, depression & mental fatigue',
                'Migraine & tension headaches',
                'High blood pressure & palpitations',
                'Hair fall, premature greying & scalp issues',
                'Tinnitus (ringing in ears)',
                'Post-Covid neurological symptoms',
                'Burnout & chronic stress',
              ].map((cond) => (
                <li key={cond} className="flex items-start gap-3 text-sm text-[#dfd7c5]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c79a3f]/30 text-[#c79a3f] text-xs">✓</span>
                  {cond}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#faf6eb] border-y border-[#c79a3f]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-white px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Proven Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410]">
              Why Patients Choose Shirodhara
            </h2>
            <p className="text-[#736a56]">
              Every benefit is grounded in classical Ayurvedic science and observed clinically at our center over thousands of patient sessions.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title}
                className="group rounded-3xl bg-white p-7 border border-[#c79a3f]/10 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 space-y-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#faf6eb] text-3xl group-hover:scale-110 transition-transform">
                  {b.icon}
                </span>
                <h3 className="font-bold text-[#122410] font-serif text-lg">{b.title}</h3>
                <p className="text-sm text-[#736a56] leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block">
              The Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410]">
              Your Shirodhara Journey
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="relative rounded-3xl bg-[#faf7f0] border border-[#c79a3f]/15 p-7 space-y-4">
                <span className="text-5xl font-black text-[#c79a3f]/20 font-serif leading-none">{s.step}</span>
                <h3 className="font-bold text-[#122410] font-serif text-lg -mt-2">{s.title}</h3>
                <p className="text-sm text-[#736a56] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#faf6eb] border-y border-[#c79a3f]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-white px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410]">
              Common Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-white border border-[#c79a3f]/10 p-6 shadow-sm space-y-2">
                <p className="font-bold text-[#122410] font-serif">{faq.q}</p>
                <p className="text-sm text-[#736a56] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1d331a] via-[#122410] to-[#0d1c0c] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c79a3f]">Book Today</span>
          <h2 className="text-3xl md:text-4xl font-bold heading-font text-white">
            Experience Shirodhara at Amudham
          </h2>
          <p className="text-[#dfd7c5] max-w-2xl mx-auto leading-relaxed">
            Our BAMS doctors will assess your condition and design a personalised Shirodhara course tailored to your needs.
            Visit us at <strong className="text-[#ebd7b0]">No. 53, Marakadai Kandappan St, Velapadi, Vellore</strong>.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <a href={whatsapp} target="_blank" rel="noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold bg-[#c79a3f] text-[#122410] shadow-lg hover:bg-[#d5ad4d] hover:-translate-y-0.5 transition-all text-sm cta-pulse">
              💬 WhatsApp to Book
            </a>
            <Link href="/booking"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold border border-[#c79a3f]/50 text-[#ebd7b0] hover:bg-white/5 transition-all text-sm">
              Online Booking
            </Link>
            <a href="tel:+919789563635"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold border border-white/20 text-white hover:bg-white/5 transition-all text-sm">
              📞 Call Clinic
            </a>
          </div>
          <p className="text-[#ebd7b0]/60 text-xs pt-2">
            Dr. S. Karthika BAMS &nbsp;·&nbsp; Dr. K. Jaimurugaraj BAMS, MSc (Psy)<br/>
            Open 7 Days — 9:00 AM to 9:00 PM
          </p>
        </div>
      </section>

    </main>
  )
}
