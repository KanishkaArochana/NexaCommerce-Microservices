import ProductCard, { type ProductItem } from '../features/products/ProductCard';
import mainBannerImg from '../assets/MainBannerImg.png';
import TrustStrip from '../components/TrustStrip';
import ShopByCategory from '../components/ShopByCategory';

const sampleProducts: ProductItem[] = [
    { id: 1, name: 'Wireless Headphones', description: 'High-quality noise-cancelling headphones.', price: 99.99 },
    { id: 2, name: 'Smart Watch', description: 'Track fitness, heart rate, and notifications.', price: 149.99 },
    { id: 3, name: 'Mechanical Keyboard', description: 'RGB backlit tactile mechanical keyboard.', price: 79.99 },
];

export default function HomePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Hero / Main Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-[#f5f6f8] border border-slate-200/80 mb-4 shadow-sm">
                {/* Curved Blue Background Shape on the Right (replaces the red shape) */}
                <div
                    className="pointer-events-none hidden md:block absolute -right-24 -top-24 h-[140%] w-[48%] rounded-l-[100%] bg-blue-600"
                    aria-hidden="true"
                />

                <div className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-6 py-10 sm:px-10 md:px-14 md:py-14">
                    {/* Left Content (unchanged) */}
                    <div className="max-w-lg z-10">
                        <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-blue-600 mb-3">
                            Next-Gen Technology
                        </p>

                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-4">
                            Next-Level <br />
                            Tech for{' '}
                            <span className="text-blue-600">Everyday Life</span>
                        </h1>

                        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-7">
                            Discover the latest gadgets, smarter devices, and accessories for work, play, and everything in between.
                        </p>

                        <a
                            href="#featured-products"
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-lg transition-colors shadow-sm"
                        >
                            Shop Now
                            <span aria-hidden="true">&rarr;</span>
                        </a>
                    </div>

                    {/* Right Product Image */}
                    <div className="relative z-10 flex justify-center md:justify-end">
                        <img
                            src={mainBannerImg}
                            alt="Tech gadgets including laptop, headphones, smartphone, smartwatch, earbuds, and speaker"
                            className="w-full max-w-md md:max-w-lg lg:max-w-xl object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* Trust Strip */}
            <TrustStrip />

            {/* Shop by Category */}
            <ShopByCategory />

            {/* Featured Products */}
            <h2 id="featured-products" className="text-2xl font-bold text-gray-900 mb-6 scroll-mt-8">
                Featured Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sampleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}