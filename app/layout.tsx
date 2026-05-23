import type { Metadata } from 'next'
import { Yatra_One, Tiro_Tamil, Hind } from 'next/font/google'
import './globals.css'
import Header from './components/Header'

const yatraOne = Yatra_One({ subsets: ['latin'], weight: '400', variable: '--font-yatra-one' })
const tiroTamil = Tiro_Tamil({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-tiro-tamil' })
const hind = Hind({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-hind' })

export const metadata: Metadata = {
  title: 'Amudham Co-operative Ayush & Research Center | Ayurveda Clinic Vellore',
  description: 'Natural healing for every family. Traditional Ayurveda and AYUSH care in Vellore.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${hind.variable} ${yatraOne.variable} ${tiroTamil.variable} bg-background text-foreground`}>
        <Header />
        {children}
        <footer className="bg-herb text-herb-foreground py-16 border-t border-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              <div className="md:col-span-2">
                <h3 className="text-lg font-bold mb-4 text-cream font-serif heading-font">Amudham Ayush & Research Center</h3>
                <p className="leading-relaxed text-sm text-cream/80">
                  A community-rooted, research-backed Ayurvedic healthcare facility serving Vellore with time-tested healing traditions.
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <a href="https://www.facebook.com/amudhamayurveda" target="_blank" rel="noreferrer" className="text-cream hover:text-white text-sm transition">Facebook</a>
                  <a href="https://www.instagram.com/amudhamayurveda" target="_blank" rel="noreferrer" className="text-cream hover:text-white text-sm transition">Instagram</a>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-4 text-cream font-serif heading-font">Our Doctors</h3>
                <div className="space-y-3 text-sm text-cream/80">
                  <div>
                    <p className="font-semibold text-cream">Dr. S. Karthika</p>
                    <p className="text-xs text-cream/60">BAMS</p>
                  </div>
                  <div>
                    <p className="font-semibold text-cream">Dr. K. Jaimurugaraj</p>
                    <p className="text-xs text-cream/60">BAMS, MSc (Psy)</p>
                  </div>
                  <div className="pt-2">
                    <p className="font-semibold text-cream">Location</p>
                    <p className="text-xs leading-relaxed">No. 53, Marakadai Kandappan St,<br/>Velapadi, Vellore – 632001</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-4 text-cream font-serif heading-font">Contact & Hours</h3>
                <ul className="space-y-2 text-sm text-cream/80">
                  <li>Phone: <a href="tel:+919789563635" className="text-cream hover:underline">+91 97895 63635</a></li>
                  <li>Email: <a href="mailto:info@amudhamayurveda.com" className="text-cream hover:underline">info@amudhamayurveda.com</a></li>
                  <li className="pt-2 text-xs uppercase tracking-wider text-primary">Hours</li>
                  <li>Daily: 9:00 AM – 1:00 PM & 6:00 PM – 10:00 PM</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 border-t border-cream/15 pt-8 text-center text-xs text-cream/60">
              <p>&copy; {new Date().getFullYear()} Amudham Co-operative Ayush & Research Center. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}