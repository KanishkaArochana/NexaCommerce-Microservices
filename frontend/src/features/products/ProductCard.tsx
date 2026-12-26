import { ShoppingBag } from 'lucide-react';

export interface ProductItem {
    id: number;
    name: string;
    description: string;
    price: number;
}

interface ProductCardProps {
    product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
                <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">
                    <ShoppingBag className="w-12 h-12" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{product.description}</p>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-indigo-600">
                    ${product.price.toFixed(2)}
                </span>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition cursor-pointer">
                    Add to Cart
                </button>
            </div>
        </div>
    );
}