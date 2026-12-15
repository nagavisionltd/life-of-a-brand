import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Check,
  Menu, X, ShoppingBag, PanelsTopLeft, Smartphone, Gamepad2,
  Sparkles, Compass, Zap, MoveUpRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: '01', title: 'Branding', tag: 'Make your mark',
    copy: 'A brand is more than a logo. It is the feeling people remember, the story they tell and the reason they choose you.',
    items: ['Brand strategy & positioning', 'Visual identity systems', 'Naming, voice & storytelling', 'Brand guidelines & rollout'],
    icon: Sparkles, tone: 'blue'
  },
  {
    number: '02', title: 'Websites &\ne-commerce', tag: 'Turn attention into action',
    copy: 'Digital experiences designed to look brilliant, work beautifully and move your business forward — from first click to checkout.',
    items: ['Bespoke websites & landing pages', 'Online shops & catalogue setup', 'Product uploads & listing solutions', 'Payments, integrations & fulfilment', 'Sales optimisation & ongoing support'],
    icon: ShoppingBag, tone: 'orange', featured: true
  },
  {
    number: '03', title: 'Apps & digital\nproducts', tag: 'Make useful things happen',
    copy: 'From a sharp idea to a useful digital product, we shape the experience and bring the right technology to the table.',
    items: ['Web apps & platforms', 'Mobile app experiences', 'Customer portals & tools', 'Product design & prototyping'],
    icon: Smartphone, tone: 'lime'
  },
  {
    number: '04', title: 'Promotional\ngames', tag: 'Play with purpose',
    copy: 'Give people a reason to join in. We create branded games and interactive campaigns that turn audiences into participants.',
    items: ['Branded mini-games', 'Competitions & prize mechanics', 'Rewards & loyalty experiences', 'Campaigns & gamification'],
    icon: Gamepad2, tone: 'pink'
  }
];

const steps = [
  ['01', 'Discover'],
  ['02', 'Define'],
  ['03', 'Create'],
  ['04', 'Grow']
];

function Wordmark({ light = false }) {
  return <a className={`wordmark ${light ? 'wordmark-light' : ''}`} href="#top" aria-label="L.O.A.B. home">
    <span className="wordmark-life">L.O.A.</span>
    <span className="wordmark-brand">B<span className="wordmark-dot">.</span></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-draw-path', { strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: 2.2, stagger: .25, ease: 'power2.inOut', delay: .35 });
      gsap.fromTo('.hero-draw-orb, .hero-draw-star', { scale: 0, transformOrigin: 'center' }, { scale: 1, duration: .7, stagger: .2, ease: 'back.out(2)', delay: 1.5 });
      gsap.fromTo('.hero-kicker', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out', delay: .15 });
      gsap.fromTo(titleRef.current?.children || [], { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1, stagger: .12, ease: 'power4.out', delay: .25 });
      gsap.fromTo('.hero-copy, .hero-actions, .hero-art', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .85, stagger: .14, ease: 'power3.out', delay: .65 });
      gsap.to('.orbit-one', { rotation: 360, duration: 36, repeat: -1, ease: 'none' });
      gsap.to('.orbit-two', { rotation: -360, duration: 48, repeat: -1, ease: 'none' });
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: .85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });
      gsap.utils.toArray('.ecom-visual').forEach((el) => {
        gsap.fromTo(el, { y: 65, rotate: 2, opacity: 0 }, {
          y: 0, rotate: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true }
        });
      });
      gsap.utils.toArray('.service-visual, .brand-image').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(10% 0 10% 0)', y: 24 }, {
          clipPath: 'inset(0% 0 0% 0)', y: 0, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });
      gsap.utils.toArray('.service-visual img, .brand-image img').forEach((img) => {
        gsap.fromTo(img, { scale: 1.12 }, {
          scale: 1, duration: 1.35, ease: 'power2.out',
          scrollTrigger: { trigger: img, start: 'top 90%', once: true }
        });
      });
      gsap.utils.toArray('.intro-text p, .section-heading > p, .service-card p, .ecom-copy p, .ceo-copy p, .approach-head > p, .cta-content > p').forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, {
          y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: .9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });
      gsap.utils.toArray('.service-card').forEach((el, i) => {
        gsap.fromTo(el, { y: 36, opacity: 0 }, {
          y: 0, opacity: 1, duration: .75, delay: i * .08, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <div id="top" ref={heroRef}>
    <header className="site-header">
      <div className="nav-wrap">
        <Wordmark />
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#what-we-do" onClick={closeMenu}>What we do</a>
          <a href="#ecommerce" onClick={closeMenu}>E-commerce</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>The people</a>
        </nav>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </div>
    </header>

    <main>
      <section className="hero section-pad">
        <div className="hero-main">
          <div className="hero-kicker"><span className="kicker-dot"/> CREATIVE THINKING. REAL-WORLD MAKING.</div>
          <h1 ref={titleRef}>
            <span>Build the</span>
            <span className="headline-second">Brand<span className="headline-comma">.</span></span>
            <span className="headline-last">and the <em>CEO.</em></span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-copy">We turn ideas into identities, and identities into experiences people remember. For the ambitious, the curious and the ready for what's next.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#what-we-do">Explore what we do <ArrowDownRight size={18}/></a>
              <span className="hero-note">YOUR NEXT CHAPTER<br/>STARTS HERE.</span>
            </div>
          </div>
        </div>
        <div className="hero-line-art" aria-hidden="true">
          <svg viewBox="0 0 900 250" role="presentation">
            <path className="hero-draw-path" d="M30 180 C145 20 245 20 340 150 S520 260 610 100 S760 10 870 110" />
            <path className="hero-draw-path hero-draw-path-two" d="M80 220 C230 70 330 80 430 180 S640 260 820 40" />
            <circle className="hero-draw-orb" cx="610" cy="100" r="22" />
            <path className="hero-draw-star" d="M760 130 l10 24 24 10 -24 10 -10 24 -10 -24 -24 -10 24 -10z" />
          </svg>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-sun"></div>
          <div className="orbit orbit-one"><span className="orbit-star">✳</span></div>
          <div className="orbit orbit-two"></div>
          <div className="art-card art-card-blue"><span>IDEAS<br/>INTO<br/><b>IMPACT.</b></span><ArrowUpRight size={25}/></div>
          <div className="art-card art-card-orange"><Asterisk size={48}/><span>MAKE<br/>IT MATTER</span></div>
          <div className="art-pill">THINK BIG. MAKE REAL.</div>
          <div className="art-scribble">✳</div>
        </div>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><div></div></div>
      </section>

      <section className="intro section-pad">
        <div className="eyebrow reveal"><span>01 / A DIFFERENT KIND OF AGENCY</span><span className="eyebrow-line"/></div>
        <div className="intro-grid">
          <h2 className="reveal">A brand is a<br/><span>living thing.</span></h2>
          <div className="intro-text reveal">
            <p className="intro-lead">It lives in what you make, how you show up and the way people feel when they meet your business.</p>
            <p>We bring the thinking, creativity and digital craft together to help ambitious people build businesses with presence — and build the profile of the people leading them.</p>
            <a className="text-link" href="#about">Meet the thinking behind it <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <div className="brand-image-strip" aria-label="Creative work and brand imagery">
          <figure className="brand-image brand-image-wide">
            <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1500&q=85" alt="Creative studio workspace with warm natural light" loading="lazy" />
            <figcaption>IDEAS TAKE SHAPE.</figcaption>
          </figure>
          <figure className="brand-image brand-image-tall">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" alt="Creative team collaborating around a table" loading="lazy" />
            <figcaption>PEOPLE MAKE THE BRAND.</figcaption>
          </figure>
          <figure className="brand-image brand-image-product">
            <img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85" alt="Colourful graphic design and brand identity work" loading="lazy" />
            <figcaption>MAKE IT MEMORABLE.</figcaption>
          </figure>
        </div>
        <div className="marquee" aria-label="Build with intention, grow with purpose">
          <div className="marquee-track"><span>BUILD WITH INTENTION</span><i>✳</i><span>GROW WITH PURPOSE</span><i>✳</i><span>MAKE IT MATTER</span><i>✳</i><span>BUILD WITH INTENTION</span><i>✳</i></div>
        </div>
      </section>

      <section className="services section-pad" id="what-we-do">
        <div className="eyebrow reveal"><span>02 / WHAT WE DO</span><span className="eyebrow-line"/><span>ONE PARTNER. BIGGER POSSIBILITIES.</span></div>
        <div className="section-heading reveal">
          <h2>From first spark<br/>to <span>what's next.</span></h2>
          <p>Good ideas deserve more than a good-looking launch. We connect the brand, the experience and the technology to help your business move.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return <article className={`service-card service-${service.tone} ${service.featured ? 'service-featured' : ''}`} key={service.number}>
              <div className="service-top"><span>{service.number} / 04</span><Icon size={23} strokeWidth={1.7}/></div>
              <div className={`service-visual service-visual-${service.number}`}>
                <img
                  src={({
                    '01': 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=88',
                    '02': 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=88',
                    '03': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=88',
                    '04': 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=88'
                  })[service.number]}
                  alt={({
                    '01': 'Colourful brand identity and graphic design work',
                    '02': 'Fashion campaign imagery for an online retail brand',
                    '03': 'Digital product interface and collaborative technology work',
                    '04': 'Immersive video game world and interactive experience'
                  })[service.number]}
                  loading="lazy"
                />
                <span className="service-visual-caption">{({
                  '01': 'IDENTITY / DIRECTION',
                  '02': 'STOREFRONT / COMMERCE',
                  '03': 'PRODUCT / EXPERIENCE',
                  '04': 'PLAY / PARTICIPATION'
                })[service.number]}</span>
              </div>
              <div className="service-content">
                <span className="service-tag">{service.tag}</span>
                <h3>{service.title.split('\n').map((line, i) => <span key={i}>{line}</span>)}</h3>
                <p>{service.copy}</p>
              </div>
              <ul>{service.items.map(item => <li key={item}><Check size={14}/>{item}</li>)}</ul>
              <a href={service.featured ? '#ecommerce' : '#contact'} className="service-link" aria-label={`Explore ${service.title.replace('\n', ' ')}`}><ArrowUpRight size={21}/></a>
            </article>;
          })}
        </div>
      </section>

      <section className="ecommerce section-pad" id="ecommerce">
        <div className="ecom-stamp"><span>MADE TO</span><b>SELL</b><span>AND KEEP SELLING</span></div>
        <div className="eyebrow eyebrow-light reveal"><span>03 / WEBSITES & E-COMMERCE</span><span className="eyebrow-line"/></div>
        <div className="ecom-grid">
          <div className="ecom-copy reveal">
            <span className="ecom-overline">YOUR SHOP. YOUR NEXT LEVEL.</span>
            <h2>More than<br/>a pretty <em>shop.</em></h2>
            <p className="ecom-lead">We build online stores that make buying feel easy — and give you the tools and support to keep growing.</p>
            <p>From your first product upload to a fully connected store, we help bring the moving parts together. Clear listings. Smooth checkout. Better customer journeys. Practical support after launch.</p>
            <a className="button button-light" href="#contact">Let's build your store <ArrowUpRight size={17}/></a>
          </div>
          <div className="ecom-showcase">
            <div className="store-demo reveal">
              <div className="store-demo-browser"><span></span><span></span><span></span><b>YOURBRAND.COM</b><ShoppingBag size={15}/></div>
              <div className="store-demo-nav"><strong>FORME<span>.</span></strong><div>NEW IN&nbsp;&nbsp; CLOTHING&nbsp;&nbsp; OBJECTS&nbsp;&nbsp; OUR STORY</div><small>SEARCH&nbsp; / &nbsp;ACCOUNT</small></div>
              <div className="store-demo-hero">
                <div className="store-demo-hero-copy"><small>THE EVERYDAY EDIT / 2026</small><h3>Made for<br/><em>your moment.</em></h3><p>Considered essentials. Made to move with you.</p><span>DISCOVER THE COLLECTION ↗</span></div>
                <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85" alt="Fashion campaign photography for a sample online store" />
              </div>
              <div className="store-demo-products">
                <div className="store-demo-heading"><b>THE LATEST DROP</b><span>SHOP ALL ↗</span></div>
                <article><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=85" alt="Red trainer product photography"/><b>Everyday Runner</b><small>£89.00</small></article>
                <article><img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=85" alt="Leather bag product photography"/><b>Studio Carryall</b><small>£125.00</small></article>
                <article><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=85" alt="Minimal watch product photography"/><b>Form Watch</b><small>£110.00</small></article>
              </div>
              <div className="store-demo-checkout"><span>✓ SECURE CHECKOUT</span><span>✓ PAYMENTS & DELIVERY</span><span>✓ MOBILE READY</span></div>
            </div>
            <div className="ecom-board reveal">
            <div className="board-top"><span>THE ONLINE SELLING TOOLKIT</span><span>01 — 05</span></div>
            <div className="board-item"><span className="board-num">01</span><div><b>Storefront</b><small>A distinctive shop built around your brand.</small></div><PanelsTopLeft/></div>
            <div className="board-item"><span className="board-num">02</span><div><b>Products & listings</b><small>Product uploads, variants, descriptions and catalogue organisation.</small></div><ShoppingBag/></div>
            <div className="board-item"><span className="board-num">03</span><div><b>Payments & connections</b><small>Payment gateways, integrations and the systems behind the sale.</small></div><Zap/></div>
            <div className="board-item"><span className="board-num">04</span><div><b>Orders & fulfilment</b><small>Workflows that help orders move from checkout to customer.</small></div><Compass/></div>
            <div className="board-item"><span className="board-num">05</span><div><b>Ongoing growth</b><small>Store support, improvements and sales optimisation.</small></div><MoveUpRight/></div>
            <div className="board-foot"><span>BUILT TO WORK HARDER.</span><span>✳</span></div>
          </div></div>
        </div>
      </section>

      <section className="ceo section-pad" id="about">
        <div className="eyebrow reveal"><span>04 / THE PEOPLE BEHIND THE BRAND</span><span className="eyebrow-line"/></div>
        <div className="ceo-grid">
          <div className="ceo-visual reveal">
            <div className="ceo-shape"><span>THE<br/>HUMAN<br/><b>FACTOR.</b></span><i>✳</i></div>
            <span className="ceo-caption">BUSINESS IS PERSONAL. BRAND SHOULD BE TOO.</span>
          </div>
          <div className="ceo-copy reveal">
            <span className="service-tag">THE BRAND & THE PERSON</span>
            <h2>Build the<br/><em>Brand.</em><br/>and the CEO.</h2>
            <p className="ceo-lead">Because the people behind a business are part of its brand.</p>
            <p>Your story, point of view and leadership shape how people connect with what you do. We help bring that into focus — creating a brand with a clear voice and a founder presence that feels authentic, confident and recognisable.</p>
            <a className="text-link" href="#contact">Let's shape your next chapter <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="eyebrow eyebrow-light reveal"><span>05 / HOW WE MAKE IT HAPPEN</span><span className="eyebrow-line"/></div>
        <div className="approach-head reveal">
          <h2>You don’t need another<br/><span>consultant.</span></h2>
          <p>Most founders don’t need another consultant. They need someone who can actually build it. Strategic clarity, creative direction and technology for founders building the future. No beige rectangles. No PDF reports. You leave with brand, product and systems people can see, touch and believe in.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([num, title]) => <div className="step reveal" key={num}>
            <span className="step-num">{num}</span><div className="step-icon">✳</div><h3>{title}</h3>
          </div>)}
        </div>
        <div className="approach-bottom"><span>THOUGHTFUL BY DESIGN. BOLD BY NATURE.</span><span>✳</span></div>
      </section>

      <section className="final-cta section-pad" id="contact">
        <div className="cta-orbit" aria-hidden="true"><span>✳</span></div>
        <div className="eyebrow reveal"><span>06 / YOUR MOVE</span><span className="eyebrow-line"/></div>
        <div className="cta-content reveal">
          <span className="service-tag">LET'S MAKE SOMETHING MEANINGFUL</span>
          <h2>Ready to bring<br/>your idea <em>to life?</em></h2>
          <p>Tell us what you're imagining. We'll help you work out what it could become.</p>
          <span className="cta-note">CONTACT DETAILS COMING SOON</span>
        </div>
        <div className="cta-footer"><Wordmark/><span>BUILD THE BRAND. BUILD THE CEO.</span><a href="#top" aria-label="Back to top"><ArrowUpRight/></a></div>
      </section>
    </main>
    <footer className="site-footer"><span>© {new Date().getFullYear()} L.O.A.B.</span><span>INDEPENDENT THINKING. CONNECTED CREATIVITY.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}

export default App;