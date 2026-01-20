import { useNavigate } from 'react-router-dom';

const categories = [
    {
        id: 'bedding',
        name: 'Bedding',
        image: '/images/cat-bedding-new.webp',
        colSpan: 'md:col-span-1'
    },
    {
        id: 'bath',
        name: 'Bath',
        image: '/images/cat-bath-new.jpg',
        colSpan: 'md:col-span-2'
    },
    {
        id: 'decor',
        name: 'Decor',
        image: '/images/cat-decor-new.webp',
        colSpan: 'md:col-span-1'
    },
    {
        id: 'mattress',
        name: 'Mattress',
        image: '/images/cat-mattress-new.webp',
        colSpan: 'md:col-span-2'
    },
    {
        id: 'comforters',
        name: 'Comforters',
        image: '/images/cat-comforters.webp',
        colSpan: 'md:col-span-2'
    }
];

const ShopByCategory = () => {
    const navigate = useNavigate();

    return (
        <section className="bg-white py-16 px-4 md:px-10">
            <div className="max-w-full mx-auto space-y-8">
                {/* Header */}
                <div className="space-y-1">
                    <p className="font-outfit text-[10px] uppercase tracking-[0.3em] text-gray-400">
                        Shop By
                    </p>
                    <h2 className="font-newsreader italic font-extralight text-5xl text-gray-900">
                        Collection
                    </h2>
                </div>

                {/* Categories Grid - 4 Columns Layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => navigate(`/collection?category=${cat.id}`)}
                            className={`relative overflow-hidden group cursor-pointer ${cat.colSpan}`}
                            style={{ height: '320px' }}
                        >
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
                            <div className="absolute bottom-6 left-6">
                                <span className="font-outfit text-white text-xs font-semibold uppercase tracking-widest bg-black/20 backdrop-blur-sm px-3 py-1.5">
                                    {cat.name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopByCategory;
