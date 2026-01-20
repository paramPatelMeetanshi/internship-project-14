import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const allProducts = [
    {
        id: 1,
        category: 'bedding',
        name: "Brushed Cotton Duvet Cover",
        price: "$310.00",
        images: ["/images/product1.jpg", "/images/product1-hover.png"]
    },
    {
        id: 2,
        category: 'bedding',
        name: "Vintage Linen Bed Blanket",
        price: "$489.00",
        images: ["/images/product2.webp", "/images/product2-hover.png"]
    },
    {
        id: 3,
        category: 'mattress',
        name: "Cotton Mattress Protector",
        price: "$140.00",
        images: ["/images/product3.webp", "/images/product3-hover.png"]
    },
    {
        id: 4,
        category: 'bedding',
        name: "Linen Pillowcase Set",
        price: "$119.00",
        images: ["/images/product4.webp", "/images/product4-hover.png"]
    },
    {
        id: 5,
        category: 'bedding',
        name: "Vintage Linen Euro Pillow Cover",
        price: "$139.00",
        images: ["/images/product5.webp", "/images/product5-hover.png"]
    },
    {
        id: 6,
        category: 'bedding',
        name: "Java Linen Studio Set",
        price: "$425.00",
        images: ["/images/product6.webp", "/images/product6-hover.png"]
    },
    {
        id: 7,
        category: 'bath',
        name: "Waffle Bath Towel",
        price: "$45.00",
        images: ["/images/cat-bath-new.jpg", "/images/cat-bath.webp"]
    },
    {
        id: 8,
        category: 'decor',
        name: "Glass Carafe",
        price: "$65.00",
        images: ["/images/cat-decor-new.webp", "/images/cat-decor.webp"]
    },
    {
        id: 9,
        category: 'comforters',
        name: "Organic Breeze Comforter",
        price: "$285.00",
        images: ["/images/cat-comforters.webp", "/images/cat-bedding.webp"]
    },
];

const ProductCard = ({ product, navigate }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handlePrev = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) =>
            prev === 0 ? product.images.length - 1 : prev - 1
        );
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) =>
            prev === product.images.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div
            onClick={() => navigate(`/product/${product.id}`)}
            className="flex flex-col group cursor-pointer relative"
        >
            <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-4 relative group/image">
                <img
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700"
                />

                {/* Navigation Arrows - Visible on Hover */}
                <button
                    onClick={handlePrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/80 rounded-full opacity-0 group-hover/image:opacity-100 hover:bg-white transition-all shadow-sm z-10"
                >
                    <ChevronLeft className="w-4 h-4 text-gray-800" />
                </button>

                <button
                    onClick={handleNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/80 rounded-full opacity-0 group-hover/image:opacity-100 hover:bg-white transition-all shadow-sm z-10"
                >
                    <ChevronRight className="w-4 h-4 text-gray-800" />
                </button>
            </div>
            <div className="space-y-1">
                <h3 className="font-newsreader font-extralight text-lg text-gray-900 leading-tight">
                    {product.name}
                </h3>
                <p className="font-outfit text-sm text-gray-500 tracking-wider">
                    {product.price}
                </p>
            </div>
        </div>
    );
};

const CollectionPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const categoryFilter = searchParams.get('category');

    const filteredProducts = categoryFilter
        ? allProducts.filter(p => p.category === categoryFilter)
        : allProducts;

    const categoryTitle = categoryFilter
        ? categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)
        : "All Collections";

    return (
        <div className="min-h-screen bg-white pb-20">
            {/* Page Header */}
            <header className="py-20 px-4 md:px-10 border-b border-gray-100 mb-12">
                <h1 className="font-newsreader italic font-extralight text-5xl md:text-6xl text-gray-900">
                    {categoryTitle}
                </h1>
            </header>

            {/* Main Content Layout */}
            <div className="max-w-full px-4 md:px-10 mx-auto flex flex-col md:flex-row gap-12">

                {/* Left Sidebar Filters */}
                <aside className="w-full md:w-64 flex-shrink-0 space-y-10">
                    <h2 className="font-newsreader italic font-extralight text-3xl text-gray-900 pb-4 border-b border-gray-100">
                        Filters
                    </h2>

                    {/* Availability Filter */}
                    <div className="space-y-4">
                        <h3 className="font-outfit text-xs uppercase tracking-[0.2em] font-semibold text-gray-900">Availability</h3>
                        <div className="space-y-2">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="radio" name="availability" className="accent-[rgb(125,84,73)] w-4 h-4 cursor-pointer" />
                                <span className="font-outfit text-sm text-gray-600 group-hover:text-black transition-colors">In Stock</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="radio" name="availability" className="accent-[rgb(125,84,73)] w-4 h-4 cursor-pointer" />
                                <span className="font-outfit text-sm text-gray-600 group-hover:text-black transition-colors">Out of Stock</span>
                            </label>
                        </div>
                    </div>

                    {/* Price Filter */}
                    <div className="space-y-4">
                        <h3 className="font-outfit text-xs uppercase tracking-[0.2em] font-semibold text-gray-900">Price</h3>
                        <div className="flex items-center gap-2">
                            <div className="relative w-1/2">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                <input
                                    type="number"
                                    placeholder="From"
                                    className="w-full border border-gray-200 pl-6 py-2 text-sm font-outfit focus:outline-none focus:border-[rgb(125,84,73)] transition-colors"
                                />
                            </div>
                            <span className="text-gray-400">-</span>
                            <div className="relative w-1/2">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                <input
                                    type="number"
                                    placeholder="To"
                                    className="w-full border border-gray-200 pl-6 py-2 text-sm font-outfit focus:outline-none focus:border-[rgb(125,84,73)] transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Color Filter */}
                    <div className="space-y-4">
                        <h3 className="font-outfit text-xs uppercase tracking-[0.2em] font-semibold text-gray-900">Color</h3>
                        <div className="flex flex-wrap gap-3">
                            {['#FFFFFF', '#D2B48C', '#A9A9A9', '#7D5449', '#000000', '#B0C4DE'].map((color, index) => (
                                <button
                                    key={index}
                                    className="w-6 h-6 rounded-full border border-gray-200 hover:scale-110 hover:border-gray-400 transition-all shadow-sm"
                                    style={{ backgroundColor: color }}
                                    aria-label={`Select color ${color}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="space-y-4">
                        <h3 className="font-outfit text-xs uppercase tracking-[0.2em] font-semibold text-gray-900">Category</h3>
                        <ul className="space-y-2">
                            {['Baby Bathing', 'Napkin', 'Eye Mask', 'Blankets', 'Bedding', 'Decor'].map((cat) => (
                                <li key={cat}>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input type="checkbox" className="accent-[rgb(125,84,73)] w-4 h-4 cursor-pointer rounded-sm" />
                                        <span className="font-outfit text-sm text-gray-600 group-hover:text-black transition-colors">{cat}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Right Side: Product Grid */}
                <div className="flex-1">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                navigate={navigate}
                            />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-20 font-newsreader italic text-xl text-gray-500">
                            No products found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CollectionPage;
