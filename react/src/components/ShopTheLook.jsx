import { useNavigate } from 'react-router-dom';

const ShopTheLook = () => {
    const navigate = useNavigate();

    return (
        <section className="bg-white py-16 px-4 md:px-10">
            <div className="max-w-full mx-auto space-y-8">
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-2">
                        <p className="font-outfit text-xs uppercase tracking-[0.2em] text-gray-500">
                            Elevated Essentials
                        </p>
                        <h2 className="font-newsreader italic font-extralight text-2xl md:text-3xl lg:text-4xl text-gray-900">
                            Shop the Look
                        </h2>
                    </div>
                    <div className="pb-2">
                        <button
                            onClick={() => navigate('/collection')}
                            className="font-newsreader italic text-lg text-gray-900 border-b border-gray-900/50 hover:border-gray-900 transition-all duration-300"
                        >
                            View All
                        </button>
                    </div>
                </div>

                {/* Single Big Image */}
                <div className="w-full aspect-[21/9] overflow-hidden bg-gray-50">
                    <img
                        src="/images/shop-the-look.webp"
                        alt="Elevated Bedroom Look"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default ShopTheLook;
