import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CirclePlus,
  Download,
  Flame,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { Product, ProductCategory, spiceProducts, sweetProducts } from '@/data/products';

type CartItem = {
  product: Product;
  quantity: number;
};

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

const WHATSAPP_NUMBER = '5531983749615';
const WHATSAPP_DISPLAY = '(31) 98374-9615';
const categories: Array<'Todos' | ProductCategory> = ['Todos', 'Churrasco', 'Dia a Dia', 'Picantes', 'Ervas'];
const cartStorageKey = 'delicious-temperos-cart';

function getWhatsAppUrl(items: CartItem[], intro = 'Olá, Dayane! Vim pelo App da Delicious Temperos e gostaria de fazer um pedido:') {
  const lines = items.map(({ product, quantity }) => `- ${quantity}x ${product.name}`);
  const text = `${intro}\n${lines.join('\n')}\nLocal: Caranaíba - MG`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -10;
    setTilt({ x, y });
  };

  return (
    <article
      className="product-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ '--tilt-x': `${tilt.x}deg`, '--tilt-y': `${tilt.y}deg`, '--accent': product.accent } as React.CSSProperties}
    >
      <div className="product-glow" />
      <div className="product-visual">
        <span className="visual-ring" />
        <img src={product.image} alt={product.name} />
        <div className="visual-label"><Leaf size={12} /> artesanal</div>
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>
      <div className="product-copy">
        <div className="product-category">{product.category} <span>·</span> 100% natural</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-actions">
          <button className="add-button" onClick={() => onAdd(product)}>
            <CirclePlus size={17} /> Adicionar
          </button>
          <a className="quick-whatsapp" href={getWhatsAppUrl([{ product, quantity: 1 }], `Olá, Dayane! Vim pelo App da Delicious Temperos e quero pedir:`)} target="_blank" rel="noreferrer" aria-label={`Pedir ${product.name} pelo WhatsApp`}>
            <MessageCircle size={17} />
          </a>
        </div>
      </div>
    </article>
  );
}

function CartDrawer({ items, onClose, onChangeQuantity, onRemove }: { items: CartItem[]; onClose: () => void; onChangeQuantity: (id: string, change: number) => void; onRemove: (id: string) => void }) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <button className="drawer-backdrop" aria-label="Fechar carrinho" onClick={onClose} />
      <aside className="cart-drawer">
        <div className="drawer-header">
          <div>
            <span className="eyebrow">Seu pedido</span>
            <h2>Minha sacola <span>{totalItems}</span></h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Fechar carrinho"><X size={21} /></button>
        </div>
        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon"><ShoppingBag size={27} /></div>
            <h3>Sua sacola está esperando sabor.</h3>
            <p>Adicione seus favoritos e monte seu pedido do jeitinho que você gosta.</p>
            <button className="outline-button" onClick={onClose}>Explorar sabores <ArrowRight size={16} /></button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <div className="cart-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="cart-item-info">
                    <h3>{product.name}</h3>
                    <span>Pedido artesanal</span>
                    <div className="quantity-control">
                      <button onClick={() => onChangeQuantity(product.id, -1)} aria-label={`Diminuir ${product.name}`}><Minus size={14} /></button>
                      <strong>{quantity}</strong>
                      <button onClick={() => onChangeQuantity(product.id, 1)} aria-label={`Aumentar ${product.name}`}><CirclePlus size={15} /></button>
                    </div>
                  </div>
                  <button className="remove-button" onClick={() => onRemove(product.id)} aria-label={`Remover ${product.name}`}><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-note"><PackageCheck size={17} /><span>Você combina sabores e a Dayane confirma tudo pelo WhatsApp.</span></div>
              <a className="checkout-button" href={getWhatsAppUrl(items)} target="_blank" rel="noreferrer" onClick={onClose}>
                Finalizar pelo WhatsApp <ArrowRight size={18} />
              </a>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState<'Todos' | ProductCategory>('Todos');
  const [search, setSearch] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(cartStorageKey);
      return saved ? JSON.parse(saved) as CartItem[] : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [sceneTilt, setSceneTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.toLocaleLowerCase('pt-BR').trim();
    return spiceProducts.filter((product) => {
      const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesSearch = !normalizedSearch || `${product.name} ${product.description}`.toLocaleLowerCase('pt-BR').includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (id: string, change: number) => {
    setCartItems((current) => current.flatMap((item) => item.product.id === id ? (item.quantity + change > 0 ? [{ ...item, quantity: item.quantity + change }] : []) : [item]));
  };

  const removeFromCart = (id: string) => setCartItems((current) => current.filter((item) => item.product.id !== id));

  const installApp = async () => {
    if (!installPrompt) {
      setInstallHelpOpen(true);
      return;
    }
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  return (
    <div className="app-shell">
      <div className="top-strip"><Sparkles size={14} /> Feito à mão em Caranaíba · sabores que contam histórias</div>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Delicious Temperos, início">
          <span className="brand-mark"><Flame size={22} fill="currentColor" /><Leaf className="brand-leaf" size={12} /></span>
          <span><strong>Delicious</strong><em>Temperos</em></span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <a href="#temperos" onClick={() => setMobileMenuOpen(false)}>Temperos</a>
          <a href="#doces" onClick={() => setMobileMenuOpen(false)}>Doces & especiais</a>
          <a href="#nossa-casa" onClick={() => setMobileMenuOpen(false)}>Nossa casa</a>
          <button className="install-link" onClick={installApp}><Download size={15} /> Instalar App</button>
        </nav>
        <div className="header-actions">
          <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span className="cart-label">Pedido</span>{totalItems > 0 && <b>{totalItems}</b>}</button>
          <button className="menu-button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Abrir menu"><Menu size={22} /></button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <div className="hero-kicker"><span /><span>Temperos artesanais · desde 2018</span></div>
            <h1>O segredo do sabor <strong>está aqui.</strong></h1>
            <p>Pequenos lotes, ingredientes de verdade e aquele toque mineiro que transforma uma receita simples em memória afetiva.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#temperos">Explorar sabores <ArrowRight size={18} /></a>
              <a className="text-button" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Falar com a Dayane</a>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>DT</span><span>♥</span><span>MG</span></div><div><div className="stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></div><small>Feito com carinho para sua cozinha</small></div></div>
          </div>
          <div
            className="hero-scene"
            aria-label="Vitrine de temperos artesanais"
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
              const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -7;
              setSceneTilt({ x, y });
            }}
            onPointerLeave={() => setSceneTilt({ x: 0, y: 0 })}
            style={{ '--scene-x': `${sceneTilt.x}deg`, '--scene-y': `${sceneTilt.y}deg` } as React.CSSProperties}
          >
            <div className="scene-orbit orbit-one" /><div className="scene-orbit orbit-two" />
            <span className="floating-spice spice-one" /><span className="floating-spice spice-two" /><span className="floating-spice spice-three" />
            <div className="hero-card-note note-top"><Leaf size={15} /><span>ingredientes<br /><strong>naturais</strong></span></div>
            <div className="hero-card-note note-bottom"><span><strong>feito em MG</strong><br />com afeto</span><MapPin size={15} /></div>
            <div className="countertop" />
            <div className="jar jar-large"><div className="jar-lid" /><div className="jar-content paprika" /><div className="jar-label">páprica<br /><small>defumada</small></div></div>
            <div className="jar jar-small"><div className="jar-lid" /><div className="jar-content herbs" /><div className="jar-label">ervas<br /><small>finas</small></div></div>
            <div className="jar jar-tall"><div className="jar-lid" /><div className="jar-content turmeric" /><div className="jar-label">açafrão<br /><small>puro</small></div></div>
            <div className="bowl"><img src="/images/01-300x300.jpg" alt="Mix de temperos" /></div>
            <span className="leaf-shape leaf-left" /><span className="leaf-shape leaf-right" />
          </div>
        </section>

        <section className="value-bar"><div><Flame size={20} /><span><strong>Pequenos lotes</strong> mais frescos para você</span></div><div><Leaf size={20} /><span><strong>100% natural</strong> sem conservantes</span></div><div><PackageCheck size={20} /><span><strong>Pedido fácil</strong> direto com a Dayane</span></div></section>

        <section className="catalog-section section-wrap" id="temperos">
          <div className="section-heading"><div><span className="eyebrow">A despensa começa aqui</span><h2>Temperos para <em>despertar</em> receitas.</h2></div><p>Escolha sua mistura favorita, adicione ao pedido e deixe o resto com a gente.</p></div>
          <div className="catalog-toolbar">
            <div className="category-tabs">{categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
            <label className="search-field"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar um sabor..." aria-label="Buscar um tempero" />{search && <button onClick={() => setSearch('')} aria-label="Limpar busca"><X size={14} /></button>}</label>
          </div>
          <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div>
          {filteredProducts.length === 0 && <div className="no-results"><Search size={22} /><h3>Nenhum sabor encontrado.</h3><p>Tente outro nome ou escolha uma categoria diferente.</p></div>}
        </section>

        <section className="sweet-section section-wrap" id="doces">
          <div className="sweet-intro"><div><span className="eyebrow">Para adoçar a mesa</span><h2>Doces artesanais & <em>encomendas</em>.</h2><p>Receitas de família para celebrar, presentear ou guardar um pedacinho de Minas no coração.</p></div><a className="outline-button light" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Dayane! Vim pelo App da Delicious Temperos e gostaria de consultar os doces e encomendas.')}`} target="_blank" rel="noreferrer">Consultar encomendas <ArrowRight size={16} /></a></div>
          <div className="sweet-grid">{sweetProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div>
        </section>

        <section className="install-section section-wrap" id="nossa-casa">
          <div className="install-art"><div className="install-glow" /><div className="phone-frame"><div className="phone-screen"><div className="mini-logo"><Flame size={16} fill="currentColor" /> Delicious</div><span>O sabor da casa<br /><strong>na palma da mão</strong></span><div className="mini-bottles"><i /><i /><i /></div></div></div><Sparkles className="install-sparkle" size={20} /></div>
          <div className="install-copy"><span className="eyebrow">Sua despensa, sempre por perto</span><h2>Instale o app e leve a Delicious com você.</h2><p>Tenha acesso rápido aos seus sabores favoritos, mesmo quando estiver sem sinal. Um toque e seu pedido está a caminho.</p><button className="primary-button" onClick={installApp}><Download size={18} /> Instalar App</button><small>Também funciona no iPhone: use “Adicionar à Tela de Início” no menu do navegador.</small></div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#inicio"><span className="brand-mark"><Flame size={22} fill="currentColor" /><Leaf className="brand-leaf" size={12} /></span><span><strong>Delicious</strong><em>Temperos</em></span></a><p>O segredo do sabor está aqui.</p></div><div className="footer-contact"><span className="eyebrow">Onde estamos</span><p><MapPin size={16} /> Caranaíba — Minas Gerais</p><p><Phone size={16} /> {WHATSAPP_DISPLAY}</p></div><div className="footer-contact"><span className="eyebrow">Atendimento direto</span><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Falar com a Dayane</a><span className="natural-seal"><Leaf size={15} /> 100% Natural <i>·</i> Mais sabor na sua cozinha</span></div></div><div className="footer-bottom"><span>Delicious Temperos © {new Date().getFullYear()}</span><span>Feito artesanalmente em Minas Gerais</span></div></footer>

      <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={21} /><span><strong>Falar com a Dayane</strong><small>{WHATSAPP_DISPLAY}</small></span></a>
      {cartOpen && <CartDrawer items={cartItems} onClose={() => setCartOpen(false)} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />}
      {installHelpOpen && <div className="install-modal-backdrop" onClick={() => setInstallHelpOpen(false)}><div className="install-modal" onClick={(event) => event.stopPropagation()}><button className="icon-button" onClick={() => setInstallHelpOpen(false)} aria-label="Fechar instruções"><X size={19} /></button><div className="modal-icon"><Download size={24} /></div><span className="eyebrow">Instalar Delicious</span><h2>Tenha nosso app na tela inicial.</h2><p>No iPhone, toque em <strong>Compartilhar</strong> no navegador e depois em <strong>Adicionar à Tela de Início</strong>. No Android, use o menu do navegador e escolha <strong>Instalar aplicativo</strong>.</p><button className="primary-button" onClick={() => setInstallHelpOpen(false)}>Entendi <ArrowRight size={17} /></button></div></div>}
    </div>
  );
}

export default App;
