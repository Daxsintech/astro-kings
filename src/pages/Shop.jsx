/* Shop.jsx — The Football Shop: items sold at the centre (26/27 kits, footballs,
   grip socks, training wear). No online checkout — bought at reception.

   Look: clean teal retail identity, scoped to this page.
   Hero: the 26/27 "Kit Day" poster pinned to the left, with the six Kids Football
   League team kits beside it (stacked underneath on phones).

   NOTE: the centre has not given us prices, so this page deliberately shows no
   prices — a wrong price is worse than none. It sends people to reception for
   prices, sizes and stock. Kit photos were supplied by the club (see
   IMAGE_SOURCES.md). */

import { I } from '../lib/icons.jsx';
import { CONTACT } from '../lib/data.js';
import { Glass, Btn, Logo } from '../components/ui.jsx';
import { Footer } from '../components/Nav.jsx';

const TEAL = '#22C3B8';

/* Kids Football League 26/27 team kits — matched to each team's crest on the kit. */
const KITS = [
  { team:'Wasps',    colours:'Yellow & black',      img:'/images/kit-wasps.webp',    logo:'/team-wasps.png' },
  { team:'Panthers', colours:'Lilac & plum',        img:'/images/kit-panthers.webp', logo:'/team-panthers.png' },
  { team:'Hawks',    colours:'Green & white',       img:'/images/kit-hawks.webp',    logo:'/team-hawks.png' },
  { team:'Bears',    colours:'Maroon & salmon',     img:'/images/kit-bears.webp',    logo:'/team-bears.png' },
  { team:'Dragons',  colours:'Red & black',         img:'/images/kit-dragons.webp',  logo:'/team-dragons.png' },
  { team:'Rhinos',   colours:'Sky blue & black',    img:'/images/kit-rhinos.webp',   logo:'/team-rhinos.png' },
];

const PRODUCTS = [
  { name:'Match footballs',            desc:'Size 4 & 5 — training and match quality.' },
  { name:'Grip socks',                 desc:'Anti-slip grip socks, all sizes.' },
  { name:'Notts Olympic training top', desc:'Club training wear — adults & juniors.' },
  { name:'Shin pads',                  desc:'Junior and adult sizes.' },
  { name:'Water bottles',              desc:'Squeeze bottles for training and matches.' },
];

export function Shop(){
  return (
    /* scope the brand accent to TEAL for this page */
    <div style={{ '--accent': TEAL, '--accent-2': '#7FE6DC' }}>
      {/* page-scoped retail backdrop */}
      <div className="pointer-events-none fixed inset-0" style={{ zIndex:-1, background:
        'radial-gradient(70% 55% at 14% 0%, rgba(34,195,184,.14), transparent 55%),'+
        'radial-gradient(70% 55% at 88% 6%, rgba(56,189,248,.12), transparent 55%),'+
        'radial-gradient(95% 70% at 50% 120%, rgba(34,195,184,.08), transparent 60%),'+
        'linear-gradient(180deg, #06100f 0%, #070b0c 55%, #060809 100%)' }}></div>

      {/* ---------- hero: Kit Day poster (left) + team kits ---------- */}
      <section className="mx-auto w-full max-w-7xl px-6 pt-28 md:pt-32">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">

          {/* poster — pinned left, sticks while the kits scroll on large screens */}
          <div className="lg:sticky lg:top-28 fade-up">
            <div className="relative overflow-hidden rounded-[30px] border border-(--glass-border) shadow-2xl">
              <img src="/images/kit-day-2627.webp" width={1088} height={1445} decoding="async" draggable="false"
                alt="Kit Day poster: new Notts Olympic shirts laid out on grass, with the words “Kit Day — new season, new kit, 26/27”"
                className="block h-auto w-full" />
            </div>
          </div>

          {/* headline + kits */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[.22em] text-white backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full" style={{background:TEAL, boxShadow:`0 0 10px ${TEAL}`}}></span>
              the football shop
            </span>
            <h1 className="hero-title mt-5 text-5xl font-semibold leading-[.98] md:text-6xl">
              The <span style={{color:TEAL}}>26/27 kits</span> are here
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75">
              New season, new kit. Every Notts Olympic Kids Football League team has a fresh shirt and shorts for
              26/27 — pick yours up at reception every day we’re open.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Btn href={'tel:'+CONTACT.phone.replace(/\s/g,'')} kind="primary" icon={I.clock({})} aria-label={'call '+CONTACT.phone}>{CONTACT.phone}</Btn>
              <Btn href="#contact" kind="outline" iconEnd={I.arrow({})}>Ask about sizes</Btn>
            </div>

            <h2 className="mt-10 text-[13px] font-medium uppercase tracking-[.2em] text-white/55">Kids Football League team kits</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {KITS.map((k,i)=>(
                <Glass key={k.team} className="overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1 fade-up" style={{animationDelay:(i*.05)+'s'}}>
                  <img src={k.img} width={1008} height={756} loading="lazy" decoding="async" draggable="false"
                    alt={`${k.team} 26/27 kit — ${k.colours.toLowerCase()} shirt and shorts`}
                    className="block aspect-4/3 h-auto w-full object-cover" />
                  <div className="flex items-center gap-3 p-4">
                    <img src={k.logo} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 shrink-0 object-contain" />
                    <div className="min-w-0">
                      <div className="text-[15px] font-medium">{k.team}</div>
                      <div className="text-[12.5px] text-white/55">{k.colours} · shirt & shorts</div>
                    </div>
                  </div>
                </Glass>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- rest of the range ---------- */}
      <section className="mx-auto mt-16 max-w-7xl px-6">
        <h2 className="text-[13px] font-medium uppercase tracking-[.2em] text-white/55">Also at reception</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCTS.map((p,i)=>(
            <Glass key={p.name} className="flex flex-col rounded-3xl p-5 fade-up" style={{animationDelay:(i*.05)+'s'}}>
              <div className="text-[15px] font-medium">{p.name}</div>
              <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-white/60">{p.desc}</p>
              <div className="mt-4 flex items-center gap-2 border-t pt-3">
                <span style={{width:13,height:13,color:TEAL}}>{I.pin({})}</span>
                <span className="text-[12px] text-white/50">In stock at reception</span>
              </div>
            </Glass>
          ))}
        </div>

        {/* order / contact callout */}
        {/* The teal glow is a background on the box itself: `.glass > *` forces children to
            position:relative, so an absolutely-positioned glow div would take up space. */}
        <Glass strong className="mt-10 flex flex-col items-center gap-5 overflow-hidden rounded-[30px] p-8 text-center md:flex-row md:justify-between md:text-left"
          style={{ backgroundImage:'radial-gradient(260px 200px at 100% 0%, rgba(34,195,184,.22), transparent 70%)' }}>
          <div className="flex flex-col items-center gap-5 md:flex-row">
            <Logo h={84} className="shrink-0" />
            <div>
              <div className="text-[18px] font-medium">Need a kit in a specific size?</div>
              <p className="mt-1 text-[14px] text-white/60">Ask at reception or get in touch — we can order Notts Olympic kits and training wear in for you.</p>
            </div>
          </div>
          <div className="relative flex shrink-0 items-center gap-2">
            <Btn href={'tel:'+CONTACT.phone.replace(/\s/g,'')} kind="outline" icon={I.clock({})} aria-label={'call '+CONTACT.phone}>{CONTACT.phone}</Btn>
            <Btn href="#contact" kind="primary" iconEnd={I.arrow({})}>Contact us</Btn>
          </div>
        </Glass>
      </section>
      <Footer />
    </div>
  );
}
