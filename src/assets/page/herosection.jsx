import Susu from "../img/hero.webp"
import { Star, ArrowRight, Sparkles } from 'lucide-react';

function HeroSection() {
    return (
        <section id="beranda" className="min-h-screen flex items-center pt-32 pb-20 lg:pt-20 relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-100 via-white to-pink-100">

            <div className="container mx-auto px-4 sm:px-6 lg:px-24 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <div className="lg:col-span-6 space-y-6 text-center lg:text-left order-1 lg:order-1">

                        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm py-2 px-4 rounded-full shadow-sm border border-gray-100 animate-fade-in-up">
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-sm font-semibold text-gray-600 tracking-wide uppercase text-[10px]">Fresh Daily</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
                            Make Your Day <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4CC9FE] to-[#37AFE1]">
                                Super Fresh!
                            </span>
                            <Sparkles className="inline-block w-10 h-10 text-yellow-400 ml-2 animate-bounce" />
                        </h1>

                        <p className="text-base md:text-lg text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
                            Nikmati sensasi susu murni dengan rasa buah asli yang bikin mood kamu langsung naik! Tanpa pengawet, 100% happy.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mt-6">
                            <a href="https://wa.me/+6285607376474" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                                <button className="group w-full bg-gray-900 text-white px-6 py-3 rounded-full font-bold text-base hover:bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center gap-2">
                                    Pesan Sekarang
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            <a href="#produk" className="w-full sm:w-auto">
                                <button className="group w-full bg-white text-gray-700 border-2 border-gray-300 px-6 py-3 rounded-full font-bold text-base hover:border-[#4CC9FE] hover:text-[#4CC9FE] hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
                                    Lihat Menu
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* Image Content */}
                    <div className="lg:col-span-6 flex justify-center relative order-2 lg:order-2">
                        <div className="relative w-full max-w-sm lg:max-w-md animate-float">

                            <img
                                src={Susu}
                                className="w-full h-auto object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                                alt="Fressmoo Premium Milk"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default HeroSection
