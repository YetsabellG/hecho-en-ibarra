import Link from "next/link";
import Header from "../components/layout/Header";
import BusinessCard from "../components/ui/BusinessCard";
import PageHero from "../components/layout/PageHero";
import { supabase } from "../lib/supabase";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExplorePage({ searchParams }: { searchParams?: Promise<{ categoria?: string }> }) {
  const filters = await searchParams;
  const category = filters?.categoria?.trim() || "";
  const { data } = await supabase
    .from("businesses")
    .select("*")
    .order("premium", { ascending: false })
    .order("created_at", { ascending: false });
  const allBusinesses = data || [];
  const categories = Array.from(new Set(allBusinesses.map((business) => business.category?.trim()).filter((value): value is string => Boolean(value)))).sort((a, b) => a.localeCompare(b, "es"));
  const businessRows = category ? allBusinesses.filter((business) => business.category?.trim() === category) : allBusinesses;
  const productResults = await Promise.all(businessRows.map((business) => supabase.from("products").select("name,category").eq("business_id", business.id).eq("active", true).limit(6)));
  const productMap = new Map(businessRows.map((business, index) => [business.id, productResults[index].data || []]));

  return (
    <main className="min-h-screen bg-[#f8f1e7]">
      <Header />
      <PageHero eyebrow="Explora Ibarra" title="Encuentra lo mejor de nuestra ciudad" description="Descubre tiendas, productos y servicios creados por personas de Ibarra." />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/explorar" className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold ${!category ? "border-[#891C20] bg-[#891C20] text-white" : "border-[#eadbca] bg-[#fffdf9] text-[#75685f] hover:border-[#891C20] hover:text-[#891C20]"}`}>Todas las categorías</Link>
          {categories.map((name) => <Link key={name} href={`/explorar?categoria=${encodeURIComponent(name)}`} className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold ${category === name ? "border-[#891C20] bg-[#891C20] text-white" : "border-[#eadbca] bg-[#fffdf9] text-[#75685f] hover:border-[#891C20] hover:text-[#891C20]"}`}>{name}</Link>)}
        </div>
        {category && <p className="mt-6 text-sm font-bold text-[#6f1519]">Categoría seleccionada: {category} · <Link href="/explorar" className="underline">Ver todas</Link></p>}
        {businessRows.length === 0 ? (
          <div className="mt-12 rounded-[28px] border border-dashed border-[#d9c3ad] bg-[#fffdf9] p-16 text-center">
            <Sparkles className="mx-auto text-[#891C20]" size={38} />
            <h2 className="mt-4 text-2xl font-black">{category ? "No hay emprendimientos en esta categoría" : "Próximamente habrá más emprendimientos"}</h2>
            <p className="mx-auto mt-3 max-w-lg text-[#75685f]">{category ? "Prueba otra categoría o descubre todos los negocios locales." : "Estamos preparando nuevos negocios locales para que encuentres más opciones."}</p>
            {category && <Link href="/explorar" className="mt-6 inline-block font-bold text-[#891C20]">Ver todos los emprendimientos →</Link>}
          </div>
        ) : (
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {businessRows.map((business) => <BusinessCard key={business.id} name={business.name} category={business.category || "Emprendimiento local"} description={business.description || "Productos y servicios hechos en Ibarra."} image={business.image || "/ibarra-hero.png"} location={business.city || "Ibarra"} verified={business.verified || false} premium={business.premium || false} slug={business.slug} rating={business.rating} favorites={business.favorites} subcategories={productMap.get(business.id)?.map((product) => product.category).filter(Boolean) as string[] || []} />)}
          </div>
        )}
      </section>
    </main>
  );
}
