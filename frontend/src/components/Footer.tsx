import { Link } from 'react-router-dom';
import appleStoreImg from '../assets/Footer/Apple App Store Icon Logo.png';
import googlePlayImg from '../assets/Footer/App Store Icon Logo.png';
import facebookImg from '../assets/SocialMedia/Facebook.png';
import instagramImg from '../assets/SocialMedia/Instagram.png';
import youtubeImg from '../assets/SocialMedia/YouTube.png';
import tiktokImg from '../assets/SocialMedia/Tiktok.png';
import gmailImg from '../assets/SocialMedia/Gmail.png';

const shopLinks = [
    'Laptops',
    'Smartphones & Accessories',
    'Audio & Headphones',
    'Wearables',
    'Computers & Accessories',
    'Smart Home',
];

const companyLinks = [
    { label: 'About Us', to: '/about' },
    { label: 'Our Mission', to: '/mission' },
    { label: 'Blog', to: '/blog' },
    { label: 'Careers', to: '/careers' },
    { label: 'Press', to: '/press' },
    { label: 'Contact Us', to: '/contact' },
];

const supportLinks = [
    { label: 'Help Center', to: '/help' },
    { label: 'Shipping Info', to: '/shipping' },
    { label: 'Returns & Refunds', to: '/returns' },
    { label: 'Track Order', to: '/orders' },
    { label: 'FAQs', to: '/faqs' },
];

const socialLinks = [
    { name: 'Facebook', icon: facebookImg, href: '#facebook' },
    { name: 'Instagram', icon: instagramImg, href: '#instagram' },
    { name: 'YouTube', icon: youtubeImg, href: '#youtube' },
    { name: 'TikTok', icon: tiktokImg, href: '#tiktok' },
    { name: 'Gmail', icon: gmailImg, href: 'mailto:support@nexacommerce.com' },
];

export default function Footer() {
    return (
        <footer className="bg-[#0b1120] text-slate-300 mt-16 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
                    {/* Brand & Socials */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="inline-flex flex-col leading-none mb-4">
                            <span className="text-2xl font-extrabold tracking-tight text-white">
                                Nexa<span className="text-blue-500">Commerce</span>
                            </span>
                            <span className="text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mt-1">
                                Tech for Everyday Life
                            </span>
                        </Link>
                        <p className="text-sm text-slate-400 leading-relaxed mb-5">
                            Innovative electronics for a smarter, brighter tomorrow.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    aria-label={item.name}
                                    className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-blue-600 flex items-center justify-center transition-colors p-1.5"
                                >
                                    <img
                                        src={item.icon}
                                        alt={item.name}
                                        className="w-full h-full object-contain"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="text-sm font-bold text-white mb-4">Shop</h3>
                        <ul className="space-y-2.5 text-sm">
                            {shopLinks.map((cat) => (
                                <li key={cat}>
                                    <Link
                                        to={`/products?category=${encodeURIComponent(cat)}`}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {cat}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-sm font-bold text-white mb-4">Company</h3>
                        <ul className="space-y-2.5 text-sm">
                            {companyLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.to}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-sm font-bold text-white mb-4">Support</h3>
                        <ul className="space-y-2.5 text-sm">
                            {supportLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.to}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Download Our App */}
                    <div className="lg:border-l lg:border-slate-800 lg:pl-6">
                        <h3 className="text-sm font-bold text-white mb-2">Download Our App</h3>
                        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                            Get the best shopping experience on the go.
                        </p>
                        <div className="flex flex-col items-start gap-2.5">
                            <a
                                href="#app-store"
                                className="w-36 h-11 flex items-center justify-center rounded-lg overflow-hidden border border-slate-700 hover:border-slate-500 transition bg-black px-2"
                            >
                                <img
                                    src={appleStoreImg}
                                    alt="Download on the App Store"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </a>
                            <a
                                href="#google-play"
                                className="w-36 h-11 flex items-center justify-center rounded-lg overflow-hidden border border-slate-700 hover:border-slate-500 transition bg-black px-2"
                            >
                                <img
                                    src={googlePlayImg}
                                    alt="Get it on Google Play"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                    <p>&copy; {new Date().getFullYear()} NexaCommerce. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <Link to="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <span className="text-slate-600">|</span>
                        <Link to="/terms" className="hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                        <span className="text-slate-600">|</span>
                        <Link to="/sitemap" className="hover:text-white transition-colors">
                            Sitemap
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
