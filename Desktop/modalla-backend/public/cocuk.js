// çocuk.js - Çocuk giyim kategorisi ürün veritabanı

const cocukProducts = [
    {
        id: 4001,
        title: 'Çocuk Renkli T-Shirt Baskılı',
        brand: 'Kids Fun',
        price: 59.99,
        currentPrice: 59.99,
        oldPrice: 79.99,
        image: 'beyaaaz.jpg',
        category: 'tshirt',
        rating: 4.5,
        reviewCount: 142,
        stock: 45,
        isNew: true,
        sizes: ['2-3 Yaş', '4-5 Yaş', '6-7 Yaş', '8-9 Yaş', '10-11 Yaş'],
        colors: [
            { name: 'Kırmızı', code: '#ff0000' },
            { name: 'Mavi', code: '#4169e1' },
            { name: 'Sarı', code: '#ffd700' },
            { name: 'Yeşil', code: '#32cd32' }
        ],
        description: 'Renkli ve eğlenceli desenli çocuk t-shirt. %100 pamuklu kumaşı ile çocuğunuzun hassas cildi için güvenli. Makine yıkanabilir ve dayanıklı.',
        features: [
            '%100 organik pamuk',
            'Renkli baskı',
            'Hipoalerjenik',
            'Dayanıklı dikişler'
        ]
    },
    {
        id: 4002,
        title: 'Çocuk Jean Pantolon Rahat Kesim',
        brand: 'Little Denim',
        price: 129.99,
        currentPrice: 129.99,
        oldPrice: 169.99,
        image: 'beyaaaz.jpg',
        category: 'pantolon',
        rating: 4.3,
        reviewCount: 98,
        stock: 32,
        isNew: false,
        sizes: ['2-3 Yaş', '4-5 Yaş', '6-7 Yaş', '8-9 Yaş', '10-11 Yaş', '12-13 Yaş'],
        colors: [
            { name: 'Mavi', code: '#4169e1' },
            { name: 'Koyu Mavi', code: '#00008b' },
            { name: 'Siyah', code: '#000000' }
        ],
        description: 'Çocuklar için rahat kesim jean pantolon. Oyun sırasında hareket özgürlüğü sağlar. Dayanıklı kumaşı uzun süre kullanım garantisi verir.',
        features: [
            'Rahat kesim',
            'Esnek kumaş',
            'Ayarlanabilir bel',
            'Güçlendirilmiş diz'
        ]
    },
    {
        id: 4003,
        title: 'Çocuk Kapüşonlu Sweatshirt',
        brand: 'Cozy Kids',
        price: 89.99,
        currentPrice: 89.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'sweatshirt',
        rating: 4.6,
        reviewCount: 167,
        stock: 28,
        isNew: true,
        sizes: ['3-4 Yaş', '5-6 Yaş', '7-8 Yaş', '9-10 Yaş', '11-12 Yaş'],
        colors: [
            { name: 'Gri', code: '#808080' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Pembe', code: '#ff69b4' },
            { name: 'Kırmızı', code: '#ff0000' }
        ],
        description: 'Sıcak ve yumuşak kapüşonlu çocuk sweatshirt. Sonbahar ve kış ayları için ideal. Kanguru cebi ile pratik kullanım sağlar.',
        features: [
            'Yumuşak iç astar',
            'Kapüşonlu tasarım',
            'Kanguru cep',
            'Anti-pilling özellik'
        ]
    },
    {
        id: 4004,
        title: 'Çocuk Elbise Prenses Model',
        brand: 'Little Princess',
        price: 149.99,
        currentPrice: 149.99,
        oldPrice: 199.99,
        image: 'beyaaaz.jpg',
        category: 'elbise',
        rating: 4.8,
        reviewCount: 134,
        stock: 22,
        isNew: true,
        sizes: ['2-3 Yaş', '4-5 Yaş', '6-7 Yaş', '8-9 Yaş'],
        colors: [
            { name: 'Pembe', code: '#ff69b4' },
            { name: 'Mor', code: '#9932cc' },
            { name: 'Mavi', code: '#4169e1' },
            { name: 'Beyaz', code: '#ffffff' }
        ],
        description: 'Özel günler için prenses elbise. Tül detayları ve parlak kumaşı ile küçük prenseslerin favori parçası olacak. Rahat iç astarlı.',
        features: [
            'Tül detaylar',
            'Parlak kumaş',
            'Rahat astar',
            'Özel gun tasarımı'
        ]
    },
    {
        id: 4005,
        title: 'Çocuk Spor Takım Eşofman',
        brand: 'Active Kids',
        price: 99.99,
        currentPrice: 99.99,
        oldPrice: 139.99,
        image: 'beyaaaz.jpg',
        category: 'takim',
        rating: 4.4,
        reviewCount: 89,
        stock: 35,
        isNew: false,
        sizes: ['3-4 Yaş', '5-6 Yaş', '7-8 Yaş', '9-10 Yaş', '11-12 Yaş'],
        colors: [
            { name: 'Lacivert', code: '#000080' },
            { name: 'Gri', code: '#808080' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Bordo', code: '#800020' }
        ],
        description: 'Çocuklar için rahat spor takım. Üst ve alt birlikte satılır. Spor aktiviteleri ve günlük kullanım için ideal kombinasyon.',
        features: [
            'Üst ve alt takım',
            'Nefes alır kumaş',
            'Esnek yapı',
            'Logo detayları'
        ]
    },
    {
        id: 4006,
        title: 'Bebek Body Uzun Kollu Set',
        brand: 'Baby Comfort',
        price: 79.99,
        currentPrice: 79.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'bebek',
        rating: 4.7,
        reviewCount: 156,
        stock: 40,
        isNew: false,
        sizes: ['0-3 Ay', '3-6 Ay', '6-9 Ay', '9-12 Ay', '12-18 Ay'],
        colors: [
            { name: 'Beyaz', code: '#ffffff' },
            { name: 'Pembe', code: '#ff69b4' },
            { name: 'Mavi', code: '#4169e1' },
            { name: 'Sarı', code: '#ffd700' }
        ],
        description: '3\'lü bebek body seti. Uzun kollu tasarımı ile bebeğinizi sıcak tutar. Yumuşak organik pamuklu kumaşı ile hassas cilt için güvenli.',
        features: [
            '3\'lü set',
            'Organik pamuk',
            'Çıtçıtlı alt',
            'Yumuşak dokulu'
        ]
    },
    {
        id: 4007,
        title: 'Çocuk Pijama Takımı Desenli',
        brand: 'Sweet Dreams',
        price: 69.99,
        currentPrice: 69.99,
        oldPrice: 89.99,
        image: 'beyaaaz.jpg',
        category: 'pijama',
        rating: 4.5,
        reviewCount: 178,
        stock: 33,
        isNew: true,
        sizes: ['2-3 Yaş', '4-5 Yaş', '6-7 Yaş', '8-9 Yaş', '10-11 Yaş'],
        colors: [
            { name: 'Mavi Desenli', code: '#4169e1' },
            { name: 'Pembe Desenli', code: '#ff69b4' },
            { name: 'Gri Desenli', code: '#808080' }
        ],
        description: 'Rahat pijama takımı. Eğlenceli desenli kumaşı ile çocukların uykuya geçişini kolaylaştırır. Yumuşak ve nefes alabilen yapısı ile rahat uyku sağlar.',
        features: [
            'Üst alt takım',
            'Eğlenceli desenler',
            'Nefes alır kumaş',
            'Lastikli alt'
        ]
    },
    {
        id: 4008,
        title: 'Çocuk Yelek Şişme Kolsuz',
        brand: 'Warm Kids',
        price: 119.99,
        currentPrice: 119.99,
        oldPrice: 159.99,
        image: 'beyaaaz.jpg',
        category: 'yelek',
        rating: 4.3,
        reviewCount: 76,
        stock: 19,
        isNew: false,
        sizes: ['3-4 Yaş', '5-6 Yaş', '7-8 Yaş', '9-10 Yaş', '11-12 Yaş'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Kırmızı', code: '#ff0000' },
            { name: 'Yeşil', code: '#32cd32' }
        ],
        description: 'Sıcak tutan şişme yelek. Kolsuz tasarımı ile hareket özgürlüğü sağlar. Kış aylarında mont altında veya tek başına giyilebilir.',
        features: [
            'Şişme tasarım',
            'Su geçirmez',
            'Hafif yapı',
            'Fermuarlı'
        ]
    }
];

// Çocuk giyim ürününü ID ile getir
function getProductByIdKids(id) {
    const productId = parseInt(id);
    return cocukProducts.find(p => p.id === productId) || null;
}

// Tüm çocuk giyim ürünlerini getir
function getAllKidsProducts() {
    return cocukProducts;
}

// Kategoriye göre çocuk giyim ürünlerini getir
function getKidsByCategory(category) {
    return cocukProducts.filter(product => product.category === category);
}

// Yaş grubuna göre çocuk giyim ürünlerini getir
function getKidsByAge(ageGroup) {
    return cocukProducts.filter(product =>
        product.sizes.some(size => size.includes(ageGroup))
    );
}

// Fiyat aralığına göre çocuk giyim ürünlerini getir
function getKidsByPriceRange(minPrice, maxPrice) {
    return cocukProducts.filter(product => 
        product.price >= minPrice && product.price <= maxPrice
    );
}

// Çocuk giyim arama fonksiyonu
function searchKidsProducts(query) {
    const searchTerm = query.toLowerCase();
    return cocukProducts.filter(product =>
        product.title.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
}

// Marka bazında çocuk giyim ürünlerini getir
function getKidsByBrand(brand) {
    return cocukProducts.filter(product => 
        product.brand.toLowerCase().includes(brand.toLowerCase())
    );
}

console.log('✅ cocuk.js yüklendi!');
console.log('📦 Toplam çocuk ürünü:', cocukProducts.length);
console.log('🎯 İlk ürün:', cocukProducts[0]);
console.log('💰 İlk ürün fiyatı:', cocukProducts[0].price);

