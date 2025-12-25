import { ShieldCheck, Leaf, Heart, Zap } from 'lucide-react';

function About() {
    const benefits = [
        {
            icon: <Leaf className="w-6 h-6 text-white" />,
            bg: "bg-green-500",
            title: "100% Natural",
            description: "Susu sapi murni tanpa campuran bahan kimia aneh-aneh."
        },
        {
            icon: <ShieldCheck className="w-6 h-6 text-white" />,
            bg: "bg-blue-500",
            title: "Premium Quality",
            description: "Diproses higienis untuk menjaga nutrisi tetap utuh."
        },
        {
            icon: <Heart className="w-6 h-6 text-white" />,
            bg: "bg-pink-500",
            title: "Made with Love",
            description: "Setiap botol dibuat dengan penuh cinta untukmu."
        },
        {
            icon: <Zap className="w-6 h-6 text-white" />,
            bg: "bg-yellow-500",
            title: "Instant Energy",
            description: "Booster energi alami yang enak dan menyegarkan."
        }
    ];

    return (
        <section id="tentang" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                    <div>
                        <span className="text-[#4CC9FE] font-bold tracking-wider uppercase text-sm mb-2 block">Why Fressmoo?</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                            More Than Just <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4CC9FE] to-blue-600">Delicious Milk</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed mb-8">
                            Kami percaya bahwa minuman sehat tidak harus membosankan. Fressmoo hadir untuk mengubah cara kamu menikmati susu dengan rasa yang fun, fresh, dan pastinya premium.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="bg-white p-6 rounded-3xl shadow-xl shadow-gray-100 border border-gray-50 hover:shadow-2xl hover:shadow-blue-50 transition-all duration-300 group">
                                <div className={`${benefit.bg} w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    {benefit.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
export default About
