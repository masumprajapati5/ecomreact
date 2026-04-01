import React from 'react';

const Chatgpt = () => {
    return (
        // Main page background (soft off-white/beige)
        <main className="min-h-screen bg-[#f3f4ef] p-4 sm:p-6 lg:p-10 font-sans text-gray-900 overflow-hidden">
            
            <div className="max-w-[1400px] mx-auto">
                {/* --- NAVBAR --- */}
                <nav className="flex flex-wrap items-center justify-between gap-4 mb-8 lg:mb-12">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" fill="#111" />
                        </svg>
                        <span className="font-extrabold text-xl tracking-tight">nitec.</span>
                    </div>

                    {/* Search Bar */}
                    <div className="flex-1 w-full sm:w-auto sm:max-w-md order-last sm:order-none">
                        <div className="flex items-center bg-white rounded-full p-1.5 shadow-sm border border-gray-100">
                            <span className="pl-3 pr-2 text-gray-400">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                                </svg>
                            </span>
                            <input type="text" placeholder="Search products..." className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-400" />
                            <button className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white shrink-0 hover:bg-gray-800 transition">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12h16M14 6l6 6-6 6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-3">
                        <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow transition">
                            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow transition">
                            <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2 rounded-full bg-white pl-4 pr-1.5 py-1.5 shadow-sm cursor-pointer hover:shadow transition">
                            <span className="text-sm font-semibold text-gray-800 hidden sm:block">Ryman Alex</span>
                            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="User Profile" className="w-8 h-8 rounded-full object-cover" />
                        </div>
                    </div>
                </nav>

                {/* --- MAIN LAYOUT GRID --- */}
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
                    
                    {/* LEFT COLUMN (Hero + 3 Bottom Cards) */}
                    <div className="flex-1 flex flex-col">
                        
                        {/* Hero Banner Section (Directly on page background) */}
                        <div className="relative flex-1 min-h-[450px] flex flex-col justify-center py-10 lg:py-0 z-10">
                            
                            {/* Text Content */}
                            <div className="max-w-xl relative z-20">
                                <div className="inline-flex items-center gap-1.5 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full px-3 py-1 mb-6 text-xs font-semibold text-gray-600">
                                    <span className="text-gray-400">⊞</span> Music is Classic
                                </div>
                                
                                <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.05] tracking-tight text-[#111] mb-8">
                                    Sequoia Inspiring<br />Musico.
                                </h1>
                                
                                <div className="flex items-start gap-4 mb-10">
                                    <span className="text-4xl sm:text-5xl font-light text-gray-300 outline-text" style={{ WebkitTextStroke: '1px #cbd5e1', color: 'transparent' }}>01</span>
                                    <div className="pt-2 flex items-start gap-3">
                                        <div className="w-12 h-[1px] bg-gray-400 mt-2.5"></div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">Clear Sounds</h3>
                                            <p className="text-sm text-gray-500 mt-1 max-w-[200px] leading-relaxed">
                                                Making your dream music come true stay with Sequios Sounds!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <button className="bg-[#ccff00] hover:bg-[#bbf000] text-black rounded-full pl-6 pr-2 py-2 flex items-center gap-4 text-sm font-bold uppercase tracking-wide transition-transform hover:-translate-y-1">
                                    View All Products
                                    <span className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 12h16M14 6l6 6-6 6" />
                                        </svg>
                                    </span>
                                </button>
                            </div>

                            {/* Floating Headphones Image (Replace src with your PNG) */}
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] lg:w-[500px] pointer-events-none z-10 opacity-30 lg:opacity-100">
                                {/* Decorative floating spheres */}
                                <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-gray-300 shadow-lg"></div>
                                <div className="absolute bottom-20 left-0 w-3 h-3 rounded-full bg-[#1e3a8a] shadow-lg"></div>
                                <div className="absolute top-1/2 right-10 w-5 h-5 rounded-full bg-[#1e3a8a] shadow-lg"></div>
                                
                                {/* Main Headphone PNG */}
                                <img 
                                    src="https://images.unsplash.com/photo-1612222869049-d8ec83637a3c?q=80&w=800&auto=format&fit=crop" 
                                    alt="Blue Headphones" 
                                    className="w-full h-auto object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.15)] mix-blend-multiply rounded-full"
                                    // Note: mix-blend-multiply helps non-transparent images blend, remove it if you use a real transparent PNG
                                />
                                
                                {/* Swipe/Drag icon below image */}
                                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                    </svg>
                                </div>
                            </div>

                            {/* Social Icons */}
                            <div className="absolute bottom-0 left-0 flex items-center gap-4 z-20">
                                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Follow us on:</span>
                                <div className="flex items-center gap-2">
                                    {['twitter', 'tiktok', 'instagram', 'linkedin'].map((social, idx) => (
                                        <a key={idx} href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 hover:text-black hover:shadow-md transition">
                                            <div className="w-3 h-3 bg-current rounded-sm"></div> {/* Placeholder for actual social SVGs */}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* 3 Bottom Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 lg:mt-auto">
                            
                            {/* Card 1: More Products */}
                            <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="font-bold text-gray-900">More Products</h4>
                                        <p className="text-xs text-gray-500 mt-1">460 plus items.</p>
                                    </div>
                                    <button className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                                        ♥
                                    </button>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop" className="w-full h-full object-cover" alt="Product" />
                                    </div>
                                    <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=200&h=200&fit=crop" className="w-full h-full object-cover" alt="Product" />
                                    </div>
                                    <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=200&h=200&fit=crop" className="w-full h-full object-cover" alt="Product" />
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Downloads */}
                            <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col items-center justify-center text-center">
                                <div className="flex -space-x-3 mb-3">
                                    <img src="https://i.pravatar.cc/100?img=11" alt="User" className="w-10 h-10 rounded-full border-2 border-white relative z-30" />
                                    <img src="https://i.pravatar.cc/100?img=12" alt="User" className="w-10 h-10 rounded-full border-2 border-white relative z-20" />
                                    <img src="https://i.pravatar.cc/100?img=13" alt="User" className="w-10 h-10 rounded-full border-2 border-white relative z-10" />
                                </div>
                                <div className="w-20 h-20 rounded-full bg-[#3b82f6] text-white flex flex-col items-center justify-center shadow-lg shadow-blue-500/30 mb-3">
                                    <span className="text-xl font-bold leading-none mb-1">5m+</span>
                                    <span className="text-[10px] font-medium opacity-80">Downloads</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1 rounded-full">
                                    <span className="text-yellow-400 text-xs">★</span>
                                    <span className="text-xs font-semibold text-gray-700">4.6 reviews</span>
                                </div>
                            </div>

                            {/* Card 3: Listening Has Been Released */}
                            <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden group">
                                <div className="relative z-10 w-2/3">
                                    <div className="inline-flex items-center gap-1 bg-red-50 text-red-500 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-3">
                                        ❤️ Popular
                                    </div>
                                    <h4 className="font-bold text-gray-900 leading-tight mb-4">Listening Has<br/>Been Released</h4>
                                    
                                    <div className="flex -space-x-2 mb-2">
                                        <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop" alt="P1" className="w-full h-full object-cover"/></div>
                                        <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=100&h=100&fit=crop" alt="P2" className="w-full h-full object-cover"/></div>
                                    </div>
                                </div>
                                
                                {/* Background right image */}
                                <div className="absolute right-0 bottom-0 w-[55%] h-full">
                                    <img src="https://images.unsplash.com/photo-1516245834210-c4c142787335?w=300&h=300&fit=crop" alt="Hands holding lens" className="w-full h-full object-cover rounded-tl-3xl group-hover:scale-105 transition-transform duration-500" />
                                    <button className="absolute top-3 right-3 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12h16M14 6l6 6-6 6" /></svg>
                                    </button>
                                    <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                                        <span className="text-yellow-400">★</span> 4.7
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN (Sidebar with 3 Cards) */}
                    <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-6">
                        
                        {/* Sidebar Card 1: Colors */}
                        <div className="bg-white rounded-3xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                            <h4 className="font-semibold text-gray-900 mb-4">Popular Colors</h4>
                            <div className="flex justify-between items-center">
                                <button className="w-8 h-8 rounded-full bg-[#3b82f6] shadow-[0_4px_10px_rgba(59,130,246,0.4)] hover:scale-110 transition-transform"></button>
                                <button className="w-8 h-8 rounded-full bg-[#f97316] shadow-sm hover:scale-110 transition-transform"></button>
                                <button className="w-8 h-8 rounded-full bg-[#22c55e] shadow-sm hover:scale-110 transition-transform"></button>
                                <button className="w-8 h-8 rounded-full bg-[#ef4444] shadow-sm hover:scale-110 transition-transform"></button>
                                <button className="w-8 h-8 rounded-full bg-[#06b6d4] shadow-sm hover:scale-110 transition-transform"></button>
                            </div>
                        </div>

                        {/* Sidebar Card 2: X-Bud */}
                        <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] group cursor-pointer flex flex-col">
                            <div className="bg-gray-50 rounded-2xl h-[160px] mb-4 relative overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop" alt="X-Bud" className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                                <button className="absolute bottom-3 left-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                                    <svg className="w-4 h-4 text-gray-700 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </div>
                            <div className="px-2">
                                <h4 className="font-semibold text-gray-900">New Gen<br/>X-Bud</h4>
                            </div>
                        </div>

                        {/* Sidebar Card 3: Headphone */}
                        <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] group cursor-pointer flex-1 flex flex-col">
                            <div className="bg-gray-100 rounded-2xl h-[200px] mb-4 relative overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&h=400&fit=crop" alt="VR Headset" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                                    <svg className="w-4 h-4 text-gray-700 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </div>
                            <div className="px-2 mt-auto">
                                <h4 className="font-semibold text-gray-900 leading-tight">Light Grey Surface<br/>Headphone</h4>
                                <p className="text-xs text-gray-500 mt-1">Boosted with bass</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
};

export default Chatgpt;