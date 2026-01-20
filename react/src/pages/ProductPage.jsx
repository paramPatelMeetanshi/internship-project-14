import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Minus, Plus, ChevronDown, ChevronUp, Clock, AlertCircle } from 'lucide-react';

const ProductPage = () => {
    const { id } = useParams();
    const [selectedSize, setSelectedSize] = useState('M'); // Default to M for robe
    const [quantity, setQuantity] = useState(1);
    const [openPolicy, setOpenPolicy] = useState(0);
    const [selectedImage, setSelectedImage] = useState(0);

    // Determines if this is a "Limited Collection" product based on ID range (100+)
    // In a real app, this would come from the database 'type' or 'collection' field
    const isLimited = parseInt(id) > 100;

    // Data for distinct product types
    const productData = isLimited ? {
        name: "Cloud Cotton Robe",
        price: "$145.00",
        description: "Experience the cloud-like comfort of our limited edition cotton robe. Woven from 100% Turkish cotton, this plush, absorbent, and lightweight robe is perfect for lounging. Hurry, this exclusive drop is selling fast!",
        images: [
            "/images/single-product-limited.jpg",
            "/images/single-product-limited.jpg", // Duplicates for demo since we only have 1 image
            "/images/single-product-limited.jpg",
            "/images/single-product-limited.jpg"
        ],
        sizes: ["S/M", "L/XL", "XXL"],
        isLimitedDrop: true
    } : {
        name: "Linen Core Sheet Set",
        price: "$310.00",
        description: "Crafted from the finest Belgian flax, our signature linen sheets are pre-washed for a lived-in feel that only gets softer with time. Breathable, durable, and naturally moisture-wicking for the perfect night's sleep.",
        images: [
            "/images/product1.jpg",
            "/images/product2.webp",
            "/images/product3.webp",
            "/images/product4.webp",
            "/images/best-seller.webp"
        ],
        sizes: ["Full", "Queen", "King", "Cal King"],
        isLimitedDrop: false
    };

    const handleQuantity = (type) => {
        if (type === 'dec' && quantity > 1) setQuantity(quantity - 1);
        if (type === 'inc') setQuantity(quantity + 1);
    };

    // Scroll to top on mount and reset state when product changes
    useEffect(() => {
        window.scrollTo(0, 0);
        setSelectedImage(0);
        setSelectedSize(productData.sizes[1] || productData.sizes[0]);
    }, [id]);

    return (
        <div className="bg-white min-h-screen pt-12 md:pt-20 pb-16 px-4 md:px-10">
            {/* Limited Drop Banner */}
            {isLimited && (
                <div className="max-w-7xl mx-auto mb-8 bg-red-50 border border-red-100 p-4 flex items-center gap-3 rounded-sm">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <p className="font-outfit text-red-700 text-sm font-medium tracking-wide">
                        LIMITED COLLECTION: Grab it before it's gone! Only a few items left in stock.
                    </p>
                </div>
            )}

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">

                {/* Left: Image Gallery */}
                <div className="space-y-4">
                    {/* Main Image */}
                    <div className="aspect-[3/4] overflow-hidden bg-gray-50 w-full relative group">
                        {isLimited && (
                            <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 z-10">
                                Selling Fast
                            </div>
                        )}
                        <img
                            src={productData.images[selectedImage]}
                            alt={productData.name}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 cursor-zoom-in"
                        />
                    </div>
                    {/* Thumbnails */}
                    <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
                        {productData.images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedImage(idx)}
                                className={`aspect-square overflow-hidden bg-gray-50 border transition-all ${selectedImage === idx ? 'border-[rgb(125,84,73)] opacity-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
                            >
                                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Product Details */}
                <div className="flex flex-col justify-start sticky top-24 h-fit pt-4">
                    <div className="space-y-6 border-b border-gray-100 pb-8 mb-8">
                        <div>
                            {isLimited && (
                                <p className="font-outfit text-xs text-red-600 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Clock className="w-3 h-3" /> Limited Edition
                                </p>
                            )}
                            <h1 className="font-newsreader font-extralight text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-2">
                                {productData.name}
                            </h1>
                            <p className="font-outfit text-xl text-gray-900 font-medium tracking-wide">{productData.price}</p>
                        </div>
                        <p className="font-newsreader text-lg text-gray-600 font-light leading-relaxed">
                            {productData.description}
                        </p>
                    </div>

                    {/* Options */}
                    <div className="space-y-8">
                        {/* Size Selection */}
                        <div className="space-y-4">
                            <span className="font-outfit text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Size</span>
                            <div className="flex flex-wrap gap-3">
                                {productData.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-6 py-3 border font-outfit text-sm transition-all duration-300 ${selectedSize === size
                                            ? 'border-[rgb(125,84,73)] bg-[rgb(125,84,73)] text-white'
                                            : 'border-gray-200 text-gray-600 hover:border-gray-400'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity & Actions */}
                        <div className="space-y-4">
                            <span className="font-outfit text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Quantity</span>
                            <div className="flex gap-4">
                                <div className="flex items-center border border-gray-200 w-32 shrink-0 justify-between">
                                    <button
                                        onClick={() => handleQuantity('dec')}
                                        className="p-4 hover:bg-gray-50 hover:text-[rgb(125,84,73)] transition-colors h-full flex items-center justify-center"
                                        disabled={quantity <= 1}
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="font-outfit text-sm font-medium">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantity('inc')}
                                        className="p-4 hover:bg-gray-50 hover:text-[rgb(125,84,73)] transition-colors h-full flex items-center justify-center"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <button className="flex-1 py-4 bg-[rgb(125,84,73)] text-white font-outfit uppercase tracking-widest text-xs font-semibold hover:bg-[rgb(105,64,53)] transition-all duration-300 shadow-sm hover:shadow-md">
                                    {isLimited ? 'Add Limitied Item' : 'Add to Cart'}
                                </button>
                            </div>
                            <button className="w-full py-4 border border-[rgb(125,84,73)] text-[rgb(125,84,73)] font-outfit uppercase tracking-widest text-xs font-semibold hover:bg-[rgb(125,84,73)] hover:text-white transition-all duration-300">
                                Buy Now
                            </button>
                            {isLimited && (
                                <p className="text-center font-outfit text-xs text-red-500 mt-2">
                                    🔥 14 people are viewing this right now
                                </p>
                            )}
                        </div>

                        {/* Policies Dropdowns */}
                        <div className="pt-4 border-t border-gray-100 mt-8">
                            {['Shipping & Returns', 'Material & Care'].map((item, idx) => (
                                <div key={idx} className="border-b border-gray-100 last:border-0">
                                    <button
                                        onClick={() => setOpenPolicy(openPolicy === idx ? null : idx)}
                                        className="w-full flex items-center justify-between py-5 group"
                                    >
                                        <span className="font-newsreader italic text-xl text-gray-900 group-hover:text-[rgb(125,84,73)] transition-colors">{item}</span>
                                        {openPolicy === idx
                                            ? <ChevronUp className="w-5 h-5 text-[rgb(125,84,73)]" />
                                            : <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-[rgb(125,84,73)] transition-colors" />
                                        }
                                    </button>
                                    <div
                                        className={`overflow-hidden transition-all duration-500 ease-in-out ${openPolicy === idx ? 'max-h-40 opacity-100 pb-5' : 'max-h-0 opacity-0'
                                            }`}
                                    >
                                        <p className="font-outfit text-sm text-gray-500 leading-relaxed font-light">
                                            {idx === 0
                                                ? "Free standard shipping on all orders over $100 in the contiguous US. We accept returns of unwashed, unused merchandise within 30 days of delivery."
                                                : "100% Belgian Flax Linen. Machine wash cold on a gentle cycle. Tumble dry low. Do not bleach or use softeners. Warm iron if desired."}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
