import { Phone, Instagram, MapPin, ArrowUp } from 'lucide-react';

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-900 text-white pt-24 pb-12 rounded-t-[3rem] mt-12 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-[#4CC9FE] to-transparent opacity-50"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
                    <div className="max-w-sm">
                        <h3 className="text-3xl font-extrabold tracking-tight mb-6">FRESSMOO.</h3>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            Menghadirkan kesegaran susu murni berkualitas premium untuk menemani setiap momen ceriamu.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://instagram.com/fressmoo_" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4CC9FE] transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://wa.me/+6285607376474" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4CC9FE] transition-colors">
                                <Phone className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-12 sm:gap-24">
                        <div>
                            <h4 className="font-bold text-lg mb-6">Menu</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#beranda" className="hover:text-[#4CC9FE] transition-colors">Beranda</a></li>
                                <li><a href="#tentang" className="hover:text-[#4CC9FE] transition-colors">Tentang</a></li>
                                <li><a href="#produk" className="hover:text-[#4CC9FE] transition-colors">Produk</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-6">Kontak</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    +62 856-0737-6474
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Fressmoo. All rights reserved.</p>
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors"
                    >
                        Back to Top <ArrowUp className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </footer>
    )
}
export default Footer
