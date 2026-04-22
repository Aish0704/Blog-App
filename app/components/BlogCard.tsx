type Blog = {
    title: string;
    description: string;
    image: string;
};

export default function BlogCard({ blog, onClick }: { blog: Blog, onClick?: () => void }) {

    
    // Generate a formatted random date if data lacks one
    const dateStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    return (
        <article
            onClick={onClick}
            className="group flex flex-col h-full bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
            <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                {blog.image ? (
                    <img
                        src={blog.image}
                        alt={blog.title || "Blog cover"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop";
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-900">
                        <svg className="w-10 h-10 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2-2v12a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                )}
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Meta Row: Date */}
                <div className="flex justify-end items-center mb-4">
                    <span className="flex items-center text-[11px] font-medium text-slate-400">
                        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        {dateStr}
                    </span>
                </div>

                <h2 className="text-xl font-bold text-white mb-2 line-clamp-2 leading-snug group-hover:text-orange-500 transition-colors duration-300">
                    {blog.title || "Untitled Article"}
                </h2>

                <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                    {blog.description || "A journey through the serene beauty of nature and the mountains that take your breath away."}
                </p>

                <div className="mt-auto">
                    <span className="inline-flex items-center text-sm font-semibold text-orange-500 group-hover:text-orange-400 transition-colors">
                        Read More
                        <svg className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                    </span>
                </div>
            </div>
        </article>
    );
}