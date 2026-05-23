'use client'

import Image from 'next/image'
import Testimonials from './components/Testimonials'
import { motion } from 'framer-motion'
import { 
  Flower2, 
  Activity, 
  HeartPulse, 
  Droplet, 
  Flame, 
  Brain, 
  Wind, 
  Sparkles,
  ArrowRight,
  MessageCircle,
  Phone,
  Calendar,
  CheckCircle,
  MapPin,
  Clock,
  Award,
  Sparkle
} from 'lucide-react'

const conditions = [
  {
    name: "Irregular Periods & Women's Health",
    desc: "Effective therapies for PCOD, hormonal imbalance, and cycle normalization.",
    icon: Flower2
  },
  {
    name: "Back Pain & Spine Issues",
    desc: "Classical spine care, Kati Vasti, and therapeutic herbal massage.",
    icon: Activity
  },
  {
    name: "Joint Pain & Arthritis",
    desc: "Reduce inflammation and restore joint mobility with specialized herbal poultices.",
    icon: HeartPulse
  },
  {
    name: "Kidney Stones",
    desc: "Non-surgical, research-backed herbal treatments to naturally dissolve stones.",
    icon: Droplet
  },
  {
    name: "Piles & Digestive Disorders",
    desc: "Root-cause healing for piles, chronic constipation, and acid reflux.",
    icon: Flame
  },
  {
    name: "Sleeplessness & Stress",
    desc: "Soothing Shirodhara and herbal therapies to calm the nervous system.",
    icon: Brain
  },
  {
    name: "Respiratory & Sinus Issues",
    desc: "Nasyam therapy and herbal steam to clear pathways and boost immunity.",
    icon: Wind
  },
  {
    name: "Diabetes & Lifestyle Diseases",
    desc: "Personalized diet coaching, lifestyle guidance, and stabilizing herbs.",
    icon: Sparkles
  }
]

const services = [
  {
    name: "Traditional Ayurveda",
    desc: "Time-tested herbal treatments rooted in classical texts."
  },
  {
    name: "Research-Backed",
    desc: "Co-operative research center methodology and clinical rigour."
  },
  {
    name: "Family Care",
    desc: "Compassionate treatments for all ages, all conditions."
  }
]

// Framer motion variants for staggered animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 70,
      damping: 15
    }
  }
}

export default function Home() {
  const whatsappUrl = "https://wa.me/919789563635"

  return (
    <main className="min-h-screen bg-[#fbf9f4] text-[#172912] font-sans overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-28 md:py-36 bg-gradient-to-br from-[#1d331a] via-[#122410] to-[#0d1c0c] text-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(199,147,66,0.3),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_40%)]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-14 lg:grid-cols-2 items-center">
          {/* Hero Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-8"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full bg-[#c79a3f]/20 border border-[#c79a3f]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#ebd7b0] shadow-sm"
            >
              <Sparkle className="w-3.5 h-3.5 fill-[#c79a3f] stroke-none animate-spin-slow" /> Traditional Ayush &amp; Research Center
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-black heading-font leading-tight text-white"
            >
              Ayurveda &amp; AYUSH Care
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="max-w-2xl text-base md:text-lg leading-relaxed text-[#dfd7c5]"
            >
              Natural healing for every family. Amudham is a community-rooted, research-backed Ayurvedic and AYUSH healthcare facility in Vellore, offering personalized classical Indian medicine and lifestyle recovery.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a 
                href="/booking" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-bold bg-[#c79a3f] shadow-lg hover:bg-[#d5ad4d] hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm group"
              >
                Book Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="tel:+919789563635" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-[#ebd7b0] font-bold border border-[#c79a3f]/40 hover:bg-white/5 hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm"
              >
                <Phone className="w-4 h-4" /> Call: +91 97895 63635
              </a>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="grid gap-4 grid-cols-2 mt-10 max-w-md"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 space-y-1">
                <div className="flex items-center gap-2 text-[#c79a3f]">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider font-semibold">Location</span>
                </div>
                <p className="mt-1 text-2xl font-serif font-bold text-white">Velapadi</p>
                <p className="text-xs text-[#ebd7b0]">No. 53, Marakadai Kandappan St</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 space-y-1">
                <div className="flex items-center gap-2 text-[#c79a3f]">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider font-semibold">Open Hours</span>
                </div>
                <p className="mt-1 text-2xl font-serif font-bold text-white">Split Hours</p>
                <p className="text-xs text-[#ebd7b0]">9am – 1pm &amp; 6pm – 10pm</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-2xl"
          >
            <div className="overflow-hidden rounded-[24px] relative aspect-[4/3] w-full">
              <Image
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=80"
                alt="Soothing Ayurvedic Wellness Setup"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid (Quick Look) */}
      <section id="about" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2 items-center">
            {/* Highlighted text */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block">
                About the Center
              </span>
              <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410] leading-tight">
                Authentic Ayurvedic Healing Rooted in Clinical Rigour
              </h2>
              <p className="text-[#5c5545] leading-relaxed text-base md:text-lg">
                Our clinic is led by expert Ayurvedic doctors, offering deep diagnostic consultation, customized therapeutic diets, and targeted herbal therapies. We explain the exact root cause of your symptoms to ensure lasting healing.
              </p>
              
              <div className="grid gap-4 sm:grid-cols-3 pt-4">
                {services.map((item, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ y: -4, borderColor: "rgba(199,147,66,0.3)" }}
                    className="p-5 rounded-2xl bg-[#faf8f3] border border-[#c79a3f]/10 shadow-sm space-y-2 transition-all duration-300"
                  >
                    <CheckCircle className="w-5 h-5 text-[#c79a3f]" />
                    <h3 className="font-bold text-[#122410] text-sm font-serif">{item.name}</h3>
                    <p className="text-xs text-[#736a56] leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Highlights Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-[#faf7f0] p-8 border border-[#c79a3f]/15 shadow-sm space-y-6"
            >
              <span className="block text-xl font-bold font-serif text-[#122410] border-b border-[#c79a3f]/10 pb-3">Clinic Highlights</span>
              
              <div className="space-y-5">
                {[
                  {
                    title: "Root Cause Diagnosis",
                    desc: "Not just symptom masking. Our expert BAMS doctors analyze your body type (Prakriti) to identify and treat the primary root cause."
                  },
                  {
                    title: "Personalised Diet & Lifestyle",
                    desc: "Every package comes with customized Ayurvedic dietary plans and daily routine guidance to support long-term wellness."
                  },
                  {
                    title: "Expert Practitioners",
                    desc: "Consultations with Dr. S. Karthika BAMS & Dr. K. Jaimurugaraj BAMS, MSc (Psy) in a clean, professional clinical setting."
                  }
                ].map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#122410] text-white text-xs">✓</span>
                    <div>
                      <p className="font-semibold text-[#122410] text-sm">{highlight.title}</p>
                      <p className="text-xs text-[#736a56] mt-0.5 leading-relaxed">{highlight.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#122410] p-6 text-white space-y-4 shadow-md">
                <span className="inline-flex items-center gap-1.5 text-[#c79a3f] font-bold text-xs uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" /> Premium Care Desk
                </span>
                <p className="text-sm font-serif font-semibold leading-relaxed">Have questions or need to discuss your case? Talk to us directly.</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href="tel:+919789563635" className="text-xs font-bold bg-[#c79a3f] text-[#122410] px-5 py-2.5 rounded-full hover:bg-[#ebd7b0] transition duration-300">
                    Call: +91 97895 63635
                  </a>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold border border-white/20 px-5 py-2.5 rounded-full hover:bg-white/5 transition duration-300">
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditions Treated Section */}
      <section id="conditions" className="py-24 bg-[#faf6eb] border-y border-[#c79a3f]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-white px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Tailored Therapies
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410]">
              Conditions We Treat Successfully
            </h2>
            <p className="text-[#736a56]">
              Ayurveda and AYUSH care offer gentle, natural, and permanent relief for chronic health concerns. Explore some of our key areas of treatment.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {conditions.map((c, i) => {
              const IconComponent = c.icon
              return (
                <motion.a
                  key={i}
                  href="/booking"
                  variants={itemVariants}
                  whileHover={{ 
                    y: -8, 
                    boxShadow: "0 20px 40px rgba(18,36,16,0.06)",
                    borderColor: "rgba(199,147,66,0.3)" 
                  }}
                  className="group rounded-3xl bg-white p-7 border border-[#c79a3f]/10 shadow-sm transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#faf6eb] text-[#c79a3f] group-hover:bg-[#c79a3f] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6 stroke-[1.8]" />
                    </span>
                    <h3 className="font-bold text-[#122410] group-hover:text-[#c79a3f] transition-colors duration-300 font-serif text-lg leading-snug">
                      {c.name}
                    </h3>
                    <p className="text-xs text-[#736a56] leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#faf6eb]">
                    <span className="text-xs font-bold text-[#b08b40] group-hover:underline">Book treatment</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#b08b40] group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          <div className="mt-14 text-center">
            <a href="/booking" className="inline-flex items-center gap-2 text-[#c79a3f] font-bold text-sm hover:underline group">
              View all conditions and book an appointment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Patient Stories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block">
              Reviews
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410]">
              Patient Recovery Stories
            </h2>
            <p className="text-[#736a56]">
              Read how our classical Ayurvedic therapies and personalized wellness paths have helped patients in Vellore reclaim their vitality.
            </p>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* Booking CTA Section */}
      <section id="book" className="py-24 bg-[#faf7f0] border-t border-[#c79a3f]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-14 lg:grid-cols-2 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-white px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Schedule Visit
            </span>
            <h2 className="text-3xl md:text-4xl font-bold heading-font text-[#122410]">
              Book Your Consultation Online
            </h2>
            <p className="text-[#5c5545] leading-relaxed">
              Your request is routed directly to our clinic&apos;s official WhatsApp desk. Our receptionist will coordinate with you to choose the best slot with our expert Ayurvedic and Ayush doctors.
            </p>
            
            <div className="pt-2">
              <div className="rounded-2xl border border-[#c79a3f]/15 bg-white p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow duration-300">
                <span className="flex items-center gap-2 font-serif font-bold text-sm text-[#122410]">
                  <MapPin className="w-4 h-4 text-[#c79a3f]" /> Amudham Ayurvedic Clinic — Velapadi
                </span>
                <p className="text-xs text-[#736a56] leading-relaxed">
                  No. 53, Marakadai Kandappan St, Velapadi, Vellore – 632001
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  <a 
                    href="https://www.google.com/maps/place/Amudham+Ayurveda+Clinic/@12.9066913,79.1374378,17z/data=!4m6!3m5!1s0x3bad397591f58035:0x2be5a000126e9580!8m2!3d12.9066913!4d79.1374378" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c79a3f] hover:underline"
                  >
                    Get Directions <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="tel:+919789563635" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#122410] hover:underline"
                  >
                    📞 Call Clinic: +91 97895 63635
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden border border-[#c79a3f]/20 shadow-lg relative h-96 w-full"
          >
            <iframe
              title="Amudham Ayurvedic Clinic Velapadi Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.544719232971!2d79.13524871482186!3d12.906691290900016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad397591f58035%3A0x2be5a000126e9580!2sAmudham%20Ayurveda%20Clinic!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen={false}
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noreferrer" 
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#c79a3f] text-[#122410] shadow-lg hover:bg-[#d5ad4d] hover:scale-105 active:scale-95 transition-all duration-300 cta-pulse"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </a>
      </div>
    </main>
  )
}
