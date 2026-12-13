import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Phone, Wrench, Menu, X } from 'lucide-react';
import { shop } from '../lib/shop';

export const shopName = shop.name;
export function CallShop({ className = '', children = 'Call the shop' }: { className?: string; children?: React.ReactNode }) {
  return <a href={shop.phoneHref} className={`call-button ${className}`} aria-label={`${typeof children === 'string' ? children : 'Call the shop'}: ${shop.phone}`}><Phone size={16} />{children}<ArrowUpRight size={17} /></a>;
}
export function SiteHeader() {
 const [open,setOpen] = useState(false);
 const [ready,setReady] = useState(false);
 useEffect(()=>setReady(true),[]);
 return <header className="site-header"><Link to="/" className="brand" aria-label={`${shop.name} home`}><span className="brand-icon"><Wrench size={25} strokeWidth={2.5}/></span><span><strong>THE GOTO<span className="brand-dot">.</span></strong><small>MECHANIC’S</small></span></Link><nav aria-label="Main navigation" className="desktop-nav"><Link to="/" activeOptions={{exact:true}}>Home</Link><Link to="/services">Our services</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></nav><div className="header-actions"><CallShop /><button className="menu-button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)} data-testid={ready?'navigation-ready':undefined}>{open?<X/>:<Menu/>}</button></div>{open&&<nav aria-label="Mobile navigation" className="mobile-nav"><Link to="/" onClick={()=>setOpen(false)}>Home</Link><Link to="/services" onClick={()=>setOpen(false)}>Our services</Link><Link to="/about" onClick={()=>setOpen(false)}>About us</Link><Link to="/contact" onClick={()=>setOpen(false)}>Contact</Link></nav>}</header>;
}
export function SiteFooter(){return <footer className="site-footer"><div className="footer-top"><Link to="/" className="brand"><span className="brand-icon"><Wrench size={24}/></span><span><strong>THE GOTO<span className="brand-dot">.</span></strong><small>MECHANIC’S</small></span></Link><p>{shop.slogan}<br/>Owner: {shop.owner}<br/><a href={shop.phoneHref}>{shop.phone}</a><br/><a href={shop.emailHref}>{shop.email}</a></p><div><Link to="/services">Our services <ArrowUpRight size={14}/></Link><Link to="/about">About us <ArrowUpRight size={14}/></Link><Link to="/contact">Get in touch <ArrowUpRight size={14}/></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {shop.name}. All rights reserved.</span><span>Built on trust. Driven by care.</span></div></footer>}
export function ContactBanner(){return <section className="contact-banner"><div><span className="eyebrow">HERE WHEN YOU NEED US</span><h2>Let’s get you back<br/>on the road.</h2><p>Got a strange noise, a warning light, or just a question?<br className="desktop-break"/> Start with a conversation. We’ll take it from there.</p></div><CallShop className="call-dark">Let’s talk about your car</CallShop></section>}
