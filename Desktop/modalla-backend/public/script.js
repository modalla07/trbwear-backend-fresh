document.addEventListener('DOMContentLoaded', function() {
    // Mobil Menü Toggle
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeMobileNav = document.querySelector('.close-mobile-nav');
    
    if (hamburgerMenu && mobileNav) {
        hamburgerMenu.addEventListener('click', function() {
            mobileNav.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeMobileNav && mobileNav) {
        closeMobileNav.addEventListener('click', function() {
            mobileNav.classList.remove('show');
            document.body.style.overflow = '';
        });
    }

    // Mobil Sepet Toggle
    const mobileCart = document.querySelector('.mobile-cart');
    if (mobileCart) {
        mobileCart.addEventListener('click', toggleCart);
    }

    // Slider Fonksiyonları
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentSlide = 0;
    const slideCount = slides.length;

    // Slider'ı başlat
    function showSlide(index) {
        // Döngüyü sağlamak için index ayarlaması
        if (index >= slideCount) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slideCount - 1;
        } else {
            currentSlide = index;
        }

        // Tüm slaytları ve noktaları gizle
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Aktif slaytı ve noktayı göster
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    // Sonraki slayt
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Önceki slayt
    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Olay dinleyicileri
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Noktalara tıklama
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    // Otomatik slayt geçişi
    let slideInterval = setInterval(nextSlide, 5000);

    // Slider üzerine gelince otomatik geçişi durdur
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slider.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // Dokunmatik cihazlar için touch event'leri
        let touchStartX = 0;
        let touchEndX = 0;
        
        slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            clearInterval(slideInterval);
        }, {passive: true});
        
        slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            slideInterval = setInterval(nextSlide, 5000);
        }, {passive: true});
        
        function handleSwipe() {
            if (touchEndX < touchStartX - 50) {
                nextSlide(); // Sola kaydırma
            }
            if (touchEndX > touchStartX + 50) {
                prevSlide(); // Sağa kaydırma
            }
        }
    }

    // İlk slaytı göster
    showSlide(0);

    // Ürün Tabları
    const tabButtons = document.querySelectorAll('.tab-btn');
    const productGrid = document.querySelector('.product-grid');

    // Örnek ürün verileri
    const products = [
        {
            id: 1,
            title: 'Erkek Slim Fit Gömlek',
            price: 199.99,
            oldPrice: 249.99,
            image: 'img/product1.jpg',
            category: 'men',
            badge: 'YENİ'
        },
        {
            id: 2,
            title: 'Kadın Düz Pantolon',
            price: 159.99,
            oldPrice: 199.99,
            image: 'img/product2.jpg',
            category: 'women',
            badge: 'İNDİRİM'
        },
        {
            id: 3,
            title: 'Çocuk Tişört',
            price: 79.99,
            image: 'img/product3.jpg',
            category: 'kids'
        },
        {
            id: 4,
            title: 'Erkek Sneaker Ayakkabı',
            price: 299.99,
            image: 'img/product4.jpg',
            category: 'men'
        },
        {
            id: 5,
            title: 'Kadın Elbise',
            price: 229.99,
            oldPrice: 279.99,
            image: 'img/product5.jpg',
            category: 'women',
            badge: 'İNDİRİM'
        },
        {
            id: 6,
            title: 'Çocuk Sweatshirt',
            price: 129.99,
            image: 'img/product6.jpg',
            category: 'kids'
        },
        {
            id: 7,
            title: 'Erkek Ceket',
            price: 399.99,
            image: 'img/product7.jpg',
            category: 'men'
        },
        {
            id: 8,
            title: 'Kadın Bluz',
            price: 149.99,
            oldPrice: 179.99,
            image: 'img/product8.jpg',
            category: 'women',
            badge: 'YENİ'
        }
    ];

    // Ürünleri göster
    function displayProducts(category = 'all') {
        if (!productGrid) return;
        
        productGrid.innerHTML = '';
        
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(product => product.category === category);
        
        filteredProducts.forEach(product => {
            const discount = product.oldPrice 
                ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
                : 0;
            
            const productElement = document.createElement('div');
            productElement.className = 'product-card';
            productElement.innerHTML = `
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-img">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">${product.price.toFixed(2)} TL</span>
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)} TL</span>` : ''}
                        ${discount > 0 ? `<span class="discount">%${discount}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart" data-id="${product.id}">Sepete Ekle</button>
                        <button class="add-to-fav"><i class="far fa-heart"></i></button>
                    </div>
                </div>
            `;
            
            productGrid.appendChild(productElement);
        });
        
        // Sepete ekle butonlarına event listener ekle
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });
        
        // Favorilere ekle butonlarına event listener ekle
        document.querySelectorAll('.add-to-fav').forEach(button => {
            button.addEventListener('click', addToFavorites);
        });
    }

    // Tab butonlarına event listener ekle
    if (tabButtons) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                displayProducts(this.dataset.category);
            });
        });
    }

    // Başlangıçta tüm ürünleri göster
    displayProducts();

    // Sepet İşlevleri
    const cartModal = document.querySelector('.cart-modal');
    const cartButtons = document.querySelectorAll('.cart, .nav-link.cart');
    const closeCart = document.querySelector('.close-cart');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Sepet modalını aç/kapat
    if (cartButtons) {
        cartButtons.forEach(button => {
            button.addEventListener('click', toggleCart);
        });
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', toggleCart);
    }

    function toggleCart() {
        if (!cartModal) return;
        
        cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
        document.body.style.overflow = cartModal.style.display === 'block' ? 'hidden' : '';
        updateCartDisplay();
    }

    // Sepete ürün ekle
    function addToCart(e) {
        const productId = parseInt(e.target.dataset.id);
        const product = products.find(p => p.id === productId);
        
        if (!product) return;
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        updateCart();
        showCartNotification(product.title);
    }

    // Sepeti güncelle
    function updateCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    }

    // Sepet sayacını güncelle
    function updateCartCount() {
        const countElements = document.querySelectorAll('.cart-count');
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        
        countElements.forEach(element => {
            element.textContent = totalItems;
        });
    }

    // Sepet içeriğini göster
    function updateCartDisplay() {
        if (!cartModal) return;
        
        const cartBody = document.querySelector('.cart-modal-body');
        const cartTotal = document.querySelector('.total-price');
        
        if (cart.length === 0) {
            cartBody.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Sepetiniz şu anda boş</p>
                    <a href="#" class="btn">Alışverişe Devam Et</a>
                </div>
            `;
            cartTotal.textContent = '0.00 TL';
            return;
        }
        
        let html = '';
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            html += `
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.title}</h4>
                        <div class="cart-item-price">${item.price.toFixed(2)} TL x ${item.quantity}</div>
                        <div class="cart-item-total">${itemTotal.toFixed(2)} TL</div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                        <div class="cart-item-quantity">
                            <button class="quantity-decrease" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-increase" data-id="${item.id}">+</button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        cartBody.innerHTML = html;
        cartTotal.textContent = `${total.toFixed(2)} TL`;
        
        // Sepet öğeleri için event listener'ları ekle
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', removeFromCart);
        });
        
        document.querySelectorAll('.quantity-decrease').forEach(button => {
            button.addEventListener('click', decreaseQuantity);
        });
        
        document.querySelectorAll('.quantity-increase').forEach(button => {
            button.addEventListener('click', increaseQuantity);
        });
    }

    // Sepetten ürün çıkar
    function removeFromCart(e) {
        const productId = parseInt(e.target.closest('button').dataset.id);
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

    // Ürün miktarını azalt
    function decreaseQuantity(e) {
        const productId = parseInt(e.target.dataset.id);
        const item = cart.find(item => item.id === productId);
        
        if (item && item.quantity > 1) {
            item.quantity -= 1;
            updateCart();
        } else {
            removeFromCart(e);
        }
    }

    // Ürün miktarını artır
    function increaseQuantity(e) {
        const productId = parseInt(e.target.dataset.id);
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            item.quantity += 1;
            updateCart();
        }
    }

    // Sepet bildirimi göster
    function showCartNotification(productTitle) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${productTitle} sepete eklendi!</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Favorilere ekle
    function addToFavorites(e) {
        const icon = e.target.tagName === 'I' ? e.target : e.target.querySelector('i');
        icon.classList.toggle('fas');
        icon.classList.toggle('far');
        
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <i class="fas fa-heart"></i>
            <span>${icon.classList.contains('fas') ? 'Favorilere eklendi!' : 'Favorilerden çıkarıldı!'}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Sayfa yüklendiğinde sepet sayacını güncelle
    updateCartCount();

    // Marka slider'ı için basit bir kaydırma efekti
    const brandSlider = document.querySelector('.brand-slider');
    if (brandSlider) {
        let isDown = false;
        let startX;
        let scrollLeft;

        brandSlider.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - brandSlider.offsetLeft;
            scrollLeft = brandSlider.scrollLeft;
            brandSlider.style.cursor = 'grabbing';
            brandSlider.style.userSelect = 'none';
        });

        brandSlider.addEventListener('mouseleave', () => {
            isDown = false;
            brandSlider.style.cursor = 'grab';
        });

        brandSlider.addEventListener('mouseup', () => {
            isDown = false;
            brandSlider.style.cursor = 'grab';
        });

        brandSlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - brandSlider.offsetLeft;
            const walk = (x - startX) * 2;
            brandSlider.scrollLeft = scrollLeft - walk;
        });

        // Dokunmatik cihazlar için
        brandSlider.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - brandSlider.offsetLeft;
            scrollLeft = brandSlider.scrollLeft;
        }, {passive: true});

        brandSlider.addEventListener('touchend', () => {
            isDown = false;
        }, {passive: true});

        brandSlider.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.touches[0].pageX - brandSlider.offsetLeft;
            const walk = (x - startX) * 2;
            brandSlider.scrollLeft = scrollLeft - walk;
        }, {passive: false});
    }
});



// Ekstra CSS için dinamik stil ekleme
const style = document.createElement('style');
style.textContent = `
    .cart-notification {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #28a745;
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 3000;
        opacity: 0;
        transition: opacity 0.3s ease;
        font-size: 14px;
        max-width: 90%;
    }
    
    .cart-notification.show {
        opacity: 1;
    }
    
    .cart-notification i {
        font-size: 18px;
    }
    
    .cart-item {
        display: flex;
        padding: 12px 0;
        border-bottom: 1px solid #eee;
        flex-wrap: wrap;
    }
    
    .cart-item-img {
        width: 70px;
        height: 70px;
        margin-right: 10px;
    }
    
    .cart-item-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 4px;
    }
    
    .cart-item-info {
        flex: 1;
        min-width: 150px;
    }
    
    .cart-item-info h4 {
        margin-bottom: 5px;
        font-size: 14px;
    }
    
    .cart-item-price {
        color: #666;
        font-size: 13px;
        margin-bottom: 5px;
    }
    
    .cart-item-total {
        font-weight: bold;
        color: var(--primary-color);
        font-size: 14px;
    }
    
    .cart-item-actions {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-content: space-between;
        width: 100%;
        margin-top: 10px;
    }
    
    .cart-item-remove {
        background: none;
        border: none;
        color: #dc3545;
        cursor: pointer;
        font-size: 16px;
        margin-left: auto;
    }
    
    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 5px;
        margin-top: 5px;
    }
    
    .cart-item-quantity button {
        width: 25px;
        height: 25px;
        border: 1px solid #ddd;
        background: #f8f9fa;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .cart-item-quantity button:hover {
        background: #e9ecef;
    }
    
    @media (max-width: 576px) {
        .cart-item {
            flex-direction: column;
        }
        
        .cart-item-img {
            width: 100%;
            height: 120px;
            margin-right: 0;
            margin-bottom: 10px;
        }
        
        .cart-item-actions {
            flex-direction: row;
            align-items: center;
        }
        
        .cart-item-remove {
            order: 2;
        }
        
        .cart-item-quantity {
            order: 1;
            margin-top: 0;
        }
    }
        
`;



document.head.appendChild(style);



