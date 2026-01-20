import { useNavigate } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Twitter, Home } from 'lucide-react';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="bg-[#E9E4E0] text-[rgb(125,84,73)] pb-8 px-4 md:px-10 overflow-hidden">
            <div className="max-w-full mx-auto space-y-16">

                {/* Newsletter Section */}
                <div className="border-b border-[rgb(125,84,73)]/10 py-12">
                    <p className="font-outfit text-[10px] uppercase tracking-[0.3em] mb-4">Newsletter</p>
                    <div className="flex flex-col md:flex-row items-baseline justify-between gap-4">
                        <div className="w-full md:w-1/2 relative">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-transparent border-none py-1 w-full font-newsreader italic text-xl focus:outline-none placeholder-[rgb(125,84,73)]/50"
                            />
                            <div className="h-[1px] w-full bg-[rgb(125,84,73)]/30 mt-1" />
                        </div>
                        <button className="font-outfit text-xs uppercase tracking-[0.2em] font-semibold border-b border-transparent hover:border-[rgb(125,84,73)] transition-all duration-300 pb-1">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* Main Content Sections */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

                    {/* Brand Logo Section - Matching Navbar */}
                    <div
                        onClick={() => navigate('/')}
                        className="md:col-span-5 flex items-center gap-2 cursor-pointer"
                    >
                        <Home className="w-10 h-10 text-[rgb(125,84,73)]" strokeWidth={1} />
                        <h2 className="font-newsreader italic font-extralight text-5xl md:text-6xl lg:text-8xl text-[rgb(125,84,73)]">
                            Dwell
                        </h2>
                    </div>

                    {/* Link Columns */}
                    <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {/* Shop Column */}
                        <div className="space-y-6 md:border-l md:border-[rgb(125,84,73)]/20 md:pl-8">
                            <h4 className="font-outfit text-[12px] lg:text-[15px] uppercase tracking-[0.3em] mb-4">Shop</h4>
                            <ul className="space-y-3 font-outfit font-extralight text-md opacity-80">
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Sale</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Decor</a></li>
                            </ul>
                        </div>

                        {/* Customer Care Column */}
                        <div className="space-y-6 md:border-l md:border-[rgb(125,84,73)]/20 md:pl-8">
                            <h4 className="font-outfit text-[12px] lg:text-[15px] uppercase tracking-[0.3em] mb-4">Customer Care</h4>
                            <ul className="space-y-3 font-outfit font-extralight text-md opacity-80">
                                <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Shipping</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Returns</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Contact</a></li>
                            </ul>
                        </div>

                        {/* Information Column */}
                        <div className="space-y-6 md:border-l md:border-[rgb(125,84,73)]/20 md:pl-8">
                            <h4 className="font-outfit text-[12px] lg:text-[15px] uppercase tracking-[0.3em] mb-4">Information</h4>
                            <ul className="space-y-3 font-outfit font-extralight text-md opacity-80">
                                <li><a href="#" className="hover:opacity-100 transition-opacity">About us</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Blog</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Responsible Design</a></li>
                                <li><a href="#" className="hover:opacity-100 transition-opacity">Care & Maintenance</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-[rgb(125,84,73)]/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-outfit text-[10px] tracking-wider opacity-60">
                        © 2026 ABCD, ABCD
                    </p>
                    <div className="flex items-center gap-6 opacity-60">
                        <a href="#" className="hover:opacity-100 transition-opacity"><Facebook className="w-4 h-4" /></a>
                        <a href="#" className="hover:opacity-100 transition-opacity"><Instagram className="w-4 h-4" /></a>
                        <a href="#" className="hover:opacity-100 transition-opacity"><Youtube className="w-4 h-4" /></a>
                        <a href="#" className="hover:opacity-100 transition-opacity"><Twitter className="w-4 h-4" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
