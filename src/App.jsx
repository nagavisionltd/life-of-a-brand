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
      const worlds = gsap.utils.toArray('.world');
      if (worlds.length && window.matchMedia('(min-width: 901px)').matches) {
        gsap.set(worlds.slice(1), { xPercent: 100 });
        const rail = gsap.timeline({ scrollTrigger: { trigger: '.service-worlds', start: 'top top', end: () => '+=' + window.innerWidth * (worlds.length - 1), scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
        worlds.forEach((panel, index) => {
          if (index > 0) {
            rail.to(worlds[index - 1], { xPercent: -100, ease: 'none' }, index - 1);
            rail.to(panel, { xPercent: 0, ease: 'none' }, index - 1);
          }
        });
      }

export default App;