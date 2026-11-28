import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { companyInfo } from '../data/certificates';
import GlassCard from '../components/common/GlassCard';
import WhatsAppButton from '../components/common/WhatsAppButton';

const whatsappNumber = companyInfo.whatsappNumber.replace(/\D/g, '');

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const category = searchParams.get('category');
    if (category && categories.some((item) => item.id === category)) {
      setActiveCategory(category);
      setIsFilterOpen(true);
    }
  }, [searchParams]);

  const categoryObj = categories.find(c => c.id === activeCategory);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-bg">
      <WhatsAppButton />

      <section className="bg-navy-deep py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep to-navy-primary/80" />
        <div className="absolute top-0 left-1/4 w-full h-full bg-navy-primary/30 pointer-events-none" />
        <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6"
          >
            Product Catalogue
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cyan-secondary/90 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Explore the complete Ocean Care range of medical, surgical and healthcare products.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <label htmlFor="product-search" className="sr-only">Search catalogue products</label>
            <input
              id="product-search"
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-primary smooth-transition"
            />
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              aria-expanded={isFilterOpen}
              aria-controls="product-category-filters"
              className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium smooth-transition hover:bg-white/20 flex items-center gap-2"
            >
              <Filter size={18} strokeWidth={2} />
              Filter by Category
            </button>
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-16">
        <div className="container-max px-0 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
            {isFilterOpen && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                id="product-category-filters"
                className="order-1 w-full lg:order-2 lg:w-64"
              >
                <GlassCard padding="p-6">
                  <h3 className="text-sm font-bold text-navy-deep uppercase tracking-wider mb-6">Categories</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setActiveCategory('all')}
                      aria-pressed={activeCategory === 'all'}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        activeCategory === 'all'
                          ? 'bg-cyan-primary text-white shadow-sm'
                          : 'text-text-secondary hover:text-cyan-primary hover:bg-soft-blue/50'
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        aria-pressed={activeCategory === cat.id}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          activeCategory === cat.id
                            ? 'bg-cyan-primary text-white shadow-sm'
                            : 'text-text-secondary hover:text-cyan-primary hover:bg-soft-blue/50'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            <div className="order-2 min-w-0 flex-1 lg:order-1">
              <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="text-2xl font-bold text-navy-deep">
                  {activeCategory === 'all' ? 'All Products' : categoryObj?.name}
                </h2>
                <span className="w-fit rounded-full border border-soft-blue/30 bg-soft-blue/50 px-3 py-1 text-sm text-text-secondary">
                  {filteredProducts.length} products found
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="h-full min-w-0"
                    >
                      <ProductCard product={product} />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                    <Search size={48} className="text-text-secondary/30 mb-4" />
                    <h3 className="text-xl font-bold text-navy-deep mb-2">No products found</h3>
                    <p className="text-text-secondary">Try adjusting your search or filter criteria.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('all');
                      }}
                      className="mt-6 text-sm font-semibold text-cyan-primary hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }) {
  const categoryLabel = categories.find(c => c.id === product.category)?.name || product.category;
  const message = encodeURIComponent(
    `Hello A & H MEDICARE, I am interested in ${product.name}. Please share product details, availability and quotation.`,
  );

  return (
    <GlassCard className="group flex h-full flex-col overflow-hidden" padding="p-0">
      <Link to={`/products/${product.id}`} className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-primary">
        <div className="relative aspect-[5/4] bg-[#f7fbfd] p-2 sm:aspect-[4/3] sm:p-3">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute left-2 top-2 max-w-[85%] truncate rounded-lg border border-cyan-primary/20 bg-white/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-cyan-primary sm:left-3 sm:top-3 sm:px-3 sm:text-[10px]">
            {categoryLabel}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-3 pb-2 sm:p-5 sm:pb-3">
          <h3 className="mb-1 text-sm font-bold leading-snug text-navy-deep sm:text-lg">{product.name}</h3>
          <p className="line-clamp-2 text-xs text-text-secondary sm:text-sm">{product.shortDescription}</p>
        </div>
      </Link>
      <div className="mt-auto flex flex-col gap-2 px-3 pb-3 sm:flex-row sm:gap-3 sm:px-5 sm:pb-5">
        <Link
          to={`/products/${product.id}`}
          className="flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-navy-primary px-2 py-1.5 text-[11px] font-semibold text-white transition hover:bg-navy-deep hover:shadow-cyan-glow sm:min-h-10 sm:rounded-xl sm:px-2.5 sm:py-2 sm:text-xs"
        >
          View Details <ArrowRight size={13} strokeWidth={2} />
        </Link>
        <a
          href={`https://wa.me/${whatsappNumber}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg border border-navy-primary/20 bg-white px-2 py-1.5 text-[11px] font-semibold text-navy-primary transition hover:bg-navy-primary hover:text-white sm:min-h-10 sm:rounded-xl sm:px-2.5 sm:py-2 sm:text-xs"
        >
          <WhatsAppIcon size={13} strokeWidth={2} />
          Enquire
        </a>
      </div>
    </GlassCard>
  );
}

