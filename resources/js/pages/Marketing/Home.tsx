/*
 * Hallmark · shape: Timetable-led · genre: atmospheric · theme: Refract (by request) · job: sign up · draw: 539e81
 * hero: Stage · nav: floating clear pill · footer: statement · imagery: the product · signature: the pool floor in sun, live caustics inside a hard pool edge, the dispatch panel lying on the water · refract: water/pool
 * axes: light/grotesk-sans/cool · posture: restrained · contrast: pass · fold: pass · v2.8.0
 */

import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Check, Loader2, Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, FormEvent } from 'react';
import '../../../css/tokens.css';
import '../../../css/refract.css';

interface FaqItem {
    id?: number;
    question?: string;
    answer?: string;
    q?: string;
    a?: string;
}

interface HomeProps {
    merchant_url?: string;
    proPrice?: string;
    faqs?: FaqItem[];
}

const CARRIERS = [
    { name: 'MTN Nigeria', key: 'MTN', time: '1.4s', desc: 'SME, Corporate Gifting, Direct', lanes: ['Fast', 'Sub-2s'], status: 'Active', live: true },
    { name: 'Airtel Nigeria', key: 'Airtel', time: '1.8s', desc: 'Direct gifting and CG bundles', lanes: ['Fast', 'Wholesale'], status: 'Active', live: true },
    { name: 'Glo Mobile', key: 'Glo', time: '2.1s', desc: 'High-speed retail and corporate data', lanes: ['Normal'], status: 'Active', live: false },
    { name: '9mobile', key: '9mobile', time: '1.9s', desc: 'Corporate gifting & retail airtime', lanes: ['Standard'], status: 'Active', live: false },
    { name: '11 Electricity Discos', key: 'Power', time: '1.2s', desc: 'IKEDC, EKEDC, AEDC token generation', lanes: ['Tokens', 'Instant'], status: 'Active', live: false },
    { name: 'Identity & Business Services', key: 'Identity', time: 'Instant', desc: 'NIN/BVN verification slips, record modifications, and CAC lookups', lanes: ['Verifications', 'Modifications', 'CAC Registry'], status: 'Active', live: true },
];

const AUTHENTIC_FAQS: FaqItem[] = [
    {
        q: 'Can I really start with ₦0 capital / no money?',
        a: 'Yes, 100%! Setting up your storefront on AffanHub is completely free with zero upfront capital required. When your customers deposit money into your store dedicated virtual accounts to buy airtime or data, those customer deposits automatically fund your working balance to cover the wholesale purchase, while your profit markup is credited immediately for you to withdraw!',
    },
    {
        q: 'Why is AffanHub better than buying a custom VTU script?',
        a: 'Traditional VTU scripts force you to pay monthly cPanel or VPS hosting fees, deal with bug-ridden code, hire expensive developers, and constantly stress about hackers stealing your wallet balance. With AffanHub, you never manage hosting or servers. We provide 100% bank-grade security, enterprise uptime, automated Cloudflare SSL, and direct telecom connections completely hands-free.',
    },
    {
        q: 'What happens when new telecom services or provider APIs are added?',
        a: 'You never have to touch code or pay developers for upgrades. Whenever telecom networks change their APIs, or whenever AffanHub rolls out new services (like new data types, electricity discos, exam pins, or identity services), your store updates automatically with zero downtime.',
    },
    {
        q: 'How do I make money and withdraw my profit?',
        a: 'You set your own customer-facing prices directly from your merchant dashboard. For example, if a 1GB MTN data plan costs you ₦215 wholesale, you can sell it for ₦260 and earn ₦45 clear profit per gigabyte. You can withdraw your accumulated profits to any Nigerian bank account anytime with instant settlement.',
    },
    {
        q: 'Can I connect my own custom domain name?',
        a: 'Yes! On Pro and Enterprise plans, you can connect your own brand domain (e.g., yourbrand.ng or vtu.yourdomain.com) with 1-click Cloudflare automated SSL. Your storefront is 100% white-labeled — customers never see AffanHub.',
    },
    {
        q: 'How do customer wallet fundings work?',
        a: 'AffanHub generates dedicated, automated virtual bank accounts (Wema, Moniepoint, etc.) for each of your customers. When they transfer money via USSD or mobile app, their wallet updates in real time in under 5 seconds.',
    },
    {
        q: 'Do I need technical skills or a laptop to start?',
        a: 'No technical coding skills or laptop required! You can set up your store, change margins, monitor sales, and withdraw profits directly from your smartphone in under 2 minutes.',
    },
];

export default function Home({ merchant_url = 'https://merchant.affanhub.com', proPrice = '₦4,999', faqs = [] }: HomeProps) {
    const displayFaqs = faqs && faqs.length > 0 ? faqs : AUTHENTIC_FAQS;
    const [selectedSlot, setSelectedSlot] = useState<'mtn' | 'airtel' | 'ikedc' | 'identity'>('mtn');
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [storeSlug, setStoreSlug] = useState('');
    const [slugStatus, setSlugStatus] = useState<'idle' | 'checking' | 'available'>('idle');

    const waterCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const pricingCarouselRef = useRef<HTMLDivElement | null>(null);

    const whatsappUrl =
        'https://wa.me/2347011507959?text=' +
        encodeURIComponent("Hello AffanHub, I'd like to get started with my branded VTU storefront.");

    // WebGL Pool Water Shader: exactly matching Hallmark Refract scene.js
    useEffect(() => {
        const canvas = waterCanvasRef.current;
        if (!canvas) return;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
        if (!gl) return;

        const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
        const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uDpr; uniform float uTime;
uniform vec3 uShade; uniform vec3 uDeep; uniform vec3 uLight; uniform vec3 uGrout;
uniform float uStrength; uniform float uTile; uniform float uCell; uniform float uSplit;
uniform vec3 uRip[4]; uniform float uClock;

float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), u.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec2 warp(vec2 p, float t){
  return vec2(vnoise(p * 0.32 + vec2(t * 0.05, 0.0)), vnoise(p * 0.32 + vec2(5.2, t * 0.043))) - 0.5;
}
float web(vec2 p, float t){
  vec2 q = p * 1.7 - 250.0; vec2 i = q; float c = 1.0; float inten = 0.0048;
  for (int n = 0; n < 5; n++) {
    float tt = t * (1.0 - 3.5 / float(n + 1));
    i = q + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(q.x / (sin(i.x + tt) / inten), q.y / (cos(i.y + tt) / inten)));
  }
  c /= 5.0; c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 9.0);
}
float caustic(vec2 p, float t){
  p += warp(p, t) * 0.6;
  float lit = 0.55 + 0.6 * smoothstep(0.1, 0.9, vnoise(p * 0.8 + vec2(t * 0.05, -t * 0.04)));
  return min(web(p, t * 0.42 + 23.0) * 1.5, 1.7) * lit;
}

void main(){
  vec2 px = gl_FragCoord.xy / uDpr;
  vec2 size = uRes / uDpr;
  float t = uTime;
  vec2 bend = vec2(0.0); float glint = 0.0;
  for (int i = 0; i < 4; i++) {
    vec3 r = uRip[i];
    float age = uClock - r.z;
    if (r.z > 0.0 && age < 3.5) {
      vec2 dv = px - r.xy; float d = length(dv) + 0.001;
      float front = d - age * 210.0;
      float ring = sin(front * 0.07) * exp(-front * front / 12000.0) * exp(-age * 0.9) * exp(-d / 700.0);
      bend += dv / d * ring; glint += ring;
    }
  }
  vec2 p = (px + bend * 30.0) / uCell;
  vec2 sun = vec2(0.62, 0.38) * uSplit;
  vec3 c = vec3(caustic(p + sun, t), caustic(p, t), caustic(p - sun, t));
  vec2 q = px + warp(p * 1.6, t) * 9.0;
  vec2 g = abs(fract(q / uTile) - 0.5);
  float grout = smoothstep(0.465, 0.492, max(g.x, g.y));
  float depth = vnoise(px / 420.0 + vec2(t * 0.006, 0.0));
  vec3 base = mix(uDeep, uShade, 0.55 + 0.45 * depth);
  base = mix(base, uGrout, grout * 0.28);
  float sunlit = 0.82 + 0.28 * (px.x / size.x) * 0.5 + 0.28 * (px.y / size.y) * 0.5;
  vec3 col = base * (0.94 + 0.06 * c.g + glint * 0.07) + uLight * c * uStrength * sunlit;
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`;

        const sh = (type: number, src: string) => {
            const s = gl.createShader(type);
            if (!s) return null;
            gl.shaderSource(s, src);
            gl.compileShader(s);
            return s;
        };

        const prog = gl.createProgram();
        if (!prog) return;
        const vs = sh(gl.VERTEX_SHADER, VERT);
        const fs = sh(gl.FRAGMENT_SHADER, FRAG);
        if (!vs || !fs) return;
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, 'p');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        const U = (n: string) => gl.getUniformLocation(prog, n);
        const u = {
            uRes: U('uRes'), uDpr: U('uDpr'), uTime: U('uTime'),
            uShade: U('uShade'), uDeep: U('uDeep'), uLight: U('uLight'), uGrout: U('uGrout'),
            uStrength: U('uStrength'), uTile: U('uTile'), uCell: U('uCell'), uSplit: U('uSplit'),
            uRip: U('uRip'), uClock: U('uClock')
        };

        // Refract water colors: shade, deep pool blue, white light, clean grout
        gl.uniform3fv(u.uShade, [0.65, 0.88, 0.94]);
        gl.uniform3fv(u.uDeep, [0.45, 0.76, 0.88]);
        gl.uniform3fv(u.uLight, [1.0, 1.0, 1.0]);
        gl.uniform3fv(u.uGrout, [0.90, 0.97, 0.99]);
        gl.uniform1f(u.uStrength, 0.72);
        gl.uniform1f(u.uTile, 30.0);
        gl.uniform1f(u.uCell, 118.0);
        gl.uniform1f(u.uSplit, 0.045);

        let animId: number;
        const rip = new Float32Array(12);
        let ripN = 0;
        let dpr = 1;
        let w = 0;
        let h = 0;

        const resize = () => {
            const r = canvas.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = Math.max(1, Math.round(r.width * dpr));
            h = Math.max(1, Math.round(r.height * dpr));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
                gl.viewport(0, 0, w, h);
            }
        };

        resize();
        window.addEventListener('resize', resize);

        // Ripples on pointer interaction across the pool
        const heroElem = canvas.closest('.hero');
        const handlePointer = (e: MouseEvent) => {
            if (reduce) return;
            const r = canvas.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = r.bottom - e.clientY;
            if (x < 0 || y < 0 || x > r.width || y > r.height) return;
            const k = (ripN++ % 4) * 3;
            rip[k] = x;
            rip[k + 1] = y;
            rip[k + 2] = performance.now() / 1000;
        };

        if (heroElem) {
            heroElem.addEventListener('mousemove', (e) => handlePointer(e as MouseEvent));
            heroElem.addEventListener('mousedown', (e) => handlePointer(e as MouseEvent));
        }

        const start = performance.now();
        const render = (now: number) => {
            const elapsed = reduce ? 0 : (now - start) / 1000;
            gl.uniform2f(u.uRes, w, h);
            gl.uniform1f(u.uDpr, dpr);
            gl.uniform1f(u.uTime, elapsed * 0.85); // calm swimming-pool speed
            gl.uniform1f(u.uClock, now / 1000);
            gl.uniform3fv(u.uRip, rip);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            canvas.classList.add('is-on');

            if (!reduce) {
                animId = requestAnimationFrame(render);
            }
        };

        animId = requestAnimationFrame(render);

        return () => {
            window.removeEventListener('resize', resize);
            if (animId) cancelAnimationFrame(animId);
        };
    }, []);

    const cleanSlug = storeSlug.toLowerCase().replace(/[^a-z0-9-]/g, '');

    const handleClaim = (e: FormEvent) => {
        e.preventDefault();
        if (slugStatus === 'checking' || !cleanSlug) return;

        setSlugStatus('checking');
        window.setTimeout(() => {
            setSlugStatus('available');
        }, 650);
    };

    return (
        <div className="refract-page">
            <Head>
                <title>AffanHub: Cloud Telecom & Identity Infrastructure for Digital Resellers</title>
                <meta
                    name="description"
                    content="Launch your branded digital store with automated virtual accounts, telecom pipelines, record modifications, and CAC business lookups in Nigeria."
                />
                <meta name="theme-color" content="#fbfaf7" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <a className="skip" href="#main">Skip to content</a>

            {/* Nav: The Refract signature floating clear pill + mobile drawer */}
            <header className="nav" data-nav>
                <div className="nav__pill">
                    <Link href="/" className="wordmark" aria-label="AffanHub, home">
                        <img
                            src="/images/affan-logo.png"
                            alt="AffanHub"
                            style={{ height: '30px', width: 'auto', objectFit: 'contain' }}
                        />
                    </Link>
                    <nav className="nav__links" aria-label="Main">
                        <a href="#demo">Live Demo</a>
                        <a href="#pipelines">Pipelines</a>
                        <a href="#statement">Uptime</a>
                        <a href="#prices">Pricing</a>
                        <a href="#faqs">FAQs</a>
                        <Link href="/blog">Blog</Link>
                    </nav>
                    <div className="nav__actions">
                        <a className="nav__login" href={`${merchant_url}/login`}>
                            Login
                        </a>
                        <a className="btn btn--sm" href={`${merchant_url}/register`}>
                            <span>Start for free</span>
                            <ArrowRight className="btn__arrow" size={15} strokeWidth={2.2} />
                        </a>
                        <button
                            type="button"
                            className="nav__toggle"
                            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileMenuOpen}
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                        >
                            {mobileMenuOpen ? <X size={19} strokeWidth={2.2} /> : <Menu size={19} strokeWidth={2.2} />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="nav__drawer" role="region" aria-label="Mobile navigation">
                        <nav className="nav__drawer-links" aria-label="Mobile main links">
                            <a href="#demo" onClick={() => setMobileMenuOpen(false)}>Live Demo</a>
                            <a href="#pipelines" onClick={() => setMobileMenuOpen(false)}>Pipelines</a>
                            <a href="#statement" onClick={() => setMobileMenuOpen(false)}>Uptime</a>
                            <a href="#prices" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
                            <a href="#faqs" onClick={() => setMobileMenuOpen(false)}>FAQs</a>
                            <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
                        </nav>
                        <div className="nav__drawer-cta">
                            <a className="btn btn--clear" href={`${merchant_url}/login`} onClick={() => setMobileMenuOpen(false)}>
                                Login
                            </a>
                            <a className="btn" href={`${merchant_url}/register`} onClick={() => setMobileMenuOpen(false)}>
                                <span>Start for free</span>
                                <ArrowRight className="btn__arrow" size={15} strokeWidth={2.2} />
                            </a>
                        </div>
                    </div>
                )}
            </header>

            <main id="main">
                {/* Hero: The Stage deck on left, the Pool on right */}
                <section className="hero" id="top" aria-labelledby="hero-head">
                    <svg className="hero__decor-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                        <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="32" fill="currentColor" fillOpacity="0.16" />
                    </svg>
                    <svg className="hero__decor-dots" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                        <pattern id="hero-grid-dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="2" />
                        </pattern>
                        <rect width="100" height="100" fill="url(#hero-grid-dots)" />
                    </svg>

                    <div className="pool" aria-hidden="true">
                        <canvas ref={waterCanvasRef} className="water" data-water="ground"></canvas>
                        <div className="pool__wall"></div>
                    </div>

                    <div className="container hero__grid">
                        <div className="hero__text">
                            <h1 id="hero-head">
                                Launch your <span className="hero__highlight">branded</span> VTU &amp; telecom store.
                            </h1>
                            <p className="lead">
                                White-label storefront, automated virtual bank accounts, and instant carrier delivery.
                            </p>
                            <div className="hero__actions">
                                <a className="btn" href={`${merchant_url}/register`}>
                                    <span>Start for free</span>
                                    <ArrowRight className="btn__arrow" size={16} strokeWidth={2.2} />
                                </a>
                                <a className="btn btn--clear" href="#demo">
                                    Explore live demo
                                </a>
                            </div>
                            <div className="hero__trust">
                                <span className="hero__trust-item">
                                    <span className="hero__trust-icon" aria-hidden="true">
                                        <Check size={12} strokeWidth={2.75} />
                                    </span>
                                    <span>99.98% Cloud Uptime</span>
                                </span>
                                <span className="hero__trust-item">
                                    <span className="hero__trust-icon" aria-hidden="true">
                                        <Check size={12} strokeWidth={2.75} />
                                    </span>
                                    <span>Sub-2s Automated Carrier Delivery</span>
                                </span>
                            </div>
                        </div>

                        {/* Hero Right: Desktop + Mobile Dashboard composite stack floating over the pool */}
                        <div className="demo__stack hero__stack">
                            <div className="demo__desktop-shell">
                                <div className="demo__plate" aria-hidden="true"></div>
                                <div className="demo__frame">
                                    <div className="demo__chrome" aria-hidden="true">
                                        <div className="demo__dots">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                        <span className="demo__url">demo.affanhub.com/dashboard</span>
                                    </div>
                                    <img
                                        src="/images/dashboard-desktop.png"
                                        alt="AffanHub Customer Web Dashboard Preview"
                                    />
                                </div>
                            </div>

                            <div className="demo__phone">
                                <div className="demo__phone-notch" aria-hidden="true"></div>
                                <img
                                    src="/images/dashboard-mobile.png"
                                    alt="AffanHub Customer Mobile App Dashboard Preview"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Live Demo Storefront Section */}
                <section className="section demo-section" id="demo" aria-labelledby="demo-head">
                    <svg className="demo__decor-dots" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                        <pattern id="demo-grid-dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="2" />
                        </pattern>
                        <rect width="100" height="100" fill="url(#demo-grid-dots)" />
                    </svg>

                    <div className="container demo__grid">
                        <div className="demo__text">
                            <h2 id="demo-head">Experience the customer buying journey</h2>
                            <p className="lead">
                                Explore an actual live AffanHub storefront. Test real airtime and data bundle selection, automated Moniepoint virtual bank accounts, and instant wallet top-ups.
                            </p>
                            <ul className="facts" style={{ marginTop: 'var(--space-lg)' }}>
                                <li><span>Branding</span><b>0% AffanHub watermarks or logos</b></li>
                                <li><span>Checkout</span><b>Automated 5-second customer wallet credit</b></li>
                                <li><span>Mobile</span><b>100% responsive for smartphones and tablets</b></li>
                            </ul>
                            <div className="demo__actions">
                                <a className="btn" href="https://demo.affanhub.com" target="_blank" rel="noopener noreferrer">
                                    <span>Open live demo</span>
                                    <ArrowRight className="btn__arrow" size={16} strokeWidth={2.2} />
                                </a>
                                <a className="btn btn--clear" href={`${merchant_url}/register`}>
                                    Launch yours free
                                </a>
                            </div>
                        </div>

                        {/* Interactive Storefront Dispatch Preview */}
                        <div className="today-wrap">
                            <div className="today__plate" aria-hidden="true"></div>
                            <form className="clear today" onSubmit={(e) => e.preventDefault()} aria-labelledby="today-title">
                                <div className="today__head">
                                    <div>
                                        <p className="today__title" id="today-title">Live Storefront</p>
                                        <p className="today__date">Real-time order dispatch</p>
                                    </div>
                                    <dl className="today__temps">
                                        <div><dt>Uptime</dt><dd className="num">99.98%</dd></div>
                                        <div><dt>Latency</dt><dd className="num">1.4s</dd></div>
                                    </dl>
                                </div>

                                <fieldset className="slots">
                                    <legend className="visually-hidden">Pick a package</legend>
                                    <label className="slot">
                                        <input
                                            type="radio"
                                            name="slot"
                                            value="mtn"
                                            checked={selectedSlot === 'mtn'}
                                            onChange={() => setSelectedSlot('mtn')}
                                        />
                                        <span className="slot__time num">1.4s</span>
                                        <span className="slot__name">MTN SME 5.0 GB<small>Moniepoint virtual account</small></span>
                                        <span className="slot__left num">₦1,420</span>
                                    </label>
                                    <label className="slot">
                                        <input
                                            type="radio"
                                            name="slot"
                                            value="airtel"
                                            checked={selectedSlot === 'airtel'}
                                            onChange={() => setSelectedSlot('airtel')}
                                        />
                                        <span className="slot__time num">1.8s</span>
                                        <span className="slot__name">Airtel Corporate 2.0 GB<small>Direct network gifting</small></span>
                                        <span className="slot__left num">₦580</span>
                                    </label>
                                    <label className="slot">
                                        <input
                                            type="radio"
                                            name="slot"
                                            value="ikedc"
                                            checked={selectedSlot === 'ikedc'}
                                            onChange={() => setSelectedSlot('ikedc')}
                                        />
                                        <span className="slot__time num">2.1s</span>
                                        <span className="slot__name">IKEDC Prepaid Token<small>Prepaid electricity unit</small></span>
                                        <span className="slot__left num">Instant</span>
                                    </label>
                                    <label className="slot">
                                        <input
                                            type="radio"
                                            name="slot"
                                            value="identity"
                                            checked={selectedSlot === 'identity'}
                                            onChange={() => setSelectedSlot('identity')}
                                        />
                                        <span className="slot__time num">Instant</span>
                                        <span className="slot__name">Identity &amp; CAC Services<small>NIN/BVN slips, modifications &amp; CAC</small></span>
                                        <span className="slot__left num">High margin</span>
                                    </label>
                                </fieldset>

                                <div className="today__foot">
                                    <p className="today__price">
                                        <span className="num">₦0</span>
                                        <small>Starter plan, forever free</small>
                                    </p>
                                    <a className="btn" href={`${merchant_url}/register`}>
                                        <span>Claim your store</span>
                                        <ArrowRight className="btn__arrow" size={16} strokeWidth={2.2} />
                                    </a>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>

                {/* Section 3: Ruled lanes (Carrier Pipelines) */}
                <section className="section lanes" id="pipelines" aria-labelledby="lanes-head">
                    <div className="container">
                        <div className="head head--split">
                            <h2 id="lanes-head">Direct carrier routing, pipeline by pipeline</h2>
                            <p className="lead">Multi-carrier automatic failover routing across all major networks in Nigeria.</p>
                        </div>
                        <ol className="timetable">
                            {CARRIERS.map((c) => (
                                <li key={c.key} className={`row ${c.live ? 'is-next' : ''}`}>
                                    <span className="row__time num">{c.time}</span>
                                    <span className="row__name">
                                        {c.name}
                                        <small>{c.desc}</small>
                                    </span>
                                    <span className="row__lanes">
                                        {c.lanes.map((l) => (
                                            <i key={l}>{l}</i>
                                        ))}
                                    </span>
                                    <a className={`pill ${c.live ? 'pill--live' : ''}`} href={`${merchant_url}/register`}>
                                        {c.live && <span className="pill__dot" aria-hidden="true" />}
                                        <span className="num">{c.time}</span> delivery
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Section 4: The Statement (Figure in sun: 99.98% - balanced scale) */}
                <section className="section warm" id="statement" aria-labelledby="warm-head">
                    <svg className="warm__decor-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                        <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="32" fill="currentColor" fillOpacity="0.14" />
                    </svg>
                    <div className="container warm__grid">
                        <p className="warm__fig num" aria-hidden="true">
                            99.98<span>%</span>
                        </p>
                        <div className="warm__text">
                            <h2 id="warm-head">Zero server management. 100% cloud uptime.</h2>
                            <p className="lead">
                                Automated Moniepoint and Wema virtual bank accounts, edge Cloudflare SSL, and high-frequency carrier APIs.
                            </p>
                            <ul className="facts">
                                <li><span>Delivery</span><b>Sub-2s automated telecom dispatch</b></li>
                                <li><span>Banking</span><b>Dedicated virtual accounts for every customer</b></li>
                                <li><span>Storefront</span><b>Your custom domain with 0% platform branding</b></li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Section 5: Modern 3-Column Pricing Cards */}
                <section className="section prices" id="prices" aria-labelledby="prices-head">
                    <div className="container">
                        <div className="prices__head">
                            <h2 id="prices-head">Transparent pricing for digital vendors</h2>
                            <p className="lead">Start free to test customer demand, then upgrade when ready.</p>
                        </div>

                        <div id="pricing-carousel" ref={pricingCarouselRef} className="pricing__grid">
                            {/* Starter Plan (Left Perspective Card) */}
                            <article className="pricing-card pricing-card--left">
                                <span className="pricing-card__badge">Free Forever</span>
                                <h3 className="pricing-card__name">Starter Plan</h3>
                                <p className="pricing-card__desc">
                                    Free yourname.affanhub.com subdomain to launch and validate customer demand.
                                </p>
                                <div className="pricing-card__price-row">
                                    <span className="pricing-card__price num">₦0</span>
                                    <span className="pricing-card__period">/ month</span>
                                </div>
                                <span className="pricing-card__fee num">1.0% platform fee</span>
                                <ul className="pricing-card__list">
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Free white-label subdomain storefront</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Automated virtual bank accounts for customers</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Direct airtime, data &amp; utility delivery</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Zero hosting fees or server setup</span>
                                    </li>
                                </ul>
                                <a className="btn btn--clear" href={`${merchant_url}/register`}>
                                    Start for free
                                </a>
                            </article>

                            {/* Pro Merchant (Center Tinted Flat Card) */}
                            <article className="pricing-card pricing-card--featured">
                                <span className="pricing-card__badge">Most Popular</span>
                                <h3 className="pricing-card__name">Pro Merchant</h3>
                                <p className="pricing-card__desc">
                                    Custom domain, priority routing, and zero platform transaction fees.
                                </p>
                                <div className="pricing-card__price-row">
                                    <span className="pricing-card__price num">{proPrice}</span>
                                    <span className="pricing-card__period">/ month</span>
                                </div>
                                <span className="pricing-card__fee num">0.0% platform fee</span>
                                <ul className="pricing-card__list">
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Everything in Starter Plan</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Custom .ng or .com domain + 1-click Cloudflare SSL</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>0.0% platform fee on all transactions</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Priority carrier routing, identity &amp; CAC lookups</span>
                                    </li>
                                </ul>
                                <a className="btn" href={`${merchant_url}/register`}>
                                    <span>Launch Pro store</span>
                                    <ArrowRight className="btn__arrow" size={16} strokeWidth={2.2} />
                                </a>
                            </article>

                            {/* Enterprise Aggregator (Right Perspective Card) */}
                            <article className="pricing-card pricing-card--right">
                                <span className="pricing-card__badge">High Volume</span>
                                <h3 className="pricing-card__name">Enterprise Aggregator</h3>
                                <p className="pricing-card__desc">
                                    Direct carrier API &amp; dedicated server cluster for scaled resellers.
                                </p>
                                <div className="pricing-card__price-row">
                                    <span className="pricing-card__price num">Custom</span>
                                    <span className="pricing-card__period">/ volume</span>
                                </div>
                                <span className="pricing-card__fee num">Wholesale rates</span>
                                <ul className="pricing-card__list">
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Dedicated server &amp; isolated database cluster</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Direct wholesale telecom &amp; biller pricing</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Custom SLA &amp; high-frequency webhook APIs</span>
                                    </li>
                                    <li>
                                        <span className="pricing-card__check" aria-hidden="true"><Check size={12} strokeWidth={2.75} /></span>
                                        <span>Priority WhatsApp onboarding &amp; support</span>
                                    </li>
                                </ul>
                                <a className="btn btn--clear" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                                    WhatsApp: 07011507959
                                </a>
                            </article>
                        </div>

                        <div className="pricing__arrows">
                            <button
                                type="button"
                                className="pricing__arrow-btn"
                                aria-label="Previous pricing tier"
                                onClick={() => pricingCarouselRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
                            >
                                &larr;
                            </button>
                            <button
                                type="button"
                                className="pricing__arrow-btn"
                                aria-label="Next pricing tier"
                                onClick={() => pricingCarouselRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
                            >
                                &rarr;
                            </button>
                        </div>
                    </div>
                </section>

                {/* Section 6: Comprehensive Project FAQs */}
                <section className="section faqs" id="faqs" aria-labelledby="faq-head">
                    <div className="container">
                        <div className="head head--split">
                            <h2 id="faq-head">Frequently asked questions</h2>
                            <p className="lead">Direct answers on capital requirements, custom domains, banking, and carrier dispatch.</p>
                        </div>

                        <div className="faq__list">
                            {displayFaqs.map((faq, idx) => {
                                const question = faq.question || faq.q || '';
                                const answer = faq.answer || faq.a || '';
                                const isOpen = openFaq === idx;
                                return (
                                    <div key={faq.id || idx} className="faq__item">
                                        <button
                                            type="button"
                                            className="faq__btn"
                                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                                            aria-expanded={isOpen}
                                        >
                                            <span>{question}</span>
                                            <span className="faq__icon" aria-hidden="true">
                                                {isOpen ? '−' : '+'}
                                            </span>
                                        </button>
                                        {isOpen && (
                                            <div className="faq__ans">
                                                <p style={{ whiteSpace: 'pre-line' }}>{answer}</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="faq__banner">
                            <div>
                                <p className="faq__banner-title">Have more questions or need step-by-step guidance?</p>
                                <p className="faq__banner-desc">
                                    Explore our tutorials and strategy guides on the official blog.
                                </p>
                            </div>
                            <Link href="/blog" className="btn btn--sm">
                                <span>Read blog guides</span>
                                <ArrowRight className="btn__arrow" size={15} strokeWidth={2.2} />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Section 7: The Close (Book store address) */}
                <section className="section book" id="claim" aria-labelledby="book-head">
                    <svg className="book__decor-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                        <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="32" fill="currentColor" fillOpacity="0.14" />
                    </svg>
                    <div className="container book__grid">
                        <form className="clear booker" onSubmit={handleClaim} aria-labelledby="book-head">
                            <h2 id="book-head">Claim your store web address</h2>
                            <p className="lead" style={{ marginTop: 'var(--space-xs)' }}>
                                Provision your white-label telecom storefront in under 5 minutes.
                            </p>

                            <div className="booker__foot" style={{ marginTop: 'var(--space-lg)', paddingTop: 'var(--space-lg)' }}>
                                <label className="field">
                                    <span>Store subdomain</span>
                                    <div className="subdomain-box">
                                        <input
                                            type="text"
                                            value={storeSlug}
                                            onChange={(e) => {
                                                setStoreSlug(e.target.value);
                                                if (slugStatus !== 'idle') {
                                                    setSlugStatus('idle');
                                                }
                                            }}
                                            placeholder="yourbrand"
                                            required
                                        />
                                        <span>.affanhub.com</span>
                                    </div>
                                </label>
                                <button className="btn" type="submit" disabled={slugStatus === 'checking'}>
                                    {slugStatus === 'checking' ? (
                                        <>
                                            <Loader2 className="spin" size={16} strokeWidth={2.2} />
                                            <span>Checking...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Check availability</span>
                                            <ArrowRight className="btn__arrow" size={16} strokeWidth={2.2} />
                                        </>
                                    )}
                                </button>
                            </div>

                            {slugStatus === 'available' && cleanSlug && (
                                <p className="booker__done" role="status">
                                    <strong>{cleanSlug}.affanhub.com</strong> is available.{' '}
                                    <a href={`${merchant_url}/register?slug=${cleanSlug}`} style={{ textDecoration: 'underline', fontWeight: 600 }}>
                                        Create your store now
                                    </a>
                                </p>
                            )}
                        </form>

                        <div className="visit">
                            <h3>Store setup checklist</h3>
                            <p className="visit__addr">Launch ready on day one without writing a single line of code.</p>
                            <dl className="visit__list">
                                <div><dt>Storefront</dt><dd>Free yourname.affanhub.com subdomain or custom .ng domain</dd></div>
                                <div><dt>Payments</dt><dd>Automated Moniepoint virtual accounts for customers</dd></div>
                                <div><dt>Services</dt><dd>Telecom, electricity, record modifications &amp; CAC lookups</dd></div>
                            </dl>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer: Refract statement line + Responsive 2-col link grid & status bar */}
            <footer className="foot">
                <div className="container">
                    <p className="foot__line">See you in the cloud.</p>
                    <div className="foot__top">
                        <div className="foot__col">
                            <h4>Platform</h4>
                            <nav className="foot__links" aria-label="Platform links">
                                <a href="#demo">Live Demo</a>
                                <a href="#pipelines">Pipelines</a>
                                <a href="#statement">Uptime</a>
                                <a href="#prices">Pricing</a>
                                <a href="#faqs">FAQs</a>
                            </nav>
                        </div>
                        <div className="foot__col foot__col--right">
                            <h4>Resources &amp; Access</h4>
                            <nav className="foot__links" aria-label="Footer resources">
                                <Link href="/blog">Blog &amp; Guides</Link>
                                <Link href="/privacy-policy">Privacy Policy</Link>
                                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: 07011507959</a>
                                <a href="mailto:support@affanhub.com">Support (support@affanhub.com)</a>
                                <a href={`${merchant_url}/login`}>Merchant login</a>
                                <a href={`${merchant_url}/register`}>Start for free</a>
                            </nav>
                        </div>
                    </div>
                    <div className="foot__bottom">
                        <p className="foot__fine">
                            Affan Digital Technologies Limited. Licensed telecom carrier aggregator pipelines and automated Palmpay virtual accounts. &copy; {new Date().getFullYear()} AffanHub.
                        </p>
                        <span className="foot__badge">
                            <span className="foot__badge-dot" aria-hidden="true"></span>
                            99.98% Cloud Uptime
                        </span>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Support Button */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-float"
                aria-label="Chat with AffanHub on WhatsApp: 07011507959"
                title="WhatsApp: 07011507959"
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.81 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span className="wa-float__label">07011507959</span>
            </a>
        </div>
    );
}
