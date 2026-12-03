import Link from "next/link";
import { BriefcaseBusiness, UtensilsCrossed, Palette, Shirt, Sparkles, Leaf, Home, Laptop, Gift, Wheat, Package } from "lucide-react";

const categoryIcons: Record<string, typeof BriefcaseBusiness> = {
  "Gastronomía": UtensilsCrossed,
  "Artesanías": Palette,
  "Textiles": Shirt,
  "Belleza": Sparkles,
  "Salud y Belleza": Sparkles,
  "Productos Naturales": Leaf,
  "Procesados": Package,
  "Agro": Wheat,
  "Hogar": Home,
  "Hogar y Decoración": Home,
  "Decoración": Home,
  "Tecnología": Laptop,
  "Regalos": Gift,
};

export default function Categories({ categories }: { categories: string[] }) {
  return <section className="bg-[#f8f1e7] py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="mb-2 text-sm font-black uppercase tracking-[.25em] text-[#891C20]">Explora</p><h2 className="text-4xl font-black text-[#342821]">Categorías destacadas</h2><p className="mb-12 mt-3 text-[#75685f]">Encuentra emprendimientos según lo que buscas.</p><div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">{categories.map((nombre) => { const Icon = categoryIcons[nombre] || BriefcaseBusiness; return <Link key={nombre} href={`/explorar?categoria=${encodeURIComponent(nombre)}`} className="group rounded-3xl border border-[#eadbca] bg-[#fffdf9] p-6 transition hover:-translate-y-1 hover:border-[#891C20] hover:shadow-lg"><div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-[#f4e7d9] text-[#891C20] group-hover:bg-[#891C20] group-hover:text-white"><Icon size={24}/></div><h3 className="text-lg font-black text-[#342821]">{nombre}</h3><p className="mt-3 text-sm text-[#75685f]">Ver emprendimientos →</p></Link>; })}</div><Link href="/explorar" className="mt-8 inline-flex rounded-full bg-[#891C20] px-6 py-3 text-sm font-bold text-white hover:bg-[#6f1519]">Explorar todos los negocios →</Link></div></section>;
}
