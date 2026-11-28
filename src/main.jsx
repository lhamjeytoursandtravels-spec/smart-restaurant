
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Check, ChefHat, CircleDollarSign, ClipboardList, Clock3,
  CreditCard, Menu, MonitorSmartphone, QrCode, ShieldCheck, Smartphone,
  Sparkles, Utensils, Users, X, BarChart3, BellRing, Globe2
} from 'lucide-react';
import Auth from './Auth';
import './style.css';

const features = [
  { icon: QrCode, title: 'QR code ordering', text: 'Let guests scan, browse your menu and order from their own phones. No app download required.' },
  { icon: CreditCard, title: 'Fast POS & billing', text: 'Generate accurate bills, apply taxes and let guests view or request their bill. Customers do not pay online through the website.' },
  { icon: ChefHat, title: 'Kitchen display', text: 'Send orders straight to the kitchen and track every ticket from new to ready.' },
  { icon: BellRing, title: 'Instant waiter calls', text: 'Guests can request water, assistance or the bill without trying to catch someone’s eye.' },
  { icon: BarChart3, title: 'Sales insights', text: 'Understand daily revenue, popular dishes and restaurant performance at a glance.' },
  { icon: Users, title: 'Team management', text: 'Give your staff the right access and keep service running smoothly across shifts.' },
];

const plans = [
  { name: 'Starter', price: '999', desc: 'The essentials for a growing restaurant.', items: ['Digital QR menu', 'Online table ordering', 'Basic billing', 'Single outlet'], featured: false },
  { name: 'Professional', price: '1,999', desc: 'More control over your daily operations.', items: ['Everything in Starter', 'Kitchen display system', 'Waiter calling', 'Sales analytics'], featured: true },
  { name: 'Premium', price: '3,499', desc: 'Powerful tools for ambitious teams.', items: ['Everything in Professional', 'Staff management', 'Advanced reports', 'Priority support'], featured: false },
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', restaurant: '', phone: '', email: '' });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitDemo = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Smart Restaurant demo request — ${form.restaurant}`);
    const body = encodeURIComponent(`Name: ${form.name}\nRestaurant: ${form.restaurant}\nPhone: ${form.phone}\nEmail: ${form.email}`);
    window.location.href = `mailto:hello@smartrestaurant.in?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return <div className="site-shell">
    <div className="announcement"><Sparkles size={13}/> A smarter way to run your restaurant <span>Explore the platform <ArrowRight size={12}/></span></div>

    <header className="nav-wrap">
      <a className="brand" href="#"><span className="brand-mark"><Utensils size={19}/></span><span>smart<span className="gold">restaurant</span><small>RESTAURANT OPERATIONS, REIMAGINED</small></span></a>

      <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
        <button onClick={() => scrollTo('features')}>Features</button>
        <button onClick={() => scrollTo('how-it-works')}>How it works</button>
        <button onClick={() => scrollTo('pricing')}>Pricing</button>
        <button onClick={() => scrollTo('about')}>Why Smart Restaurant</button>
      </nav>

      <div className="nav-actions">
        <button className="login-link" onClick={() => setAuthOpen(true)}>Log in</button>
        <button className="btn btn-gold nav-cta" onClick={() => setDemoOpen(true)}>Book a demo <ArrowRight size={15}/></button>
      </div>

      <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="hero-copy">
          <div className="eyebrow"><span></span> THE ALL-IN-ONE RESTAURANT PLATFORM</div>
          <h1>Great food deserves<br/> <em>smarter</em> operations.</h1>
          <p className="hero-lead">From the first QR scan to the final bill, bring your restaurant’s service, orders and operations together in one beautifully simple platform.</p>
          <div className="hero-buttons">
            <button className="btn btn-gold btn-large" onClick={() => setDemoOpen(true)}>Book your free demo <ArrowRight size={17}/></button>
            <button className="text-button" onClick={() => scrollTo('features')}>Explore features <ArrowRight size={16}/></button>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>R</span><span>A</span><span>S</span><span>+</span></div><div><strong>Made for modern hospitality</strong><small>Restaurants · Cafés · Hotels</small></div></div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
          <div className="dashboard-card">
            <div className="dash-top"><div><small>OVERVIEW / TODAY</small><strong>Good evening, Alex <span>✦</span></strong></div><div className="dash-avatar">A</div></div>
            <div className="dash-stats">
              <div><small>Total sales</small><strong>₹48,290</strong><span className="positive">↗ 12.8%</span></div>
              <div><small>Orders</small><strong>126</strong><span className="positive">↗ 8.2%</span></div>
            </div>
            <div className="chart-head"><strong>Revenue overview</strong><small>THIS WEEK⌄</small></div>
            <div className="chart">
              <div className="chart-grid"></div>
              <svg viewBox="0 0 440 130" preserveAspectRatio="none">
                <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d6b36a" stopOpacity=".32"/><stop offset="1" stopColor="#d6b36a" stopOpacity="0"/></linearGradient></defs>
                <path d="M0 104 C30 95 40 88 70 92 S110 63 145 72 S190 92 220 58 S265 65 295 44 S340 62 370 28 S415 32 440 10 L440 130 L0 130Z" fill="url(#fill)"/>
                <path d="M0 104 C30 95 40 88 70 92 S110 63 145 72 S190 92 220 58 S265 65 295 44 S340 62 370 28 S415 32 440 10" fill="none" stroke="#d6b36a" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="chart-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
            <div className="order-preview"><div className="order-icon"><ClipboardList size={17}/></div><div><strong>New order received</strong><small>Table 08 · 2 items · Just now</small></div><span className="order-status">NEW</span></div>
          </div>
          <div className="float-card float-qr"><div className="float-icon"><QrCode size={20}/></div><div><strong>Scan. Order. Enjoy.</strong><small>Contactless ordering</small></div></div>
          <div className="float-card float-kitchen"><div className="float-icon green"><ChefHat size={20}/></div><div><strong>Kitchen notified</strong><small>Order sent successfully</small></div><Check className="check-icon" size={17}/></div>
        </div>
      </section>

      <section className="trust-strip"><span>ONE PLATFORM. EVERY PART OF SERVICE.</span><div><b><Utensils/> RESTAURANTS</b><b><Globe2/> CAFÉS</b><b><MonitorSmartphone/> HOTELS</b><b><ChefHat/> CLOUD KITCHENS</b></div></section>

      <section className="section features-section" id="features">
        <div className="section-heading"><div className="eyebrow"><span></span> EVERYTHING IN ONE PLACE</div><h2>Less juggling.<br/><em>More hospitality.</em></h2><p>Give your team the tools to work in sync, and give your guests a smoother experience from start to finish.</p></div>
        <div className="feature-grid">{features.map(({icon: Icon, title, text}, i) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={22}/></div><span className="feature-number">0{i+1}</span><h3>{title}</h3><p>{text}</p><button onClick={() => setDemoOpen(true)}>Discover more <ArrowRight size={14}/></button></article>)}</div>
      </section>

      <section className="workflow-section" id="how-it-works">
        <div className="workflow-inner">
          <div className="workflow-copy"><div className="eyebrow"><span></span> SIMPLE BY DESIGN</div><h2>Your entire service,<br/><em>beautifully connected.</em></h2><p>Smart Restaurant connects the guest experience with the work happening behind the scenes. Every order reaches the right people, at the right time.</p><button className="btn btn-outline" onClick={() => setDemoOpen(true)}>See how it works <ArrowRight size={15}/></button></div>
          <div className="steps">
            <div className="step"><div className="step-icon"><Smartphone/></div><div><small>STEP 01</small><h3>Guests scan & order</h3><p>A table QR code opens your branded digital menu.</p></div></div>
            <div className="step-line"></div>
            <div className="step"><div className="step-icon"><ClipboardList/></div><div><small>STEP 02</small><h3>Your team gets the order</h3><p>Orders flow into your restaurant dashboard and kitchen.</p></div></div>
            <div className="step-line"></div>
            <div className="step"><div className="step-icon"><CircleDollarSign/></div><div><small>STEP 03</small><h3>View or request the bill</h3><p>Guests can view their bill or request it from staff. Payment is handled in person, outside the website.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <div className="section-heading centered"><div className="eyebrow"><span></span> SIMPLE, TRANSPARENT PLANS</div><h2>Find the right fit<br/><em>for your restaurant.</em></h2><p>Start with what you need today. Add more capabilities as your business grows.</p><small className="price-note">Indicative prices in INR · billed monthly</small></div>
        <div className="pricing-grid">{plans.map(plan => <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>{plan.featured && <div className="popular">MOST POPULAR</div>}<h3>{plan.name}</h3><p>{plan.desc}</p><div className="price"><span>₹</span>{plan.price}<small>/ month</small></div><button className={plan.featured ? 'btn btn-gold full' : 'btn btn-outline full'} onClick={() => setDemoOpen(true)}>Get started <ArrowRight size={15}/></button><div className="plan-divider"></div><small className="includes">WHAT'S INCLUDED</small>{plan.items.map(item => <div className="plan-item" key={item}><Check size={15}/>{item}</div>)}</article>)}</div>
        <p className="pricing-footnote">Need multiple outlets or a tailored setup? <button onClick={() => setDemoOpen(true)}>Talk to our team.</button></p>
      </section>

      <section className="cta-section" id="about">
        <div className="cta-glow"></div>
        <div className="eyebrow"><span></span> READY FOR A BETTER SERVICE FLOW?</div>
        <h2>Make every service<br/><em>feel effortless.</em></h2>
        <p>See how Smart Restaurant can simplify your operations and help your team focus on what matters most: your guests.</p>
        <button className="btn btn-gold btn-large" onClick={() => setDemoOpen(true)}>Book a free demo <ArrowRight size={17}/></button>
        <div className="cta-foot"><ShieldCheck size={15}/> Personalised walkthrough · No obligation</div>
      </section>
    </main>

    <footer>
      <div className="footer-main">
        <a className="brand" href="#"><span className="brand-mark"><Utensils size={19}/></span><span>smart<span className="gold">restaurant</span><small>RESTAURANT OPERATIONS, REIMAGINED</small></span></a>
        <p>Thoughtful technology for the people who make hospitality special.</p>
        <div className="footer-links"><button onClick={() => scrollTo('features')}>Features</button><button onClick={() => scrollTo('pricing')}>Pricing</button><button onClick={() => setDemoOpen(true)}>Contact</button></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Smart Restaurant. All rights reserved.</span><span>Built for better hospitality.</span></div>
    </footer>

    {demoOpen && <div className="modal-backdrop" onClick={() => setDemoOpen(false)}>
      <div className="demo-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setDemoOpen(false)}><X/></button>
        {sent ? <div className="success-state"><div className="success-icon"><Check/></div><h2>Thank you!</h2><p>Your email app should open with your demo request. Send the email to complete your enquiry.</p><button className="btn btn-gold full" onClick={() => {setDemoOpen(false);setSent(false)}}>Done</button></div> : <>
          <div className="eyebrow"><span></span> LET'S TALK</div>
          <h2>See Smart Restaurant<br/><em>in action.</em></h2>
          <p>Tell us a little about your restaurant and we’ll help you explore the right setup.</p>
          <form onSubmit={submitDemo}>
            <label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Full name"/></label>
            <label>Restaurant name<input required name="restaurant" value={form.restaurant} onChange={update} placeholder="Your restaurant"/></label>
            <label>Phone number<input required name="phone" value={form.phone} onChange={update} placeholder="+91"/></label>
            <label>Email address<input type="email" required name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label>
            <button className="btn btn-gold full" type="submit">Request my demo <ArrowRight size={16}/></button>
            <small className="form-note">This demo form opens your email app. Connect a backend in a later phase for automatic lead storage.</small>
          </form>
        </>}
      </div>
    </div>}

    {authOpen && <Auth onClose={() => setAuthOpen(false)} />}
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
