import { Link } from 'react-router-dom';
import { BUSINESS } from '../../seo/config';

const Footer = () => (
    <footer className="bg-[#050505] text-white pt-16 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                <div className="md:col-span-1">
                    <div className="mb-6">
                        <Link to="/" className="font-heading font-black text-3xl tracking-tighter text-white">
                            Errorr<span className="text-brand-orange">.</span>in
                        </Link>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8 pr-4">
                        Industrial SEO and B2B lead generation for manufacturers across India.
                    </p>
                    <div className="flex space-x-3">
                        {['in', 'ig', 'tw', 'yt'].map(icon => (
                            <div key={icon} className="w-10 h-10 rounded-md bg-gray-900 flex items-center justify-center hover:bg-brand-orange-button text-gray-400 hover:text-white transition-colors cursor-pointer border border-gray-800 uppercase text-xs font-bold">
                                {icon}
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-sm font-bold tracking-widest uppercase mb-6 text-white">Services</p>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li><Link to="/services/industrial-seo/" className="hover:text-brand-orange transition-colors">Industrial SEO</Link></li>
                        <li><Link to="/services/b2b-lead-generation/" className="hover:text-brand-orange transition-colors">B2B Lead Generation</Link></li>
                        <li><Link to="/services/google-ads/" className="hover:text-brand-orange transition-colors">Google Ads</Link></li>
                        <li><Link to="/services/website-design/" className="hover:text-brand-orange transition-colors">Website Design</Link></li>
                        <li><Link to="/services/export-marketing/" className="hover:text-brand-orange transition-colors">Export Marketing</Link></li>
                        <li><Link to="/services/linkedin-abm/" className="hover:text-brand-orange transition-colors">LinkedIn ABM</Link></li>
                    </ul>
                </div>

                <div>
                    <p className="text-sm font-bold tracking-widest uppercase mb-6 text-white">Industries</p>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li><Link to="/services/industrial-seo/for/cnc-machining/" className="hover:text-brand-orange transition-colors">CNC Machining</Link></li>
                        <li><Link to="/services/industrial-seo/for/injection-moulding/" className="hover:text-brand-orange transition-colors">Injection Moulding</Link></li>
                        <li><Link to="/services/industrial-seo/for/die-casting/" className="hover:text-brand-orange transition-colors">Die Casting</Link></li>
                        <li><Link to="/services/industrial-seo/for/forging/" className="hover:text-brand-orange transition-colors">Forging</Link></li>
                        <li><Link to="/services/industrial-seo/for/sheet-metal-fabrication/" className="hover:text-brand-orange transition-colors">Sheet Metal Fabrication</Link></li>
                        <li><Link to="/services/industrial-seo/for/auto-components/" className="hover:text-brand-orange transition-colors">Auto Components</Link></li>
                        <li><Link to="/services/industrial-seo/for/pumps/" className="hover:text-brand-orange transition-colors">Pumps</Link></li>
                        <li><Link to="/services/industrial-seo/for/valves/" className="hover:text-brand-orange transition-colors">Valves</Link></li>
                    </ul>
                </div>

                <div>
                    <p className="text-sm font-bold tracking-widest uppercase mb-6 text-white">Company</p>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li><Link to="/about/" className="hover:text-brand-orange transition-colors">About Us</Link></li>
                        <li><Link to="/free-audit/" className="hover:text-brand-orange transition-colors">Contact</Link></li>
                        <li><Link to="/case-studies/iotaflow/" className="hover:text-brand-orange transition-colors">Case Studies</Link></li>
                        <li><Link to="/case-studies/sakshi-forge/" className="hover:text-brand-orange transition-colors">Sakshi Forge Project</Link></li>
                        <li><Link to="/resources/" className="hover:text-brand-orange transition-colors">Guides for Manufacturers</Link></li>
                        <li><Link to="/digital-marketing/ranchi/" className="hover:text-brand-orange transition-colors">Digital Marketing in Ranchi</Link></li>
                        <li><Link to="/digital-marketing/mumbai/" className="hover:text-brand-orange transition-colors">Digital Marketing in Mumbai</Link></li>
                        <li><Link to="/digital-marketing/delhi/" className="hover:text-brand-orange transition-colors">Digital Marketing in Delhi NCR</Link></li>
                        <li><Link to="/digital-marketing/bangalore/" className="hover:text-brand-orange transition-colors">Digital Marketing in Bangalore</Link></li>
                        <li><Link to="/digital-marketing/kolkata/" className="hover:text-brand-orange transition-colors">Digital Marketing in Kolkata</Link></li>
                        <li><Link to="/privacy-policy/" className="hover:text-brand-orange transition-colors">Privacy Policy</Link></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs">
                <p>&copy; {new Date().getFullYear()} Errorr.in. Founded by Akshat Raj. All rights reserved.</p>
                <p className="mt-4 md:mt-0 flex flex-wrap gap-x-5 gap-y-2">
                    <a href={`mailto:${BUSINESS.email}`} className="hover:text-white transition-colors">{BUSINESS.email}</a>
                    <a href={`tel:${BUSINESS.telephone.replace(/-/g, '')}`} className="hover:text-white transition-colors">{BUSINESS.telephone.replace('-', ' ')}</a>
                    <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
                    <a href={BUSINESS.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google reviews</a>
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;
