import ProductCard, { type ProductItem } from '../features/products/ProductCard';

const sampleProducts: ProductItem[] = [
    { id: 1, name: 'Wireless Headphones', description: 'High-quality noise-cancelling headphones.', price: 99.99 },
    { id: 2, name: 'Smart Watch', description: 'Track fitness, heart rate, and notifications.', price: 149.99 },
    { id: 3, name: 'Mechanical Keyboard', description: 'RGB backlit tactile mechanical keyboard.', price: 79.99 },
];

export default function HomePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Hero Banner */}
            <div className="bg-indigo-600 rounded-2xl p-8 mb-10 text-white">
                <h1 className="text-3xl sm:text-4xl font-bold mb-2">Welcome to NexaCommerce</h1>
                <p className="text-indigo-100 text-lg">
                    Discover quality products powered by our Microservices Architecture.
                </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sampleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}