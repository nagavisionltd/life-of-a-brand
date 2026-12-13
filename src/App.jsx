import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import CommerceScene from './components/CommerceScene.jsx';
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
  ['01', 'Discover', 'We get under the skin of your ambition, audience and opportunity.'],
  ['02', 'Define', 'We find the sharpest story, strongest proposition and clearest direction.'],
  ['03', 'Create', 'Strategy becomes identity. Ideas become experiences.'],
  ['04', 'Grow', 'We launch, learn and keep making things work harder.']
];

function Wordmark({ light = false }) {
  return <a className={`wordmark ${light ? 'wordmark-light' : ''}`} href="#top" aria-label="Life of a Brand home">
    <span className="wordmark-life">LIFE OF A</span>
    <span className="wordmark-brand">BRAND<span className="wordmark-dot">.</span></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);\n  const [score, setScore] = useState(0);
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
      const worlds = gsap.utils.toArray('.world');\n      if (worlds.length && window.matchMedia('(min-width: 901px)').matches) {\n        gsap.fromTo(worlds, { xPercent: 100 }, { xPercent: 0, ease: 'none', stagger: 0, scrollTrigger: { trigger: '.service-worlds', start: 'top top', end: () => '+=' + window.innerWidth * (worlds.length - 1), scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });\n        worlds.forEach((panel, i) => { gsap.fromTo(panel.querySelector('.world-copy'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: panel, containerAnimation: gsap.getById('world-rail'), start: 'left center' } }); });\n      }\n      gsap.utils.toArray('.world').forEach((el) => { gsap.fromTo(el.querySelector('.world-art, .world-brand-art, .commerce-art, .apps-art, .games-art'), { scale: .88, rotate: -3 }, { scale: 1, rotate: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 70%', once: true } }); });\n      gsap.utils.toArray('.reveal').forEach((el) => {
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
            <span className="headline-last">Build the <em>CEO.</em></span>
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
        <div className="worlds-intro"><span>FOUR WAYS TO MOVE A BRAND FORWARD</span><p>Different challenges. Different creative worlds. One connected ambition.</p></div>
        <div className="service-worlds" aria-label="Our services">
          <article className="world world-brand" data-world="01">
            <div className="world-meta"><span>01 / BRANDING</span><span>MAKE YOUR MARK ↗</span></div>
            <div className="world-brand-art" aria-hidden="true">
              <div className="brand-art-ring ring-a"></div><div className="brand-art-ring ring-b"></div>
              <div className="brand-art-orb"></div><div className="brand-art-word">FORM<span>®</span></div>
              <div className="brand-art-label label-a">STRATEGY</div><div className="brand-art-label label-b">IDENTITY</div>
              <div className="brand-art-label label-c">VOICE</div><div className="brand-art-swatch swatch-a"></div><div className="brand-art-swatch swatch-b"></div><div className="brand-art-swatch swatch-c"></div>
            </div>
            <div className="world-copy"><span className="world-kicker">A DISTINCTIVE POINT OF VIEW</span><h3>Be impossible<br/><em>to mistake.</em></h3><p>Build a brand with a pulse: clear positioning, a recognisable identity and a story people want to be part of.</p><a href="#contact">Shape your identity <ArrowUpRight size={18}/></a></div>
            <div className="world-foot"><span>POSITIONING · IDENTITY · STORY</span><span>01 — 04</span></div>
          </article>
          <article className="world world-commerce">
            <div className="world-meta"><span>02 / WEBSITES & E-COMMERCE</span><span>BUILT TO CONVERT ↗</span></div>
            <div className="commerce-art" aria-hidden="true">
              <div className="commerce-window">
                <div className="commerce-window-bar"><i></i><i></i><i></i><span>YOURBRAND.STORE</span><b>MENU ☰</b></div>
                <div className="commerce-window-body"><div className="commerce-window-copy"><small>THE NEW COLLECTION</small><strong>MADE<br/>TO MOVE.</strong><span>Discover the pieces made for your everyday.</span><b>SHOP THE EDIT ↗</b></div><div className="commerce-product product-one"><div className="product-object"></div><small>01 / THE EVERYDAY</small></div><div className="commerce-product product-two"><div className="product-object"></div><small>02 / THE FORM</small></div></div>
                <div className="commerce-window-footer"><span>FREE DELIVERY OVER £75</span><span>DESIGNED FOR YOUR NEXT SALE</span></div>
              </div>
              <div className="commerce-phone"><div className="phone-speaker"></div><div className="phone-product"></div><b>THE DROP.</b><small>NEW IN / 2026</small><span>ADD TO BAG +</span></div>
              <div className="commerce-orbit">SELL<br/>MORE<span>✳</span></div>
            </div>
            <div className="world-copy"><span className="world-kicker">THE DIGITAL SHOPFRONT</span><h3>Make every<br/><em>click count.</em></h3><p>Beautifully considered websites and online stores, backed by product listings, payments, fulfilment and ongoing ecommerce support.</p><a href="#ecommerce">Explore e-commerce <ArrowUpRight size={18}/></a></div>
            <div className="world-foot"><span>DESIGN · DEVELOPMENT · GROWTH</span><span>02 — 04</span></div>
          </article>
          <article className="world world-apps">
            <div className="world-meta"><span>03 / APPS & DIGITAL PRODUCTS</span><span>MAKE USEFUL THINGS ↗</span></div>
            <div className="apps-art" aria-hidden="true">
              <div className="app-orbit app-orbit-one"></div><div className="app-orbit app-orbit-two"></div>
              <div className="app-device app-device-back"><div className="app-ui-top"></div><div className="app-ui-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="app-ui-lines"></div></div>
              <div className="app-device app-device-front"><div className="app-notch"></div><div className="app-avatar">YOU.</div><small>YOUR DAY, IN FOCUS</small><strong>Make room<br/>for more.</strong><div className="app-task task-one">✓ Your next big idea</div><div className="app-task task-two">↗ A little progress</div><div className="app-action">LET'S GO <ArrowUpRight size={13}/></div></div>
              <div className="app-floating-tag">IDEA → INTERFACE → IMPACT</div>
            </div>
            <div className="world-copy"><span className="world-kicker">FROM IDEA TO EVERYDAY</span><h3>Put good ideas<br/><em>to work.</em></h3><p>Digital products that solve real problems. From web platforms and portals to mobile experiences and practical tools.</p><a href="#contact">Build your product <ArrowUpRight size={18}/></a></div>
            <div className="world-foot"><span>PRODUCT THINKING · UX · TECHNOLOGY</span><span>03 — 04</span></div>
          </article>
          <article className="world world-games">
            <div className="world-meta"><span>04 / PROMOTIONAL GAMES</span><span>PLAY WITH PURPOSE ↗</span></div>
            <div className="games-art" aria-hidden="true">
              <div className="game-grid"></div><div className="game-sun"></div><div className="game-star">✳</div>
              <div className="game-token token-one">★</div><div className="game-token token-two">+</div><div className="game-token token-three">↗</div>
              <div className="game-screen"><div className="game-screen-top"><span>BRAND QUEST</span><b>LEVEL 01</b></div><div className="game-screen-title">PLAY<br/>TO WIN<span>!</span></div><div className="game-progress"><i></i></div><div className="game-screen-bottom"><span>COLLECT. COMPETE. CONNECT.</span><b>✳</b></div></div>
              <div className="game-score">SCORE <b>000{score}</b></div>
            </div>
            <div className="world-copy"><span className="world-kicker">TURN AUDIENCES INTO PLAYERS</span><h3>Give them a<br/><em>reason to play.</em></h3><p>Branded mini-games, competitions and reward experiences that make campaigns more engaging — and more memorable.</p><button className="game-play" onClick={() => setScore(v => v + 1)}>PLAY A QUICK ROUND <ArrowUpRight size={17}/></button></div>
            <div className="world-foot"><span>GAMES · REWARDS · ENGAGEMENT</span><span>04 — 04</span></div>
          </article>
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
          <div className="ecom-showcase"><div className="ecom-visual reveal"><CommerceScene /></div><div className="ecom-board reveal">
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
            <h2>Build the<br/><em>Brand.</em><br/>Build the CEO.</h2>
            <p className="ceo-lead">Because the people behind a business are part of its brand.</p>
            <p>Your story, point of view and leadership shape how people connect with what you do. We help bring that into focus — creating a brand with a clear voice and a founder presence that feels authentic, confident and recognisable.</p>
            <a className="text-link" href="#contact">Let's shape your next chapter <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="eyebrow eyebrow-light reveal"><span>05 / HOW WE MAKE IT HAPPEN</span><span className="eyebrow-line"/></div>
        <div className="approach-head reveal">
          <h2>Clear thinking.<br/><span>Good making.</span></h2>
          <p>No smoke and mirrors. Just a considered process that takes you from the big idea to something real, useful and ready to grow.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([num, title, copy]) => <div className="step reveal" key={num}>
            <span className="step-num">{num}</span><div className="step-icon">✳</div><h3>{title}</h3><p>{copy}</p>
          </div>)}
        </div>
        <div className="approach-bottom"><span>THOUGHTFUL BY DESIGN. BOLD BY NATURE.</span><span>✳</span></div>
      </section>

      <section className="final-cta section-pad" id="contact">
        <div className="cta-orbit" aria-hidden="true"><span>✳</span></div>
        <div className="eyebrow reveal"><span>06 / YOUR MOVE</span><span className="eyebrow-line"/></div>
        <div className="cta-content reveal">
          <span className="service-tag">LET'S MAKE SOMETHING MEANINGFUL</span>
          <h2>Ready to bring<br/>your brand <em>to life?</em></h2>
          <p>Tell us what you're imagining. We'll help you work out what it could become.</p>
          <span className="cta-note">CONTACT DETAILS COMING SOON</span>
        </div>
        <div className="cta-footer"><Wordmark/><span>BUILD THE BRAND. BUILD THE CEO.</span><a href="#top" aria-label="Back to top"><ArrowUpRight/></a></div>
      </section>
    </main>
    <footer className="site-footer"><span>© {new Date().getFullYear()} LIFE OF A BRAND</span><span>INDEPENDENT THINKING. CONNECTED CREATIVITY.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}

export default App;