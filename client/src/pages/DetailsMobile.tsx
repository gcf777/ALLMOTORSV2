import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone, Search, X } from "lucide-react";
import { brands, contact, fuels, type Vehicle, vehicles } from "@/data/allMotors";

const moneyToNumber = (price: string) => Number(price.replace(/[^\d]/g, ""));
const heroVehicle = vehicles.find((v) => v.id === "4303") ?? vehicles[0];

/* Elegant SVG placeholder rendered inline as data URI — no external dependency */
const PLACEHOLDER_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%230d0d0d'/%3E%3Crect x='1' y='1' width='798' height='498' fill='none' stroke='%23303030' stroke-width='1'/%3E%3Ctext x='400' y='228' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='700' letter-spacing='8' fill='%23FF0000' text-transform='uppercase'%3EAM%3C/text%3E%3Ctext x='400' y='260' text-anchor='middle' font-family='system-ui,sans-serif' font-size='9' font-weight='600' letter-spacing='5' fill='%23303030'%3EALL MOTORS%3C/text%3E%3C/svg%3E`;

const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.src !== PLACEHOLDER_SVG) img.src = PLACEHOLDER_SVG;
};

const whatsappFor = (vehicle?: Vehicle) => {
  const text = vehicle
    ? `Olá, tenho interesse no ${vehicle.name} ${vehicle.year} por ${vehicle.price}.`
    : "Olá, quero falar com um consultor da All Motors.";
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
};

/* ─── components ─── */

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="relative pb-[3px] text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#FF0000] after:transition-all after:duration-300 hover:after:w-full"
    data-testid={`link-nav-${href.replace("#", "")}`}
  >
    {children}
  </a>
);

const Divider = () => <div className="h-px w-full bg-[#303030]" />;

const VehicleCard = ({ vehicle, onOpen }: { vehicle: Vehicle; onOpen: (v: Vehicle) => void }) => (
  <motion.article
    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
    className="group cursor-pointer border border-[#303030] bg-[#000] transition-colors hover:border-[#FF0000]/40"
    onClick={() => onOpen(vehicle)}
    data-testid={`card-vehicle-${vehicle.id}`}
  >
    <div className="relative aspect-[16/10] overflow-hidden bg-[#0d0d0d]">
      <img
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        src={vehicle.images[0]}
        alt={vehicle.name}
        loading="lazy"
        onError={onImgError}
        data-testid={`img-vehicle-${vehicle.id}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <span
        className="absolute left-0 top-0 bg-[#FF0000] px-3 py-1 text-[9px] font-black uppercase tracking-[0.22em] text-white"
        data-testid={`text-brand-${vehicle.id}`}
      >
        {vehicle.brand}
      </span>
    </div>
    <div className="p-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF0000]" data-testid={`text-year-${vehicle.id}`}>{vehicle.year}</p>
      <h3 className="mt-1 text-sm font-black uppercase tracking-[0.08em] text-white" data-testid={`text-name-${vehicle.id}`}>{vehicle.model}</h3>
      <div className="mt-4 flex items-center justify-between border-t border-[#303030] pt-4">
        <p className="text-base font-black text-white" data-testid={`text-price-${vehicle.id}`}>{vehicle.price}</p>
        <span className="text-[10px] uppercase tracking-[0.18em] text-white/40" data-testid={`text-fuel-${vehicle.id}`}>{vehicle.fuel}</span>
      </div>
    </div>
  </motion.article>
);

const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between border-b border-[#303030] py-3" data-testid={`text-spec-${label.toLowerCase().replace(/\s+/g, "-")}`}>
    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</span>
    <span className="text-xs font-semibold text-white">{value}</span>
  </div>
);

const VehicleDialog = ({ vehicle, onClose }: { vehicle?: Vehicle; onClose: () => void }) => {
  const [activeImg, setActiveImg] = useState(0);
  useEffect(() => { setActiveImg(0); }, [vehicle]);
  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="dialog-vehicle-detail"
        >
          <motion.div
            className="relative w-full max-w-5xl overflow-y-auto border border-[#303030] bg-[#000] max-h-[92vh]"
            initial={{ y: 32, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center border border-[#303030] bg-black text-white transition hover:border-[#FF0000] hover:text-[#FF0000]"
              onClick={onClose}
              aria-label="Fechar"
              data-testid="button-close-dialog"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="bg-[#080808]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    className="h-full w-full object-cover"
                    src={vehicle.images[activeImg]}
                    alt={vehicle.name}
                    onError={onImgError}
                    data-testid="img-dialog-main"
                  />
                </div>
                <div className="grid grid-cols-4 gap-[2px] bg-[#303030] p-[2px]">
                  {vehicle.images.slice(0, 4).map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setActiveImg(i)}
                      className={`aspect-video overflow-hidden transition ${activeImg === i ? "ring-2 ring-[#FF0000] ring-inset" : "opacity-50 hover:opacity-80"}`}
                      aria-label={`Foto ${i + 1}`}
                      data-testid={`img-dialog-thumb-${vehicle.id}-${i}`}
                    >
                      <img className="h-full w-full object-cover" src={img} alt={`${vehicle.name} ${i + 1}`} onError={onImgError} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between p-8 lg:p-10">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF0000]" data-testid="text-dialog-brand">{vehicle.brand}</p>
                  <h2 className="mt-2 text-2xl font-black uppercase leading-tight tracking-[0.06em] text-white lg:text-3xl" data-testid="text-dialog-name">{vehicle.model}</h2>
                  <p className="mt-4 text-2xl font-black text-white" data-testid="text-dialog-price">{vehicle.price}</p>
                  <div className="mt-8">
                    <SpecRow label="Ano" value={vehicle.year} />
                    <SpecRow label="Quilometragem" value={vehicle.mileage} />
                    <SpecRow label="Cor" value={vehicle.color} />
                    <SpecRow label="Combustível" value={vehicle.fuel} />
                    <SpecRow label="Câmbio" value={vehicle.transmission} />
                  </div>
                </div>
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={whatsappFor(vehicle)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#FF0000] py-4 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
                    data-testid="button-dialog-whatsapp"
                  >
                    <MessageCircle className="h-4 w-4" /> Falar com consultor
                  </a>
                  <a
                    href={vehicle.detailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center border border-[#303030] py-4 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:border-white"
                    data-testid="link-dialog-original"
                  >
                    Ver anúncio oficial
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ─── page ─── */
export const DetailsMobile = (): JSX.Element => {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("Todos");
  const [fuel, setFuel] = useState("Todos");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>();
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    document.title = "All Motors — Showroom de Luxo em Goiânia";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute("name", name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", "All Motors — veículos premium e superesportivos em Goiânia, GO. Estoque oficial desde 1988.");
    setMeta("theme-color", "#000000");
  }, []);

  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const filteredVehicles = useMemo(() =>
    vehicles.filter((v) => {
      const q = `${v.brand} ${v.model} ${v.color} ${v.fuel}`.toLowerCase();
      return q.includes(query.toLowerCase()) && (brand === "Todos" || v.brand === brand) && (fuel === "Todos" || v.fuel === fuel);
    }),
    [brand, fuel, query]
  );

  return (
    <main className="min-h-screen bg-[#000] font-sans text-white selection:bg-[#FF0000] selection:text-white" data-testid="page-all-motors">

      {/* ── NAV ── */}
      <nav
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${navScrolled ? "border-b border-[#303030] bg-black/95 backdrop-blur" : "bg-transparent"}`}
        data-testid="nav-main"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#top" className="flex items-center gap-4" data-testid="link-home">
            <div className="flex h-9 w-9 items-center justify-center border border-[#FF0000] bg-black text-[11px] font-black text-[#FF0000]">
              AM
            </div>
            <div>
              <p className="text-[13px] font-black uppercase tracking-[0.28em] text-white">All Motors</p>
              <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">Desde 1988 · Goiânia</p>
            </div>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            <NavLink href="#estoque">Estoque</NavLink>
            <NavLink href="#consultoria">Consultoria</NavLink>
            <NavLink href="#contato">Contato</NavLink>
          </div>
          <a
            href={whatsappFor()}
            target="_blank"
            rel="noreferrer"
            className="border border-white/30 px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white transition hover:border-[#FF0000] hover:bg-[#FF0000]"
            data-testid="button-header-whatsapp"
          >
            WhatsApp
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="top" className="relative isolate min-h-screen overflow-hidden bg-black" data-testid="section-hero">
        <motion.img
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          src={heroVehicle.images[0]}
          alt={heroVehicle.name}
          style={{ opacity: 0.45 }}
          initial={{ scale: 1.06 }} animate={{ scale: 1 }}
          transition={{ duration: 9, ease: "easeOut" }}
          onError={onImgError}
          data-testid="img-hero-background"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-transparent to-black/60" />
        <div className="absolute inset-0 -z-10 opacity-[0.04] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="mx-auto flex max-w-7xl flex-col justify-end px-6 pb-20 pt-36 lg:min-h-screen lg:pb-28 lg:pt-0 lg:justify-center">
          <motion.div
            initial="hidden" animate="visible"
            transition={{ staggerChildren: 0.11 }}
            className="max-w-3xl"
          >
            <motion.p
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
              className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.32em] text-[#FF0000]"
              data-testid="text-hero-kicker"
            >
              <span className="h-[1px] w-8 bg-[#FF0000]" />
              Showroom Premium · Goiânia GO
            </motion.p>
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }}
              className="mt-7 text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white"
              data-testid="text-hero-title"
            >
              All Motors
            </motion.h1>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
              className="mt-7 max-w-xl text-sm font-medium leading-7 text-white/60 tracking-[0.04em]"
              data-testid="text-hero-description"
            >
              Desde 1988, referência em veículos de alto padrão. Superesportivos, sedãs de luxo e SUVs premium — estoque real disponível para consulta imediata.
            </motion.p>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#estoque"
                className="inline-flex items-center justify-center bg-[#FF0000] px-8 py-4 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
                data-testid="button-view-stock"
              >
                Ver estoque completo
              </a>
              <a
                href={whatsappFor()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:border-white"
                data-testid="button-talk-consultant"
              >
                <MessageCircle className="h-4 w-4" /> Falar com consultor
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* stats strip */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[#303030] bg-black/80 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-[#303030]">
            {[
              { label: "Veículos em estoque", value: `${vehicles.length}` },
              { label: "Destaque", value: heroVehicle.model },
              { label: "Faixa de preço", value: "R$ 270k – R$ 7,8M" },
            ].map((s) => (
              <div key={s.label} className="px-6 py-4" data-testid={`text-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/35">{s.label}</p>
                <p className="mt-1 text-sm font-black text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATALOG ── */}
      <section id="estoque" className="bg-[#000] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#FF0000]" data-testid="text-stock-kicker">
                — Catálogo oficial
              </p>
              <h2 className="mt-3 text-4xl font-black uppercase tracking-[-0.02em] text-white md:text-5xl" data-testid="text-stock-title">
                Estoque All Motors
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 tracking-[0.03em] text-white/40" data-testid="text-stock-description">
                Dados extraídos diretamente de allmotors.com.br/estoque.php — ano, quilometragem, cor, câmbio e preço anunciado.
              </p>
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/30" data-testid="text-result-count">
              {filteredVehicles.length} / {vehicles.length} veículos
            </p>
          </div>

          {/* filters */}
          <div className="mb-10 grid gap-[1px] bg-[#303030] lg:grid-cols-[1fr_200px_200px]">
            <label className="relative block bg-[#000]" htmlFor="search-stock">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
              <input
                id="search-stock"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busque por modelo, marca, cor…"
                className="h-12 w-full bg-transparent pl-11 pr-4 text-sm text-white placeholder:text-white/25 focus:outline-none"
                data-testid="input-search-stock"
              />
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="h-12 bg-[#000] px-4 text-sm text-white/70 focus:outline-none"
              aria-label="Filtrar por marca"
              data-testid="select-brand-filter"
            >
              <option value="Todos">Todas as marcas</option>
              {brands.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className="h-12 bg-[#000] px-4 text-sm text-white/70 focus:outline-none"
              aria-label="Filtrar por combustível"
              data-testid="select-fuel-filter"
            >
              <option value="Todos">Todos combustíveis</option>
              {fuels.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>

          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ staggerChildren: 0.05 }}
            className="grid gap-[1px] bg-[#303030] md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredVehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} onOpen={setSelectedVehicle} />
            ))}
          </motion.div>

          {filteredVehicles.length === 0 && (
            <p className="mt-16 text-center text-sm uppercase tracking-[0.22em] text-white/30" data-testid="text-empty-catalog">
              Nenhum veículo encontrado
            </p>
          )}
        </div>
      </section>

      <Divider />

      {/* ── CONSULTORIA ── */}
      <section id="consultoria" className="bg-[#000] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#FF0000]" data-testid="text-consulting-kicker">— Serviços</p>
          <h2 className="mt-3 text-4xl font-black uppercase tracking-[-0.02em] text-white md:text-5xl" data-testid="text-consulting-title">
            Consultoria All Motors
          </h2>
          <div className="mt-14 grid gap-[1px] bg-[#303030] lg:grid-cols-3">
            {[
              { num: "01", title: "Consultoria 24/7", text: "Atendimento direto via WhatsApp com consultores especializados em veículos de alto padrão." },
              { num: "02", title: "Estoque Verificado", text: "Cada veículo é inspecionado e documentado. Dados de km, cor e câmbio auditados diretamente do site oficial." },
              { num: "03", title: "Padrão Premium", text: "Experiência de compra alinhada à excelência dos veículos — do primeiro contato à entrega." },
            ].map((item) => (
              <div key={item.num} className="bg-[#000] p-10" data-testid={`card-consulting-${item.num}`}>
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#FF0000]">{item.num}</p>
                <h3 className="mt-4 text-lg font-black uppercase tracking-[0.08em] text-white" data-testid={`text-consulting-service-${item.num}`}>{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/45" data-testid={`text-consulting-copy-${item.num}`}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── CTA STRIP ── */}
      <section className="bg-[#FF0000] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.32em] text-black/60">All Motors · Goiânia GO</p>
              <h2 className="mt-2 text-3xl font-black uppercase tracking-[-0.02em] text-white md:text-4xl" data-testid="text-cta-title">
                Encontrou o carro ideal?
              </h2>
            </div>
            <a
              href={whatsappFor()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-black/20 bg-black px-8 py-4 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
              data-testid="button-cta-whatsapp"
            >
              <MessageCircle className="h-4 w-4" /> Falar agora no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contato" className="bg-[#000] pb-12 pt-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center border border-[#FF0000] text-[12px] font-black text-[#FF0000]">AM</div>
                <p className="text-xl font-black uppercase tracking-[0.22em] text-white" data-testid="text-footer-logo">All Motors</p>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-7 text-white/40" data-testid="text-footer-description">
                Showroom digital de veículos premium em Goiânia, Goiás. Desde 1988.
              </p>
            </div>
            <div className="grid gap-[1px] bg-[#303030] sm:grid-cols-3">
              <a
                className="group bg-[#000] p-6 transition hover:bg-[#0d0d0d]"
                href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}
                target="_blank"
                rel="noreferrer"
                data-testid="link-address"
              >
                <MapPin className="h-4 w-4 text-[#FF0000]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white/30">Endereço</p>
                <span className="mt-2 block text-xs leading-5 text-white/70 group-hover:text-white">{contact.address}</span>
              </a>
              <a
                className="group bg-[#000] p-6 transition hover:bg-[#0d0d0d]"
                href={`tel:${contact.phone}`}
                data-testid="link-phone"
              >
                <Phone className="h-4 w-4 text-[#FF0000]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white/30">Telefone</p>
                <span className="mt-2 block text-xs text-white/70 group-hover:text-white">{contact.phone}</span>
              </a>
              <a
                className="group bg-[#000] p-6 transition hover:bg-[#0d0d0d]"
                href={`mailto:${contact.email}`}
                data-testid="link-email"
              >
                <Mail className="h-4 w-4 text-[#FF0000]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white/30">Email</p>
                <span className="mt-2 block text-xs text-white/70 group-hover:text-white">{contact.email}</span>
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#303030] pt-8 text-[10px] uppercase tracking-[0.18em] text-white/25 md:flex-row">
            <p data-testid="text-copyright">© 2026 All Motors — Todos os direitos reservados</p>
            <div className="flex gap-6">
              <a href={contact.originalSite} target="_blank" rel="noreferrer" className="transition hover:text-white" data-testid="link-original-home">Site oficial</a>
              <a href={contact.inventorySite} target="_blank" rel="noreferrer" className="transition hover:text-white" data-testid="link-original-stock">Estoque original</a>
            </div>
          </div>
        </div>
      </footer>

      {/* floating WA */}
      <a
        href={whatsappFor()}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center bg-[#FF0000] text-white shadow-2xl transition hover:scale-105 hover:bg-white hover:text-[#FF0000]"
        aria-label="WhatsApp"
        data-testid="button-floating-whatsapp"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      <VehicleDialog vehicle={selectedVehicle} onClose={() => setSelectedVehicle(undefined)} />
    </main>
  );
};
