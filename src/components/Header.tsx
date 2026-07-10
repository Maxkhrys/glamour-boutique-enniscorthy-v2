import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const links = [
  ['Collections', '#collections'],
  ['New this week', '#new-this-week'],
  ['Our labels', '#brands'],
  ['Our story', '#story'],
  ['Visit us', '#visit'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <a className="header-wordmark" href="#home" onClick={close} aria-label="Glamour Boutique, home">
          Glamour <small>boutique · enniscorthy</small>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="header-call" href="tel:+353872954347"><Phone size={15} aria-hidden="true" /> Call us</a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span></span><span></span>
        </button>
      </header>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu__links">
          {links.map(([label, href], index) => <a href={href} key={href} onClick={close}><span>0{index + 1}</span>{label}</a>)}
        </div>
        <div className="mobile-menu__footer">
          <a href="tel:+353872954347"><Phone size={18} aria-hidden="true" /> 087 295 4347</a>
          <a href="https://www.instagram.com/glamour.boutique.enniscorthy/" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Instagram</a>
          <p>Monday–Saturday · 10am–5.30pm</p>
        </div>
      </div>
    </>
  );
}
