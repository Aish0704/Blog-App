"use client";

import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";

export default function BlogPage() {
    const [blogs, setBlogs] = useState([]);
    const [selectedBlog, setSelectedBlog] = useState<any>(null);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("blogs") || "[]");
        setBlogs(data);
    }, []);

    // Prevent body scrolling when modal is open
    useEffect(() => {
        if (selectedBlog) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedBlog]);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-orange-500/30">
            {/* Top Navigation */}
            <nav className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center cursor-pointer">
                            <div className="flex -space-x-1 mr-2.5">
                                <div className="w-4 h-6 bg-orange-500 rounded-sm transform -skew-y-6"></div>
                                <div className="w-4 h-6 bg-orange-400 rounded-sm transform skew-y-6"></div>
                            </div>
                            <span className="font-extrabold text-orange-500 text-xl tracking-tight">My Blog</span>
                        </div>

                        {/* Centered Links */}
                        <div className="hidden md:flex space-x-10">
                            <a href="/blog" className="text-orange-500 font-semibold border-b-2 border-orange-500 pb-1 px-1">Home</a>
                            <a href="/about" className="text-slate-400 hover:text-white font-medium px-1 transition-colors">About</a>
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

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

                {/* Hero Banner */}
                <div className="bg-slate-800 rounded-3xl overflow-hidden mb-16 px-8 md:px-16 py-12 md:py-20 flex flex-col md:flex-row items-center justify-between relative shadow-[inset_0_0_15px_rgba(0,0,0,0.2)] border border-slate-700">
                    <div className="md:w-1/2 z-10 text-center md:text-left mb-10 md:mb-0">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-[11px] font-extrabold tracking-widest uppercase mb-6">
                            OUR LATEST ARTICLES
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-white leading-[1.1]">
                            Insights & <span className="text-orange-500">Discoveries</span>
                        </h1>
                        <p className="text-slate-400 text-lg md:text-xl max-w-md mx-auto md:mx-0 leading-relaxed mb-8">
                            Dive into our curated collection of thoughts, tutorials, and stories designed to inspire and inform.
                        </p>
                        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-md shadow-orange-500/30 flex items-center justify-center mx-auto md:mx-0 group">
                            Explore Articles
                            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                        </button>
                    </div>

                    <div className="md:w-1/2 flex justify-center md:justify-end relative z-10 lg:pr-10">
                        {/* Abstract Hero Illustration matching the picture */}
                        <div className="w-72 h-64 lg:w-96 lg:h-80 bg-slate-700/50 rounded-[4rem] relative border border-slate-600/50">
                            {/* Books and Plant Illustration */}
                            <div className="absolute inset-0 flex items-end justify-center pb-4">
                                <div className="flex items-end space-x-6 relative">
                                    {/* Plant Potted */}
                                    <div className="relative bottom-0 z-10 flex flex-col items-center">
                                        {/* Leaves */}
                                        <div className="w-16 h-24 relative -mb-2">
                                            <svg className="w-full h-full text-green-500" viewBox="0 0 100 120" fill="currentColor">
                                                <path d="M50 120 C30 80, 20 40, 50 0 C80 40, 70 80, 50 120 Z" opacity="0.8" />
                                                <path d="M50 120 C10 90, 0 50, 20 20 C40 50, 45 90, 50 120 Z" opacity="0.6" />
                                                <path d="M50 120 C90 90, 100 50, 80 20 C60 50, 55 90, 50 120 Z" opacity="0.7" />
                                                <path d="M50 120 C20 100, 10 70, -10 50 C20 70, 40 100, 50 120 Z" opacity="0.6" />
                                                <path d="M50 120 C80 100, 90 70, 110 50 C80 70, 60 100, 50 120 Z" opacity="0.9" />
                                            </svg>
                                        </div>
                                        {/* Pot */}
                                        <div className="w-14 h-16 bg-slate-600 border border-slate-500 rounded-b-xl rounded-t shadow-sm relative z-0"></div>
                                    </div>

                                    {/* Books */}
                                    <div className="flex flex-col space-y-1 mb-2">
                                        <div className="w-24 h-5 bg-orange-500 rounded border border-orange-600 shadow-sm"></div>
                                        <div className="w-28 h-6 bg-slate-600 border border-slate-500 rounded shadow-sm"></div>
                                        <div className="w-26 h-5 bg-orange-500 rounded border border-orange-600 shadow-sm line-clamp-none flex justify-end items-center pr-2"><div className="w-10 h-1 bg-white/40 rounded-full"></div></div>
                                    </div>

                                    {/* Cup */}
                                    <div className="w-12 h-14 bg-slate-600 border border-slate-500 rounded-b-xl rounded-t-sm shadow-sm relative mb-2">
                                        <div className="absolute right-[-8px] top-3 w-4 h-6 border-2 border-slate-500 rounded-full"></div>
                                    </div>
                                </div>

                                {/* Bottom Table Line */}
                                <div className="absolute bottom-0 w-[110%] h-2.5 bg-slate-600 rounded-full mx-auto left-1/2 transform -translate-x-1/2 z-0"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Latest Articles Header */}
                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-2xl font-bold text-white tracking-tight">Latest Articles</h2>
                    <a href="#" className="hidden md:flex items-center text-sm font-semibold text-orange-500 border border-orange-500/20 bg-orange-500/10 hover:bg-orange-500/20 px-4 py-2 rounded-lg transition-colors">
                        View All Articles
                        <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                    </a>
                </div>

                {blogs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 rounded-2xl bg-slate-800/50 border border-slate-700 text-slate-500 border-dashed">
                        <svg className="w-16 h-16 mb-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                        </svg>
                        <p className="text-xl font-medium mb-1 text-slate-400">No stories yet</p>
                        <p className="text-slate-500 text-sm">Check back later for new publications.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog: any, index) => (
                            <BlogCard key={index} blog={blog} onClick={() => setSelectedBlog(blog)} />
                        ))}
                    </div>
                )}
            </main>

            {/* Pop-up Modal for Full Article View (Light Theme updated) */}
            {selectedBlog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 opacity-100 transition-opacity duration-300">
                    <div
                        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
                        onClick={() => setSelectedBlog(null)}
                    ></div>

                    <div className="relative bg-slate-800 rounded-2xl md:rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden transform scale-100 transition-transform duration-300 border border-slate-700">
                        {/* Close button */}
                        <button
                            onClick={() => setSelectedBlog(null)}
                            className="absolute top-4 right-4 z-20 bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full p-2.5 transition-all outline-none focus:ring-2 focus:ring-orange-500 backdrop-blur-md shadow-sm border border-slate-700"
                            aria-label="Close"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>

                        <div className="overflow-y-auto overflow-x-hidden flex-grow custom-scroll bg-slate-900/50">
                            {selectedBlog.image ? (
                                <div className="w-full h-64 md:h-[350px] relative">
                                    <img
                                        src={selectedBlog.image}
                                        alt={selectedBlog.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop";
                                        }}
                                    />
                                    <div className="absolute bg-gradient-to-t from-slate-900/80 to-transparent bottom-0 left-0 right-0 h-1/2"></div>
                                </div>
                            ) : (
                                <div className="w-full h-48 md:h-[250px] bg-slate-800 flex items-center justify-center border-b border-slate-700">
                                    <svg className="w-24 h-24 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2-2v12a2 2 0 002 2z"></path></svg>
                                </div>
                            )}

                            <div className="p-6 md:p-10 lg:px-14 bg-slate-800 relative z-10 w-full mx-auto -mt-6 rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.2)]">
                                <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-bold uppercase tracking-wider rounded-md mb-4 border border-orange-500/20">
                                    Featured Read
                                </span>
                                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                                    {selectedBlog.title || "Untitled Masterpiece"}
                                </h1>

                                <div className="text-slate-300 text-lg md:text-xl leading-relaxed whitespace-pre-wrap font-serif">
                                    {selectedBlog.description || "No content provided."}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}