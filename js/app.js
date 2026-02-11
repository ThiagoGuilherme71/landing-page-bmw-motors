// ============================================
// BMW Motorrad Landing Page - JavaScript
// Sistema completo de E-commerce
// ============================================

// === CARRINHO DE COMPRAS ===
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('bmwCart')) || [];
        this.init();
    }

    init() {
        this.updateCartUI();
        this.attachEventListeners();
    }

    attachEventListeners() {
        // Adicionar ao carrinho
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productData = {
                    id: btn.dataset.productId,
                    name: btn.dataset.productName,
                    price: parseFloat(btn.dataset.productPrice),
                    image: btn.dataset.productImage,
                    quantity: 1
                };
                this.addItem(productData);
            });
        });

        // Abrir/Fechar carrinho
        document.getElementById('btnCart').addEventListener('click', () => this.toggleCart());
        document.getElementById('cartClose').addEventListener('click', () => this.closeCart());
        
        // Checkout
        document.getElementById('btnCheckout').addEventListener('click', () => this.checkout());
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
            showToast('Quantidade atualizada no carrinho!', 'success');
        } else {
            this.items.push(product);
            showToast(`${product.name} adicionado ao carrinho!`, 'success');
        }
        
        this.saveCart();
        this.updateCartUI();
        this.animateCartButton();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
        showToast('Item removido do carrinho', 'info');
    }

    updateQuantity(productId, newQuantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    saveCart() {
        localStorage.setItem('bmwCart', JSON.stringify(this.items));
    }

    updateCartUI() {
        // Atualizar contador
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

        // Atualizar lista de itens
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <path d="M20 70C22.7614 70 25 67.7614 25 65C25 62.2386 22.7614 60 20 60C17.2386 60 15 62.2386 15 65C15 67.7614 17.2386 70 20 70Z" stroke="#ccc" stroke-width="3"/>
                        <path d="M55 70C57.7614 70 60 67.7614 60 65C60 62.2386 57.7614 60 55 60C52.2386 60 50 62.2386 50 65C50 67.7614 52.2386 70 55 70Z" stroke="#ccc" stroke-width="3"/>
                        <path d="M5 10H15L20 40H60L70 20H20" stroke="#ccc" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                    <p>Seu carrinho está vazio</p>
                </div>
            `;
            cartTotal.textContent = 'R$ 0,00';
        } else {
            cartItemsContainer.innerHTML = this.items.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <span class="qty-display">${item.quantity}</span>
                            <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn-remove-item" onclick="cart.removeItem('${item.id}')" aria-label="Remover item">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');

            const total = this.getTotal();
            cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
        }
    }

    toggleCart() {
        const modal = document.getElementById('cartModal');
        modal.classList.toggle('active');
        document.body.classList.toggle('modal-open');
    }

    closeCart() {
        const modal = document.getElementById('cartModal');
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    }

    animateCartButton() {
        const btn = document.getElementById('btnCart');
        btn.classList.add('bounce');
        setTimeout(() => btn.classList.remove('bounce'), 600);
    }

    checkout() {
        if (this.items.length === 0) {
            showToast('Seu carrinho está vazio!', 'warning');
            return;
        }

        // Simulação de checkout
        showToast('Processando pedido...', 'info');
        setTimeout(() => {
            showToast(`Pedido confirmado! Total: R$ ${this.getTotal().toFixed(2)}`, 'success');
            this.items = [];
            this.saveCart();
            this.updateCartUI();
            this.closeCart();
        }, 2000);
    }
}

// === MODAL DE DETALHES DO PRODUTO ===
const productDetails = {
    jaqueta: {
        name: 'BMW Riding Jacket',
        price: 'R$ 1.899,00',
        rating: 5,
        reviews: 127,
        description: 'Jaqueta de motociclista BMW fabricada com materiais de alta qualidade, oferecendo máxima proteção e conforto. Ideal para longas viagens e uso diário.',
        features: [
            'Proteções CE certificadas em ombros, cotovelos e costas',
            'Membrana impermeável e respirável',
            'Forro térmico removível',
            'Ventilação ajustável',
            'Ajustes em punhos e cintura',
            'Bolsos externos e internos'
        ],
        specs: {
            'Material': 'Poliéster e Couro',
            'Proteção': 'CE Nível 2',
            'Tamanhos': 'P, M, G, GG, XGG',
            'Cores': 'Preto, Azul, Vermelho',
            'Garantia': '2 anos'
        },
        images: ['imagens/jaqueta2.png', 'imagens/jaqueta.png']
    },
    capacete: {
        name: 'Arai 777 Helmet',
        price: 'R$ 3.499,00',
        rating: 5,
        reviews: 256,
        description: 'Capacete integral premium da Arai, reconhecido mundialmente pela sua segurança superior e conforto incomparável. Tecnologia de ponta para pilotos exigentes.',
        features: [
            'Calota em fibra composta ultra-resistente',
            'Sistema de ventilação avançado com 7 entradas',
            'Viseira anti-risco com sistema de abertura rápida',
            'Forro interno removível e lavável',
            'Sistema de retenção DD (Double-D)',
            'Preparado para sistema de comunicação'
        ],
        specs: {
            'Material': 'Fibra de Vidro e Carbono',
            'Certificação': 'ECE 22.06',
            'Peso': '1.450g (±50g)',
            'Tamanhos': '54 a 64',
            'Cores': 'Preto Fosco, Branco, BMW Racing',
            'Garantia': '5 anos'
        },
        images: ['imagens/capacete2.png', 'imagens/capacete.png']
    },
    pneus: {
        name: 'Gopan Tyres for GS',
        price: 'R$ 1.299,00',
        rating: 4,
        reviews: 89,
        description: 'Par de pneus especialmente desenvolvidos para BMW GS. Excelente performance em asfalto e off-road, com durabilidade excepcional.',
        features: [
            'Composto especial para on/off road',
            'Drenagem de água otimizada',
            'Resistência a perfurações',
            'Aderência superior em terrenos variados',
            'Baixo nível de ruído',
            'Longa durabilidade'
        ],
        specs: {
            'Medidas': '120/70 R19 e 170/60 R17',
            'Tipo': 'Misto (On/Off Road)',
            'Índice de Carga': '60W',
            'Pressão Recomendada': '2.5 bar (dianteiro) / 2.9 bar (traseiro)',
            'Vida Útil': 'Até 15.000 km',
            'Garantia': '1 ano'
        },
        images: ['imagens/pneus.png']
    }
};

function openProductModal(productKey) {
    const product = productDetails[productKey];
    if (!product) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('productModalBody');

    const starsHTML = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);

    modalBody.innerHTML = `
        <div class="product-modal-grid">
            <div class="product-modal-images">
                <div class="main-image">
                    <img src="${product.images[0]}" alt="${product.name}" id="mainProductImage">
                </div>
                ${product.images.length > 1 ? `
                    <div class="thumbnail-images">
                        ${product.images.map((img, index) => `
                            <img src="${img}" alt="${product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                                 onclick="changeMainImage('${img}', event)">
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            <div class="product-modal-info">
                <h2>${product.name}</h2>
                <div class="product-modal-rating">
                    <span class="stars">${starsHTML}</span>
                    <span class="reviews">(${product.reviews} avaliações)</span>
                </div>
                <p class="product-modal-price">${product.price}</p>
                <p class="product-modal-description">${product.description}</p>
                
                <div class="product-features">
                    <h3>Características</h3>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>

                <div class="product-specs">
                    <h3>Especificações Técnicas</h3>
                    <table>
                        ${Object.entries(product.specs).map(([key, value]) => `
                            <tr>
                                <td><strong>${key}:</strong></td>
                                <td>${value}</td>
                            </tr>
                        `).join('')}
                    </table>
                </div>

                <div class="product-modal-actions">
                    <button class="btn-add-to-cart-modal" onclick="addToCartFromModal('${productKey}')">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M6 16C6.55228 16 7 15.5523 7 15C7 14.4477 6.55228 14 6 14C5.44772 14 5 14.4477 5 15C5 15.5523 5.44772 16 6 16Z" stroke="currentColor" stroke-width="2"/>
                            <path d="M14 16C14.5523 16 15 15.5523 15 15C15 14.4477 14.5523 14 14 14C13.4477 14 13 14.4477 13 15C13 15.5523 13.4477 16 14 16Z" stroke="currentColor" stroke-width="2"/>
                            <path d="M1 1H3L3.4 3M5 11H14L17 3H3.4M5 11L3.4 3M5 11L3 14H15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function changeMainImage(imageSrc, event) {
    document.getElementById('mainProductImage').src = imageSrc;
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    event.target.classList.add('active');
}

function addToCartFromModal(productKey) {
    const productMap = {
        'jaqueta': { id: '1', name: 'BMW Riding Jacket', price: 1899, image: 'imagens/jaqueta2.png' },
        'capacete': { id: '2', name: 'Arai 777 Helmet', price: 3499, image: 'imagens/capacete2.png' },
        'pneus': { id: '3', name: 'Gopan Tyres for GS', price: 1299, image: 'imagens/pneus.png' }
    };

    const product = productMap[productKey];
    if (product) {
        cart.addItem({ ...product, quantity: 1 });
        closeProductModal();
    }
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

// === MODAL DE AGENDAMENTO ===
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    
    // Definir data mínima como hoje
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingDate').setAttribute('min', today);
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

// === MODAL DE NOTÍCIAS ===
const newsArticles = {
    news1: {
        title: 'BMW M 1000 RR Debuts as a Track-Focused Road Legal Motorcycle',
        category: 'Lançamento',
        date: '15 Jan 2026',
        readTime: '5 min read',
        image: 'imagens/moto1.jpeg',
        excerpt: 'A nova superbike da BMW combina tecnologia de MotoGP com homologação para ruas, oferecendo performance incomparável.',
        content: `
            <p>A BMW Motorrad apresenta a revolucionária M 1000 RR, uma superbike que redefine os padrões de performance e tecnologia no segmento de motos esportivas. Desenvolvida com base na experiência adquirida nas pistas da MotoGP, esta máquina extraordinária oferece aos pilotos uma experiência única que combina pura adrenalina com segurança de ponta.</p>

            <h3>Tecnologia de Ponta</h3>
            <p>Equipada com um motor de 4 cilindros em linha de 999cc, a M 1000 RR produz impressionantes 212 cv a 14.500 rpm e 113 Nm de torque. O conjunto propulsor foi completamente otimizado para oferecer resposta imediata e potência linear em toda a faixa de rotação.</p>

            <h3>Principais Características</h3>
            <ul>
                <li>Motor de 999cc com 212 cv de potência máxima</li>
                <li>Pacote M completo com componentes de fibra de carbono</li>
                <li>Sistema de controle de tração com 9 níveis de intervenção</li>
                <li>ABS Pro com modo de curva para máxima segurança</li>
                <li>Suspensão eletrônica totalmente ajustável</li>
                <li>Winglets aerodinâmicas inspiradas na MotoGP</li>
                <li>Painel TFT de 6.5 polegadas com conectividade total</li>
                <li>Peso total de apenas 192 kg (sem combustível)</li>
            </ul>

            <h3>Design Agressivo e Funcional</h3>
            <p>O design da M 1000 RR não é apenas visualmente impressionante, mas também altamente funcional. As winglets aerodinâmicas geram downforce de 16,5 kg a 300 km/h, proporcionando estabilidade excepcional em altas velocidades. A carenagem foi desenvolvida em túnel de vento para minimizar o arrasto e maximizar a eficiência aerodinâmica.</p>

            <h3>Eletrônica Avançada</h3>
            <p>A moto conta com um conjunto completo de auxílios eletrônicos que incluem: controle de largada, controle de wheelie, shift assistant pro (câmbio rápido bidirecional), modos de pilotagem personalizáveis e sistema de freios ABS Pro com modo de pista. Tudo isso pode ser configurado através do painel TFT colorido de última geração.</p>

            <p>A BMW M 1000 RR representa o ápice da engenharia alemã aplicada às duas rodas, oferecendo uma experiência de pilotagem que poucos veículos no mundo podem igualar. Seja nas pistas ou nas estradas, esta superbike estabelece novos padrões de excelência.</p>
        `
    },
    news2: {
        title: 'BMW R 1250 GS Adventure BS-6 Launching Soon',
        category: 'Adventure',
        date: '10 Jan 2026',
        readTime: '4 min read',
        image: 'imagens/moto2.jpeg',
        excerpt: 'A lendária GS chega com novas tecnologias e melhorias para conquistar qualquer terreno.',
        content: `
            <p>A icônica BMW R 1250 GS Adventure está prestes a chegar ao mercado com atualizações significativas que a tornam ainda mais capaz e versátil. Esta é a moto definitiva para quem busca aventura sem limites, seja em estradas pavimentadas ou nos terrenos mais desafiadores do planeta.</p>

            <h3>O Espírito da Aventura</h3>
            <p>Por décadas, a série GS tem sido sinônimo de liberdade e exploração. A nova R 1250 GS Adventure leva esse legado ainda mais longe, oferecendo capacidades off-road excepcionais sem comprometer o conforto e a performance em estradas pavimentadas.</p>

            <h3>Motor Boxer Revolucionário</h3>
            <p>O coração da R 1250 GS Adventure é seu motor boxer de 1254cc com tecnologia ShiftCam, que entrega 136 cv de potência e impressionantes 143 Nm de torque desde apenas 6.250 rpm. Esta é a combinação perfeita de força e eficiência para longas viagens.</p>

            <h3>Tecnologia de Última Geração</h3>
            <ul>
                <li>Motor Boxer de 1254cc com tecnologia ShiftCam variável</li>
                <li>Suspensão eletrônica ESA (Electronic Suspension Adjustment)</li>
                <li>Modos de pilotagem: Rain, Road, Dynamic e Enduro Pro</li>
                <li>Controle de tração ASC ajustável para off-road</li>
                <li>ABS Pro desativável para a roda traseira no modo off-road</li>
                <li>Tanque de combustível com capacidade de 30 litros</li>
                <li>Painel TFT de 6.5" com BMW Motorrad Connected</li>
                <li>Iluminação Full LED adaptativa</li>
            </ul>

            <h3>Preparada para Qualquer Desafio</h3>
            <p>Com 230mm de curso de suspensão, proteção robusta e capacidade de carga de até 50kg, a R 1250 GS Adventure está pronta para as jornadas mais longas e exigentes. O tanque de 30 litros proporciona autonomia de mais de 450 km, permitindo explorar regiões remotas com total confiança.</p>

            <h3>Conforto Premium</h3>
            <p>Para viagens longas, a GS Adventure oferece assento ergonômico ajustável em altura, guidão regulável, proteção contra vento superior, aquecimento de punhos e banco como opção, além de preparação para diversos acessórios como malas laterais e top case.</p>

            <p>A BMW R 1250 GS Adventure não é apenas uma motocicleta, é um passaporte para a aventura. Seja atravessando desertos, cruzando montanhas ou percorrendo continentes, ela está pronta para qualquer desafio que você propor.</p>
        `
    },
    news3: {
        title: 'BMW G 310 R: Perfect for Urban Riders',
        category: 'Roadster',
        date: '5 Jan 2026',
        readTime: '3 min read',
        image: 'imagens/moto3.jpeg',
        excerpt: 'Ágil, econômica e com DNA BMW. A roadster perfeita para a cidade.',
        content: `
            <p>A BMW G 310 R representa a entrada perfeita no universo BMW Motorrad. Desenvolvida especialmente para pilotos urbanos que buscam agilidade, economia e o prestígio de uma marca premium, esta roadster compacta oferece uma experiência de pilotagem única em seu segmento.</p>

            <h3>Design Urbano e Arrojado</h3>
            <p>Com suas linhas modernas e agressivas, a G 310 R chama atenção por onde passa. O design compacto e leve (apenas 158,5 kg) torna a moto extremamente ágil no trânsito urbano, enquanto a ergonomia esportiva proporciona uma posição de pilotagem dinâmica e confortável.</p>

            <h3>Motor Eficiente e Ágil</h3>
            <p>O motor monocilíndrico de 313cc refrigerado a líquido produz 34 cv de potência, mais que suficiente para diversão urbana e viagens curtas. Com injeção eletrônica e gerenciamento inteligente, a G 310 R oferece excelente economia de combustível sem comprometer a performance.</p>

            <h3>Equipamento Completo</h3>
            <ul>
                <li>Motor de 313cc com 34 cv de potência</li>
                <li>ABS de duas vias para máxima segurança</li>
                <li>Suspensão invertida na dianteira</li>
                <li>Freios a disco nas duas rodas</li>
                <li>Painel digital LCD completo</li>
                <li>Iluminação Full LED</li>
                <li>Peso de apenas 158,5 kg</li>
                <li>Consumo médio de 30 km/l</li>
            </ul>

            <h3>Perfeita para Iniciantes</h3>
            <p>A altura do banco de apenas 785mm e o peso reduzido tornam a G 310 R ideal para pilotos de todas as estaturas e níveis de experiência. O comportamento previsível e a resposta suave do acelerador inspiram confiança desde a primeira pilotada.</p>

            <h3>Tecnologia BMW</h3>
            <p>Mesmo sendo a menor da família, a G 310 R não abre mão da tecnologia BMW. O ABS de última geração, a iluminação LED e o painel digital oferecem funcionalidades encontradas apenas em motos de maior cilindrada.</p>

            <h3>Custo-Benefício Imbatível</h3>
            <p>Com manutenção econômica, baixo consumo de combustível e seguro acessível, a G 310 R é a escolha inteligente para quem deseja entrar no mundo BMW Motorrad sem comprometer o orçamento. A qualidade de construção alemã garante durabilidade e baixa depreciação.</p>

            <p>A BMW G 310 R prova que não é preciso uma moto grande para ter uma grande experiência de pilotagem. É a companheira perfeita para o dia a dia urbano, oferecendo tudo o que você precisa com o selo de qualidade BMW.</p>
        `
    }
};

function openNewsModal(newsKey) {
    const article = newsArticles[newsKey];
    if (!article) return;

    const modal = document.getElementById('newsModal');
    const modalBody = document.getElementById('newsModalBody');

    modalBody.innerHTML = `
        <div class="news-modal-header">
            <img src="${article.image}" alt="${article.title}">
            <div class="news-modal-category">${article.category}</div>
        </div>
        <div class="news-modal-info">
            <div class="news-modal-meta">
                <span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M14 2H12V1H11V2H5V1H4V2H2C1.44772 2 1 2.44772 1 3V14C1 14.5523 1.44772 15 2 15H14C14.5523 15 15 14.5523 15 14V3C15 2.44772 14.5523 2 14 2Z" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M1 6H15" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                    ${article.date}
                </span>
                <span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M8 4V8L11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    ${article.readTime}
                </span>
            </div>
            <h1 class="news-modal-title">${article.title}</h1>
            <p class="news-modal-excerpt">${article.excerpt}</p>
            <div class="news-modal-content-text">
                ${article.content}
            </div>
        </div>
        <div class="news-modal-footer">
            <div class="news-modal-share">
                <span>Compartilhar:</span>
                <div class="share-buttons">
                    <button class="share-btn" onclick="shareArticle('facebook')" aria-label="Compartilhar no Facebook">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                    </button>
                    <button class="share-btn" onclick="shareArticle('twitter')" aria-label="Compartilhar no Twitter">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                    </button>
                    <button class="share-btn" onclick="shareArticle('whatsapp')" aria-label="Compartilhar no WhatsApp">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeNewsModal() {
    const modal = document.getElementById('newsModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function shareArticle(platform) {
    const url = window.location.href;
    const title = document.querySelector('.news-modal-title').textContent;
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
        showToast('Abrindo para compartilhar...', 'info');
    }
}

// === SISTEMA DE NOTIFICAÇÕES TOAST ===
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16.5 6L7.5 15L3.5 11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        error: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        warning: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 6V11M10 14H10.01M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        info: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="2"/><path d="M10 10V14M10 7H10.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    };

    toast.innerHTML = `
        ${icons[type]}
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Animar entrada
    setTimeout(() => toast.classList.add('show'), 10);

    // Remover após 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// === FORMULÁRIO DE AGENDAMENTO ===
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(bookingForm);
        const data = Object.fromEntries(formData);

        // Validação
        if (!data.name || !data.email || !data.phone || !data.date || !data.model) {
            showToast('Por favor, preencha todos os campos obrigatórios', 'warning');
            return;
        }

        if (!data.terms) {
            showToast('Você precisa aceitar os termos e condições', 'warning');
            return;
        }

        // Simular envio
        showToast('Processando agendamento...', 'info');
        
        setTimeout(() => {
            showToast('Agendamento confirmado! Em breve entraremos em contato.', 'success');
            bookingForm.reset();
            closeBookingModal();
        }, 2000);
    });
});

// === FORMULÁRIO DE NEWSLETTER ===
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;

            if (!email || !email.includes('@')) {
                showToast('Por favor, insira um e-mail válido', 'warning');
                return;
            }

            showToast('Inscrevendo...', 'info');
            
            setTimeout(() => {
                showToast('Inscrição realizada com sucesso!', 'success');
                emailInput.value = '';
            }, 1500);
        });
    }
});

// === INICIALIZAÇÃO ===
let cart;

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar carrinho
    cart = new ShoppingCart();

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const menuWrapper = document.getElementById('menuWrapper');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        menuWrapper.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    mobileMenuOverlay.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        menuWrapper.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu if open
                    mobileMenuToggle.classList.remove('active');
                    menuWrapper.classList.remove('active');
                    mobileMenuOverlay.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            }
        });
    });

    // Navbar Scroll Effect
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all product cards and news cards
    document.querySelectorAll('.product-card, .news-card, .section-header').forEach(el => {
        observer.observe(el);
    });

    // Parallax effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        if (heroSection && scrolled < window.innerHeight) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Product Modal Event Listeners
    document.querySelectorAll('.btn-quick-view').forEach(btn => {
        btn.addEventListener('click', () => {
            const productKey = btn.dataset.product;
            openProductModal(productKey);
        });
    });

    document.getElementById('productModalClose').addEventListener('click', closeProductModal);

    // Click fora do modal fecha
    document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target.id === 'productModal') {
            closeProductModal();
        }
    });

    document.getElementById('cartModal').addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') {
            cart.closeCart();
        }
    });

    document.getElementById('bookingModal').addEventListener('click', (e) => {
        if (e.target.id === 'bookingModal') {
            closeBookingModal();
        }
    });

    // Booking Modal Event Listeners
    document.getElementById('btnBookNow').addEventListener('click', (e) => {
        e.preventDefault();
        openBookingModal();
    });

    document.getElementById('btnTestRide').addEventListener('click', (e) => {
        e.preventDefault();
        openBookingModal();
    });

    document.getElementById('bookingModalClose').addEventListener('click', closeBookingModal);

    // News Modal Event Listeners
    document.getElementById('newsModalClose').addEventListener('click', closeNewsModal);

    document.getElementById('newsModal').addEventListener('click', (e) => {
        if (e.target.id === 'newsModal') {
            closeNewsModal();
        }
    });

    // ESC key para fechar modais
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeBookingModal();
            closeNewsModal();
            cart.closeCart();
        }
    });

    console.log('🏍️ BMW Motorrad Landing Page - Sistema carregado com sucesso!');
});
