import { motion } from 'framer-motion';
import {
  Building2, Shield, Truck, Globe, Award,
  CheckCircle, Layers, Heart, Stethoscope,
} from 'lucide-react';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import ProductCollage from '../components/common/ProductCollage';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { companyInfo, certificates } from '../data/certificates';
import GlassCard from '../components/common/GlassCard';
import SectionReveal from '../components/common/SectionReveal';
import WhatsAppButton from '../components/common/WhatsAppButton';

export default function About() {
  const productsByCategory = categories.map(cat => ({
    ...cat,
    count: products.filter(p => p.category === cat.id).length,
  }));

  return (
    <div className="min-h-screen bg-bg">
      <WhatsAppButton />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-navy-primary to-navy-deep py-20 lg:py-28 relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-24 -top-20 h-96 w-96 rounded-full bg-cyan-primary/15 blur-3xl" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy-deep/80 to-navy-primary/60" />
        <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-primary/20 backdrop-blur-sm border border-cyan-primary/30 rounded-full text-cyan-primary text-xs font-semibold mb-8 uppercase tracking-wider"
          >
            <Building2 size={14} strokeWidth={2} />
            Company Profile
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6"
          >
            About A &amp; H MEDICARE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-cyan-secondary/90 text-lg max-w-2xl mx-auto"
          >
            Company profile, business activities and the Ocean Care catalogue range
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-navy-deep">Company Introduction</h2>
                <p className="text-text-secondary leading-relaxed text-lg">
                  A &amp; H MEDICARE is based in Indore, Madhya Pradesh, India. The supplied catalogue presents
                  <strong className="text-navy-primary"> Ocean Care</strong> as its product brand and lists a
                  medical, surgical and healthcare portfolio.
                </p>
                <p className="text-text-secondary leading-relaxed text-lg">
                  The supplied company documents list manufacturing, import, export and marketing activities.
                  Product names and packshots on this site are referenced to the original catalogue.
                </p>
                <GlassCard padding="p-6">
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <Building2 size={22} className="mt-0.5 shrink-0 text-cyan-primary" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-text-secondary">Company</p>
                        <p className="font-semibold text-navy-deep">A &amp; H MEDICARE</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Shield size={22} className="mt-0.5 shrink-0 text-cyan-primary" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-text-secondary">Product Brand</p>
                        <p className="font-semibold text-navy-deep">OCEAN CARE</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Truck size={22} className="mt-0.5 shrink-0 text-cyan-primary" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-text-secondary">Business Activities</p>
                        <p className="font-semibold text-navy-deep">{companyInfo.businessActivities}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <MapPinIcon size={22} className="mt-0.5 shrink-0 text-cyan-primary" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-text-secondary">Company Address</p>
                        <p className="text-sm font-semibold leading-relaxed text-navy-deep">{companyInfo.address}</p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
              <ProductCollage className="max-w-lg" />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Product Portfolio Overview */}
      <section className="py-20 bg-soft-blue">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <SectionReveal delay={0.1}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-navy-deep mb-4">Product Portfolio</h2>
              <p className="text-text-secondary max-w-2xl mx-auto">A comprehensive range across {categories.length} healthcare categories</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productsByCategory.map((cat) => (
                <GlassCard key={cat.id} className="text-center group">
                  <div className="w-14 h-14 rounded-2xl bg-white/60 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-primary group-hover:text-white transition-all">
                    {cat.icon === 'Lungs' && <Stethoscope size={24} strokeWidth={2} />}
                    {cat.icon === 'Syringe' && <Layers size={24} strokeWidth={2} />}
                    {cat.icon === 'Glove' && <Shield size={24} strokeWidth={2} />}
                    {cat.icon === 'Bandage' && <Heart size={24} strokeWidth={2} />}
                    {cat.icon === 'Heart' && <Heart size={24} strokeWidth={2} />}
                    {cat.icon === 'Bone' && <Globe size={24} strokeWidth={2} />}
                  </div>
                  <h3 className="text-lg font-bold text-navy-deep mb-2">{cat.name}</h3>
                  <p className="text-[18px] font-bold text-cyan-primary mb-3">{cat.count} products</p>
                  <Link
                    to="/products"
                    className="text-xs font-semibold text-cyan-primary hover:text-cyan-secondary smooth-transition uppercase tracking-wider"
                  >
                    Browse
                  </Link>
                </GlassCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Quality Focus */}
      <section className="py-20 bg-white">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <SectionReveal delay={0.1}>
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-navy-deep">Quality-Focused Business</h2>
                <p className="text-text-secondary leading-relaxed text-lg">
                  The supplied certificates describe company systems and list different activities and products
                  within their scopes. They do not establish that every Ocean Care product has a separate
                  certification or regulatory approval.
                </p>
                <div className="space-y-6">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="flex items-start gap-4">
                      <CheckCircle size={20} className="text-cyan-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-navy-deep">{cert.title}</p>
                        <p className="text-[12px] text-text-secondary">Certificate No: {cert.certificateNumber}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-primary/10 rounded-3xl blur-[80px]" />
                <div className="relative rounded-3xl overflow-hidden border border-white/60 shadow-soft bg-white p-8">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-cyan-primary/10 flex items-center justify-center mx-auto mb-6 text-cyan-primary">
                      <Award size={32} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-navy-deep mb-2">Certificate Documents</h3>
                    <p className="text-text-secondary text-sm max-w-xs mx-auto">
                      ISO 9001:2015, ISO 13485:2016, CE and WHO-GMP documents are available for review with their stated scopes.
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-amber-700">
                      Current surveillance status has not been confirmed by the client.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-navy-deep">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <GlassCard className="text-center py-16 rounded-[2rem] relative overflow-hidden border border-white/20">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-primary/10 via-transparent to-transparent pointer-events-none" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to discuss your requirements?</h2>
              <p className="text-cyan-secondary/90 text-lg max-w-2xl mx-auto mb-10">
                Connect with our team for product enquiries, quotations and partnership opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent('Hello A & H MEDICARE, I would like to discuss business opportunities with Ocean Care products. Please share product details and quotation.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-cyan-primary text-navy-deep text-lg font-semibold rounded-xl smooth-transition hover:bg-[#0ea5e2] hover:shadow-cyan-glow flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon size={20} strokeWidth={2} />
                  WhatsApp Us
                </a>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-navy-deep text-lg font-semibold rounded-xl smooth-transition hover:bg-cyan-primary hover:text-white flex items-center justify-center gap-2"
                >
                  <MailIcon size={20} strokeWidth={2} />
                  Contact Form
                </Link>
              </div>
            </GlassCard>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}

function MapPinIcon({ size = 24, strokeWidth = 2 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MailIcon({ size = 20, strokeWidth = 2 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1 .9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

