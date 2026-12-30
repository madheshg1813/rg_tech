import { Phone, Mail, MapPin } from 'lucide-react'
import EnquiryForm from '@/components/EnquiryForm'

/*
 * `pageTop` is for /contact, where this section opens the page: its heading
 * becomes the h1, and on a phone the contact details are left out so the form
 * is what the visitor lands on. That page repeats them just below.
 */
const ContactForm = ({ pageTop = false }) => {
    const Heading = pageTop ? 'h1' : 'h2'

    return (
        <section id="contact" className="section on-dark surface-dark relative overflow-hidden">
            <div className="shell relative z-10">
                <div className="on-light bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-white/20">
                    <div className="lg:w-2/5 bg-surface-2 p-6 sm:p-10">
                        <Heading className={`section-title text-fg ${pageTop ? 'mb-3 lg:mb-6' : 'mb-6'}`}>
                            {pageTop ? (
                                <>Get a laser cutting quote <span className="text-accent">in Chennai</span></>
                            ) : (
                                <>Start Your <span className="text-accent">Project</span></>
                            )}
                        </Heading>
                        <p className={`section-lead ${pageTop ? 'lg:mb-10' : 'mb-10'}`}>
                            Send the details and an itemised quote comes back within 24 business hours.
                        </p>

                        <div className={`space-y-8 ${pageTop ? 'hidden lg:block' : ''}`}>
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
                        <EnquiryForm />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactForm;
