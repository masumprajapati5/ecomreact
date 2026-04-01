import { HeartIcon, Menu, Search, ShoppingBag, User2, X } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom";

const Navbar = () => {

    const [ShowMenu, setShowMenu] = useState(false)

    return (
        <>
            <section>
                {/* desktop */}
                <nav className="bg-white px-8 py-2 w-full h-auto hidden lg:flex justify-between items-center">
                    <div className="flex justify-center items-center">
                        <img src="/logo.png" alt="" className="w-18 object-cover" />
                        <h1 className="font-bold text-2xl text-[#7f5539]">Shopping.</h1>
                    </div>
                    <ul className="flex items-center justify-center gap-x-8 text-lg font-normal">
                        <li><Link to="/" className="text-[#7f5539] text-md">Home</Link></li>
                        <li><Link to="/collection" className="text-[#7f5539] text-md">Collections</Link></li>
                        <li><Link to="/shop" className="text-[#7f5539] text-md">Shop</Link></li>
                        <li><Link to="/about" className="text-[#7f5539] text-md">About</Link></li>
                        <li><Link to="/contact" className="text-[#7f5539] text-md">Contact</Link></li>
                    </ul>
                    <div className="flex items-center justify-center gap-x-6">
                        <Search strokeWidth={2} className="text-[#7f5539]" />
                        <HeartIcon strokeWidth={2} className="text-[#7f5539]" />
                        <ShoppingBag strokeWidth={2} className="text-[#7f5539]" />
                        <User2 strokeWidth={2} className="text-[#7f5539]" />
                    </div>
                </nav>

                {/* mobile & tablet */}
                <nav className="bg-white px-8 py-2 w-full h-auto lg:hidden flex justify-between items-center">
                    <div className="flex justify-center items-center">
                        <img src="/logo.png" alt="" className="w-18 object-cover" />
                        <h1 className="font-bold text-2xl text-[#7f5539]">Shopping.</h1>
                    </div>
                    <div className="flex items-center justify-center gap-x-6">
                        <HeartIcon strokeWidth={2} className="text-[#7f5539]" />
                        <ShoppingBag strokeWidth={2} className="text-[#7f5539]" />
                        <User2 strokeWidth={2} className="text-[#7f5539]" />
                        <Menu strokeWidth={2} className="active:text-amber-800 active:scale-95 text-[#7f5539]" onClick={() => setShowMenu(true)} />
                    </div>
                </nav>

                {/* sidebar */}
                {ShowMenu && (
                    <section className="lg:hidden relative z-200 transition-all">
                        <div className="w-[80%] md:w-[60%] bg-[#7f5539] text-white backdrop-blur-md h-screen fixed top-0 right-0 flex items-center justify-center">
                            <div className="absolute top-8 right-8">
                                <X className="size-7 active:text-amber-800 active:scale-95" strokeWidth={2} onClick={() => setShowMenu(false)} />
                            </div>
                            <ul className="flex flex-col items-center justify-center gap-y-10 text-xl font-semibold">
                                <li><Link href="/">Home</Link></li>
                                <li><Link to="/collection" className="text-[#7f5539] text-md">Collections</Link></li>
                                <li><Link href="/shop">Shop</Link></li>
                                <li><Link href="/about">About</Link></li>
                                <li><Link href="/contact">Contact</Link></li>
                            </ul>
                        </div>
                    </section>
                )}
            </section>
        </>
    )
}

export default Navbar