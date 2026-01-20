import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const products = [
    {
        id: 1,
        name: "Brushed Cotton Duvet Cover",
        price: "$310.00",
        image: "/images/product1.jpg",
        hoverImage: "/images/product1-hover.png"
    },
    {
        id: 2,
        name: "Vintage Linen Bed Blanket",
        price: "$489.00",
        image: "/images/product2.webp",
        hoverImage: "/images/product2-hover.png"
    },
    {
        id: 3,
        name: "Cotton Mattress Protector",
        price: "$140.00",
        image: "/images/product3.webp",
        hoverImage: "/images/product3-hover.png"
    },
    {
        id: 4,
        name: "Linen Pillowcase Set",
        price: "$119.00",
        image: "/images/product4.webp",
        hoverImage: "/images/product4-hover.png"
    },
    {
        id: 5,
        name: "Vintage Linen Euro Pillow Cover",
        price: "$139.00",
        image: "/images/product5.webp",
        hoverImage: "/images/product5-hover.png"
    },
    {
        id: 6,
        name: "Java Linen Studio Set",
        price: "$425.00",
        image: "/images/product6.webp",
        hoverImage: "/images/product6-hover.png"
    }
];

const ProductSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    const nextSlide = () => {
        if (currentIndex < products.length - 4) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    return (
        <section className="bg-white py-16 px-4 md:px-10 overflow-hidden relative group">
            <div className="max-w-full mx-auto relative">
                {/* Navigation Buttons */}
                <button
                    onClick={prevSlide}
                    className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow-md transition-opacity ${currentIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                >
                    <ChevronLeft className="w-6 h-6 text-gray-800" />
                </button>

                <button
                    onClick={nextSlide}
                    className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow-md transition-opacity ${currentIndex >= products.length - 4 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                >
                    <ChevronRight className="w-6 h-6 text-gray-800" />
                </button>

                {/* Slider Container */}
                <div
                    className="flex transition-transform duration-500 ease-out gap-4"
                    style={{ transform: `translateX(-${currentIndex * (100 / 4)}%)` }}
                >
                    {products.map((product) => (
                        <div
                            key={product.id}
                            onClick={() => navigate(`/product/${product.id}`)}
                            className="min-w-[calc(25%-12px)] flex flex-col cursor-pointer group/card"
                        >
                            <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-4 relative">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-100 group-hover/card:opacity-0"
                                />
                                <img
                                    src={product.hoverImage}
                                    alt={`${product.name} Hover`}
                                    className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-0 group-hover/card:opacity-100"
                                />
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
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSlider;
