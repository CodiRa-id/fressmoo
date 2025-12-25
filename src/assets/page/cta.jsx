import { ArrowRight, Sparkles } from 'lucide-react';

function CTA() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                <div className="bg-gradient-to-r from-[#4CC9FE] to-[#0099FF] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-200 group">

                    {/* Decorative Circles */}
                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-700 animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 group-hover:scale-110 transition-transform duration-700 animate-pulse delay-700"></div>

                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>

                    <div className="relative z-10 max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md py-2 px-6 rounded-full mb-8 border border-white/30 shadow-lg animate-bounce-slow">
                            <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                            <span className="text-white font-bold text-sm tracking-wide uppercase">Limited Offer</span>
                        </div>

                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-8 leading-tight tracking-tight">
                            Ready to Taste the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-blue-100 drop-shadow-sm">Real Freshness?</span>
                        </h2>

                        <p className="text-blue-50 text-xl md:text-2xl mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
                            Jangan sampai kehabisan! Rasakan sensasi susu murni premium yang bikin harimu makin semangat.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a href="https://wa.me/+6285607376474" target="_blank" rel="noreferrer">
                                <button className="bg-white text-[#0099FF] px-12 py-6 rounded-full font-extrabold text-xl hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-900/20 transform hover:-translate-y-1 flex items-center gap-3 group/btn">
                                    Pesan via WhatsApp
                                    <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </a>
                        </div>

                        <p className="mt-10 text-blue-100 text-sm font-medium opacity-80">
                            *Gratis ongkir untuk area tertentu
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CTA;
