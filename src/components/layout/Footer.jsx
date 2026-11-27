import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { categories } from '../../data/categories';
import { companyInfo } from '../../data/certificates';

const companyLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Products', href: '/products' },
  { name: 'Quality & Certifications', href: '/certifications' },
  { name: 'Contact Us', href: '/contact' },
];
const currentYear = new Date().getFullYear();

export default function Footer() {
  const whatsappNumber = companyInfo.whatsappNumber.replace(/\D/g, '');

  return (
    <footer className="bg-navy-deep py-14 text-white sm:py-16">
      <div className="container-max">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-3" aria-label="Ocean Care Home">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-primary text-lg font-extrabold tracking-tighter text-navy-deep">
                OC
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-bold tracking-[0.12em]">OCEAN CARE</span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-secondary">
                  A &amp; H MEDICARE
                </span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-7 text-white/65">
              Healthcare products by A &amp; H MEDICARE, made available under the Ocean Care brand.
            </p>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-secondary">Company</h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-white/70 transition hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-secondary">Product Categories</h2>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to="/products" className="text-sm text-white/70 transition hover:text-white">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-secondary">Contact</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-cyan-secondary" />
                <span className="text-sm leading-6 text-white/70">{companyInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-cyan-secondary" />
                <a href={`tel:${companyInfo.phone}`} className="text-sm text-white/70 transition hover:text-white">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-cyan-secondary" />
                <a href={`mailto:${companyInfo.email}`} className="break-all text-sm text-white/70 transition hover:text-white">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon size={17} className="shrink-0 text-cyan-secondary" />
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  WhatsApp enquiries
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-white/55">
            © {currentYear} A &amp; H MEDICARE | Ocean Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
