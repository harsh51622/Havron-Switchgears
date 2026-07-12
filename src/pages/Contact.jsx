import { useState } from 'react'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { useToast } from '../context/ToastContext'

export default function Contact() {
  const { showToast } = useToast()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', product: '', message: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    showToast('Thanks for your enquiry. Our team will get back to you shortly.', 'success')
    setFormData({ name: '', email: '', phone: '', product: '', message: '' })
  }

  return (
    <div className="bg-white">
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-300">Contact</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl">Get in touch for product details, project support or a custom enquiry.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Reach our team</h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <div className="flex items-center gap-3"><FiPhone className="text-[#ec3b1d]" /><span>+91 98765 43210</span></div>
              <div className="flex items-center gap-3"><FiMail className="text-[#ec3b1d]" /><span>info@havron.com</span></div>
              <div className="flex items-center gap-3"><FiMapPin className="text-[#ec3b1d]" /><span>Delhi, Mumbai, Jaipur and nationwide</span></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="grid gap-5 md:grid-cols-2">
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 focus:border-[#ec3b1d]" required />
              <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 focus:border-[#ec3b1d]" required />
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 focus:border-[#ec3b1d]" required />
              <input name="product" value={formData.product} onChange={handleChange} placeholder="Which product?" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 focus:border-[#ec3b1d]" required />
            </div>
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us more about your requirement" rows="5" className="mt-5 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 focus:border-[#ec3b1d]" required />
            <button type="submit" className="mt-6 rounded-full bg-[#ec3b1d] px-6 py-3 font-semibold text-white transition hover:bg-[#c92f14]">Submit enquiry</button>
          </form>
        </div>
      </section>
    </div>
  )
}
