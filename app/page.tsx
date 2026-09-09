'use client';

import { FormEvent, useMemo, useState } from 'react';

const catalog = [
  { id: 1, name: 'Olive Garden İpek Eşarp', price: 1290, material: '%100 Twill İpek · 90×90 cm', category: 'İpek Eşarp', position: '0% 0%', tint: '#fffaf0', tag: 'YENİ', colors: ['#596044','#e8dfce','#1e211b'] },
  { id: 2, name: 'Terra Geometri Eşarp', price: 1190, material: 'Premium Viskon · 90×90 cm', category: 'Desenli', position: '100% 0%', tint: '#f6eee4', tag: 'YENİ', colors: ['#9b806b','#ddd1c0','#694d41'] },
  { id: 3, name: 'Sage Ink İpek Eşarp', price: 1290, material: '%100 Twill İpek · 90×90 cm', category: 'İpek Eşarp', position: '0% 100%', tint: '#eef0e7', tag: 'ÇOK SATAN', colors: ['#252622','#858b72','#d9d5c8'] },
  { id: 4, name: 'Blush Bloom Eşarp', price: 1190, material: 'Premium Viskon · 90×90 cm', category: 'Desenli', position: '100% 100%', tint: '#fff3f0', tag: 'ÇOK SATAN', colors: ['#b77c77','#ead6cc','#7e5d59'] },
  { id: 5, name: 'Marea Modal Şal', price: 690, material: 'Soft Modal · 75×190 cm', category: 'Modal Şal', position: '100% 0%', tint: '#e9ede6', tag: 'YENİ', colors: ['#73806a','#b8bda9','#e7e2d6'] },
  { id: 6, name: 'Dune Modal Şal', price: 690, material: 'Soft Modal · 75×190 cm', category: 'Modal Şal', position: '0% 0%', tint: '#eadccc', tag: 'YENİ', colors: ['#b09a80','#dacbb9','#776655'] },
  { id: 7, name: 'Noir Line İpek Eşarp', price: 1390, material: '%100 Twill İpek · 90×90 cm', category: 'İpek Eşarp', position: '0% 100%', tint: '#ddd9d0', tag: 'SINIRLI', colors: ['#20211f','#766f63','#ece8de'] },
  { id: 8, name: 'Rose Atelier Eşarp', price: 1090, material: 'Premium Viskon · 90×90 cm', category: 'Desenli', position: '100% 100%', tint: '#ecd9d2', tag: 'YENİ', colors: ['#b97978','#d7a7a0','#f2e6dd'] },
  { id: 9, name: 'Moss Bambu Şal', price: 590, material: 'Bambu Pamuk · 80×190 cm', category: 'Bambu Şal', position: '0% 0%', tint: '#d8dfcf', tag: 'ÇOK SATAN', colors: ['#687157','#a2a98d','#dce0d3'] },
  { id: 10, name: 'Sand Bambu Şal', price: 590, material: 'Bambu Pamuk · 80×190 cm', category: 'Bambu Şal', position: '100% 0%', tint: '#e8dac5', tag: 'YENİ', colors: ['#c5ad8f','#8d745e','#e9decf'] },
  { id: 11, name: 'Midnight Botanica Eşarp', price: 1290, material: '%100 Twill İpek · 90×90 cm', category: 'Desenli', position: '0% 100%', tint: '#cbd2cf', tag: 'SINIRLI', colors: ['#20272a','#53615b','#c2c8bd'] },
  { id: 12, name: 'Ivory Whisper Şal', price: 790, material: 'İpek Modal · 75×190 cm', category: 'Modal Şal', position: '100% 100%', tint: '#f4eadf', tag: 'YENİ', colors: ['#e8ddcc','#c6b7a3','#9e8f7c'] },
];

const categories = ['Tümü', 'İpek Eşarp', 'Modal Şal', 'Bambu Şal', 'Desenli'];

type CartItem = (typeof catalog)[number] & { quantity: number };
const money = (value: number) => `${value.toLocaleString('tr-TR')} TL`;

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [paymentState, setPaymentState] = useState<'idle'|'processing'|'success'|'error'>('idle');
  const [cardNumber, setCardNumber] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountMode, setAccountMode] = useState<'login'|'register'>('login');
  const [accountName, setAccountName] = useState('');
  const [accountMessage, setAccountMessage] = useState('');
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const visibleProducts = activeCategory === 'Tümü' ? catalog : catalog.filter(product => product.category === activeCategory);

  const addToCart = (product: (typeof catalog)[number]) => {
    setCart(items => {
      const current = items.find(item => item.id === product.id);
      return current ? items.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item) : [...items, {...product, quantity: 1}];
    });
    setCartOpen(true);
  };
  const changeQuantity = (id: number, by: number) => setCart(items => items.map(item => item.id === id ? {...item, quantity: item.quantity + by} : item).filter(item => item.quantity > 0));
  const pay = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setPaymentState('processing');
    window.setTimeout(() => setPaymentState(cardNumber.replace(/\s/g, '').endsWith('0000') ? 'error' : 'success'), 950);
  };
  const closeCheckout = () => { setCheckout(false); setPaymentState('idle'); };
  const submitAccount = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || data.get('email') || 'Oliva Üyesi').split('@')[0];
    localStorage.setItem('oliva-account', JSON.stringify({name, email:data.get('email')}));
    setAccountName(name); setAccountMessage(accountMode === 'register' ? 'Hesabınız başarıyla oluşturuldu.' : 'Hesabınıza giriş yaptınız.');
  };

  return (
    <main>
      <div className="announcement">Yeni sezon seçkisi yayında · 1.500 TL üzeri ücretsiz kargo</div>
      <header className="header">
        <button className="menu" aria-label="Menüyü aç" onClick={() => setMenuOpen(true)}>☰</button>
        <nav className="nav-left" aria-label="Ana menü"><a href="#koleksiyon">Koleksiyon</a><a href="#hikaye">Hikâyemiz</a></nav>
        <a href="#" className="wordmark" aria-label="Oliva Scarf ana sayfa"><span>OLIVA</span><small>SCARF</small></a>
        <nav className="nav-right" aria-label="Kullanıcı menüsü"><a href="#koleksiyon">ARA</a><button onClick={() => {setAccountOpen(true);setAccountMessage('')}}>{accountName ? accountName.toLocaleUpperCase('tr') : 'HESAP'}</button><button onClick={() => setCartOpen(true)}>SEPET ({totalCount})</button></nav>
        <button className="mobile-cart" onClick={() => setCartOpen(true)}>SEPET ({totalCount})</button>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-copy reveal">
          <p className="eyebrow">OLIVA · İLKBAHAR / YAZ 2026</p>
          <h1>Zarafet,<br/><em>doğasından gelir.</em></h1>
          <p>Doğadan ilham alan tonlar, özenle seçilen dokular ve her ana eşlik eden zamansız tasarımlar.</p>
          <a className="primary" href="#koleksiyon">KOLEKSİYONU KEŞFET <span>→</span></a>
        </div>
        <div className="hero-note">01 — THE OLIVE EDIT</div>
      </section>

      <section className="intro" id="koleksiyon">
        <p className="eyebrow">YENİ SEZON</p>
        <h2>Her günün ritmine,<br/><em>kendine özgü bir dokunuş.</em></h2>
        <p className="intro-text">Kusursuz bir görünümün en sade hâli. Modern desenler, yumuşak dokular ve Oliva’nın zamansız renkleri.</p>
      </section>

      <div className="catalog-toolbar">
        <div className="category-tabs" role="tablist" aria-label="Ürün kategorileri">
          {categories.map(category => <button role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'active' : ''} key={category} onClick={() => setActiveCategory(category)}>{category}</button>)}
        </div>
        <span>{visibleProducts.length} ÜRÜN</span>
      </div>

      <section className="products" aria-label="Yeni sezon ürünleri">
        {visibleProducts.map(product => (
          <article className="product" key={product.name}>
            <div className="product-img" style={{backgroundPosition: product.position, backgroundColor: product.tint, backgroundBlendMode: 'multiply'}}>
              <span>{product.tag}</span><button className="heart" aria-label={`${product.name} ürününü favorilere ekle`}>♡</button>
              <button className="add" onClick={() => addToCart(product)}>SEPETE EKLE</button>
            </div>
            <div className="product-meta"><div><h3>{product.name}</h3><p>{product.material}</p><div className="swatches" aria-label="Renk seçenekleri">{product.colors.map(color => <i key={color} style={{background: color}} />)}<small>+{product.colors.length + 2}</small></div></div><strong>{money(product.price)}</strong></div>
          </article>
        ))}
      </section>

      <section className="story" id="hikaye">
        <div className="story-photo" role="img" aria-label="Oliva Scarf eşarp dokusu" />
        <div className="story-copy"><p className="eyebrow">OLIVA’NIN DÜNYASI</p><h2>Doğanın dinginliğini<br/><em>üzerinizde taşıyın.</em></h2><p>Oliva Scarf, doğanın yalın güzelliğini modern çizgilerle buluşturmak için doğdu. Her koleksiyonda özenle seçilen dokulara, dengeli renklere ve uzun yıllar stilinize eşlik edecek zamansız tasarımlara yer veriyoruz.</p><a href="#degerler" className="text-link">HİKÂYEMİZİ KEŞFEDİN →</a></div>
      </section>

      <section className="values" id="degerler">
        <div><b>01</b><h3>Seçkin Dokular</h3><p>Teninizde hafif, gün boyu konforlu kumaşlar.</p></div>
        <div><b>02</b><h3>Zamansız Tasarım</h3><p>Bir sezona değil, yıllara eşlik eden desenler.</p></div>
        <div><b>03</b><h3>Özenli Paketleme</h3><p>Kendinize ya da sevdiklerinize zarif bir hediye.</p></div>
      </section>

      <section className="journal"><p className="eyebrow">OLIVA EDIT</p><h2>Bir eşarp,<br/><em>sonsuz ifade.</em></h2><a href="#koleksiyon" className="light-link">STİLİ KEŞFET →</a></section>

      <section className="newsletter"><div><p className="eyebrow">OLIVA’DAN HABERLER</p><h2>Yeni koleksiyonları ilk siz keşfedin.</h2></div><form onSubmit={e => e.preventDefault()}><label htmlFor="email">E-posta adresiniz</label><input id="email" type="email" placeholder="ornek@email.com" required/><button>→</button></form></section>
      <footer><a href="#" className="footer-mark">OLIVA <small>SCARF</small></a><div><h4>KEŞFET</h4><a href="#koleksiyon">Yeni Gelenler</a><a href="#koleksiyon">Eşarplar</a><a href="#koleksiyon">Şallar</a></div><div><h4>YARDIM</h4><a href="#">Teslimat & İade</a><a href="#">Bakım Rehberi</a><a href="#">İletişim</a></div><div><h4>BİZİ TAKİP EDİN</h4><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">TikTok</a></div><p>© 2026 OLIVA SCARF</p></footer>

      <div className={`overlay ${cartOpen || menuOpen || accountOpen ? 'show' : ''}`} onClick={() => {setCartOpen(false);setMenuOpen(false);setAccountOpen(false)}} />
      <aside className={`drawer cart-drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
        <div className="drawer-head"><div><p className="eyebrow">SEÇİMLERİNİZ</p><h2>Sepet ({totalCount})</h2></div><button onClick={() => setCartOpen(false)} aria-label="Sepeti kapat">×</button></div>
        <div className="cart-items">{cart.length === 0 ? <div className="empty"><p>Sepetiniz henüz boş.</p><button onClick={() => setCartOpen(false)}>KOLEKSİYONU KEŞFET</button></div> : cart.map(item => <div className="cart-item" key={item.id}><div className="cart-thumb" style={{backgroundPosition:item.position, backgroundColor:item.tint, backgroundBlendMode:'multiply'}}/><div><h3>{item.name}</h3><p>{item.material}</p><div className="qty"><button onClick={() => changeQuantity(item.id,-1)}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id,1)}>+</button></div></div><strong>{money(item.price*item.quantity)}</strong></div>)}</div>
        {cart.length > 0 && <div className="cart-summary"><div><span>Ara toplam</span><strong>{money(subtotal)}</strong></div><p>Kargo, ödeme adımında hesaplanır.</p><button className="checkout-btn" onClick={() => {setCartOpen(false);setCheckout(true)}}>ÖDEMEYE GEÇ →</button><small>Bu bir demo mağazadır. Gerçek ödeme alınmaz.</small></div>}
      </aside>
      <aside className={`drawer menu-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}><button className="menu-close" onClick={() => setMenuOpen(false)}>×</button><a onClick={()=>setMenuOpen(false)} href="#koleksiyon">Yeni Gelenler</a><a onClick={()=>setMenuOpen(false)} href="#koleksiyon">Eşarplar</a><a onClick={()=>setMenuOpen(false)} href="#koleksiyon">Şallar</a><a onClick={()=>setMenuOpen(false)} href="#hikaye">Hikâyemiz</a></aside>

      {accountOpen && <section className="account-modal" role="dialog" aria-modal="true" aria-label="Oliva hesabı">
        <button className="account-close" onClick={()=>setAccountOpen(false)} aria-label="Hesap penceresini kapat">×</button>
        <a className="account-logo">OLIVA <small>SCARF</small></a>
        {accountMessage ? <div className="account-success"><span>✓</span><h2>Hoş geldiniz, {accountName}.</h2><p>{accountMessage}</p><button onClick={()=>setAccountOpen(false)}>ALIŞVERİŞE DEVAM ET</button></div> : <><div className="account-tabs"><button className={accountMode==='login'?'active':''} onClick={()=>setAccountMode('login')}>GİRİŞ YAP</button><button className={accountMode==='register'?'active':''} onClick={()=>setAccountMode('register')}>HESAP OLUŞTUR</button></div><div className="account-copy"><p className="eyebrow">OLIVA DÜNYASINA KATILIN</p><h2>{accountMode==='login'?'Tekrar hoş geldiniz.':'Zarafet yolculuğunuz burada başlar.'}</h2><p>Siparişlerinizi takip edin, favorilerinizi kaydedin ve yeni koleksiyonları ilk siz keşfedin.</p></div><form onSubmit={submitAccount}>{accountMode==='register'&&<div className="form-row"><label>Ad<input name="name" required placeholder="Adınız"/></label><label>Soyad<input name="surname" required placeholder="Soyadınız"/></label></div>}<label>E-posta adresi<input name="email" type="email" required placeholder="ornek@email.com"/></label><label>Şifre<input name="password" type="password" minLength={6} required placeholder="En az 6 karakter"/></label>{accountMode==='register'&&<label className="account-check"><input type="checkbox" required/><span>Kampanyalardan ve yeni koleksiyonlardan haberdar olmak istiyorum.</span></label>}<button className="account-submit">{accountMode==='login'?'GİRİŞ YAP →':'HESABIMI OLUŞTUR →'}</button><small>Bu demo hesap bilgileri yalnızca bu tarayıcıda saklanır.</small></form></>}
      </section>}

      {checkout && <div className="checkout-modal" role="dialog" aria-modal="true" aria-label="Demo ödeme">
        <button className="checkout-close" onClick={closeCheckout} aria-label="Ödemeyi kapat">×</button>
        {paymentState === 'success' ? <div className="result"><span>✓</span><p className="eyebrow">SİPARİŞİNİZ ALINDI</p><h2>Teşekkürler.</h2><p>OLV-{Math.floor(100000+Math.random()*899999)} numaralı demo siparişiniz başarıyla oluşturuldu.</p><button onClick={() => {setCart([]);closeCheckout()}}>ALIŞVERİŞE DÖN</button></div> : <div className="checkout-grid"><section><a className="checkout-logo">OLIVA <small>SCARF</small></a><p className="demo-note">DEMO ÖDEME · GERÇEK TAHSİLAT YAPILMAZ</p><form onSubmit={pay}><h2>Teslimat bilgileri</h2><div className="form-row"><label>Ad<input required placeholder="Adınız"/></label><label>Soyad<input required placeholder="Soyadınız"/></label></div><label>E-posta<input type="email" required placeholder="ornek@email.com"/></label><label>Adres<textarea required placeholder="Teslimat adresiniz"/></label><h2>Ödeme</h2><label>Kart üzerindeki isim<input required placeholder="AD SOYAD"/></label><label>Kart numarası<input required inputMode="numeric" maxLength={19} value={cardNumber} onChange={e=>setCardNumber(e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim())} placeholder="4242 4242 4242 4242"/></label><div className="form-row"><label>Son kullanma<input required placeholder="AA / YY"/></label><label>CVV<input required inputMode="numeric" maxLength={3} placeholder="123"/></label></div>{paymentState === 'error' && <p className="pay-error">İşlem simülasyonu başarısız. Farklı bir demo kart numarası deneyin.</p>}<button className="pay-btn" disabled={paymentState==='processing'}>{paymentState==='processing' ? 'İŞLENİYOR…' : `${money(subtotal)} · ÖDEME YAP`}</button></form></section><aside><h3>Sipariş özeti</h3>{cart.map(item=><div className="order-item" key={item.id}><div className="cart-thumb" style={{backgroundPosition:item.position, backgroundColor:item.tint, backgroundBlendMode:'multiply'}}/><span>{item.name}<small>{item.quantity} adet</small></span><strong>{money(item.price*item.quantity)}</strong></div>)}<div className="order-total"><span>Toplam</span><strong>{money(subtotal)}</strong></div><p>🔒 Kart bilgileriniz kaydedilmez.</p></aside></div>}
      </div>}
    </main>
  );
}
