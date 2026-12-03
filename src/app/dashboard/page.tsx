"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getUser } from "../services/auth";
import { getBusiness } from "../services/business";
import { getProducts } from "../services/product";
import ShareProfileButton from "./ShareProfileButton";
import { BarChart3, CircleUserRound, CreditCard, Gift, LayoutDashboard, LogOut, Package, Settings, Store, Tag } from "lucide-react";
const nav = [{ href: "/dashboard", label: "Inicio", icon: LayoutDashboard }, { href: "/dashboard/productos", label: "Productos y servicios", icon: Package }, { href: "/dashboard/promociones", label: "Promociones", icon: Tag }, { href: "/mi-negocio", label: "Mi negocio", icon: Store }, { href: "/dashboard/plan", label: "Planes y pagos", icon: CreditCard }];

export default function Dashboard() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("");
  const [businessName, setBusinessName] = useState("Emprendedor");
  const [businessSlug, setBusinessSlug] = useState("");
  const [stats, setStats] = useState({ products: 0, stock: 0, value: 0 });
  const [needsBusiness, setNeedsBusiness] = useState(false);
  useEffect(() => {
    async function load() {
      const user = await getUser();
      if (!user) { router.replace("/auth/login"); return; }
      setUserEmail(user.email || "");
      const { data: business } = await getBusiness(user.id);
      if (!business) {
        if (user.email?.toLowerCase() === "guerrero.antonellaa11@gmail.com") { router.replace("/admin"); return; }
        setNeedsBusiness(true); return;
      }
      setBusinessName(business.name || "Emprendedor");
      setBusinessSlug(business.slug || "");
      const { data: products } = await getProducts(business.id);
      const rows = products || [];
      setStats({ products: rows.length, stock: rows.reduce((sum, product) => sum + Number(product.stock || 0), 0), value: rows.reduce((sum, product) => sum + Number(product.price || 0) * Number(product.stock || 0), 0) });
    }
    void load();
  }, [router]);

  if (needsBusiness) return <main className="grid min-h-screen place-items-center bg-[#f8f1e7] p-5"><section className="max-w-xl rounded-[28px] bg-[#fffdf9] p-8 text-center shadow-xl"><Store className="mx-auto text-[#891C20]" size={40}/><h1 className="mt-5 text-3xl font-black text-[#342821]">No encontramos un emprendimiento vinculado a esta cuenta</h1><p className="mt-4 leading-7 text-[#75685f]">Si ya registraste tu emprendimiento, no lo registres otra vez. Cierra sesión e inicia con el correo de la cuenta propietaria. Si necesitas crear uno nuevo porque nunca has registrado un perfil, puedes hacerlo desde el registro.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/auth/login" className="rounded-full bg-[#891C20] px-6 py-3 font-bold text-white">Cambiar de cuenta</Link><Link href="/registro" className="rounded-full border border-[#eadbca] px-6 py-3 font-bold text-[#891C20]">Registrar un perfil nuevo</Link></div></section></main>;

  return <main className="min-h-screen bg-[#f8f1e7] lg:flex"><aside className="w-full border-b border-[#eadbca] bg-[#fffdf9] p-5 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r lg:p-7"><Link href="/" className="flex items-center gap-3 text-[#6f1519]"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#891C20] text-white"><Store size={19}/></span><span className="text-sm font-black tracking-[.12em]">HECHO EN IBARRA</span></Link><p className="mt-3 text-sm text-[#75685f]">Panel del emprendedor</p><nav className="mt-8 grid grid-cols-2 gap-2 lg:block lg:space-y-2">{nav.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold ${href === "/dashboard" ? "bg-[#891C20] text-white" : "text-[#75685f] hover:bg-[#f4e7d9] hover:text-[#6f1519]"}`}><Icon size={18}/>{label}</Link>)}</nav><Link href="/auth/login" className="mt-8 flex items-center gap-3 px-4 py-3 text-sm font-bold text-[#75685f] hover:text-[#891C20]"><LogOut size={18}/> Cerrar sesión</Link></aside><section className="flex-1 p-5 sm:p-8 lg:p-12"><div className="flex flex-wrap items-end justify-between gap-5"><div><span className="text-xs font-black uppercase tracking-[.25em] text-[#891C20]">Tu espacio</span><h1 className="mt-3 text-4xl font-black text-[#342821]">Hola, {businessName}</h1><p className="mt-2 text-[#75685f]">Administra tu emprendimiento desde un solo lugar.</p></div><span className="flex items-center gap-2 rounded-full bg-[#fffdf9] px-4 py-2 text-sm text-[#75685f]"><CircleUserRound size={17} className="text-[#891C20]"/>{userEmail || "Sesión activa"}</span></div>
    {businessSlug && <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#eadbca] bg-[#fffdf9] p-5"><div><p className="font-black text-[#342821]">Tu página pública</p><p className="mt-1 text-sm text-[#75685f]">Comparte tu perfil y ayuda a más personas a encontrar tu negocio.</p></div><div className="flex flex-wrap items-center gap-3"><Link href={`/emprendedores/${encodeURIComponent(businessSlug)}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#891C20] px-5 py-3 text-sm font-bold text-white">Ver mi página pública →</Link><ShareProfileButton url={`/emprendedores/${encodeURIComponent(businessSlug)}`} /></div></div>}
    <div className="mt-10 grid gap-5 sm:grid-cols-3"><div className="rounded-3xl bg-[#fffdf9] p-6 shadow-sm"><Package className="text-[#891C20]"/><p className="mt-6 text-4xl font-black">{stats.products}</p><p className="mt-1 text-sm text-[#75685f]">Productos y servicios</p></div><div className="rounded-3xl bg-[#fffdf9] p-6 shadow-sm"><BarChart3 className="text-[#6c7d68]"/><p className="mt-6 text-4xl font-black">{stats.stock}</p><p className="mt-1 text-sm text-[#75685f]">Unidades en stock</p></div><div className="rounded-3xl bg-[#fffdf9] p-6 shadow-sm"><Gift className="text-[#c6924b]"/><p className="mt-6 text-4xl font-black">${stats.value.toFixed(2)}</p><p className="mt-1 text-sm text-[#75685f]">Valor inventario</p></div></div><h2 className="mt-12 text-2xl font-black">Acciones rápidas</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><Link href="/dashboard/productos/new" className="rounded-3xl border border-[#eadbca] bg-[#fffdf9] p-5 hover:-translate-y-1"><Package className="text-[#891C20]"/><h3 className="mt-4 font-black">Nuevo producto o servicio</h3><p className="mt-1 text-sm text-[#75685f]">Añade un artículo, tratamiento o servicio al catálogo.</p></Link><Link href="/dashboard/promociones/new" className="rounded-3xl border border-[#eadbca] bg-[#fffdf9] p-5 hover:-translate-y-1"><Tag className="text-[#891C20]"/><h3 className="mt-4 font-black">Nueva promoción</h3><p className="mt-1 text-sm text-[#75685f]">Publica una oferta.</p></Link><Link href="/mi-negocio" className="rounded-3xl border border-[#eadbca] bg-[#fffdf9] p-5 hover:-translate-y-1"><Settings className="text-[#c6924b]"/><h3 className="mt-4 font-black">Editar perfil</h3><p className="mt-1 text-sm text-[#75685f]">Actualiza tus datos.</p></Link></div></section></main>;
}
