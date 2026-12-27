import { Mail, MapPin, Phone, Star } from 'lucide-react';
import AuditForm from '../components/common/AuditForm';
import { WhatsAppIcon } from '../components/common/WhatsAppButton';
import { whatsappUrl } from '../utils/contact';
import { BUSINESS, STATIC_PAGES } from '../seo/config';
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

const AUDIT_CHECKS = [
  { title: 'Your website', text: 'How fast it loads on a phone, whether Google can read every page, and whether each product or service has a page a buyer can decide from.' },
  { title: 'Your Search Console data', text: 'The searches you already appear for, the ones where you are close to page one, and pages that are losing clicks. This is often where the quickest wins are.' },
  { title: 'Your enquiry sources', text: 'Where enquiries come from today, such as marketplaces, referrals, ads or your website, and which of them actually turn into orders.' },
  { title: 'Your Google profile and listings', text: 'Whether your Google Business Profile is complete and your name, address and phone number are consistent across directories.' },
  { title: 'Your competitors', text: 'Who ranks for the searches your buyers make, and what their pages do that yours do not.' },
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

      <section className="mt-20">
        <h2 className="text-3xl md:text-4xl font-[800] text-brand-dark tracking-tight mb-8 font-heading">What we look at in your free audit</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUDIT_CHECKS.map((c) => (
            <div key={c.title} className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-brand-dark mb-2 font-heading">{c.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="mb-12 lg:mb-0">
          <h2 className="text-3xl md:text-4xl font-[800] text-brand-dark tracking-tight mb-6 font-heading">What you get from the call</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            By the end of the call you will know what we found, the few fixes that would make the biggest difference first, and
            our honest view on whether SEO, Google Ads, a new website or LinkedIn outreach should come first for your business.
          </p>
          <p className="text-gray-600 leading-relaxed">
            If we are not the right fit, we will say so. Our published case study is Iotaflow, a flow meter manufacturer, where two
            years of SEO and content work produced more than 300 enquiries with an average order value above ₹2 lakh.
          </p>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-[800] text-brand-dark tracking-tight mb-6 font-heading">Frequently asked questions</h2>
          {STATIC_PAGES['/free-audit/'].faqs.map(({ q, a }) => (
            <div key={q} className="mb-5">
              <h3 className="font-bold text-brand-dark mb-1">{q}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export default FreeAudit;
