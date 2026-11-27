import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FileText, Award, CheckCircle, X, Maximize, Download,
  ExternalLink, Calendar, AlertTriangle, ZoomIn, ZoomOut,
} from 'lucide-react';
import { certificates } from '../data/certificates';
import GlassCard from '../components/common/GlassCard';
import SectionReveal from '../components/common/SectionReveal';
import WhatsAppButton from '../components/common/WhatsAppButton';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [zoom, setZoom] = useState(100);
  const reduceMotion = useReducedMotion();

  const openLightbox = (cert) => {
    setZoom(100);
    setSelectedCert(cert);
  };
  const closeLightbox = () => setSelectedCert(null);

  useEffect(() => {
    if (!selectedCert) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeLightbox();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedCert]);

  return (
    <div className="min-h-screen bg-bg">
      <WhatsAppButton />

      <section className="py-20 bg-white">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl font-bold text-navy-deep mb-4">Quality &amp; Certifications</h1>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Review the original certificate documents, issuing bodies and scopes supplied for A &amp; H MEDICARE.
              </p>
              <p className="mt-3 text-sm text-amber-700">
                Current surveillance status is pending client verification. Due dates are not confirmation that audits were completed.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {certificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  onClick={() => openLightbox(cert)}
                />
              ))}
            </div>

            <div className="mt-16">
              <GlassCard padding="p-8">
                <h3 className="text-xl font-bold text-navy-deep mb-6">Important Notes</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-600 mt-0.5 shrink-0" />
                    <p className="text-text-secondary text-sm leading-relaxed">
                      Certificate surveillance dates are tracked separately from expiry dates. 
                      The listed due dates do not confirm whether audits were completed; verify status with the client before publication.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-cyan-primary mt-0.5 shrink-0" />
                    <p className="text-text-secondary text-sm leading-relaxed">
                      A company-system certificate or listed product scope is not a claim that every individual product has separate certification or regulatory approval.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ExternalLink size={18} className="text-cyan-primary mt-0.5 shrink-0" />
                    <p className="text-text-secondary text-sm leading-relaxed">
                      Certificates can be verified through the respective issuing organizations. 
                      Verification details are available on each certificate.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-navy-deep/90 p-2 backdrop-blur-sm sm:p-5"
            onClick={closeLightbox}
            role="presentation"
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-dialog-title"
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-4 py-4 sm:px-6">
                <div className="min-w-0">
                  <h2 id="certificate-dialog-title" className="truncate text-lg font-bold text-navy-deep sm:text-xl">
                    {selectedCert.title}
                  </h2>
                  <p className="text-sm text-text-secondary">{selectedCert.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close certificate preview"
                  className="shrink-0 rounded-full p-2 text-text-secondary transition hover:bg-soft-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-primary"
                >
                  <X size={24} strokeWidth={2.5} />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-auto p-3 sm:p-6">
                <div className="sticky top-0 z-10 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-sm backdrop-blur">
                  <div className="flex items-center gap-2" role="group" aria-label="Certificate preview zoom controls">
                    <button
                      type="button"
                      onClick={() => setZoom((current) => Math.max(50, current - 25))}
                      disabled={zoom <= 50}
                      aria-label="Zoom out"
                      className="rounded-lg border border-slate-200 p-2 text-navy-primary transition hover:bg-soft-blue disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomOut size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(100)}
                      aria-label="Reset preview zoom"
                      className="min-w-14 rounded-lg px-2 py-2 text-sm font-semibold text-navy-deep hover:bg-soft-blue"
                    >
                      {zoom}%
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom((current) => Math.min(200, current + 25))}
                      disabled={zoom >= 200}
                      aria-label="Zoom in"
                      className="rounded-lg border border-slate-200 p-2 text-navy-primary transition hover:bg-soft-blue disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomIn size={18} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={selectedCert.image}
                      download
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-primary transition hover:bg-soft-blue sm:text-sm"
                    >
                      <Download size={16} /> Download PDF
                    </a>
                    <a
                      href={selectedCert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-navy-primary px-3 py-2 text-xs font-semibold text-white transition hover:bg-navy-deep sm:text-sm"
                    >
                      <ExternalLink size={16} /> Open full document
                    </a>
                  </div>
                </div>

                <figure className="mb-6 overflow-visible rounded-xl border border-slate-200 bg-slate-100 p-2 sm:p-4">
                  <img
                    src={selectedCert.previewImage}
                    alt={`Original ${selectedCert.title} certificate preview`}
                    className="mx-auto h-auto max-w-none shadow-md"
                    style={{ width: `${zoom}%` }}
                  />
                  <figcaption className="mt-3 text-center text-xs text-text-secondary">
                    Preview of the supplied certificate. Use the controls above to zoom.
                  </figcaption>
                </figure>

                <div className="grid gap-6 lg:grid-cols-2">
                  <section className="rounded-xl border border-slate-200 p-4 sm:p-5">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-navy-deep">
                      <FileText size={19} className="text-cyan-primary" /> Certificate information
                    </h3>
                    <div className="space-y-3">
                      <CertDetailRow label="Certificate Number" value={selectedCert.certificateNumber} />
                      <CertDetailRow label="Issuing Body" value={selectedCert.issuingOrganization} />
                      <CertDetailRow label={selectedCert.registrationLabel} value={selectedCert.registrationDate} />
                      <CertDetailRow label="Certificate Expiry" value={selectedCert.expiryDate} />
                    </div>
                  </section>

                  <section className="rounded-xl border border-slate-200 p-4 sm:p-5">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-navy-deep">
                      <Calendar size={19} className="text-cyan-primary" /> Surveillance audit due dates
                    </h3>
                    <div className="space-y-3">
                      <CertDetailRow label="1st Audit Due" value={selectedCert.firstSurveillanceDue} />
                      <CertDetailRow label="2nd Audit Due" value={selectedCert.secondSurveillanceDue} />
                    </div>
                    <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                      Audit due dates are distinct from certificate expiry. Current surveillance results have not been verified by the client.
                    </p>
                  </section>

                  <section className="rounded-xl border border-slate-200 p-4 sm:p-5 lg:col-span-2">
                    <h3 className="mb-3 text-lg font-bold text-navy-deep">{selectedCert.scopeLabel}</h3>
                    <p className="break-words text-sm leading-relaxed text-text-secondary">{selectedCert.scope}</p>
                  </section>

                  <section className="rounded-xl border border-slate-200 p-4 sm:p-5 lg:col-span-2">
                    <h3 className="mb-2 text-lg font-bold text-navy-deep">Certificate holder</h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {selectedCert.companyName}<br />
                      {selectedCert.companyAddress}
                    </p>
                    {selectedCert.note && (
                      <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                        {selectedCert.note}
                      </p>
                    )}
                  </section>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CertificateCard({ cert, onClick }) {
  return (
    <GlassCard
      className="group flex h-full flex-col hover:border-cyan-primary/50 hover:shadow-cyan-glow/50"
      padding="p-5 sm:p-6"
    >
      <div className="mb-5 flex items-start gap-4">
        <img
          src={cert.previewImage}
          alt={`${cert.title} certificate preview`}
          className="h-28 w-20 shrink-0 rounded-lg border border-slate-200 bg-white object-cover object-top shadow-sm"
          loading="lazy"
        />
        <div className="min-w-0 pt-1">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-primary/10 text-cyan-primary transition group-hover:bg-cyan-primary group-hover:text-white">
            <Award size={18} strokeWidth={2} />
          </div>
          <h3 className="text-lg font-bold text-navy-deep">{cert.title}</h3>
          <p className="text-xs leading-relaxed text-text-secondary">{cert.subtitle}</p>
        </div>
      </div>
      <div className="mb-5 flex-1 space-y-3">
        <CertRow label="Certificate No." value={cert.certificateNumber} />
        <CertRow label="Issued By" value={cert.issuingOrganization} />
        <CertRow label={cert.registrationLabel} value={cert.registrationDate} />
        <CertRow label="Certificate Expiry" value={cert.expiryDate} />
      </div>
      <div className="mb-4 rounded-xl border border-amber-100 bg-amber-50/60 p-3">
        <p className="flex items-start gap-2 text-[11px] font-medium leading-relaxed text-amber-800" role="status">
          <AlertTriangle size={14} strokeWidth={2} className="mt-0.5 shrink-0" />
          Surveillance status pending client verification
        </p>
      </div>
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="dialog"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-primary py-3 text-sm font-semibold text-white transition hover:bg-navy-deep hover:shadow-cyan-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
      >
        View certificate details <Maximize size={16} strokeWidth={2} />
      </button>
    </GlassCard>
  );
}

function CertRow({ label, value }) {
  return (
    <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-3 text-sm">
      <span className="text-text-secondary">{label}</span>
      <span className="break-words text-right font-medium text-navy-primary">{value}</span>
    </div>
  );
}

function CertDetailRow({ label, value }) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-slate-100 pb-3 last:border-0 last:pb-0 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] sm:gap-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">{label}</p>
      <p className="break-words text-sm text-navy-primary sm:text-right">{value}</p>
    </div>
  );
}
