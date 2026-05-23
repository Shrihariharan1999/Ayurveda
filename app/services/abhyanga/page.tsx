import Image from 'next/image'
import Link from 'next/link'

export default function AbhyangaPage() {
  const whatsapp = `https://wa.me/919789563635?text=${encodeURIComponent('Hello, I would like to book an Abhyanga massage.')}`

  return (
    <main className="min-h-screen bg-green-50 py-12">
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-lg shadow p-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/2 flex items-center justify-center">
            <Image src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80" alt="Abhyanga massage" width={360} height={240} className="rounded-3xl object-cover" />
          </div>
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold text-green-900 mb-4 heading-font">Abhyanga Massage</h1>
            <p className="text-gray-700 mb-4">A deeply relaxing herbal oil massage that nourishes tissues, enhances circulation, and calms the nervous system. Our therapists use warm medicated oils chosen for your constitution and current imbalance.</p>
            <ul className="list-disc pl-5 text-gray-700 mb-4">
              <li>Warm herbal oils with individualized blends</li>
              <li>Improves sleep, circulation, and joint mobility</li>
              <li>Suitable for stress, fatigue, and preventive care</li>
            </ul>
            <div className="flex gap-3">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="bg-green-700 text-white px-4 py-2 rounded">Message on WhatsApp</a>
              <Link href="/booking" className="border border-green-700 text-green-700 px-4 py-2 rounded">Book Now</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
