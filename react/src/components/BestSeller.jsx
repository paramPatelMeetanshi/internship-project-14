const BestSeller = () => {
    return (
        <section className="bg-white pt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 min-h-[500px] md:h-[600px]">
                {/* Text Content Part - Switched to 2 columns */}
                <div className="md:col-span-2 bg-[rgb(125,84,73)] text-white p-10 md:p-16 flex flex-col justify-between">
                    {/* Top Left */}
                    <div>
                        <p className="font-outfit text-xs uppercase tracking-[0.3em] opacity-90">
                            Our Best Selling Product
                        </p>
                    </div>

                    {/* Left Middle */}
                    <div className="space-y-4 max-w-xl">
                        <h2 className="font-newsreader font-extralight text-3xl md:text-5xl leading-tight">
                            Linen Core Sheet Set
                        </h2>
                        <p className="font-newsreader italic font-extralight text-base md:text-lg opacity-80 leading-relaxed">
                            Crafted from the finest Belgian flax, our signature linen sheets are pre-washed for a lived-in feel that only gets softer with time. Breathable, durable, and naturally moisture-wicking for the perfect night's sleep.
                        </p>
                    </div>

                    {/* Bottom Left */}
                    <div>
                        <button className="font-newsreader italic text-xl text-white border-b border-white/50 hover:border-white transition-all duration-300 pb-1">
                            Shop Now
                        </button>
                    </div>
                </div>

                {/* Image Part - 1 column */}
                <div className="md:col-span-1 relative overflow-hidden h-[400px] md:h-full">
                    <img
                        src="/images/cat-bedding-new.webp"
                        alt="Best Selling Product"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default BestSeller;
