import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Car, ChevronRight, Filter, Gauge, Mail, MapPin, MessageCircle, Phone, Search, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { brands, contact, fuels, type Vehicle, vehicles } from "@/data/allMotors";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const moneyToNumber = (price: string) => Number(price.replace(/[^\d]/g, ""));
const featured = [...vehicles].sort((a, b) => moneyToNumber(b.price) - moneyToNumber(a.price)).slice(0, 3);

const whatsappFor = (vehicle?: Vehicle) => {
  const text = vehicle
    ? `Olá, tenho interesse no ${vehicle.name} ${vehicle.year} anunciado por ${vehicle.price}.`
    : "Olá, quero falar com um consultor da All Motors sobre o estoque atual.";
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
};

const Spec = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4" data-testid={`text-spec-${label.toLowerCase().replace(/\s+/g, "-")}`}>
    <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">{label}</p>
    <p className="mt-2 text-sm font-semibold text-zinc-100">{value}</p>
  </div>
);

const VehicleCard = ({ vehicle, onOpen }: { vehicle: Vehicle; onOpen: (vehicle: Vehicle) => void }) => (
  <motion.article
    variants={fadeUp}
    className="group overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/80 shadow-2xl shadow-black/40 backdrop-blur"
    data-testid={`card-vehicle-${vehicle.id}`}
  >
    <div className="relative h-72 overflow-hidden bg-zinc-900">
      <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={vehicle.images[0]} alt={vehicle.name} data-testid={`img-vehicle-${vehicle.id}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      <div className="absolute left-5 top-5 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-red-300" data-testid={`text-brand-${vehicle.id}`}>{vehicle.brand}</div>
      <div className="absolute bottom-5 left-5 right-5">
        <p className="text-sm uppercase tracking-[0.32em] text-zinc-400" data-testid={`text-year-${vehicle.id}`}>{vehicle.year}</p>
        <h3 className="mt-1 text-2xl font-black text-white" data-testid={`text-name-${vehicle.id}`}>{vehicle.model}</h3>
      </div>
    </div>
    <div className="space-y-5 p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">Preço anunciado</p>
          <p className="text-2xl font-black text-white" data-testid={`text-price-${vehicle.id}`}>{vehicle.price}</p>
        </div>
        <div className="rounded-full bg-white px-3 py-1 text-xs font-bold text-black" data-testid={`text-fuel-${vehicle.id}`}>{vehicle.fuel}</div>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm text-zinc-300">
        <div className="rounded-xl bg-white/[0.04] p-3" data-testid={`text-mileage-${vehicle.id}`}>{vehicle.mileage}</div>
        <div className="rounded-xl bg-white/[0.04] p-3" data-testid={`text-color-${vehicle.id}`}>{vehicle.color}</div>
      </div>
      <div className="flex gap-3">
        <Button onClick={() => onOpen(vehicle)} className="flex-1 bg-red-600 text-white hover:bg-red-500" data-testid={`button-details-${vehicle.id}`}>Ver detalhes</Button>
        <Button asChild variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white hover:text-black" data-testid={`button-whatsapp-${vehicle.id}`}>
          <a href={whatsappFor(vehicle)} target="_blank" rel="noreferrer" aria-label={`Chamar no WhatsApp sobre ${vehicle.name}`}><MessageCircle className="h-4 w-4" /></a>
        </Button>
      </div>
    </div>
  </motion.article>
);

const VehicleDialog = ({ vehicle, onClose }: { vehicle?: Vehicle; onClose: () => void }) => (
  <AnimatePresence>
    {vehicle && (
      <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-testid="dialog-vehicle-detail">
        <motion.div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0a0a0a] shadow-2xl shadow-red-950/30" initial={{ scale: 0.96, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 24 }}>
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-3 p-4">
              <img className="h-[420px] w-full rounded-[1.5rem] object-cover" src={vehicle.images[0]} alt={vehicle.name} data-testid="img-dialog-main" />
              <div className="grid grid-cols-4 gap-3">
                {vehicle.images.slice(1, 5).map((image) => (
                  <img key={image} className="h-24 rounded-2xl object-cover" src={image} alt={vehicle.name} data-testid={`img-dialog-thumb-${vehicle.id}-${image.split("_").pop()?.split(".")[0]}`} />
                ))}
              </div>
            </div>
            <div className="p-8">
              <p className="text-sm font-bold uppercase tracking-[0.38em] text-red-400" data-testid="text-dialog-brand">{vehicle.brand}</p>
              <h2 className="mt-3 text-4xl font-black text-white" data-testid="text-dialog-name">{vehicle.model}</h2>
              <p className="mt-3 text-3xl font-black text-red-500" data-testid="text-dialog-price">{vehicle.price}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <Spec label="Ano" value={vehicle.year} />
                <Spec label="Km" value={vehicle.mileage} />
                <Spec label="Cor" value={vehicle.color} />
                <Spec label="Combustível" value={vehicle.fuel} />
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4" data-testid="text-dialog-transmission">
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Câmbio</p>
                <p className="mt-2 text-sm font-semibold text-zinc-100">{vehicle.transmission}</p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="bg-red-600 text-white hover:bg-red-500" data-testid="button-dialog-whatsapp"><a href={whatsappFor(vehicle)} target="_blank" rel="noreferrer">Falar com consultor</a></Button>
                <Button asChild variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white hover:text-black" data-testid="link-dialog-original"><a href={vehicle.detailUrl} target="_blank" rel="noreferrer">Ver anúncio original</a></Button>
                <Button variant="ghost" onClick={onClose} className="text-zinc-300 hover:bg-white/10 hover:text-white" data-testid="button-close-dialog">Fechar</Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const DetailsMobile = (): JSX.Element => {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("Todos");
  const [fuel, setFuel] = useState("Todos");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>();

  useEffect(() => {
    document.title = "All Motors - Estoque Premium em Goiânia";
    const description = "Estoque real All Motors com veículos premium, superesportivos e atendimento consultivo em Goiânia.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, []);

  const filteredVehicles = useMemo(() => vehicles.filter((vehicle) => {
    const matchesQuery = `${vehicle.brand} ${vehicle.model} ${vehicle.color} ${vehicle.fuel}`.toLowerCase().includes(query.toLowerCase());
    const matchesBrand = brand === "Todos" || vehicle.brand === brand;
    const matchesFuel = fuel === "Todos" || vehicle.fuel === fuel;
    return matchesQuery && matchesBrand && matchesFuel;
  }), [brand, fuel, query]);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-red-500 selection:text-white" data-testid="page-all-motors">
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_15%,rgba(255,0,0,0.28),transparent_34%),linear-gradient(135deg,#050505_0%,#111_48%,#050505_100%)]" />
        <div className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6" data-testid="nav-main">
          <a href="#top" className="flex items-center gap-3" data-testid="link-home">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-lg font-black text-red-500">AM</div>
            <div>
              <p className="text-lg font-black uppercase tracking-[0.28em]">All Motors</p>
              <p className="text-xs text-zinc-500">Luxury inventory</p>
            </div>
          </a>
          <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <a href="#estoque" className="hover:text-white" data-testid="link-inventory">Estoque</a>
            <a href="#consultoria" className="hover:text-white" data-testid="link-consulting">Consultoria</a>
            <a href="#contato" className="hover:text-white" data-testid="link-contact">Contato</a>
          </div>
          <Button asChild className="bg-white text-black hover:bg-red-500 hover:text-white" data-testid="button-header-whatsapp"><a href={whatsappFor()} target="_blank" rel="noreferrer">WhatsApp</a></Button>
        </nav>
        <div id="top" className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:pb-28 lg:pt-20">
          <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }} className="max-w-2xl">
            <motion.p variants={fadeUp} className="text-sm font-bold uppercase tracking-[0.42em] text-red-400" data-testid="text-hero-kicker">Estoque oficial atualizado</motion.p>
            <motion.h1 variants={fadeUp} className="mt-5 text-5xl font-black tracking-tight text-white md:text-7xl" data-testid="text-hero-title">All Motors em uma experiência digital premium.</motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg leading-8 text-zinc-300" data-testid="text-hero-description">Dados puxados do site atual da All Motors: catálogo, contatos, imagens públicas e links originais para acelerar a atualização do novo projeto.</motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-red-600 text-white shadow-lg shadow-red-950/50 hover:bg-red-500" data-testid="button-view-stock"><a href="#estoque">Ver estoque real <ChevronRight className="ml-2 h-4 w-4" /></a></Button>
              <Button asChild size="lg" variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white hover:text-black" data-testid="button-talk-consultant"><a href={whatsappFor()} target="_blank" rel="noreferrer">Falar com consultor</a></Button>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 grid grid-cols-3 gap-3">
              <Spec label="Veículos" value={`${vehicles.length}`} />
              <Spec label="Marcas" value={`${brands.length}`} />
              <Spec label="Local" value="Goiânia" />
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-red-600/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black shadow-2xl shadow-red-950/30">
              <img className="h-[560px] w-full object-cover" src={featured[0].images[0]} alt={featured[0].name} data-testid="img-hero-vehicle" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-sm uppercase tracking-[0.32em] text-red-300" data-testid="text-featured-label">Destaque do estoque</p>
                <h2 className="mt-2 text-4xl font-black" data-testid="text-featured-name">{featured[0].name}</h2>
                <p className="mt-2 text-2xl font-black text-red-500" data-testid="text-featured-price">{featured[0].price}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="estoque" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.36em] text-red-400" data-testid="text-stock-kicker"><Filter className="h-4 w-4" /> Catálogo real</p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl" data-testid="text-stock-title">Estoque All Motors</h2>
            <p className="mt-4 max-w-2xl text-zinc-400" data-testid="text-stock-description">Veículos extraídos de allmotors.com.br/estoque.php, com dados de ano, cor, quilometragem, combustível, câmbio e preço anunciado.</p>
          </div>
          <div className="text-sm text-zinc-500" data-testid="text-result-count">{filteredVehicles.length} de {vehicles.length} veículos exibidos</div>
        </div>
        <div className="mb-10 grid gap-3 rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 lg:grid-cols-[1fr_220px_220px]">
          <label className="relative block" htmlFor="search-stock">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <Input id="search-stock" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busque por modelo, marca, cor..." className="h-12 border-white/10 bg-black/50 pl-11 text-white placeholder:text-zinc-600" data-testid="input-search-stock" />
          </label>
          <select value={brand} onChange={(event) => setBrand(event.target.value)} className="h-12 rounded-md border border-white/10 bg-black/80 px-4 text-sm text-white" data-testid="select-brand-filter" aria-label="Filtrar por marca">
            <option value="Todos">Todas as marcas</option>
            {brands.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={fuel} onChange={(event) => setFuel(event.target.value)} className="h-12 rounded-md border border-white/10 bg-black/80 px-4 text-sm text-white" data-testid="select-fuel-filter" aria-label="Filtrar por combustível">
            <option value="Todos">Todos combustíveis</option>
            {fuels.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} transition={{ staggerChildren: 0.06 }} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredVehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} onOpen={setSelectedVehicle} />)}
        </motion.div>
      </section>

      <section id="consultoria" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-3">
          {[
            { icon: Bot, title: "Consultoria 24/7", text: "Atendimento consultivo para acelerar dúvidas, triagem e intenção de compra via WhatsApp." },
            { icon: Zap, title: "Estoque dinâmico", text: "Base estruturada para receber atualizações do estoque real e evoluir para integração em tempo real." },
            { icon: ShieldCheck, title: "Visual seguro", text: "Conteúdo organizado para o time atualizar banners, textos e destaques sem perder o padrão premium." },
          ].map((item) => (
            <motion.div key={item.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-black/50 p-8" data-testid={`card-consulting-${item.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <item.icon className="h-8 w-8 text-red-500" />
              <h3 className="mt-6 text-2xl font-black" data-testid={`text-consulting-title-${item.title.toLowerCase().replace(/\s+/g, "-")}`}>{item.title}</h3>
              <p className="mt-3 leading-7 text-zinc-400" data-testid={`text-consulting-copy-${item.title.toLowerCase().replace(/\s+/g, "-")}`}>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="overflow-hidden rounded-[2.5rem] border border-red-500/20 bg-[radial-gradient(circle_at_20%_20%,rgba(255,0,0,.22),transparent_28%),#111] p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.36em] text-red-300" data-testid="text-digital-kicker"><Sparkles className="h-4 w-4" /> Potência digital</p>
              <h2 className="mt-4 text-4xl font-black md:text-5xl" data-testid="text-digital-title">Novo showroom digital para veículos de alto padrão.</h2>
              <p className="mt-5 leading-8 text-zinc-300" data-testid="text-digital-description">A estrutura atual já organiza os dados oficiais em uma experiência premium com filtros, cards imersivos, captação por WhatsApp e base pronta para evoluir com IA, edição visual e estoque conectado.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Spec label="Mais caro" value="Ferrari Purosangue" />
              <Spec label="Faixa" value="R$ 270 mil a R$ 7,8 mi" />
              <Spec label="Origem" value="Site oficial" />
            </div>
          </div>
        </div>
      </section>

      <footer id="contato" className="border-t border-white/10 bg-black px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Car className="h-8 w-8 text-red-500" />
              <p className="text-2xl font-black uppercase tracking-[0.22em]" data-testid="text-footer-logo">All Motors</p>
            </div>
            <p className="mt-5 max-w-lg text-zinc-400" data-testid="text-footer-description">Conteúdo migrado do site atual para servir como base da atualização da nova presença digital.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <a className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-red-500/50" href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`} target="_blank" rel="noreferrer" data-testid="link-address"><MapPin className="h-5 w-5 text-red-500" /><span className="mt-3 block text-sm text-zinc-300">{contact.address}</span></a>
            <a className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-red-500/50" href={`tel:${contact.phone}`} data-testid="link-phone"><Phone className="h-5 w-5 text-red-500" /><span className="mt-3 block text-sm text-zinc-300">{contact.phone}</span></a>
            <a className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-red-500/50" href={`mailto:${contact.email}`} data-testid="link-email"><Mail className="h-5 w-5 text-red-500" /><span className="mt-3 block text-sm text-zinc-300">{contact.email}</span></a>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-600 md:flex-row">
          <p data-testid="text-copyright">© 2026 - All Motors | Todos os direitos reservados</p>
          <div className="flex gap-5">
            <a href={contact.originalSite} target="_blank" rel="noreferrer" className="hover:text-white" data-testid="link-original-home">Site atual</a>
            <a href={contact.inventorySite} target="_blank" rel="noreferrer" className="hover:text-white" data-testid="link-original-stock">Estoque original</a>
          </div>
        </div>
      </footer>
      <a href={whatsappFor()} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-2xl shadow-red-950/60 transition hover:scale-105 hover:bg-red-500" aria-label="Falar no WhatsApp" data-testid="button-floating-whatsapp"><MessageCircle className="h-6 w-6" /></a>
      <VehicleDialog vehicle={selectedVehicle} onClose={() => setSelectedVehicle(undefined)} />
    </main>
  );
};
