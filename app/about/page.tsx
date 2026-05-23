import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f4] py-16 text-[#172912]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
            Our Story
          </span>
          <h1 className="text-4xl md:text-5xl font-black heading-font text-[#122410]">
            About Amudham Ayush & Research Center
          </h1>
          <p className="text-base md:text-lg text-[#736a56] max-w-3xl mx-auto leading-relaxed">
            We are a community-rooted, research-backed Ayurvedic healthcare facility serving Vellore with classical Indian healing traditions and compassionate practitioner care.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#c79a3f]/10 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-[#faf6eb] flex items-center justify-center text-2xl">🌱</div>
            <h2 className="text-xl font-bold text-[#122410] font-serif">Our Mission</h2>
            <p className="text-sm text-[#736a56] leading-relaxed">
              To bring authentic Ayurvedic and AYUSH care to modern families through gentle detox, targeted herbal therapies, and permanent wellness support.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#c79a3f]/10 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-[#faf6eb] flex items-center justify-center text-2xl">🔬</div>
            <h2 className="text-xl font-bold text-[#122410] font-serif">Our Approach</h2>
            <p className="text-sm text-[#736a56] leading-relaxed">
              We focus on diagnosing the root cause of illnesses rather than masking symptoms, providing customized diet plans and classical treatments.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#c79a3f]/10 space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-[#faf6eb] flex items-center justify-center text-2xl">🤝</div>
            <h2 className="text-xl font-bold text-[#122410] font-serif">Co-operative Care</h2>
            <p className="text-sm text-[#736a56] leading-relaxed">
              Operated as a co-operative center, ensuring ethical medical practices, clinical rigour, and affordable, high-quality healthcare for everyone.
            </p>
          </div>
        </div>

        {/* Doctors Section */}
        <div className="mt-20 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
            Expert Practitioners
          </span>
          <h2 className="text-3xl font-bold heading-font text-[#122410]">Our Expert Doctors</h2>
          <p className="text-sm text-[#736a56] max-w-2xl mx-auto">
            Our qualified and experienced AYUSH physicians are dedicated to diagnosing the root causes of disease and guiding your family toward lifelong health.
          </p>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto pt-6">
            <div className="bg-white rounded-3xl p-8 border border-[#c79a3f]/10 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl text-primary font-serif font-semibold">DK</div>
              <div>
                <h3 className="text-xl font-bold text-[#122410] font-serif">Dr. S. Karthika</h3>
                <p className="text-xs uppercase tracking-wider text-[#b08b40] font-semibold mt-1">BAMS</p>
                <p className="text-xs text-[#736a56] mt-2">Expert in classical Ayurvedic medicine, women&apos;s health, hormonal balance, and lifestyle modification therapy.</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-[#c79a3f]/10 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl text-primary font-serif font-semibold">DJ</div>
              <div>
                <h3 className="text-xl font-bold text-[#122410] font-serif">Dr. K. Jaimurugaraj</h3>
                <p className="text-xs uppercase tracking-wider text-[#b08b40] font-semibold mt-1">BAMS, MSc (Psy)</p>
                <p className="text-xs text-[#736a56] mt-2">Specialises in holistic mind-body rejuvenation, panchakarma therapy, stress counselling, and nervous system disorders.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2 items-center">
          <div className="rounded-[32px] overflow-hidden border border-[#c79a3f]/15 shadow-md relative aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80"
              alt="Ayurvedic herbs and essential oils"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center rounded-[32px] bg-gradient-to-br from-[#1d331a] to-[#122410] p-10 text-white shadow-xl space-y-6">
            <span className="text-[#c79a3f] font-bold text-xs uppercase tracking-widest">A Patient&apos;s Words</span>
            <blockquote className="text-lg md:text-xl font-serif leading-relaxed italic text-[#dfd7c5]">
              “I came with severe back pain and joint problems. The doctor explained the root cause and gave a proper diet plan along with Ayurvedic medicines. I felt significant improvement within weeks.”
            </blockquote>
            <div>
              <p className="font-bold text-white">— Lakshmi, Vellore</p>
              <p className="text-xs text-[#ebd7b0]">Satisfied Patient</p>
            </div>
            <Link href="/booking" className="inline-flex w-fit rounded-full bg-[#c79a3f] px-6 py-3 text-[#122410] font-bold text-sm shadow hover:bg-[#d5ad4d] hover:-translate-y-0.5 transition-all">
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
