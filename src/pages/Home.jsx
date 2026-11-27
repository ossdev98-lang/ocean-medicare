import { motion } from 'framer-motion';
import {
  ArrowRight, Stethoscope, Droplets, Shield, Truck, Layers,
  Users, Award, Building2, Phone, Mail, MapPin, ChevronRight,
  Activity, Heart, Bandage,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import ProductCollage from '../components/common/ProductCollage';
import SectionReveal from '../components/common/SectionReveal';
import GlassCard from '../components/common/GlassCard';
import WhatsAppButton from '../components/common/WhatsAppButton';
import { products, featuredProductIds } from '../data/products';
import { categories } from '../data/categories';
import { certificates, companyInfo } from '../data/certificates';

const featuredProducts = products.filter(p => featuredProductIds.includes(p.id));
const whatsappNumber = companyInfo.whatsappNumber.replace(/\D/g, '');

export default function Home() {
  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-navy-deep pt-28 text-white sm:pt-32 lg:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-deep via-navy-primary to-[#0d4159]" />
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-primary/15 blur-[120px]" />
          <div className="absolute -right-20 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan-secondary/10 blur-[130px]" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:72px_72px]" />
        </div>

        <div className="container-max relative z-10 grid items-center gap-12 py-14 sm:py-16 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-secondary/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-secondary backdrop-blur-sm"
            >
              <Activity size={15} strokeWidth={2.5} className="animate-pulse" />
              Ocean Care · A &amp; H MEDICARE
            </motion.div>

            <motion.h1
              initial={{ opacity: 1, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="mb-6 text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[2.5rem] lg:text-[3rem] xl:text-[3.5rem]"
            >
              Every Breath Matters.
              <span className="mt-2 block text-cyan-secondary">Every Life Deserves Care.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mb-8 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8"
            >
              Discover dependable medical, surgical and healthcare essentials from the Ocean Care catalogue by A &amp; H MEDICARE.
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={scrollToProducts}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-cyan-primary px-7 py-4 font-bold text-navy-deep shadow-[0_12px_30px_-12px_rgba(33,182,215,0.7)] transition hover:bg-cyan-secondary"
              >
                Explore Products <ArrowRight size={19} strokeWidth={2} />
              </button>
              <Link
                to="/contact"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-cyan-secondary/60 hover:bg-white/10"
              >
                <Phone size={18} strokeWidth={2} />
                Contact Us
              </Link>
            </motion.div>
          </div>

          <div className="relative mx-auto h-[390px] w-full max-w-[500px] sm:h-[450px]">
            <div aria-hidden="true" className="absolute inset-5 rounded-full bg-cyan-primary/20 blur-3xl" />
            <motion.figure
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-1 top-4 h-[275px] w-[76%] overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 p-3 shadow-2xl backdrop-blur-xl sm:right-6 sm:top-5 sm:h-[330px]"
            >
              <img
                src="/assets/products/catalogue/product-nebulizer-piston-compressor.webp"
                alt="Ocean Care piston compressor nebulizer packaging from catalogue page 2"
                className="h-full w-full rounded-[1.5rem] bg-[#f7fbfd] object-contain p-5 sm:p-7"
                fetchPriority="high"
              />
              <figcaption className="absolute left-5 top-5 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-navy-deep shadow-sm backdrop-blur">
                Respiratory care
              </figcaption>
            </motion.figure>
            <figure className="absolute bottom-8 left-0 h-[165px] w-[45%] overflow-hidden rounded-2xl border border-white/80 bg-white p-2 shadow-xl sm:bottom-5 sm:left-4 sm:h-[190px]">
              <img
                src="/assets/products/catalogue/product-oxygen-mask-kit.webp"
                alt="Ocean Care oxygen mask kit packaging from catalogue page 5"
                className="h-full w-full bg-[#f7fbfd] object-contain p-2"
                loading="eager"
              />
              <figcaption className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-1 text-[9px] font-semibold text-navy-deep shadow-sm">
                Oxygen mask kit
              </figcaption>
            </figure>
            <figure className="absolute bottom-0 right-0 h-[155px] w-[43%] overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-2 shadow-xl backdrop-blur-lg sm:right-1 sm:h-[180px]">
              <img
                src="/assets/products/catalogue/product-powder-latex-medical-gloves.webp"
                alt="Ocean Care OC Grips gloves packaging from catalogue page 12"
                className="h-full w-full bg-[#f7fbfd] object-contain p-2"
                loading="eager"
              />
              <figcaption className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-1 text-[9px] font-semibold text-navy-deep shadow-sm">
                OC Grips gloves
              </figcaption>
            </figure>
            <div className="absolute right-1 top-0 rounded-full border border-white/40 bg-white/90 px-3 py-2 text-[10px] font-bold text-navy-deep shadow-lg backdrop-blur sm:right-2 sm:text-xs">
              Original Ocean Care packshots
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Company Introduction */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <SectionReveal delay={0.1}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-navy-deep">About A &amp; H MEDICARE</h2>
                <p className="text-text-secondary leading-relaxed">
                  A &amp; H MEDICARE is an Indore-based healthcare company. Its supplied catalogue and certificates
                  list medical, surgical and healthcare products under the Ocean Care brand, alongside manufacturing,
                  import, export and marketing activities.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  The supplied certificate documents describe company systems and product scopes. They do not mean
                  that every individual product holds a separate certification or regulatory approval.
                </p>
                <GlassCard className="mt-6">
                  <div className="flex items-start gap-4">
                    <Building2 size={24} className="text-cyan-primary mt-1 shrink-0" />
                    <div>
                      <p className="text-[11px] text-text-secondary uppercase tracking-widest font-semibold">Headquarters</p>
                      <p className="text-text-primary text-sm leading-relaxed">{companyInfo.address}</p>
                    </div>
                  </div>
                </GlassCard>
              </div>
              <ProductCollage />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 4: Healthcare Product Categories */}
      <section className="bg-soft-blue">
        <div className="container-max section-padding">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-deep mb-4">Product Categories</h2>
              <p className="text-text-secondary max-w-2xl mx-auto">Comprehensive range of healthcare solutions across all major medical categories</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <GlassCard
                  key={cat.id}
                  className="group cursor-pointer hover:border-cyan-primary/50"
                  padding="p-8"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/60 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:bg-cyan-primary group-hover:text-white transition-all">
                    {cat.icon === 'Lungs' && <Stethoscope size={28} strokeWidth={2} />}
                    {cat.icon === 'Syringe' && <Droplets size={28} strokeWidth={2} />}
                    {cat.icon === 'Glove' && <Shield size={28} strokeWidth={2} />}
                    {cat.icon === 'Bandage' && <Bandage size={28} strokeWidth={2} />}
                    {cat.icon === 'Heart' && <Heart size={28} strokeWidth={2} />}
                    {cat.icon === 'Bone' && <Activity size={28} strokeWidth={2} />}
                  </div>
                  <h3 className="text-xl font-bold text-navy-deep mb-2">{cat.name}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">{cat.description}</p>
                  <Link
                    to="/products"
                    className="text-sm font-semibold text-cyan-primary flex items-center gap-1 hover:gap-2 smooth-transition"
                  >
                    Explore <ChevronRight size={14} strokeWidth={2} />
                  </Link>
                </GlassCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 5: Featured Products */}
      <section id="products" className="bg-white">
        <div className="container-max section-padding">
          <SectionReveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-deep">Featured Products</h2>
                <p className="text-text-secondary">Explore our most popular Ocean Care healthcare products</p>
              </div>
              <Link
                to="/products"
                className="px-6 py-2.5 bg-navy-primary text-white text-sm font-medium rounded-xl smooth-transition hover:bg-navy-deep flex items-center gap-2"
              >
                View All Products <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 6: About Ocean Care */}
      <section className="bg-soft-blue">
        <div className="container-max section-padding">
          <SectionReveal delay={0.1}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <ProductCollage />
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-navy-deep">About Ocean Care Brand</h2>
                <p className="text-text-secondary leading-relaxed">
                  Ocean Care is the product brand of A &amp; H MEDICARE, offering a broad
                  range of medical, surgical and healthcare products. The supplied catalogue includes products
                  from respiratory equipment to surgical consumables.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-cyan-primary/10 flex items-center justify-center shrink-0">
                      <Award size={16} className="text-cyan-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-deep">Company Certificates</p>
                      <p className="text-text-secondary text-sm">Four supplied certificate documents describe company and product scopes.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-cyan-primary/10 flex items-center justify-center shrink-0">
                      <Truck size={16} className="text-cyan-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-deep">Manufacturing & Export</p>
                      <p className="text-text-secondary text-sm">Manufacturing, import, export and marketing of healthcare products</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-cyan-primary/10 flex items-center justify-center shrink-0">
                      <Shield size={16} className="text-cyan-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-deep">Catalogue-Based Range</p>
                      <p className="text-text-secondary text-sm">Product names and packshots are referenced to the original catalogue.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 7: Why Choose A & H MEDICARE */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-deep mb-4">Why Choose A &amp; H MEDICARE?</h2>
              <p className="text-text-secondary max-w-2xl mx-auto">Commitment to quality, safety and excellence in healthcare manufacturing</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'ISO Certificates',
                  desc: 'The supplied documents list ISO 9001:2015 and ISO 13485:2016 for A & H MEDICARE.',
                  icon: <Award size={28} strokeWidth={2} />,
                },
                {
                  title: 'CE & WHO-GMP Documents',
                  desc: 'Review the certificate documents and their stated products, scopes and conditions.',
                  icon: <Shield size={28} strokeWidth={2} />,
                },
                {
                  title: 'Catalogue Packshots',
                  desc: 'Product imagery is isolated from the supplied Ocean Care catalogue pages.',
                  icon: <Layers size={28} strokeWidth={2} />,
                },
                {
                  title: 'Business Enquiries',
                  desc: 'Dedicated WhatsApp and email support for business and bulk enquiries',
                  icon: <Users size={28} strokeWidth={2} />,
                },
              ].map((feature) => (
                <GlassCard key={feature.title} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-primary/10 flex items-center justify-center mx-auto mb-4 text-cyan-primary">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-navy-deep mb-2">{feature.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
                </GlassCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 8: Quality & Certification Highlights */}
      <section className="bg-soft-blue">
        <div className="container-max section-padding">
          <SectionReveal delay={0.1}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-deep mb-4">Quality &amp; Certifications</h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Review the supplied certificates and the specific scopes stated in each document.
              </p>
              <p className="mt-2 text-sm text-amber-700">
                Surveillance status is pending client verification; certificate dates do not confirm completed audits.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {certificates.map((cert) => (
                <GlassCard key={cert.id} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 text-navy-primary border border-white/60">
                    <DocumentIcon size={24} strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-bold text-navy-deep mb-1">{cert.title}</h3>
                  <p className="text-[11px] text-text-secondary mb-4">{cert.subtitle}</p>
                  <div className="flex justify-center gap-1 mb-4">
                    <span className="w-2 h-2 rounded-full bg-cyan-primary" />
                    <span className="w-2 h-2 rounded-full bg-cyan-primary/60" />
                    <span className="w-2 h-2 rounded-full bg-cyan-primary/30" />
                  </div>
                  <Link
                    to="/certifications"
                    className="text-xs font-semibold text-cyan-primary flex items-center justify-center gap-1 hover:text-cyan-secondary smooth-transition"
                  >
                    View Details <ChevronRight size={12} strokeWidth={2} />
                  </Link>
                </GlassCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Business Enquiry */}
      <section className="bg-soft-blue">
        <div className="container-max section-padding">
          <SectionReveal delay={0.1}>
            <div className="grid gap-12 items-center lg:grid-cols-2">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-navy-deep">Business Enquiry</h2>
                <p className="text-text-secondary leading-relaxed">
                  Looking to place a bulk order or become a distributor? Contact our team for product 
                  catalogues, pricing and partnership opportunities.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Phone size={20} className="text-cyan-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] text-text-secondary uppercase tracking-widest font-semibold">Customer Care</p>
                      <a href={`tel:${companyInfo.phone}`} className="text-lg font-semibold text-navy-deep hover:text-cyan-primary smooth-transition">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail size={20} className="text-cyan-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] text-text-secondary uppercase tracking-widest font-semibold">Official Email</p>
                      <a href={`mailto:${companyInfo.email}`} className="text-lg font-semibold text-navy-deep hover:text-cyan-primary smooth-transition">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass rounded-3xl p-8 md:p-12 border border-white/60">
                <h3 className="text-xl font-bold text-navy-deep mb-6">Send us a message</h3>
                <Link
                  to="/contact"
                  className="w-full py-4 bg-navy-primary text-white text-center rounded-2xl font-semibold smooth-transition hover:bg-navy-deep hover:shadow-cyan-glow flex items-center justify-center gap-2"
                >
                  Open Contact Form <ArrowRight size={18} strokeWidth={2} />
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Contact Information */}
      <section id="contact" className="bg-white">
        <div className="container-max section-padding">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-deep mb-4">Get in Touch</h2>
              <p className="text-text-secondary max-w-2xl mx-auto">We'd love to hear from you. Reach out to our team for any enquiries.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <GlassCard className="text-center p-8">
                <MapPin size={32} className="text-cyan-primary mb-4" />
                <h3 className="text-lg font-bold text-navy-deep mb-2">Visit Us</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{companyInfo.address}</p>
              </GlassCard>
              <GlassCard className="text-center p-8">
                <WhatsAppIcon size={32} className="text-cyan-primary mb-4" />
                <h3 className="text-lg font-bold text-navy-deep mb-2">WhatsApp</h3>
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-navy-deep hover:text-cyan-primary smooth-transition block">
                  {companyInfo.phone}
                </a>
              </GlassCard>
              <GlassCard className="text-center p-8">
                <Mail size={32} className="text-cyan-primary mb-4" />
                <h3 className="text-lg font-bold text-navy-deep mb-2">Email Us</h3>
                <a href={`mailto:${companyInfo.email}`} className="text-lg font-semibold text-navy-deep hover:text-cyan-primary smooth-transition block">
                  {companyInfo.email}
                </a>
              </GlassCard>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}

function DocumentIcon({ size = 24, strokeWidth = 2 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function ProductCard({ product }) {
  const categoryLabel = categories.find((category) => category.id === product.category)?.name || product.category;
  const message = encodeURIComponent(
    `Hello A & H MEDICARE, I am interested in ${product.name}. Please share product details, availability and quotation.`,
  );

  return (
    <GlassCard className="group flex h-full flex-col overflow-hidden" padding="p-0">
      <div className="relative aspect-[4/3] bg-[#f7fbfd] p-2 sm:p-3">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute left-2 top-2 rounded-lg border border-cyan-primary/20 bg-white/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-cyan-primary sm:left-3 sm:top-3 sm:px-3 sm:text-[10px]">
          {categoryLabel}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="mb-1 text-sm font-bold leading-snug text-navy-deep sm:text-lg">{product.name}</h3>
        <p className="mb-4 line-clamp-2 text-xs text-text-secondary sm:text-sm">{product.shortDescription}</p>
        <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:gap-3">
          <Link
            to={`/products/${product.id}`}
            className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-lg bg-navy-primary py-2 text-xs font-semibold text-white transition hover:bg-navy-deep hover:shadow-cyan-glow sm:rounded-xl sm:py-3 sm:text-sm"
          >
            View Details <ArrowRight size={14} strokeWidth={2} />
          </Link>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-lg border border-navy-primary/20 bg-white py-2 text-xs font-semibold text-navy-primary transition hover:bg-navy-primary hover:text-white sm:rounded-xl sm:py-3 sm:text-sm"
          >
            <WhatsAppIcon size={14} strokeWidth={2} />
            Enquire
          </a>
        </div>
      </div>
    </GlassCard>
  );
}

