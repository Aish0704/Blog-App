"use client";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-orange-500/30">
            {/* Top Navigation */}
            <nav className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        {/* Logo */}
                        <div
                            onClick={() => window.location.href = '/blog'}
                            className="flex-shrink-0 flex items-center cursor-pointer"
                        >
                            <div className="flex -space-x-1 mr-2.5">
                                <div className="w-4 h-6 bg-orange-500 rounded-sm transform -skew-y-6"></div>
                                <div className="w-4 h-6 bg-orange-400 rounded-sm transform skew-y-6"></div>
                            </div>
                            <span className="font-extrabold text-orange-500 text-xl tracking-tight">My Blog</span>
                        </div>

                        {/* Centered Links */}
                        <div className="hidden md:flex space-x-10">
                            <a href="/blog" className="text-slate-400 hover:text-white font-medium px-1 transition-colors">Home</a>
                            <a href="/about" className="text-orange-500 font-semibold border-b-2 border-orange-500 pb-1 px-1">About</a>
                            <a href="/contact" className="text-slate-400 hover:text-white font-medium px-1 transition-colors">Contact</a>
                        </div>

                        {/* Admin Button */}
                        <div className="flex items-center">
                            <button
                                onClick={() => window.location.href = '/login'}
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-colors flex items-center shadow-sm text-sm"
                            >
                                Login
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs font-bold tracking-widest uppercase mb-4">
                        Discover Our Story
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
                        About <span className="text-orange-500">My Blog</span>
                    </h1>
                </div>

                <div className="prose prose-lg md:prose-xl text-slate-300 mx-auto font-serif">
                    <p className="mb-8">
                        Welcome to My Blog, a digital sanctuary where curiosity meets knowledge. Our platform was born out of a simple idea: that everyone has a story to tell, and every story deserves an audience.
                    </p>
                    <div className="w-full h-64 md:h-96 bg-slate-800 rounded-3xl mb-8 flex items-center justify-center overflow-hidden border border-slate-700">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                            alt="Team collaboration"
                            className="w-full h-full object-cover opacity-90"
                        />
                    </div>
                    <p className="mb-6">
                        We cover a wide array of topics, from cutting-edge technology and software development to lifestyle, travel, and personal growth. Our goal is to craft thought-provoking content that not only informs but inspires.
                    </p>
                    <p className="mb-6">
                        Whether you are here to learn a new framework, discover the perfect morning routine, or find the next destination for your travels, we hope our words positively reshape your mind and broaden your horizons.
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-12 mb-4 font-sans tracking-tight">Our Mission</h3>
                    <p>
                        To empower individuals through high-quality, accessible content that sparks creativity and fosters a community of lifelong learners. We believe in the power of words, and we're dedicated to bringing you the best insights and discoveries every single day.
                    </p>
                </div>
            </main>
        </div>
    );
}
