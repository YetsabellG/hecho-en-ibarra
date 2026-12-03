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

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data } = await supabase.from("businesses").select("category");
  const categories = Array.from(new Set((data || []).map((business) => business.category?.trim()).filter((category): category is string => Boolean(category)))).sort((a, b) => a.localeCompare(b, "es"));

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
