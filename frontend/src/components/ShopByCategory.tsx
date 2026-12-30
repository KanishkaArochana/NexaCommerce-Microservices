import { useRef } from 'react';
import { Link } from 'react-router-dom';
import laptopsImg from '../assets/ShopCategory/Laptops.png';
import smartphonesImg from '../assets/ShopCategory/Smartphones & Accessories.png';
import audioImg from '../assets/ShopCategory/Audio & Headphones.png';
import wearableImg from '../assets/ShopCategory/Wearable.png';
import computersImg from '../assets/ShopCategory/Computers & Accessories.png';
import smartHomeImg from '../assets/ShopCategory/Smart Home.png';

const categories = [
    { name: 'Laptops', image: laptopsImg },
    { name: 'Smartphones & Accessories', image: smartphonesImg },
    { name: 'Computers & Accessories', image: computersImg },
    { name: 'Audio & Headphones', image: audioImg },
    { name: 'Wearables', image: wearableImg },
    { name: 'Smart Home', image: smartHomeImg },
];

export default function ShopByCategory() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);
    const hasDragged = useRef(false);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!scrollRef.current) return;
        isDragging.current = true;
        hasDragged.current = false;
        startX.current = e.pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current || !scrollRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX.current) * 1.5;
        if (Math.abs(walk) > 5) hasDragged.current = true;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
    };

    const stopDragging = () => {
        isDragging.current = false;
    };

    return (
        <section className="my-10">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Shop by Category</h2>
                <Link
                    to="/products"
                    className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 transition-colors"
                >
                    Explore All Categories <span aria-hidden="true">&rarr;</span>
                </Link>
            </div>

            <div
                ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={stopDragging}
                onMouseLeave={stopDragging}
                onWheel={(e) => {
                    if (e.deltaY !== 0) {
                        e.currentTarget.scrollLeft += e.deltaY;
                    }
                }}
                className="flex overflow-x-auto gap-3 pb-2 select-none cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:cursor-default"
            >
                {categories.map((cat) => (
                    <Link
                        key={cat.name}
                        to={`/products?category=${encodeURIComponent(cat.name)}`}
                        onClick={(e) => {
                            if (hasDragged.current) e.preventDefault();
                        }}
                        draggable={false}
                        className="group shrink-0 w-28 h-28 sm:w-32 sm:h-32 lg:w-auto lg:h-auto bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-between text-center hover:border-blue-500 hover:shadow-md transition"
                    >
                        <div className="h-14 sm:h-16 lg:h-20 w-full flex items-center justify-center mb-1">
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                            />
                        </div>
                        <span className="text-[11px] sm:text-xs lg:text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                            {cat.name}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
