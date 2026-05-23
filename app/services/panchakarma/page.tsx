import Image from 'next/image'
import Link from 'next/link'

export default function PanchakarmaPage() {
  const whatsapp = `https://wa.me/919789563635?text=${encodeURIComponent('Hello, I would like to enquire about Panchakarma detox programs.')}`

  return (
    <main className="min-h-screen bg-green-50 py-12">
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-lg shadow p-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/2 flex items-center justify-center">
            <Image src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=80" alt="Panchakarma therapy" width={360} height={240} className="rounded-3xl object-cover" />
          </div>
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold text-green-900 mb-4 heading-font">Panchakarma Detox</h1>
            <p className="text-gray-700 mb-4">A deeply restorative cleansing program designed to flush toxins, calm your nervous system, and restore natural metabolic balance. This traditional Ayurvedic therapy is tailored for lasting results and renewed energy.</p>
            <div className="grid gap-3 mb-4">
              <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                <h2 className="font-semibold text-green-800 mb-2">Why Choose Panchakarma</h2>
                <p className="text-gray-700">It supports digestion, immunity, mental clarity, and hormonal balance through a gentle sequence of purifying treatments.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <h2 className="font-semibold text-green-800 mb-2">What to Expect</h2>
                <p className="text-gray-700">A 7- to 14-day program with herbal oil therapies, internal cleansing, mindful diet, and daily monitoring by our Ayurvedic specialists.</p>
              </div>
            </div>
            <ul className="list-disc pl-5 text-gray-700 mb-4 space-y-2">
              <li>Personalized consultation and dosha assessment</li>
              <li>Detoxifying herbal preparations for your constitution</li>
              <li>Guided diet, lifestyle support, and follow-up care</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="bg-green-700 text-white px-5 py-3 rounded-lg shadow-sm hover:bg-green-800 transition">Enquire on WhatsApp</a>
              <Link href="/booking" className="inline-flex items-center justify-center border border-green-700 text-green-700 px-5 py-3 rounded-lg hover:bg-green-50 transition">Book Your Session</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
