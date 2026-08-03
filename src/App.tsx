import { useState } from 'react';

// TypeScript Tip Tanımlamaları
interface MenuItem {
  id: number;
  category: string;
  name: string;
  price: number;
  desc: string;
}

interface CartItem extends MenuItem {
  count: number;
}

const menuData: MenuItem[] = [
  // KRUVASANLAR
  { id: 1, category: 'Kruvasan', name: 'Kruvaziyer (Klasik Sade)', price: 140, desc: '72 saat dinlendirilmiş hamur, Fransız tereyağı.' },
  { id: 2, category: 'Kruvasan', name: 'Pralin & Fıstık Dolgulu', price: 210, desc: 'Ev yapımı antep fıstığı kreması, bitter çikolata.' },
  { id: 3, category: 'Kruvasan', name: 'Tuzlu Karamel & Cevizli', price: 195, desc: 'Deniz tuzuyla dengelenmiş karamel dolgusu, kıtır ceviz.' },
  { id: 4, category: 'Kruvasan', name: 'Füme Kaburga Kruvasan', price: 260, desc: 'Füme kaburga dilimleri, eski kaşar, maskolin yeşillikleri, hardal sos.' },
  { id: 5, category: 'Kruvasan', name: 'Caprese Kruvasan', price: 230, desc: 'Manda mozzarella, taze domates dilimleri, fesleğen pesto sos.' },

  // KAHVELER
  { id: 6, category: 'Kahve', name: 'Espresso Single / Double', price: 90, desc: 'Yoğun ve gövdeli klasik çekim.' },
  { id: 7, category: 'Kahve', name: 'Flat White', price: 110, desc: 'Çift shot espresso, mikro dokulu süt.' },
  { id: 8, category: 'Kahve', name: 'Cold Brew', price: 125, desc: '16 saat soğuk demlenmiş özel harman.' },
  { id: 9, category: 'Kahve', name: 'Cortado', price: 105, desc: 'Eşit oranda espresso ve ılık süt.' },
  { id: 10, category: 'Kahve', name: 'Espresso Tonic', price: 135, desc: 'Buz, tonik, taze limon dilimi, çift shot espresso.' },
  { id: 11, category: 'Kahve', name: 'V60 Pour Over', price: 140, desc: 'Günün seçilmiş tek kökenli (Single Origin) çekirdeği.' },

  // İÇECEKLER & BİTKİ ÇAYLARI
  { id: 12, category: 'İçecekler', name: 'Matcha Latte', price: 150, desc: 'Seremoniyel kalite matcha, buharlanmış yulaf sütü.' },
  { id: 13, category: 'İçecekler', name: 'Chai Tea Latte', price: 130, desc: 'Özel baharat harmanı, buharlanmış süt.' },
  { id: 14, category: 'İçecekler', name: 'Demme Kış Çayı', price: 115, desc: 'Ihlamur, zencefil, çubuk tarçın, karanfil ve elma.' },
  { id: 15, category: 'İçecekler', name: 'Ev Yapımı Limonata', price: 100, desc: 'Taze sıkılmış limon, nane yaprakları, az esmer şeker.' },

  // TATLILAR
  { id: 16, category: 'Tatlı', name: 'San Sebastian Cheesecake', price: 185, desc: 'İçi akışkan, karamelize yanık doku.' },
  { id: 17, category: 'Tatlı', name: 'Belçika Çikolatalı Brownie', price: 165, desc: 'İçi nemli, sıcak servis edilen bitter çikolatalı ve cevizli.' },
  { id: 18, category: 'Tatlı', name: 'Orman Meyveli Tart', price: 175, desc: 'Çıtır kurabiye tabanı, vanilyalı pastacı kreması, taze böğürtlen.' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Kruvasan');
  const [orderMode, setOrderMode] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  // Ödeme ve Form State'leri
  const [tableNo, setTableNo] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('creditCard');
  const [cardName, setCardName] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvc, setCardCvc] = useState<string>('');
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  const categories = ['Kruvasan', 'Kahve', 'İçecekler', 'Tatlı'];
  const filteredMenu = menuData.filter(item => item.category === activeTab);

  const addToCart = (product: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, count: item.count + 1 } : item);
      }
      return [...prev, { ...product, count: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) return { ...item, count: item.count - 1 };
      return item;
    }).filter(item => item.count > 0));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.count), 0);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 16);
    const formatted = val.match(/.{1,4}/g)?.join(' ') || '';
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) {
      setCardExpiry(`${val.substring(0, 2)}/${val.substring(2, 4)}`);
    } else {
      setCardExpiry(val);
    }
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableNo || !cardNumber || !cardExpiry || !cardCvc || !cardName) return;
    
    setPaymentSuccess(true);
    setTimeout(() => {
      setCart([]);
      setIsModalOpen(false);
      setPaymentSuccess(false);
      setTableNo('');
      setCardName('');
      setCardNumber('');
      setCardExpiry('');
      setCardCvc('');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#2C2C2C] font-['Plus_Jakarta_Sans'] selection:bg-[#D4AF37]/20 relative">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-5 border-b border-[#E5E5E5]/60 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <h1 className="text-3xl md:text-4xl font-['Great_Vibes'] text-[#D4AF37] font-normal tracking-[0.05em]">
          F e y y e y
        </h1>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setOrderMode(!orderMode)}
            className={`px-4 py-2 text-[11px] uppercase tracking-widest border transition-all ${
              orderMode 
                ? 'border-gray-800 bg-gray-800 text-white' 
                : 'border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white'
            }`}
          >
            {orderMode ? 'İnceleme Moduna Dön' : 'Masadayım / Sipariş Ver'}
          </button>

          {orderMode && cart.length > 0 && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#D4AF37] text-white px-4 py-2 text-[11px] uppercase tracking-widest hover:bg-[#B8962E] transition flex items-center space-x-2 shadow-md"
            >
              <span>Hesap Öde</span>
              <span className="bg-white text-[#D4AF37] font-bold px-2 py-0.5 rounded-full text-[10px]">
                {cart.reduce((a, b) => a + b.count, 0)}
              </span>
            </button>
          )}
        </div>
      </nav>

      {/* HERO BÖLÜMÜ */}
      <section 
        id="hero" 
        className="relative text-center py-36 px-4 bg-cover bg-center border-b border-[#F0F0F0] flex items-center justify-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.5em] text-[#D4AF37] font-bold block mb-3">
            Artisan Bakery & Coffee
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-wider uppercase text-[#1A1A1A] mb-4">
            Zarafet ve Lezzetin Buluşması
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed font-light mb-8 tracking-wide">
            Minimalist atmosferimiz, taze fırınlanmış imza kruvasanlarımız ve özel çekim kahvelerimizle Feyyey deneyimine davetlisiniz.
          </p>
          <a href="#menu" className="inline-block border border-[#D4AF37] bg-white/80 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white px-10 py-3.5 text-[11px] tracking-[0.25em] uppercase transition-all duration-300 shadow-sm">
            Menüyü Keşfet
          </a>
        </div>
      </section>

      {/* MENÜ BÖLÜMÜ */}
      <section id="menu" className="max-w-5xl mx-auto py-20 px-4">
        <h3 className="text-2xl font-light text-center mb-2 tracking-[0.2em] uppercase text-[#1A1A1A]">
          Menümüz
        </h3>
        
        <p className="text-center text-xs text-gray-400 font-light mb-10 tracking-widest">
          {orderMode ? '— SİPARİŞ MODU AKTİF (Masanıza ekleyebilirsiniz) —' : '— DİJİTAL MENÜ —'}
        </p>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 text-[11px] uppercase tracking-[0.2em] transition-all border ${
                activeTab === cat 
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-white shadow-sm' 
                  : 'border-transparent text-gray-400 hover:text-[#D4AF37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredMenu.map((item) => (
            <div key={item.id} className="p-6 bg-white border border-[#F5F5F5] flex justify-between flex-col transition-all hover:border-[#D4AF37]/30 shadow-sm">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="font-medium text-base text-[#1A1A1A]">{item.name}</h4>
                  <span className="text-sm text-[#D4AF37] font-semibold">{item.price} TL</span>
                </div>
                <p className="text-xs text-gray-400 font-light mb-4 leading-relaxed">{item.desc}</p>
              </div>

              {orderMode && (
                <button
                  onClick={() => addToCart(item)}
                  className="w-full border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white py-2 text-[10px] uppercase tracking-widest transition mt-2"
                >
                  + Masaya Ekle
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ÖDEME POPUP MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg p-8 relative shadow-2xl border border-[#D4AF37]/30 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl font-bold"
            >
              ×
            </button>

            {paymentSuccess ? (
              <div className="text-center py-12">
                <span className="text-5xl mb-4 block">💳</span>
                <h4 className="text-3xl font-['Great_Vibes'] text-[#D4AF37] mb-2">Ödeme Başarılı!</h4>
                <p className="text-xs text-gray-500 mb-2">Masa {tableNo} için {totalPrice} TL tutarındaki ödemeniz alındı.</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Siparişiniz Barista & Mutfak ekibine aktarıldı.</p>
              </div>
            ) : (
              <div>
                <h4 className="text-xl font-light uppercase tracking-widest text-[#1A1A1A] mb-4 text-center">
                  Masa Hesabı & Ödeme
                </h4>

                <div className="bg-[#FAFAFA] p-4 border border-gray-100 mb-6">
                  <h5 className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 font-semibold">Sipariş Özeti</h5>
                  <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-xs border-b border-gray-200/50 pb-2">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-gray-400">{item.price} TL x {item.count}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button onClick={() => removeFromCart(item.id)} className="px-2 py-0.5 bg-gray-200 text-gray-700 font-bold text-xs">-</button>
                          <span>{item.count}</span>
                          <button onClick={() => addToCart(item)} className="px-2 py-0.5 bg-gray-200 text-gray-700 font-bold text-xs">+</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-sm font-semibold border-t border-gray-200 pt-3 mt-3">
                    <span>Toplam Ödenecek Tutar:</span>
                    <span className="text-[#D4AF37] text-base">{totalPrice} TL</span>
                  </div>
                </div>

                <form onSubmit={handlePayment} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-semibold">Masa Numarası</label>
                    <input 
                      type="number" 
                      required 
                      placeholder="Örn: 4"
                      value={tableNo}
                      onChange={(e) => setTableNo(e.target.value)}
                      className="w-full border border-gray-300 p-2 text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-semibold">Ödeme Tipi</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('creditCard')}
                        className={`py-2 text-xs border text-center transition ${paymentMethod === 'creditCard' ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-semibold' : 'border-gray-200 text-gray-500'}`}
                      >
                        Kredi / Banka Kartı
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('foodCard')}
                        className={`py-2 text-xs border text-center transition ${paymentMethod === 'foodCard' ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-semibold' : 'border-gray-200 text-gray-500'}`}
                      >
                        Yemek Kartı
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-semibold">Kart Üzerindeki İsim</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Ad Soyad"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full border border-gray-300 p-2 text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-semibold">Kart Numarası</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full border border-gray-300 p-2 text-xs focus:outline-none focus:border-[#D4AF37] tracking-widest"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-semibold">Son Kullanma (AA/YY)</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        className="w-full border border-gray-300 p-2 text-xs focus:outline-none focus:border-[#D4AF37] text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-semibold">CVC Güvenlik Kodu</label>
                      <input 
                        type="password" 
                        required 
                        maxLength={3}
                        placeholder="***"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                        className="w-full border border-gray-300 p-2 text-xs focus:outline-none focus:border-[#D4AF37] text-center"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#D4AF37] text-white py-3.5 text-xs uppercase tracking-widest hover:bg-[#B8962E] transition font-semibold shadow-md mt-4"
                  >
                    {totalPrice} TL Ödemeyi Onayla
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-white py-12 text-center text-xs text-gray-400 border-t">
        <p className="font-['Great_Vibes'] text-4xl text-[#D4AF37] mb-2">F e y y e y</p>
        <p className="text-[9px] tracking-[0.3em] uppercase">© 2026 Feyyey Cafe. Tüm hakları saklıdır.</p>
      </footer>

    </div>
  );
}
