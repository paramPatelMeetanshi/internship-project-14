const Hero = () => {
    return (
        <section className="relative w-full h-[55vh] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/images/hero-bg.webp"
                    alt="Winter Collection"
                    className="w-full h-full object-cover"
                />
                {/* Subtle Overlay to ensure text readability */}
                <div className="absolute inset-0 bg-black/10"></div>
            </div>

            {/* Hero Content - Positioned Bottom */}
            <div className="relative h-full w-full flex flex-col items-center justify-end text-center px-4 pb-16">
                <h2 className="font-newsreader text-white text-3xl md:text-5xl lg:text-6xl italic font-extralight tracking-tight drop-shadow-sm">
                    The Winter Collection
                </h2>

                {/* Button without background */}
                <button className="mt-4 px-2 py-1 bg-transparent text-white font-newsreader italic text-lg border-b border-white/50 hover:border-white transition-all duration-300">
                    Shop Now
                </button>
            </div>
        </section>
    );
};

export default Hero;
