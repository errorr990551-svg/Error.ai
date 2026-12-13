import { Mail, MapPin, Phone, Star } from 'lucide-react';
import AuditForm from '../components/common/AuditForm';
import { WhatsAppIcon } from '../components/common/WhatsAppButton';
import { whatsappUrl } from '../utils/contact';
import { BUSINESS } from '../seo/config';
import { trackCallClick, trackWhatsappClick } from '../utils/analytics';

const phoneDisplay = BUSINESS.telephone.replace('-', ' ');
const phoneHref = `tel:${BUSINESS.telephone.replace(/-/g, '')}`;

const CONTACTS = [
  { icon: <Phone size={18} className="text-brand-orange" />, bg: 'bg-orange-50', label: 'Call us', value: phoneDisplay, href: phoneHref, onClick: () => trackCallClick(BUSINESS.telephone) },
  { icon: <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />, bg: 'bg-green-50', label: 'WhatsApp', value: phoneDisplay, href: whatsappUrl(), external: true, onClick: () => trackWhatsappClick() },
  { icon: <Mail size={18} className="text-purple-500" />, bg: 'bg-purple-50', label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
  { icon: <Star size={18} className="text-amber-500" />, bg: 'bg-amber-50', label: 'Reviews', value: 'Read our Google reviews', href: BUSINESS.googleReviewsUrl, external: true },
  { icon: <MapPin size={18} className="text-red-500" />, bg: 'bg-red-50', label: 'Location', value: 'India (remote-first), working with clients across India and abroad' },
];

const FreeAudit = () => (
  <div className="bg-brand-offwhite min-h-screen font-sans selection:bg-brand-orange selection:text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
      <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-start">
        <div className="mb-16 lg:mb-0">
          <div className="text-brand-orange font-bold tracking-widest text-[16px] uppercase mb-4">Contact us</div>
          <h1 className="text-[40px] md:text-[4rem] font-[800] text-brand-dark tracking-[-0.05em] mb-8 leading-[1.15] font-heading pb-2">
            Contact Errorr &amp; Book a Free Audit
          </h1>
          <p className="text-gray-500 text-lg mb-10 max-w-md leading-relaxed font-medium">
            Tell us about your business and the products you want to sell. In a free 30-minute call we&apos;ll review your website,
            your Google search data and your current enquiry sources, and show you where buyers are being lost and how to fix it.
          </p>

          <ul className="space-y-6">
            {CONTACTS.map((c) => {
              const inner = (
                <>
                  <span className={`w-10 h-10 rounded-full ${c.bg} flex items-center justify-center flex-shrink-0`}>{c.icon}</span>
                  <span>
                    <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider">{c.label}</span>
                    <span className="block text-brand-dark font-bold text-sm">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      onClick={c.onClick}
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex items-center gap-4 group hover:opacity-80 transition-opacity"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="mt-10 text-sm text-gray-500 max-w-md">
            Prefer to talk now? Call or WhatsApp us on <a href={phoneHref} className="font-bold text-brand-dark">{phoneDisplay}</a>.
          </p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-50">
          <h2 className="text-xl font-bold text-brand-dark mb-6 font-heading">Get your free audit</h2>
          <AuditForm />
        </div>
      </div>
    </div>
  </div>
);

export default FreeAudit;
