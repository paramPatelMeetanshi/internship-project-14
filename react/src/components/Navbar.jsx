import { useNavigate, Link } from 'react-router-dom';
import { Search, User, ShoppingCart, Home } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <nav className="w-full flex flex-col">
            {/* Row 1: Promo Bar */}
            <div className="w-full py-2 bg-[rgb(125,84,73)] text-white text-center text-[10px] md:text-sm font-medium tracking-wide px-4">
                FREE SHIPPING ON ORDERS OVER $100 — SHOP NOW
            </div>

            {/* Row 2: Search, Logo, User/Cart */}
            <div className="w-full bg-white border-b border-gray-100">
                <div className="w-full px-4 md:px-10 py-4 flex items-center justify-between">
                    {/* Left: Search Icon */}
                    <div className="flex-1 flex justify-start">
                        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors group" aria-label="Search">
                            <Search className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
                        </button>
                    </div>

                    {/* Center: Logo (Icon + Name) */}
                    <div
                        onClick={() => navigate('/')}
                        className="flex-1 flex justify-center items-center gap-2 cursor-pointer"
                    >
                        <Home className="w-8 h-8 text-[rgb(125,84,73)]" strokeWidth={1} />
                        <h1 className="font-newsreader text-3xl md:text-4xl italic font-extralight tracking-tight text-black">
                            Dwell
                        </h1>
                    </div>

                    {/* Right: User & Cart */}
                    <div className="flex-1 flex justify-end items-center gap-4 md:gap-8">
                        <button className="flex items-center group" aria-label="User Profile">
                            <User className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
                        </button>
                        <button className="relative p-2 group" aria-label="Shopping Cart">
                            <ShoppingCart className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
                            <span className="absolute top-1 right-1 bg-[rgb(125,84,73)] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                0
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Row 3: Menu links */}
            <div className="w-full bg-white border-b border-gray-100 hidden md:block">
                <div className="w-full px-4 py-3">
                    <ul className="flex justify-center items-center gap-12 text-base tracking-wide text-gray-700 font-newsreader">
                        <li><Link to="/collection?category=bath" className="nav-link hover:text-black transition-colors">Bath</Link></li>
                        <li><Link to="/collection?category=decor" className="nav-link hover:text-black transition-colors">Decor</Link></li>
                        <li><Link to="/collection?category=bedding" className="nav-link hover:text-black transition-colors">Bedding</Link></li>
                        <li><Link to="/collection?category=sale" className="nav-link hover:text-black transition-colors">Sale</Link></li>
                        <li><Link to="/collection?category=inspiration" className="nav-link hover:text-black transition-colors">Inspiration</Link></li>
                    </ul>
                </div>
            </div>

            {/* Mobile Menu Row 3 */}
            <div className="md:hidden w-full bg-white border-b border-gray-100 overflow-x-auto">
                <ul className="flex justify-center items-center whitespace-nowrap px-4 py-3 gap-8 text-sm text-gray-700 font-newsreader">
                    <li><Link to="/collection?category=bath">Bath</Link></li>
                    <li><Link to="/collection?category=decor">Decor</Link></li>
                    <li><Link to="/collection?category=bedding">Bedding</Link></li>
                    <li><Link to="/collection?category=sale">Sale</Link></li>
                    <li><Link to="/collection?category=inspiration">Inspiration</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
