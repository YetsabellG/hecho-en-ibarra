import Header from "./components/layout/Header";
import Hero from "./components/home/Hero";
import LiveStats from "./components/home/LiveStats";
import Categories from "./components/categories/Categories";
import Featured from "./components/featured/Featured";
import Recent from "./components/recent/Recent";
import Promotions from "./components/promotions/Promotions";
import Events from "./components/events/Events";
import Plans from "./components/plans/Plans";
import About from "./components/about/About";
import Footer from "./components/footer/Footer";
import { supabase } from "./lib/supabase";
import { categories as predefinedCategories } from "./data/categories";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data } = await supabase.from("businesses").select("category,image,home_image");
  const registered = new Map<string, string>();
  for (const business of data || []) {
    const name = business.category?.trim();
    if (name && !registered.has(name)) registered.set(name, business.home_image || business.image || "");
  }
  const names = new Set([...predefinedCategories, ...registered.keys()]);
  const categories = Array.from(names).sort((a, b) => a.localeCompare(b, "es")).map((name) => ({ name, image: registered.get(name) || "", hasBusinesses: registered.has(name) }));

  return (
    <>
      <Header />
      <Hero />
      <LiveStats />
      <Categories categories={categories} />
      <Featured />
      <Recent />
      <Promotions />
      <Events />
      <Plans />
      <About />
      <Footer />
    </>
  );
}
