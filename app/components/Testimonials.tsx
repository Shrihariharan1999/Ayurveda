'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const items = [
  { 
    name: 'Lakshmi', 
    location: 'Vellore',
    text: 'I came with severe back pain and joint problems. The doctor explained the root cause and gave a proper diet plan along with Ayurvedic medicines. I felt significant improvement within weeks.',
    condition: 'Back Pain & Spine Issues'
  },
  { 
    name: 'Murugan', 
    location: 'Vellore',
    text: 'My wife had irregular periods for years. After Ayurvedic treatment here, her cycles normalized within 3 months. Very knowledgeable doctors who take time to explain everything.',
    condition: "Irregular Periods & Women's Health"
  },
  { 
    name: 'Anitha', 
    location: 'Vellore',
    text: 'Kidney stone treatment without surgery — completely dissolved with their Ayurvedic medicines and diet plan. The clinic is clean and the staff is very caring.',
    condition: 'Kidney Stones & Digestive Health'
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 6000)
    return () => clearInterval(id)
  }, [])

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)
  const next = () => setIndex((i) => (i + 1) % items.length)

  return (
    <div className="relative max-w-5xl mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((it, i) => {
          const isActive = i === index
          return (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(18,36,16,0.06)" }}
              className={`relative bg-white rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                isActive 
                  ? 'border-[#c79a3f]/40 shadow-md ring-1 ring-[#c79a3f]/20 scale-[1.02]' 
                  : 'border-[#c79a3f]/10 shadow-sm opacity-90'
              }`}
            >
              <div className="absolute top-6 right-8 text-5xl text-[#c79a3f]/10 font-serif font-bold pointer-events-none">“</div>
              <div className="space-y-4">
                <span className="inline-block text-[10px] font-bold tracking-widest text-[#b08b40] uppercase bg-[#faf6eb] px-3.5 py-1.5 rounded-full">
                  {it.condition}
                </span>
                <p className="text-[#4c4536] leading-relaxed italic text-[15px] pt-2">
                  &quot;{it.text}&quot;
                </p>
              </div>
              <div className="mt-8 border-t border-[#c79a3f]/10 pt-5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#172912] font-serif">{it.name}</p>
                  <p className="text-xs text-[#8f8570]">{it.location}</p>
                </div>
                <div className="flex gap-0.5 text-[#c79a3f]">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-3.5 h-3.5 fill-[#c79a3f] stroke-none" />
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex justify-center gap-4 mt-10">
        <button 
          aria-label="previous testimonial" 
          onClick={prev} 
          className="w-11 h-11 rounded-full bg-white shadow-sm border border-[#e7dfca] flex items-center justify-center text-[#172912] hover:bg-[#faf6eb] hover:border-[#c79a3f] active:scale-95 transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5 text-[#172912]" />
        </button>
        <button 
          aria-label="next testimonial" 
          onClick={next} 
          className="w-11 h-11 rounded-full bg-white shadow-sm border border-[#e7dfca] flex items-center justify-center text-[#172912] hover:bg-[#faf6eb] hover:border-[#c79a3f] active:scale-95 transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5 text-[#172912]" />
        </button>
      </div>
    </div>
  )
}
