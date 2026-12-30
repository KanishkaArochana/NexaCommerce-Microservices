import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, ChevronDown, Menu, X } from 'lucide-react';

const categories = [
  'Laptops',
  'Smartphones & Accessories',
  'Audio & Headphones',
  'Wearables',
  'Computers & Accessories',
  'Smart Home',
];

export default function Navbar() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;
    const closeMenus = () => {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
                {/* Brand Logo */}
                <Link to="/" onClick={closeMenus} className="flex flex-col leading-none shrink-0">
                    <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900">
                        Nexa<span className="text-blue-600">Commerce</span>
                    </span>
                    <span className="text-[8px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] text-slate-400 uppercase mt-0.5 sm:mt-1">
                        Tech for Everyday Life
                    </span>
                </Link>

                {/* Right: Search Bar + User + Cart + Hamburger */}
                <div className="flex items-center gap-1.5 sm:gap-3 flex-1 justify-end md:flex-initial md:order-3 min-w-0">
                    <div className="flex items-center bg-slate-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 flex-1 max-w-[180px] sm:max-w-xs md:w-56 lg:w-72 border border-slate-300 focus-within:border-blue-500 focus-within:bg-white transition min-w-0">
                        <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 mr-1.5 sm:mr-2 shrink-0" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent text-xs sm:text-sm text-slate-700 placeholder-slate-400 outline-none w-full min-w-0"
                        />
                    </div>

                    <Link to="/login" className="p-1.5 sm:p-2 text-slate-700 hover:text-blue-600 transition-colors" title="Account / Login">
                        <User className="w-4 h-4 sm:w-5 sm:h-5" />
                    </Link>

                    <Link to="/cart" className="relative p-1.5 sm:p-2 text-slate-700 hover:text-blue-600 transition-colors" title="Shopping Cart">
                        <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span className="absolute -top-0.5 -right-0.5 bg-blue-600 text-white text-[10px] sm:text-[11px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center">
                            0
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-1.5 sm:p-2 text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Navigation Links (Shared for Desktop & Mobile) */}
                <div
                    className={`${
                        mobileMenuOpen ? 'flex' : 'hidden'
                    } w-full flex-col gap-3 pt-3 border-t border-slate-200 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pt-0 md:border-t-0 md:order-2`}
                >
                    <Link
                        to="/"
                        onClick={closeMenus}
                        className={`text-sm font-semibold py-1 transition-colors ${
                            isActive('/') ? 'text-slate-900 md:border-b-2 md:border-blue-600' : 'text-slate-600 hover:text-blue-600'
                        }`}
                    >
                        Home
                    </Link>

                    <Link
                        to="/products"
                        onClick={closeMenus}
                        className={`text-sm font-semibold py-1 transition-colors ${
                            isActive('/products') ? 'text-slate-900 md:border-b-2 md:border-blue-600' : 'text-slate-600 hover:text-blue-600'
                        }`}
                    >
                        Product
                    </Link>

                    {/* Category Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setDropdownOpen(true)}
                        onMouseLeave={() => setDropdownOpen(false)}
                    >
                        <button
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-blue-600 py-1 transition-colors cursor-pointer"
                        >
                            <span>Category</span>
                            <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {dropdownOpen && (
                            <div className="md:absolute md:left-0 md:top-full md:pt-2 md:w-52 z-50">
                                <div className="bg-white md:border md:border-slate-200 md:rounded-xl md:shadow-lg py-1 md:py-2 pl-3 md:pl-0">
                                    {categories.map((cat) => (
                                        <Link
                                            key={cat}
                                            to={`/products?category=${encodeURIComponent(cat)}`}
                                            onClick={closeMenus}
                                            className="block px-3 md:px-4 py-1.5 md:py-2 text-sm text-slate-600 md:text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                        >
                                            {cat}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <Link
                        to="/contact"
                        onClick={closeMenus}
                        className={`text-sm font-semibold py-1 transition-colors ${
                            isActive('/contact') ? 'text-slate-900 md:border-b-2 md:border-blue-600' : 'text-slate-600 hover:text-blue-600'
                        }`}
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </nav>
    );
}
