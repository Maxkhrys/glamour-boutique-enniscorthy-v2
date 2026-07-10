import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';

type Product = {
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
  fabric: string;
  sizes: string;
  badge?: string;
};

const products: Product[] = [
  { name: 'Sorrento Linen Midi', brand: 'Peruzzi', price: 149, image: '/products/product-01.webp', description: 'An easy, softly structured linen dress with a flattering waist and effortless movement.', fabric: '100% breathable linen', sizes: 'EU 36–44', badge: 'Just in' },
  { name: 'Coral Garden Maxi', brand: 'Masai', price: 179, image: '/products/product-02.webp', description: 'A joyful tropical-print maxi with a fluid cut, soft volume and beautifully draped sleeve.', fabric: 'Viscose blend', sizes: 'XS–XL', badge: 'New' },
  { name: 'Riviera Stripe Knit', brand: 'Deck', price: 69, image: '/products/product-03.webp', description: 'A modern Breton knit in a soft cream and navy palette, made for easy everyday layering.', fabric: 'Cotton knit', sizes: 'S–XL' },
  { name: 'Sage Tailored Co-ord', brand: 'Marie Mero', price: 225, image: '/products/product-04.webp', description: 'An elegant two-piece set with relaxed tailoring — polished together, endlessly useful apart.', fabric: 'Linen-viscose blend', sizes: 'EU 36–46', badge: 'Editor’s pick' },
  { name: 'Molten Arc Earrings', brand: 'Glamour Edit', price: 38, image: '/products/product-05.webp', description: 'Light-catching sculptural earrings that add a confident finish without feeling heavy.', fabric: 'Gold-plated alloy', sizes: 'One size' },
  { name: 'Rosewater Textured Blouse', brand: 'Peruzzi', price: 95, image: '/products/product-06.webp', description: 'A feminine textured blouse with a gentle neckline and subtle volume through the sleeve.', fabric: 'Viscose blend', sizes: 'EU 36–44' },
  { name: 'Bella 09 Navy Trouser', brand: 'Robell', price: 89, image: '/products/product-07.webp', description: 'The precision-cut pull-on trouser Robell is loved for, with a clean ankle-grazing line.', fabric: 'Stretch bengaline', sizes: 'EU 34–48', badge: 'Boutique favourite' },
  { name: 'Oatmeal Linen Blazer', brand: 'Deck', price: 135, image: '/products/product-08.webp', description: 'Unstructured linen tailoring with rolled cuffs and the relaxed spirit of the French coast.', fabric: 'Linen-cotton blend', sizes: 'S–XL' },
  { name: 'Amélie Plum Midi', brand: 'Marie Mero', price: 195, image: '/products/product-09.webp', description: 'A quietly dramatic occasion dress with a beautiful drape and a defined, flattering waist.', fabric: 'Recycled satin blend', sizes: 'EU 36–46', badge: 'Occasion edit' },
  { name: 'Everyday Ivory Tee', brand: 'Deck', price: 45, image: '/products/product-10.webp', description: 'The perfect clean tee: softly substantial, gently shaped and made to layer beautifully.', fabric: '100% organic cotton', sizes: 'S–XXL' },
  { name: 'Copenhagen Soft Cardigan', brand: 'Masai', price: 119, image: '/products/product-11.webp', description: 'A lightweight teal cardigan with a fluid open front and artful, asymmetric finish.', fabric: 'Cotton-viscose knit', sizes: 'XS–XL' },
  { name: 'Botanical Summer Co-ord', brand: 'Peruzzi', price: 169, image: '/products/product-12.webp', description: 'A fresh botanical two-piece in pink and green, designed for warm days and easy confidence.', fabric: 'Linen-viscose blend', sizes: 'EU 36–44', badge: 'Limited' },
];

export default function ProductGallery() {
  const [selected, setSelected] = useState<Product | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    document.body.classList.add('modal-open');
    closeButton.current?.focus();
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', close);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', close);
    };
  }, [selected]);

  return (
    <>
      <div className="product-grid page-shell">
        {products.map((product, index) => (
          <button className="product-card" type="button" onClick={() => setSelected(product)} key={product.name} aria-label={`View ${product.name} by ${product.brand}, €${product.price}`}>
            <span className="product-card__media">
              <img src={product.image} width="600" height="760" alt={product.name} loading={index < 4 ? 'eager' : 'lazy'} decoding="async" />
              {product.badge && <small>{product.badge}</small>}
              <span className="quick-view">Quick view <i aria-hidden="true">↗</i></span>
            </span>
            <span className="product-card__info"><span><strong>{product.name}</strong><small>{product.brand}</small></span><b>€{product.price}</b></span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-title" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <div className="quick-modal__panel">
            <button ref={closeButton} className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close quick view"><X aria-hidden="true" /></button>
            <div className="quick-modal__image"><img src={selected.image} width="700" height="880" alt={selected.name} /></div>
            <div className="quick-modal__copy">
              <p className="eyebrow">{selected.brand}</p>
              <h2 id="quick-title">{selected.name}</h2>
              <p className="modal-price">€{selected.price}</p>
              <p className="modal-description">{selected.description}</p>
              <dl><div><dt>Fabric</dt><dd>{selected.fabric}</dd></div><div><dt>Available sizes</dt><dd>{selected.sizes}</dd></div></dl>
              <div className="modal-note"><span></span><p>Stock moves quickly. Call or message us and we’ll happily check your size.</p></div>
              <div className="modal-actions">
                <a className="button button--dark" href="tel:+353872954347"><Phone size={17} aria-hidden="true" /> Call the shop</a>
                <a className="button button--outline" href="https://www.instagram.com/glamour.boutique.enniscorthy/" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" /> Message on Instagram</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
