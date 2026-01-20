import { useNavigate } from 'react-router-dom';

const limitedProducts = [
    { id: 101, name: "Cloud Cotton Robe", image: "/images/single-product-limited.jpg" },
    { id: 102, name: "Cloud Cotton Robe", image: "/images/single-product-limited.jpg" },
    { id: 103, name: "Cloud Cotton Robe", image: "/images/single-product-limited.jpg" },
    { id: 104, name: "Cloud Cotton Robe", image: "/images/single-product-limited.jpg" },
];

const LimitedCollection = () => {
    const navigate = useNavigate();

    return (
        <section className="bg-white py-16 px-4 md:px-10">
            <div className="max-w-full mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-1">
                    <p className="font-outfit text-[10px] uppercase tracking-[0.3em] text-gray-400">
                        Limited Collection
                    </p>
                    <h2 className="font-newsreader italic font-extralight text-5xl text-gray-900">
                        Single Products
                    </h2>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {limitedProducts.map((product) => (
                        <div
                            key={product.id}
                            onClick={() => navigate(`/product/${product.id}`)}
                            className="cursor-pointer group space-y-4"
                        >
                            <div className="relative overflow-hidden aspect-square">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                            </div>
                            <h3 className="font-newsreader font-extralight text-xl text-gray-900 leading-tight">
                                {product.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LimitedCollection;
