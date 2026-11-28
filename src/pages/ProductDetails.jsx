import { useParams, Link } from 'react-router-dom';
import {
  Mail, FileText, Clock, Info, AlertTriangle, Shield,
} from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { getProductById, products } from '../data/products';
import { categories } from '../data/categories';
import { companyInfo } from '../data/certificates';
import GlassCard from '../components/common/GlassCard';
import SectionReveal from '../components/common/SectionReveal';
import WhatsAppButton from '../components/common/WhatsAppButton';

const whatsappNumber = companyInfo.whatsappNumber.replace(/\D/g, '');

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);
  const categoryObj = categories.find(c => c.id === product?.category);

  const relatedProducts = products.filter(
    p => p.category === product?.category && p.id !== product?.id
  ).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-bg">
        <WhatsAppButton />
        <div className="container-max py-20 px-4 text-center">
          <h1 className="text-3xl font-bold text-navy-deep mb-4">Product Not Found</h1>
          <p className="text-text-secondary mb-8">The product you are looking for does not exist.</p>
          <Link to="/products" className="bg-navy-primary text-white px-6 py-3 rounded-xl font-medium smooth-transition hover:bg-navy-deep">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const whatsappMsg = encodeURIComponent(
    `Hello A & H MEDICARE, I am interested in ${product.name}. Please share product details, availability and quotation.`
  );

  return (
    <div className="min-h-screen bg-bg">
      <WhatsAppButton productName={product.name} />

      {/* Breadcrumb */}
      <section className="bg-white/50 border-b border-white/60">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
            <Link to="/" className="text-text-secondary hover:text-cyan-primary smooth-transition">Home</Link>
            <span className="text-text-secondary/50">/</span>
            <Link to="/products" className="text-text-secondary hover:text-cyan-primary smooth-transition">Products</Link>
            <span className="text-text-secondary/50">/</span>
            <span className="text-navy-primary font-medium">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="grid min-w-0 gap-8 lg:grid-cols-12">
            
            {/* Product Image Column */}
            <div className="space-y-6 lg:col-span-7">
              <SectionReveal>
                <div className="relative h-[340px] overflow-hidden rounded-3xl border border-white/60 bg-[#f7fbfd] shadow-soft sm:h-[440px] lg:h-[600px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain p-6 sm:p-10"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-[10px] font-bold text-cyan-primary uppercase tracking-wider border border-cyan-primary/30">
                    Page {product.sourcePage}
                  </div>
                </div>
                <p className="text-[11px] text-text-secondary text-center uppercase tracking-widest font-medium">
                  Original Ocean Care product packaging - Catalogue Page {product.sourcePage}
                </p>
              </SectionReveal>
            </div>

            {/* Product Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <SectionReveal delay={0.1}>
                <div>
                  <span className="text-[11px] font-bold text-cyan-primary uppercase tracking-widest mb-2 block">
                    {categoryObj?.name}
                  </span>
                  <h1 className="text-3xl md:text-4xl font-bold text-navy-deep mb-4 leading-tight">
                    {product.name}
                  </h1>
                  <p className="text-text-secondary leading-relaxed text-lg mb-6">
                    {product.shortDescription}
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold !text-white transition hover:bg-[#1DA851] hover:shadow-cyan-glow"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                      WhatsApp Enquiry
                    </a>
                    <Link
                      to="/contact"
                      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-navy-primary/20 bg-white px-4 py-3 font-semibold text-navy-primary transition hover:bg-navy-primary hover:text-white"
                    >
                      <Mail size={20} strokeWidth={2} />
                      Email Us
                    </Link>
                  </div>
                </div>
              </SectionReveal>

              {/* Description */}
              {product.description && (
                <SectionReveal delay={0.2}>
                  <GlassCard padding="p-6">
                    <h3 className="text-lg font-bold text-navy-deep mb-3 flex items-center gap-2">
                      <FileText size={20} strokeWidth={2} />
                      Product Description
                    </h3>
                    <p className="text-text-secondary leading-relaxed">{product.description}</p>
                  </GlassCard>
                </SectionReveal>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <SectionReveal delay={0.2}>
                  <GlassCard padding="p-6">
                    <h3 className="text-lg font-bold text-navy-deep mb-4 flex items-center gap-2">
                      <Shield size={20} strokeWidth={2} />
                      Key Features
                    </h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-2.5 h-2.5 rounded-full bg-cyan-primary mt-1 shrink-0" />
                          <span className="text-text-secondary text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </SectionReveal>
              )}

              {/* Specifications */}
              {product.specifications && product.specifications.length > 0 && (
                <SectionReveal delay={0.2}>
                  <GlassCard padding="p-6">
                    <h3 className="text-lg font-bold text-navy-deep mb-4 flex items-center gap-2">
                      <Info size={20} strokeWidth={2} />
                      Technical Specifications
                    </h3>
                    <div className="space-y-3">
                      {product.specifications.map((spec, i) => (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-white/50 last:border-0">
                          <span className="text-text-secondary text-sm">{spec.label}</span>
                          <span className="text-navy-primary font-medium text-sm">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </SectionReveal>
              )}

              {/* Instructions */}
              {product.instructions && product.instructions.length > 0 && (
                <SectionReveal delay={0.2}>
                  <GlassCard padding="p-6">
                    <h3 className="text-lg font-bold text-navy-deep mb-4 flex items-center gap-2">
                      <Clock size={20} strokeWidth={2} />
                      Usage Instructions
                    </h3>
                    <ol className="list-decimal list-inside space-y-2 text-text-secondary text-sm leading-relaxed">
                      {product.instructions.map((inst, i) => (
                        <li key={i}>{inst}</li>
                      ))}
                    </ol>
                  </GlassCard>
                </SectionReveal>
              )}

              {/* Precautions */}
              {product.precautions && product.precautions.length > 0 && (
                <SectionReveal delay={0.2}>
                  <GlassCard padding="p-6" className="border-amber-100/50 bg-amber-50/30">
                    <h3 className="text-lg font-bold text-navy-deep mb-4 flex items-center gap-2">
                      <AlertTriangle size={20} strokeWidth={2} className="text-amber-600" />
                      Precautions
                    </h3>
                    <ul className="space-y-3">
                      {product.precautions.map((prec, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-600 mt-1 shrink-0" />
                          <span className="text-text-secondary text-sm leading-relaxed">{prec}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </SectionReveal>
              )}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <SectionReveal delay={0.3}>
              <div className="mt-16">
                <h2 className="text-2xl font-bold text-navy-deep mb-8">Related Products</h2>
                <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                  {relatedProducts.map((related) => (
                    <RelatedProductCard key={related.id} product={related} />
                  ))}
                </div>
              </div>
            </SectionReveal>
          )}
        </div>
      </section>
    </div>
  );
}

function RelatedProductCard({ product }) {
  const categoryLabel = categories.find(c => c.id === product.category)?.name || product.category;

  return (
    <GlassCard className="group h-full overflow-hidden" padding="p-0">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f7fbfd] p-3">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-semibold text-cyan-primary uppercase border border-cyan-primary/30">
          {categoryLabel}
        </div>
      </div>
      <div className="p-3 sm:p-4">
        <Link
          to={`/products/${product.id}`}
          className="text-navy-primary font-semibold text-sm mb-1 block hover:text-cyan-primary smooth-transition"
        >
          {product.name}
        </Link>
        <p className="text-[11px] text-text-secondary line-clamp-2">{product.shortDescription}</p>
      </div>
    </GlassCard>
  );
}

