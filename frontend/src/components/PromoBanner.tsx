import { Link } from 'react-router-dom';
import laptopBannerImg from '../assets/PromoBanner/Laptop.jpg';
import audioBannerImg from '../assets/PromoBanner/Audio.jpg';

const promoItems = [
    {
        title: 'Power Meets Portability',
        subtitle: 'Latest Laptops for Work, Create & Play',
        cta: 'Shop Laptops',
        to: `/products?category=${encodeURIComponent('Laptops')}`,
        image: laptopBannerImg,
    },
    {
        title: 'Pure Sound Experience',
        subtitle: 'Headphones & Audio for Every Beat',
        cta: 'Shop Audio',
        to: `/products?category=${encodeURIComponent('Audio & Headphones')}`,
        image: audioBannerImg,
    },
];

export default function PromoBanner() {
    return (
        <section className="my-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {promoItems.map((item) => (
                <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-2xl min-h-[200px] sm:min-h-[220px] flex items-center shadow-sm"
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-transparent" />

                    <div className="relative z-10 p-6 sm:p-8 max-w-xs text-white">
                        <h3 className="text-xl sm:text-2xl font-extrabold leading-tight mb-2">
                            {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200 mb-5 leading-relaxed">
                            {item.subtitle}
                        </p>
                        <Link
                            to={item.to}
                            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
                        >
                            <span>{item.cta}</span>
                            <span aria-hidden="true">&rarr;</span>
                        </Link>
                    </div>
                </div>
            ))}
        </section>
    );
}
