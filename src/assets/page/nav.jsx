import React, { useState, useEffect } from 'react';
import Logo from '../img/logo.jpg';
import { Menu, X, ShoppingBag } from 'lucide-react';

function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Beranda', href: '#beranda' },
        { name: 'Tentang', href: '#tentang' },
        { name: 'Produk', href: '#produk' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'
                }`}
        >
            <div className={`container mx-auto px-4 sm:px-6 lg:px-12 transition-all duration-500`}>
                <div className={`
                    flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500
                    ${scrolled ? 'glass shadow-lg bg-white/70' : 'bg-transparent'}
                `}>
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="relative group cursor-pointer">
                            <div className="absolute inset-0 bg-[#4CC9FE] rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                            <img src={Logo} alt="Fressmoo" className='relative w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm' />
                        </div>
                        <span className={`text-xl font-extrabold tracking-tight ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}>
                            FRESSMOO
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="px-5 py-2 rounded-full text-sm font-semibold text-gray-600 hover:text-[#4CC9FE] hover:bg-[#4CC9FE]/10 transition-all duration-300"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <a href="#produk">
                            <button className="flex items-center gap-2 bg-[#4CC9FE] hover:bg-[#37AFE1] text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-lg shadow-[#4CC9FE]/30 hover:shadow-[#4CC9FE]/50 transform hover:-translate-y-0.5 active:scale-95">
                                <ShoppingBag className="w-4 h-4" />
                                Pesan Sekarang
                            </button>
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`
                fixed inset-0 bg-white/95 backdrop-blur-xl z-40 transition-all duration-300 md:hidden flex flex-col justify-center items-center gap-8
                ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
            `}>
                <button
                    className="absolute top-6 right-6 p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <X className="w-8 h-8" />
                </button>
                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        className="text-2xl font-bold text-gray-800 hover:text-[#4CC9FE] transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {link.name}
                    </a>
                ))}
                <a href="#produk" onClick={() => setIsMenuOpen(false)}>
                    <button className="bg-[#4CC9FE] text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-[#4CC9FE]/30">
                        Pesan Sekarang
                    </button>
                </a>
            </div>
        </header>
    )
}
export default Nav
