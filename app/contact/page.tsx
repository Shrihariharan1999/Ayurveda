export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f4] py-16 text-[#172912]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
            Find Us
          </span>
          <h1 className="text-4xl md:text-5xl font-black heading-font text-[#122410]">
            Contact Our Clinics
          </h1>
          <p className="text-base md:text-lg text-[#736a56] max-w-3xl mx-auto leading-relaxed">
            Reach out for appointments, consultations, or questions. Our reception desk is open all 7 days of the week.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left: Location & Contact Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-[#c79a3f]/10 shadow-sm space-y-6">
              <h2 className="text-2xl font-bold text-[#122410] font-serif">Clinic Details</h2>
              <div className="space-y-4">
                <div className="border-b border-[#faf8f3] pb-4">
                  <p className="font-bold text-[#122410] text-sm uppercase tracking-wider text-[#b08b40]">Vellore Reception</p>
                  <p className="mt-1 text-sm">Phone: <a href="tel:+919789563635" className="font-semibold text-[#122410] hover:underline">+91 97895 63635</a></p>
                  <p className="text-sm">Email: <a href="mailto:info@amudhamayurveda.com" className="font-semibold text-[#122410] hover:underline">info@amudhamayurveda.com</a></p>
                </div>
                
                <div className="pt-2">
                  <div className="space-y-2">
                    <p className="font-bold text-[#122410] text-base">Amudham Ayurvedic Clinic</p>
                    <p className="text-sm text-[#736a56] leading-relaxed">No. 53, Marakadai Kandappan St, Velapadi, Vellore – 632001</p>
                    <a href="https://www.google.com/maps/place/Amudham+Ayurveda+Clinic/@12.9066913,79.1374378,17z/data=!4m6!3m5!1s0x3bad397591f58035:0x2be5a000126e9580!8m2!3d12.9066913!4d79.1374378" target="_blank" rel="noreferrer" className="inline-block text-xs font-bold text-[#c79a3f] pt-1">Get Directions →</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#c79a3f]/10 shadow-sm space-y-4">
              <h2 className="text-2xl font-bold text-[#122410] font-serif">Open Hours</h2>
              <div className="flex flex-col gap-2 bg-[#faf6eb] p-4 rounded-2xl border border-[#c79a3f]/10 text-sm">
                <div className="flex justify-between items-center font-bold text-[#122410]">
                  <span>Daily Morning</span>
                  <span>9:00 AM – 1:00 PM</span>
                </div>
                <div className="flex justify-between items-center font-bold text-[#122410] border-t border-[#c79a3f]/15 pt-2">
                  <span>Daily Evening</span>
                  <span>6:00 PM – 10:00 PM</span>
                </div>
              </div>
              <p className="text-xs text-[#736a56] leading-relaxed">We remain open all 7 days of the week, including Sundays and public holidays, to ensure continuous support for your health journey.</p>
            </div>
          </div>

          {/* Right: Embedded Interactive Map */}
          <div className="rounded-[32px] overflow-hidden border border-[#c79a3f]/15 shadow-md relative min-h-[400px]">
            <iframe
              title="Amudham Ayurvedic Clinic Velapadi Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.544719232971!2d79.13524871482186!3d12.906691290900016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad397591f58035%3A0x2be5a000126e9580!2sAmudham%20Ayurveda%20Clinic!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen={false}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
