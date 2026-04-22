"use client";

import { useState } from "react";

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");
        // Simulate sending
        setTimeout(() => {
            setStatus("sent");
            setTimeout(() => setStatus("idle"), 3000);
        }, 1000);
    };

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
                            <a href="/about" className="text-slate-400 hover:text-white font-medium px-1 transition-colors">About</a>
                            <a href="/contact" className="text-orange-500 font-semibold border-b-2 border-orange-500 pb-1 px-1">Contact</a>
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

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="bg-slate-800 rounded-3xl shadow-xl border border-slate-700 overflow-hidden flex flex-col lg:flex-row">

                    {/* Contact Info Side */}
                    <div className="bg-orange-500 text-white p-10 lg:p-16 lg:w-1/3 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-orange-400 rounded-full opacity-50 blur-2xl"></div>
                        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-orange-600 rounded-full opacity-50 blur-3xl"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-4">Get in touch</h2>
                            <p className="text-orange-100 mb-12 text-lg">
                                We'd love to hear from you. Fill out the form and our team will get back to you within 24 hours.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <svg className="w-6 h-6 mr-4 text-orange-200 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    <div>
                                        <p className="font-medium text-orange-100 text-sm">Chat to us</p>
                                        <p className="font-semibold text-lg">aishwaryaghate03@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <svg className="w-6 h-6 mr-4 text-orange-200 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                    <div>
                                        <p className="font-medium text-orange-100 text-sm">Visit us</p>
                                        <p className="font-semibold text-lg">100 Innovation Drive<br />San Francisco, CA 94103</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <svg className="w-6 h-6 mr-4 text-orange-200 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    <div>
                                        <p className="font-medium text-orange-100 text-sm">Call us</p>
                                        <p className="font-semibold text-lg">+91 80555 41266</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 mt-16 flex space-x-4">
                            {/* Social Placeholders */}
                            <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center hover:bg-white hover:text-orange-600 cursor-pointer transition-colors">
                                <span className="font-bold">IN</span>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center hover:bg-white hover:text-orange-600 cursor-pointer transition-colors">
                                <span className="font-bold">TW</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="p-10 lg:p-16 lg:w-2/3 bg-slate-800">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">First name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-shadow"
                                        placeholder="John"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Last name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-shadow"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Email</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-shadow"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Message</label>
                                <textarea
                                    rows={5}
                                    required
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-shadow resize-y"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status !== "idle"}
                                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-400 text-white font-bold py-4 rounded-xl transition-colors shadow-md shadow-orange-500/30 flex justify-center items-center"
                            >
                                {status === "idle" && "Send Message"}
                                {status === "sending" && "Sending..."}
                                {status === "sent" && "Message Sent Successfully!"}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
