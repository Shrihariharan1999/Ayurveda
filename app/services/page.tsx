'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Sparkles, CheckCircle } from 'lucide-react'

const services = [
  {
    name: 'Panchakarma Detox',
    slug: 'panchakarma',
    description: 'A full cleansing therapy to remove toxins and restore natural balance.',
    details: 'A traditional Panchakarma program with personalized herbal treatments and internal cleansing.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Abhyanga Massage',
    slug: 'abhyanga',
    description: 'Nourishing herbal oil massage for improved circulation and calm.',
    details: 'Luxury full-body Abhyanga using warmed herbal oils to relax muscles and support lymphatic flow.',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Shirodhara',
    slug: 'shirodhara',
    description: 'Warm oil flow to soothe the nervous system and enhance mental clarity.',
    details: 'A gentle stream of herbal oil on the forehead to relieve stress and promote deep relaxation.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 60, damping: 14 }
  }
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f4] py-20 text-[#172912] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
            <Sparkles className="w-3.5 h-3.5 inline mr-1 text-[#c79a3f] animate-pulse" /> Our Therapies
          </span>
          <h1 className="text-4xl md:text-5xl font-black heading-font text-[#122410]">
            Ayurvedic Wellness Services
          </h1>
          <p className="text-base md:text-lg text-[#736a56] max-w-3xl mx-auto leading-relaxed">
            Choose from our signature wellness therapies designed for detox, stress relief, and natural healing. All therapies are guided by expert BAMS doctors at our Velapadi clinic.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid gap-8 md:grid-cols-3"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: "0 20px 45px rgba(18,36,16,0.06)" }}
              className="bg-white rounded-[32px] overflow-hidden border border-[#c79a3f]/10 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="relative h-64 w-full overflow-hidden">
                  <Image 
                    src={service.image} 
                    alt={service.name} 
                    fill 
                    className="object-cover hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 text-[#c79a3f] border border-[#c79a3f]/20 shadow-sm">
                    <Leaf className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <h2 className="text-2xl font-bold text-[#122410] font-serif leading-snug">{service.name}</h2>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#b08b40]">{service.description}</p>
                  <p className="text-sm text-[#736a56] leading-relaxed">{service.details}</p>
                </div>
              </div>
              
              <div className="p-8 pt-0 space-y-3">
                <Link 
                  href={`/services/${service.slug}`}
                  className="inline-flex w-full justify-center items-center gap-1.5 rounded-full border border-[#c79a3f]/40 px-5 py-3 text-[#122410] font-bold text-xs hover:bg-[#faf6eb] hover:border-[#c79a3f] transition-all duration-300"
                >
                  View Therapy Details
                </Link>
                <Link 
                  href="/booking" 
                  className="inline-flex w-full justify-center items-center gap-1.5 rounded-full bg-[#122410] px-5 py-3 text-white font-bold text-xs hover:bg-[#c79a3f] hover:text-[#122410] transition-all duration-300 shadow-sm"
                >
                  Book Appointment <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Doctor footnote */}
        <div className="mt-20 text-center text-xs text-[#8f8570] space-y-1">
          <p className="font-semibold text-[#122410]">All therapies are performed under direct supervision of our certified AYUSH practitioners:</p>
          <p>Dr. S. Karthika BAMS &nbsp;·&nbsp; Dr. K. Jaimurugaraj BAMS, MSc (Psy)</p>
          <p className="pt-2">Velapadi Branch — No. 53, Marakadai Kandappan St, Vellore</p>
        </div>
      </div>
    </main>
  )
}
