import Strawbery from "../img/strawbery.jpg"
import Melon from "../img/melon.jpg"
import Coklat from "../img/coklat.jpg"
import Vanilla from "../img/vanila.jpg"
import { ShoppingBag, Star, Milk } from 'lucide-react';

function Produk() {
    const products = [
        {
            id: 1,
            name: 'Vanilla',
            tag: 'Soft & Creamy',
            description: 'Kelembutan susu murni dengan aroma vanilla yang menenangkan.',
            price: '10.000',
            image: Vanilla,
            bg: 'bg-yellow-50',
            accent: 'text-yellow-600',
            btn: 'bg-yellow-500 hover:bg-yellow-600'
        },
        {
            id: 2,
            name: 'Coklat',
            tag: 'Rich & Bold',
            description: 'Perpaduan susu segar dan coklat premium yang kaya rasa.',
            price: '12.000',
            image: Coklat,
            bg: 'bg-amber-50',
            accent: 'text-amber-700',
            btn: 'bg-amber-600 hover:bg-amber-700'
        },
        {
            id: 3,
            name: 'Strawberry',
            tag: 'Sweet & Sour',
            description: 'Sensasi segar stroberi asli yang manis dan sedikit asam.',
            price: '12.000',
            image: Strawbery,
            bg: 'bg-pink-50',
            accent: 'text-pink-600',
            btn: 'bg-pink-500 hover:bg-pink-600'
        },
        {
            id: 4,
            name: 'Melon',
            tag: 'Fresh & Unique',
            description: 'Kesegaran buah melon yang unik dan menyegarkan dahaga.',
            price: '12.000',
            image: Melon,
            bg: 'bg-green-50',
            accent: 'text-green-600',
            btn: 'bg-green-500 hover:bg-green-600'
        }
    ];

    return (
        <section id="produk" className="py-24 bg-[#FAFAFA]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Pick Your <span className="text-[#4CC9FE]">Favorite!</span>
                    </h2>
                    <p className="text-gray-500 text-lg">
                        Rasakan kebahagiaan di setiap botolnya.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group relative bg-white rounded-[2rem] p-4 shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 hover:-translate-y-2">

                            {/* Image Container */}
                            <div className={`relative h-64 rounded-[1.5rem] overflow-hidden mb-6 ${product.bg}`}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    5.0
                                </div>
                            </div>

                            <div className="px-2 pb-2">
                                <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${product.accent}`}>
                                    {product.tag}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                                <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                                    {product.description}
                                </p>

                                <div className="flex items-end justify-between mt-auto gap-2">
                                    <div className="space-y-1 flex-1">
                                        <div className="flex justify-between items-center mr-4">
                                            <span className="text-sm text-gray-500">Kecil</span>
                                            <span className="text-sm font-bold text-gray-900">Rp 6.000</span>
                                        </div>
                                        <div className="flex justify-between items-center mr-4">
                                            <span className="text-sm text-gray-500">Besar</span>
                                            <span className="text-sm font-bold text-gray-900">Rp {product.price}</span>
                                        </div>
                                    </div>
                                    <a href={`https://wa.me/+6285607376474?text=Halo%20Fressmoo,%20saya%20mau%20pesan%20${product.name}`} target="_blank" rel="noreferrer">
                                        <button className={`${product.btn} text-white p-3 rounded-xl shadow-lg transform active:scale-95 transition-all duration-300 h-full flex items-center justify-center`}>
                                            <ShoppingBag className="w-5 h-5" />
                                        </button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default Produk
