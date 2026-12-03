import Link from "next/link";
import Header from "../components/layout/Header";
import BusinessCard from "../components/ui/BusinessCard";
import PageHero from "../components/layout/PageHero";
import { supabase } from "../lib/supabase";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EntrepreneursPage() {
  const { data } = await supabase
    .from("businesses")
    .select("*")
    .order("premium", { ascending: false })
    .order("created_at", { ascending: false });
  const businesses = data || [];

  return (
    <main className="min-h-screen bg-[#f8f1e7]">
      <Header />
      <PageHero eyebrow="Comunidad local" title="Personas que hacen crecer Ibarra" description="Conoce sus historias, revisa sus catálogos y apoya directamente a quienes crean en nuestra ciudad." />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        {businesses.length > 0 ? (
          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase tracking-[.2em] text-[#891C20]">Comunidad local</span>
                <h2 className="mt-2 text-3xl font-black">Todos los emprendimientos</h2>
                <p className="mt-2 text-sm text-[#75685f]">{businesses.length} negocio{businesses.length === 1 ? "" : "s"} para descubrir.</p>
              </div>
              <Link href="/explorar" className="rounded-full border border-[#eadbca] bg-[#fffdf9] px-5 py-3 text-sm font-bold text-[#891C20] hover:border-[#891C20]">Explorar todos →</Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {businesses.map((business) => (
                <BusinessCard key={business.id} name={business.name} category={business.category || "Local"} description={business.description || "Productos y servicios hechos en Ibarra."} image={business.image || "/ibarra-hero.png"} location={business.city || "Ibarra"} verified={business.verified || false} premium={business.premium || false} slug={business.slug} rating={business.rating} favorites={business.favorites} />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 rounded-[28px] border border-dashed border-[#d9c3ad] bg-[#fffdf9] p-16 text-center">
            <Sparkles className="mx-auto text-[#891C20]" size={38} />
            <h2 className="mt-4 text-2xl font-black">Próximamente habrá más emprendedores</h2>
            <p className="mt-3 text-[#75685f]">Estamos construyendo una comunidad local cada vez más grande.</p>
            <Link href="/explorar" className="mt-6 inline-block font-bold text-[#891C20]">Explorar todos →</Link>
          </div>
        )}
      </section>
    </main>
  );
}
