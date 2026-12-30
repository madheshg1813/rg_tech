"use client"
import { useState } from 'react'
import { Phone, Mail, MapPin, Upload, CheckCircle, AlertTriangle, MessageCircle } from 'lucide-react'
import { pillarServices } from '@/lib/data'
import { enquiryWhatsAppUrl, isValidPhone, openWhatsApp, saveEnquiryCopy } from '@/lib/enquiry'

const EMPTY = { name: '', phone: '', email: '', service: '', material: '', message: '' }

const ContactForm = () => {
    const [formData, setFormData] = useState(EMPTY)
    const [status, setStatus] = useState({ state: 'idle', message: '', url: '' })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!formData.name.trim() || !formData.phone.trim()) {
            setStatus({ state: 'error', message: 'Name and phone number are required.', url: '' })
            return
        }
        if (!isValidPhone(formData.phone)) {
            setStatus({ state: 'error', message: 'Please enter a valid phone number.', url: '' })
            return
        }

        const url = enquiryWhatsAppUrl('Hi RG Tech, I would like a quote.', {
            Name: formData.name,
            Phone: formData.phone,
            Email: formData.email,
            Service: formData.service,
            Material: formData.material,
            Details: formData.message,
        })
        saveEnquiryCopy({ ...formData, source: 'contact-form' })
        openWhatsApp(url)
        setStatus({
            state: 'success',
            message: 'Your details are ready in WhatsApp. Press Send there to reach us, then attach your drawing in the same chat.',
            url,
        })
    }

    const inputCls =
        'w-full px-5 py-4 rounded-xl border border-line bg-surface-2 focus:bg-white focus:ring-2 focus:ring-[#F59E0B]/20 focus:border-cta outline-none transition-all text-sm'

    return (
        <section id="contact" className="section on-dark surface-dark relative overflow-hidden">
            <div className="shell relative z-10">
                <div className="on-light bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-white/20">
                    <div className="lg:w-2/5 bg-surface-2 p-6 sm:p-10">
                        <h2 className="section-title text-fg mb-6">
                            Start Your <span className="text-accent">Project</span>
                        </h2>
                        <p className="section-lead mb-10">
                            Send the details and an itemised quote comes back within 24 business hours.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-accent mt-1" />
                                <div>
                                    <p className="font-bold text-fg">Direct Line</p>
                                    <a href="tel:+916380736439" className="text-fg-muted hover:text-accent transition-colors">
                                        +91 63807-36439
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-accent mt-1" />
                                <div>
                                    <p className="font-bold text-fg">Technical Support</p>
                                    <a
                                        href="mailto:admin@rgtechengineeringworks.com"
                                        className="text-fg-muted hover:text-accent transition-colors break-all"
                                    >
                                        admin@rgtechengineeringworks.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-accent mt-1" />
                                <div>
                                    <p className="font-bold text-fg">Registered Facility</p>
                                    <p className="text-fg-muted">
                                        Door No. 63, B&amp;C Flat, Galaxy Company Salai,<br />
                                        Ponniamman Nagar, Ayanambakkam,<br />
                                        Chennai - 600095
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-grow p-6 sm:p-10">
                        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                            <div className="grid md:grid-cols-2 gap-6">
                                <input
                                    type="text" name="name" value={formData.name} onChange={handleInputChange}
                                    placeholder="Full Name *" className={inputCls} required
                                    autoComplete="name"
                                />
                                <input
                                    type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                                    placeholder="WhatsApp Number *" className={inputCls} required
                                    autoComplete="tel"
                                />
                            </div>

                            <input
                                type="email" name="email" value={formData.email} onChange={handleInputChange}
                                placeholder="Email (optional)" className={inputCls}
                                autoComplete="email"
                            />

                            <div className="grid md:grid-cols-2 gap-6">
                                {/* The first <option> is the visible label, but a
                                    placeholder option is not an accessible name --
                                    a screen reader announced these two only as
                                    "combo box". aria-label supplies the name
                                    without adding anything on screen. */}
                                <select
                                    name="service" value={formData.service} onChange={handleInputChange}
                                    aria-label="Select service"
                                    className={`${inputCls} appearance-none`} required
                                >
                                    <option value="">Select Service *</option>
                                    {pillarServices.map((s, i) => (
                                        <option key={i} value={s.name}>{s.name}</option>
                                    ))}
                                </select>
                                <select
                                    name="material" value={formData.material} onChange={handleInputChange}
                                    aria-label="Select material"
                                    className={`${inputCls} appearance-none`}
                                >
                                    <option value="">Select Material</option>
                                    <option value="Mild Steel">Mild Steel</option>
                                    <option value="Stainless Steel">Stainless Steel</option>
                                    <option value="Aluminum">Aluminum</option>
                                    <option value="Brass">Brass</option>
                                    <option value="Copper">Copper</option>
                                </select>
                            </div>

                            <textarea
                                name="message" value={formData.message} onChange={handleInputChange} rows={4}
                                placeholder="Thickness, Quantity, Delivery Location..."
                                className={`${inputCls} resize-none`}
                            />

                            {/* A WhatsApp link cannot carry a file, so there is no
                                upload here: it would look sent when it was not. */}
                            <p className="flex items-center gap-3 text-sm text-fg-muted">
                                <Upload className="w-5 h-5 flex-shrink-0 text-accent" />
                                Have a drawing or photo? Attach it in the WhatsApp chat after you press Send.
                            </p>

                            <button type="submit" className="btn btn-whatsapp btn-lg w-full">
                                <MessageCircle className="w-4 h-4" /> Send Quote Request on WhatsApp
                            </button>

                            {status.state === 'success' && (
                                <p role="status" className="flex items-start gap-3 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-xl p-4">
                                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-px" />
                                    <span>
                                        {status.message}{' '}
                                        <a href={status.url} target="_blank" rel="noopener noreferrer" className="underline">
                                            Open WhatsApp again
                                        </a>
                                    </span>
                                </p>
                            )}
                            {status.state === 'error' && (
                                <p role="alert" className="flex items-start gap-3 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">
                                    <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-px" /> {status.message}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactForm;
