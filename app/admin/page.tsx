"use client";

import { useState, useRef, useEffect } from "react";

interface Blog {
    title: string;
    description: string;
    image: string;
}

export default function AdminPage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [preview, setPreview] = useState("");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create');
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    useEffect(() => {
        if (window.innerWidth < 768) {
            setIsSidebarOpen(false);
        }
    }, []);

    useEffect(() => {
        if (activeTab === 'manage') {
            const storedBlogs = JSON.parse(localStorage.getItem("blogs") || "[]");
            setBlogs(storedBlogs);
        }
    }, [activeTab]);

    const handleDelete = (index: number) => {
        const updatedBlogs = blogs.filter((_, i) => i !== index);
        setBlogs(updatedBlogs);
        localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
        showNotification("Blog post deleted successfully.", "success");
    };

    const handleEdit = (index: number) => {
        const blogToEdit = blogs[index];
        setTitle(blogToEdit.title);
        setDescription(blogToEdit.description);
        setImage(blogToEdit.image);
        setPreview(blogToEdit.image);
        setEditingIndex(index);
        setActiveTab('create');
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setImage(result);
                setPreview(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setImage(result);
                setPreview(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleSubmit = () => {
        if (!title || !description) {
            showNotification("Title and description are required.", "error");
            return;
        }

        const newBlog = { title, description, image };

        // Save in localStorage
        const existing = JSON.parse(localStorage.getItem("blogs") || "[]");
        
        if (editingIndex !== null) {
            existing[editingIndex] = newBlog;
        } else {
            existing.push(newBlog);
        }

        try {
            localStorage.setItem("blogs", JSON.stringify(existing));
            showNotification(editingIndex !== null ? "Blog successfully updated!" : "Blog successfully published!", "success");
            setTitle("");
            setDescription("");
            setImage("");
            setPreview("");
            setEditingIndex(null);
            setActiveTab('manage');
        } catch (e) {
            showNotification("Storage limit exceeded or error saving blog. Try a smaller image.", "error");
        }
    };

    return (
        <div className="flex h-screen bg-slate-900 text-slate-100 font-sans selection:bg-orange-500/30 overflow-hidden relative">
            {/* Notification Toast */}
            {notification && (
                <div className={`fixed top-5 right-5 z-50 px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 transition-all transform duration-300 animate-in fade-in slide-in-from-top-4 ${notification.type === 'success' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500' : 'bg-red-500/10 border border-red-500/20 text-red-500'}`}>
                    {notification.type === 'success' ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    )}
                    <span className="font-bold">{notification.message}</span>
                </div>
            )}

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="absolute inset-0 bg-slate-900/80 z-10 md:hidden transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Panel */}
            <aside className={`absolute md:relative z-20 h-full bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0 transition-all duration-300 ease-in-out shadow-2xl md:shadow-none ${isSidebarOpen ? "w-64 translate-x-0" : "w-0 -translate-x-full overflow-hidden"}`}>
                <div className="p-6 min-w-[16rem]">
                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-800">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold text-xl text-white shadow-sm ring-2 ring-slate-900">
                                A
                            </div>
                            <div>
                                <p className="font-bold tracking-wide text-white">Admin User</p>
                            </div>
                        </div>
                        <button
                            className="md:hidden text-slate-400 hover:text-white transition-colors"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>

                    <nav className="space-y-3">
                        <button 
                            onClick={() => {
                                setActiveTab('create');
                                setEditingIndex(null);
                                setTitle("");
                                setDescription("");
                                setImage("");
                                setPreview("");
                            }} 
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl font-bold transition-colors ${activeTab === 'create' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-sm' : 'text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent'}`}
                        >
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                            <span>Create Post</span>
                        </button>
                        <button 
                            onClick={() => setActiveTab('manage')} 
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl font-bold transition-colors ${activeTab === 'manage' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-sm' : 'text-slate-400 hover:bg-slate-800 hover:text-white border border-transparent'}`}
                        >
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
                            <span>Manage Posts</span>
                        </button>
                    </nav>
                </div>

                <div className="p-6 border-t border-slate-800">
                    <button
                        onClick={() => window.location.href = '/login'}
                        className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl hover:bg-slate-800 text-slate-400 hover:text-orange-500 font-semibold transition-all group border border-transparent"
                    >
                        <svg className="w-5 h-5 flex-shrink-0 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Panel */}
            <main className="flex-1 flex flex-col h-screen bg-slate-900 w-full relative">
                
                {/* Top bar for the toggle button */}
                <div className="w-full flex items-center px-4 py-4 md:px-6 shrink-0 border-b border-transparent">
                    <button
                        className="p-2 text-slate-400 hover:bg-slate-800 hover:text-white rounded-lg transition-colors"
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        aria-label="Toggle Sidebar"
                    >
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scroll w-full">
                    <div className="px-6 md:px-10 pb-10 lg:px-14 max-w-4xl mx-auto pt-2 md:pt-4">

                        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800 pb-6 gap-4">
                            <div>
                                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-2 text-white">
                                    Dashboard <span className="text-orange-500">Central</span>
                                </h1>
                                <p className="text-slate-400 text-lg">Author and publish your next great story</p>
                            </div>
                            {/* Mobile view only sidebar navigation items */}
                            <div className="flex space-x-4 md:hidden text-sm font-semibold">
                                <a href="/blog" className="text-orange-500 hover:text-orange-400 underline">View Site</a>
                            </div>
                        </div>

                    <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 md:p-10 shadow-xl">
                        {activeTab === 'create' ? (
                        <div className="space-y-8">
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Blog Title</label>
                                <input
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 text-white text-lg placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-shadow font-semibold"
                                    placeholder="Enter an engaging title..."
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Blog Content</label>
                                <textarea
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 text-white text-lg placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-shadow min-h-[300px] resize-y"
                                    placeholder="Write your amazing story here..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Cover Image</label>

                                <div
                                    className={`mt-1 flex justify-center px-6 pt-8 pb-10 border-2 border-dashed rounded-2xl transition-all duration-300 
                                        ${preview ? 'border-orange-500 bg-orange-500/10' : 'border-slate-700 hover:border-orange-500 hover:bg-slate-900 bg-slate-900/50'}
                                        cursor-pointer`}
                                    onClick={() => fileInputRef.current?.click()}
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                >
                                    <div className="space-y-2 text-center w-full">
                                        {preview ? (
                                            <div className="relative w-full max-h-96 mx-auto rounded-xl overflow-hidden bg-slate-900 group shadow-md border border-slate-700">
                                                <img src={preview} alt="Preview" className="w-full h-full object-contain max-h-96" />
                                                <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                                                    <p className="text-white font-bold flex items-center bg-slate-800 shadow-sm px-5 py-2.5 rounded-lg border border-slate-700">
                                                        <svg className="w-5 h-5 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                                        Click or Drop to change
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="py-6">
                                                <div className="w-20 h-20 mx-auto rounded-full bg-slate-800 flex items-center justify-center mb-6 border border-slate-700 shadow-sm">
                                                    <svg className="h-10 w-10 text-orange-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex text-lg justify-center text-slate-300 font-medium">
                                                    <span className="relative cursor-pointer rounded-md font-bold text-orange-500 focus-within:outline-none hover:text-orange-400 transition-colors">
                                                        Upload a file
                                                    </span>
                                                    <p className="pl-2">or drag and drop</p>
                                                </div>
                                                <p className="text-sm text-slate-500 mt-2 font-medium">
                                                    PNG, JPG, WEBP, GIF up to 5MB
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        className="sr-only"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-800">
                                <button
                                    onClick={handleSubmit}
                                    className="w-full relative inline-flex justify-center items-center px-8 py-5 border border-transparent text-xl font-bold rounded-2xl text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                                >
                                    {editingIndex !== null ? "Update Blog Post" : "Publish Blog Post"}
                                    <svg className="ml-3 -mr-1 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
                                </button>
                            </div>
                        </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-2xl font-bold text-white">Manage Blogs</h2>
                                    <span className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm font-semibold">{blogs.length} Post{blogs.length !== 1 ? 's' : ''}</span>
                                </div>
                                {blogs.length > 0 ? (
                                    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900/50 shadow-inner">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-slate-700 bg-slate-800/80">
                                                    <th className="py-5 px-6 text-slate-300 font-semibold w-24 tracking-wide uppercase text-xs">Image</th>
                                                    <th className="py-5 px-6 text-slate-300 font-semibold w-1/4 tracking-wide uppercase text-xs">Title</th>
                                                    <th className="py-5 px-6 text-slate-300 font-semibold tracking-wide uppercase text-xs">Description</th>
                                                    <th className="py-5 px-6 text-slate-300 font-semibold text-right w-28 tracking-wide uppercase text-xs">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {blogs.map((blog, index) => (
                                                    <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/80 transition-colors">
                                                        <td className="py-4 px-6">
                                                            {blog.image ? (
                                                                <img src={blog.image} alt={blog.title} className="w-16 h-16 object-cover rounded-lg border border-slate-600 shadow-sm" />
                                                            ) : (
                                                                <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 text-xs border border-slate-700 shadow-sm">No img</div>
                                                            )}
                                                        </td>
                                                        <td className="py-4 px-6 text-white font-semibold align-top pt-5">{blog.title}</td>
                                                        <td className="py-4 px-6 text-slate-400 align-top pt-5">
                                                            <p className="line-clamp-2 text-sm leading-relaxed">{blog.description}</p>
                                                        </td>
                                                        <td className="py-4 px-6 text-right align-top pt-5 flex justify-end space-x-3">
                                                            <button 
                                                                onClick={() => handleEdit(index)}
                                                                className="p-2.5 bg-orange-500/10 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg transition-all duration-300 border border-orange-500/20 hover:shadow-lg hover:shadow-orange-500/20"
                                                                title="Edit blog post"
                                                                aria-label="Edit blog post"
                                                            >
                                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDelete(index)}
                                                                className="p-2.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all duration-300 border border-red-500/20 hover:shadow-lg hover:shadow-red-500/20"
                                                                title="Delete blog post"
                                                                aria-label="Delete blog post"
                                                            >
                                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="text-center py-20 text-slate-400 border-2 border-dashed border-slate-700 rounded-2xl bg-slate-900/30">
                                        <svg className="mx-auto h-16 w-16 text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                                        <p className="text-xl font-bold text-slate-300">No blogs published yet.</p>
                                        <p className="text-base mt-2 text-slate-500 max-w-sm mx-auto">Switch to 'Create Post' to write your first story and share it with the world.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                </div>
            </main>
        </div>
    );
}