"use client";

import Link from "next/link";
import { useRef } from "react";
import { BriefcaseBusiness, ChevronLeft, ChevronRight, UtensilsCrossed, Palette, Shirt, Sparkles, Leaf, Home, Laptop, Gift, Wheat, Package } from "lucide-react";

type CategoryCard = { name: string; image: string; hasBusinesses: boolean };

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
  "Tienda de Regalos": Gift,
};

const categoryImages: Record<string, string> = {
  "Gastronomía": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
  "Artesanías": "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=900",
  "Textiles": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900",
  "Procesados": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
  "Tienda de Regalos": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900",
  "Regalos": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900",
  "Productos Naturales": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900",
  "Salud y Belleza": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900",
  "Belleza": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900",
  "Hogar": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
  "Hogar y Decoración": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
  "Decoración": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
  "Tecnología": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
  "Agro": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
  "Turismo": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
  "Mascotas": "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=900",
  "Servicios": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
  "Educación": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
  "Moda": "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
  "Cosmética": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
  "Bienestar": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900",
};

const upcomingCopy: Record<string, string> = {
  "Gastronomía": "Muy pronto conocerás nuevos sabores y emprendimientos de Ibarra.",
  "Artesanías": "Más manos creadoras, tejidos y piezas únicas llegarán pronto.",
  "Textiles": "Estamos preparando nuevas historias de emprendedores locales.",
};

export default function Categories({ categories }: { categories: CategoryCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  };

  return <section className="bg-[#f8f1e7] py-14 sm:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8"><div className="mb-8 flex items-end justify-between gap-4 sm:mb-12"><div><p className="mb-2 text-xs font-black uppercase tracking-[.25em] text-[#891C20]">Explora</p><h2 className="text-3xl font-black text-[#342821] sm:text-4xl">Categorías destacadas</h2><p className="mt-3 text-sm text-[#75685f] sm:text-base">Encuentra emprendimientos según lo que buscas.</p></div><div className="flex shrink-0 gap-2"><button onClick={() => move(-1)} aria-label="Ver categorías anteriores" className="grid h-10 w-10 place-items-center rounded-full border border-[#eadbca] bg-[#fffdf9] text-[#891C20] hover:bg-[#891C20] hover:text-white"><ChevronLeft size={19}/></button><button onClick={() => move(1)} aria-label="Ver más categorías" className="grid h-10 w-10 place-items-center rounded-full border border-[#eadbca] bg-[#fffdf9] text-[#891C20] hover:bg-[#891C20] hover:text-white"><ChevronRight size={19}/></button></div></div><div ref={trackRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4">{categories.map(({ name, image, hasBusinesses }) => { const Icon = categoryIcons[name] || BriefcaseBusiness; return <Link key={name} href={`/explorar?categoria=${encodeURIComponent(name)}`} className="group w-full shrink-0 snap-start overflow-hidden rounded-3xl border border-[#eadbca] bg-[#fffdf9] transition hover:-translate-y-1 hover:border-[#891C20] hover:shadow-lg sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"><div className="relative h-40 overflow-hidden bg-[#f4e7d9]"><img src={image || categoryImages[name] || "/ibarra-hero.png"} alt={name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-black uppercase tracking-wider text-[#891C20]">{hasBusinesses ? "Emprendimientos locales" : "Próximamente"}</span></div><div className="p-5"><div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f4e7d9] text-[#891C20]"><Icon size={21}/></span><h3 className="text-lg font-black text-[#342821]">{name}</h3></div><p className="mt-3 text-sm leading-6 text-[#75685f]">{hasBusinesses ? "Explora los negocios registrados en esta categoría." : upcomingCopy[name] || `Muy pronto conocerás emprendimientos de ${name} en Ibarra.`}</p><p className="mt-3 text-sm font-bold text-[#891C20]">{hasBusinesses ? "Ver emprendimientos →" : "Descubrir próximamente →"}</p></div></Link>; })}</div><Link href="/explorar" className="mt-4 inline-flex rounded-full bg-[#891C20] px-6 py-3 text-sm font-bold text-white hover:bg-[#6f1519]">Explorar todos los negocios →</Link></div></section>;
}
