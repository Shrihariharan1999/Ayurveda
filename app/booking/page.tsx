'use client';

import { useState } from 'react';

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    locality: '',
    service: '',
    doctor: '',
    date: '',
    time: '',
    notes: '',
  });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createWhatsAppMessage = () => {
    return `*New Appointment Request*\n\n• *Name:* ${formData.name || '___'}\n• *Age:* ${formData.age || '___'}\n• *Locality:* ${formData.locality || '___'}\n• *Phone:* ${formData.phone || '___'}\n${formData.email ? `• *Email:* ${formData.email}\n` : ''}• *Service:* ${formData.service || 'Ayurvedic Consultation'}\n• *Doctor:* ${formData.doctor || 'Any available specialist'}\n• *Date:* ${formData.date || '___'}\n• *Time:* ${formData.time || '___'}\n• *Notes:* ${formData.notes || 'None'}`;
  };

  const handleWhatsApp = () => {
    const base = 'https://wa.me/919789563635';
    const url = `${base}?text=${encodeURIComponent(createWhatsAppMessage())}`;
    window.open(url, '_blank');
  };

  const handleDirectWhatsApp = () => {
    window.open('https://wa.me/919789563635', '_blank');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Saving your appointment...');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Appointment saved. Redirecting to WhatsApp...');
        setTimeout(() => {
          handleWhatsApp();
          setFormData({
            name: '',
            email: '',
            phone: '',
            age: '',
            locality: '',
            service: '',
            doctor: '',
            date: '',
            time: '',
            notes: '',
          });
          setStatus('Your appointment request is stored and WhatsApp has opened.');
          setIsSubmitting(false);
        }, 400);
      } else {
        setStatus('Failed to book appointment. Please try again.');
        setIsSubmitting(false);
      }
    } catch (error) {
      setStatus('An error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-[#fbf9f4] py-16 text-[#172912]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr,0.7fr]">
          {/* Form */}
          <div className="rounded-[32px] bg-white border border-[#c79a3f]/10 shadow-sm p-8 md:p-10 space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b08b40] bg-[#faf6eb] px-3.5 py-1.5 rounded-full inline-block">
                Consultation Desk
              </span>
              <h1 className="text-3xl md:text-4xl font-black heading-font text-[#122410] leading-tight">
                Schedule Appointment
              </h1>
              <p className="text-sm text-[#736a56] leading-relaxed">
                Fill in your details below to save your booking. Your request will be saved on our secure desk, and we will open WhatsApp to instantly finalize your time slot.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="e.g. +91 97895 63635"
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="age" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Age</label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    placeholder="Enter your age"
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="locality" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Locality / Area</label>
                  <input
                    type="text"
                    id="locality"
                    name="locality"
                    value={formData.locality}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Velapadi, Vellore"
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Email Address (Optional)</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. name@example.com"
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Required Service</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="Ayurvedic Consultation">Ayurvedic Consultation</option>
                    <option value="Panchakarma Detox">Panchakarma Detox</option>
                    <option value="Abhyanga Massage">Abhyanga Massage</option>
                    <option value="Shirodhara">Shirodhara</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="doctor" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Preferred Specialist</label>
                  <select
                    id="doctor"
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  >
                    <option value="">Select doctor / option</option>
                    <option value="Dr. S. Karthika">Dr. S. Karthika BAMS (Ayurveda Specialist)</option>
                    <option value="Dr. K. Jaimurugaraj">Dr. K. Jaimurugaraj BAMS, MSc (Ayurveda &amp; Rejuvenation)</option>
                    <option value="Any available specialist">Any available specialist</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="date" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="time" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Preferred Time</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                  />
                </div>
                <div />
              </div>

              <div className="space-y-2">
                <label htmlFor="notes" className="block text-xs font-bold uppercase tracking-wider text-[#736a56]">Health Notes (Optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Briefly describe your concern (e.g. back pain, indigestion, etc.)"
                  className="w-full rounded-2xl border border-[#c79a3f]/20 bg-[#fafaf9] px-4 py-3 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all"
                ></textarea>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex justify-center rounded-full bg-[#122410] px-8 py-3.5 text-white font-bold text-sm hover:bg-[#c79a3f] hover:text-[#122410] transition-colors disabled:cursor-not-allowed disabled:opacity-70 shadow"
                >
                  {isSubmitting ? 'Saving request...' : 'Save & Book on WhatsApp'}
                </button>
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="inline-flex justify-center rounded-full border border-[#c79a3f]/50 bg-white px-8 py-3.5 text-[#122410] font-bold text-sm hover:bg-[#faf6eb] transition-all"
                >
                  Open Direct WhatsApp Chat
                </button>
              </div>

              {status && (
                <div className={`rounded-2xl p-4 text-center text-xs font-semibold ${
                  status.includes('stored') || status.includes('WhatsApp') ? 'bg-[#e7f5e6] text-[#1f4e24]' : 'bg-[#fff6e3] text-[#7d5612]'
                }`}>
                  {status}
                </div>
              )}
            </form>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="rounded-[32px] bg-white p-8 border border-[#c79a3f]/10 shadow-sm space-y-6">
              <h2 className="text-2xl font-bold font-serif text-[#122410]">Our Branch</h2>
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#faf6eb] p-5 border border-[#c79a3f]/10 space-y-2">
                  <p className="font-bold text-sm text-[#122410]">📍 Amudham Ayurvedic Clinic</p>
                  <p className="text-xs text-[#736a56] leading-relaxed">No. 53, Marakadai Kandappan St, Velapadi, Vellore – 632001</p>
                  <p className="text-xs text-[#736a56] pt-1">Phone: +91 97895 63635</p>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] overflow-hidden border border-[#c79a3f]/10 shadow-sm relative h-72 w-full">
              <iframe
                title="Amudham Ayurvedic Clinic Velapadi Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.544719232971!2d79.13524871482186!3d12.906691290900016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad397591f58035%3A0x2be5a000126e9580!2sAmudham%20Ayurveda%20Clinic!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen={false}
                loading="lazy"
              />
            </div>

            <div className="rounded-[32px] bg-gradient-to-br from-[#1d331a] to-[#122410] p-8 text-white shadow-md space-y-4">
              <h2 className="text-2xl font-bold font-serif text-white">Need Quick Help?</h2>
              <p className="text-xs text-[#ebd7b0] leading-relaxed">If you face any issues with the form, you can call us directly or chat with our front-desk operator on WhatsApp.</p>
              <div className="space-y-2 pt-2 text-xs">
                <p className="text-white"><span className="text-[#c79a3f] font-bold">Call:</span> +91 97895 63635</p>
                <p className="text-white"><span className="text-[#c79a3f] font-bold">Hours:</span> 9:00 AM – 1:00 PM &amp; 6:00 PM – 10:00 PM (Daily)</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
