import { useState } from 'react';
import { Heart, ShoppingBag, ShoppingCart, Star } from 'lucide-react';

export interface ProductItem {
    id: number;
    name: string;
    description?: string;
    price: number;
    originalPrice?: number;
    image?: string;
    badge?: {
        text: string;
        variant: 'new' | 'sale' | 'bestseller';
    };
    rating?: number;
    reviewCount?: number;
}

interface ProductCardProps {
    product: ProductItem;
}

const badgeStyles = {
    new: 'bg-emerald-600 text-white',
    sale: 'bg-red-500 text-white',
    bestseller: 'bg-blue-600 text-white',
};

export default function ProductCard({ product }: ProductCardProps) {
    const [wishlisted, setWishlisted] = useState(false);
    const rating = product.rating ?? 5;
    const reviewCount = product.reviewCount ?? 0;

    return (
        <div className="group bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm hover:shadow-md hover:border-blue-200 transition flex flex-col justify-between">
            <div>
                {/* Top Row: Badge + Wishlist Heart */}
                <div className="flex items-center justify-between mb-2 min-h-[22px]">
                    {product.badge ? (
                        <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${badgeStyles[product.badge.variant]}`}
                        >
                            {product.badge.text}
                        </span>
                    ) : (
                        <span />
                    )}

                    <button
                        type="button"
                        onClick={() => setWishlisted(!wishlisted)}
                        aria-label="Add to wishlist"
                        className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                    >
                        <Heart
                            className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : ''}`}
                        />
                    </button>
                </div>

                {/* Product Image */}
                <div className="h-36 sm:h-40 flex items-center justify-center p-2 mb-3">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                        />
                    ) : (
                        <ShoppingBag className="w-12 h-12 text-slate-300" />
                    )}
                </div>

                {/* Product Name */}
                <h3 className="text-sm font-bold text-slate-900 line-clamp-1 mb-1">
                    {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2.5">
                    <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                    star <= Math.round(rating)
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'fill-slate-200 text-slate-200'
                                }`}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-slate-400">({reviewCount})</span>
                </div>
            </div>

            <div>
                {/* Price */}
                <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-base font-extrabold text-slate-900">
                        ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">
                            ${product.originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Full-width Add to Cart Button */}
                <button
                    type="button"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    );
}
