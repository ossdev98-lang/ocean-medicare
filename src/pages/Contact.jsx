import { useState } from 'react';
import {
  Mail, Phone, MapPin, Send, AlertCircle, CheckCircle,
  Building2,
} from 'lucide-react';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import emailjs from 'emailjs-com';
import { companyInfo } from '../data/certificates';
import { products } from '../data/products';
import GlassCard from '../components/common/GlassCard';
import SectionReveal from '../components/common/SectionReveal';
import WhatsAppButton from '../components/common/WhatsAppButton';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_CONFIGURED = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
const whatsappNumber = companyInfo.whatsappNumber.replace(/\D/g, '');

const initialFormState = {
  fullName: '',
  companyName: '',
  email: '',
  mobileNumber: '',
  interestedProduct: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitStatus(null);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address';
    const phone = formData.mobileNumber.trim();
    const phoneDigits = formData.mobileNumber.replace(/\D/g, '');
    if (!phone) newErrors.mobileNumber = 'Mobile number is required';
    else if (!/^[\d+().\-\s]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.mobileNumber = 'Enter a valid phone number with 7 to 15 digits';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (!validate()) return;
    setIsSubmitting(true);

    const templateParams = {
      from_name: formData.fullName,
      company_name: formData.companyName || 'Not provided',
      from_email: formData.email,
      phone: formData.mobileNumber,
      interested_product: formData.interestedProduct || 'General enquiry',
      message: formData.message,
      reply_to: formData.email,
    };

    if (!EMAILJS_CONFIGURED) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      return;
    }

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
      setSubmitStatus('success');
      setFormData(initialFormState);
      setErrors({});
    } catch (err) {
      console.error('EmailJS error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <WhatsAppButton />

      <section className="page-header">
        <div className="container-max">
          <p className="eyebrow">A &amp; H MEDICARE · INDORE</p>
          <h1>Contact Us</h1>
          <p>Talk to our team about Ocean Care products, quotations or business enquiries.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="lg:col-span-1">
              <SectionReveal>
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-deep mb-4">Contact information</h2>
                    <p className="text-text-secondary leading-relaxed">
                      Have questions about Ocean Care products? Reach out to our team for product enquiries, 
                      quotations, or business partnership opportunities.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <ContactInfoCard
                      icon={<MapPin size={20} strokeWidth={2} />}
                      title="Company Address"
                      value={companyInfo.address}
                    />
                    <ContactInfoCard
                      icon={<Phone size={20} strokeWidth={2} />}
                      title="Customer Care"
                      value={companyInfo.phone}
                      href={`tel:${companyInfo.phone}`}
                    />
                    <ContactInfoCard
                      icon={<Mail size={20} strokeWidth={2} />}
                      title="Official Email"
                      value={companyInfo.email}
                      href={`mailto:${companyInfo.email}`}
                    />
                    <ContactInfoCard
                      icon={<WhatsAppIcon size={20} strokeWidth={2} />}
                      title="WhatsApp Enquiry"
                      value={companyInfo.whatsappNumber}
                      href={`https://wa.me/${whatsappNumber}`}
                      external
                    />
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.1}>
                <GlassCard padding="p-8">
                  <h3 className="text-lg font-bold text-navy-deep mb-4">Send WhatsApp Message</h3>
                  <p className="text-text-secondary text-sm mb-6">
                    Quickly enquire about any product via WhatsApp.
                  </p>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello A & H MEDICARE, I am interested in your Ocean Care products. Please share product details and quotation.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-cyan-primary text-navy-deep text-center rounded-xl font-semibold smooth-transition hover:bg-[#0ea5e2] hover:shadow-cyan-glow flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon size={20} strokeWidth={2} />
                    Message on WhatsApp
                  </a>
                </GlassCard>
              </SectionReveal>
            </div>

            <div className="lg:col-span-1">
              <SectionReveal delay={0.1}>
                <GlassCard padding="p-0">
                  <div className="p-8 lg:p-12">
                    <h2 className="text-2xl font-bold text-navy-deep mb-8">Send us a message</h2>
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <FormField
                          label="Full Name"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          error={errors.fullName}
                          placeholder="John Doe"
                        />
                        <FormField
                          label="Company Name"
                          name="companyName"
                          type="text"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="ABC Healthcare (optional)"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-5">
                        <FormField
                          label="Email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          error={errors.email}
                          placeholder="john@example.com"
                        />
                        <FormField
                          label="Mobile Number"
                          name="mobileNumber"
                          type="tel"
                          required
                          value={formData.mobileNumber}
                          onChange={handleChange}
                          error={errors.mobileNumber}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <FormField
                        label="Interested Product (optional)"
                        name="interestedProduct"
                        type="text"
                        value={formData.interestedProduct}
                        onChange={handleChange}
                        placeholder="Search or type a product name"
                        list="contact-product-options"
                      />
                      <datalist id="contact-product-options">
                        {products.map((product) => (
                          <option key={product.id} value={product.name} />
                        ))}
                      </datalist>
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                          `Hello A & H MEDICARE, I am interested in ${formData.interestedProduct.trim() || 'Ocean Care products'}. Please share product details and a quotation.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-semibold text-cyan-primary transition hover:text-navy-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-primary"
                      >
                        <WhatsAppIcon size={18} />
                        {formData.interestedProduct.trim()
                          ? `Ask about ${formData.interestedProduct.trim()} on WhatsApp`
                          : 'Ask about a product on WhatsApp'}
                      </a>
                      <FormField
                        label="Message"
                        name="message"
                        type="textarea"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        error={errors.message}
                        placeholder="Tell us about your requirements..."
                        rows={4}
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-navy-primary text-white font-semibold rounded-xl smooth-transition hover:bg-navy-deep hover:shadow-cyan-glow disabled:opacity-60 flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Sending...
                          </>
                        ) : (
                          'Send Message'
                        )}
                        <Send size={20} strokeWidth={2} />
                      </button>
                    </form>
                    {submitStatus && (
                      <div
                        className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
                          submitStatus === 'success'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-red-200 bg-red-50 text-red-800'
                        }`}
                        role={submitStatus === 'success' ? 'status' : 'alert'}
                        aria-live={submitStatus === 'success' ? 'polite' : 'assertive'}
                      >
                        {submitStatus === 'success' ? (
                          <CheckCircle size={19} className="mt-0.5 shrink-0" />
                        ) : (
                          <AlertCircle size={19} className="mt-0.5 shrink-0" />
                        )}
                        <span>
                          {submitStatus === 'success'
                            ? 'Your enquiry was sent successfully.'
                            : 'We could not send your enquiry. Please use the phone, WhatsApp or email options while we check the email service.'}
                        </span>
                      </div>
                    )}
                    {!EMAILJS_CONFIGURED && (
                      <div className="mt-4 p-4 bg-amber-50/50 border border-amber-100 rounded-xl">
                        <p className="text-[12px] text-amber-700 leading-relaxed">
                          <span className="font-bold">Note:</span>                           Email delivery is disabled until the EmailJS service ID, template ID and public key are configured.
                        </p>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-20 bg-soft-blue">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="order-2 lg:order-2">
                <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/60 shadow-soft">
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(companyInfo.address)}&output=embed`}
                    title="Map search for A & H MEDICARE"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-4 text-white text-sm">
                    A & H MEDICARE - Plot No 75/2, First Floor SK Compound, Lasudia Mori, Dewas Naka, Indore - 452010
                  </div>
                </div>
                <p className="mt-4 text-[12px] text-text-secondary">
                  Map location is approximate. Please verify the exact address before visiting.
                </p>
              </div>
              <div className="order-1 lg:order-1">
                <h2 className="text-2xl font-bold text-navy-deep mb-4">Visit Our Office</h2>
                <p className="text-text-secondary leading-relaxed mb-6">
                  We welcome business partners, distributors and customers to visit our office at Indore, 
                  Madhya Pradesh. Please call ahead to schedule an appointment.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Building2 size={20} className="text-cyan-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-deep">A & H MEDICARE</p>
                      <p className="text-text-secondary text-sm leading-relaxed">{companyInfo.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone size={20} className="text-cyan-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-deep">Customer Care</p>
                      <a href={`tel:${companyInfo.phone}`} className="text-cyan-primary hover:underline">{companyInfo.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail size={20} className="text-cyan-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-deep">Email</p>
                      <a href={`mailto:${companyInfo.email}`} className="text-cyan-primary hover:underline">{companyInfo.email}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

    </div>
  );
}

function ContactInfoCard({ icon, title, value, href, external }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white/50 border border-white/60 hover:border-cyan-primary/50 smooth-transition">
      <div className="w-10 h-10 rounded-lg bg-cyan-primary/10 flex items-center justify-center text-cyan-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[11px] text-text-secondary uppercase tracking-widest font-semibold">{title}</p>
        {href ? (
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="text-navy-primary font-semibold hover:text-cyan-primary smooth-transition"
          >
            {value}
          </a>
        ) : (
          <p className="text-navy-primary font-semibold">{value}</p>
        )}
      </div>
    </div>
  );
}

function FormField({ label, name, type, value, onChange, error, placeholder, rows, required = false, list }) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-navy-deep">
        {label}
        {required && <span className="ml-1 text-red-600" aria-hidden="true">*</span>}
        {required && <span className="sr-only"> required</span>}
      </label>
      {rows ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-500' : 'border-navy-primary/20'} bg-white focus:ring-2 focus:ring-cyan-primary focus:border-transparent outline-none text-navy-deep`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          list={list}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-500' : 'border-navy-primary/20'} bg-white focus:ring-2 focus:ring-cyan-primary focus:border-transparent outline-none text-navy-deep`}
        />
      )}
      {error && <p id={`${name}-error`} className="text-xs text-red-600" role="alert">{error}</p>}
    </div>
  );
}

