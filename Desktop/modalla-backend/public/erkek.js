// Erkek.js - Erkek giyim kategorisi ürün veritabanı

const erkekProducts = [
    {
        id: 2001,
        title: 'Deneme 1',
        brand: 'Business Line',
        currentPrice: 199.99,
        oldPrice: 299.99,
        image: 'beyaaaz.jpg',
        category: 'gomlek',
        rating: 4,
        reviewCount: 89,
        badge: "Yeni",
        isNew: false,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Mavi', code: '#0066cc' },
            { name: 'Lacivert', code: '#000080' }
        ]
    },
    {
        id: 2002,
        title: 'Erkek Premium Polo T-Shirt',
        brand: 'Sport Elite',
        currentPrice: 149.99,
        oldPrice: 199.99,
        image: 'beyaaaz.jpg',
        category: 'tshirt',
        rating: 5,
        reviewCount: 156,
        badge: "İndirim",
        isNew: true,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
            { name: 'Lacivert', code: '#000080' },
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Gri', code: '#808080' }
        ]
    },
    {
        id: 2003,
        title: 'Erkek Gömlek',
        brand: 'Denim Co',
        currentPrice: 299.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'gomlek',
        rating: 4,
        reviewCount: 203,
        badge: "Popüler",
        isNew: false,
        sizes: ['30', '32', '34', '36', '38', '40'],
        colors: [
            { name: 'Mavi', code: '#0066cc' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Gri', code: '#808080' }
        ]
    },
    {
        id: 2004,
        title: 'Erkek Spor Sweatshirt Kapüşonlu',
        brand: 'Active Wear',
        currentPrice: 179.99,
        oldPrice: 249.99,
        image: 'beyaaaz.jpg',
        category: 'sweatshirt',
        rating: 5,
        reviewCount: 124,
        badge: "İndirim",
        isNew: true,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Gri', code: '#808080' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Kırmızı', code: '#dc2626' }
        ]
    },
    {
        id: 2005,
        title: 'Erkek Takım Ceket Slim Fit',
        brand: 'Formal Wear',
        currentPrice: 599.99,
        oldPrice: 799.99,
        image: 'beyaaaz.jpg',
        category: 'ceket',
        rating: 5,
        reviewCount: 67,
        badge: "İndirim",
        isNew: false,
        sizes: ['48', '50', '52', '54', '56'],
        colors: [
            { name: 'Lacivert', code: '#000080' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Gri', code: '#808080' }
        ]
    },
    {
        id: 2006,
        title: 'Erkek V Yaka Triko Kazak',
        brand: 'Knitwear Plus',
        currentPrice: 129.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'kazak',
        rating: 4,
        reviewCount: 91,
        badge: "Yeni",
        isNew: false,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
            { name: 'Lacivert', code: '#000080' },
            { name: 'Gri', code: '#808080' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Beyaz', code: '#FFFFFF' }
        ]
    },
    {
        id: 2007,
        title: 'Erkek Chino Pantolon Slim Fit',
        brand: 'Casual Wear',
        currentPrice: 179.99,
        oldPrice: 229.99,
        image: 'beyaaaz.jpg',
        category: 'pantolon',
        rating: 4,
        reviewCount: 145,
        badge: "İndirim",
        isNew: true,
        sizes: ['30', '32', '34', '36', '38'],
        colors: [
            { name: 'Bej', code: '#f5f5dc' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Haki', code: '#8b8970' },
            { name: 'Siyah', code: '#000000' }
        ]
    },
    {
        id: 2008,
        title: 'Erkek Deri Ceket Biker Model',
        brand: 'Leather Craft',
        currentPrice: 899.99,
        oldPrice: 1199.99,
        image: 'beyaaaz.jpg',
        category: 'ceket',
        rating: 5,
        reviewCount: 45,
        badge: "İndirim",
        isNew: true,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Kahverengi', code: '#8b4513' }
        ]
    }
];


// BU SATIRLARI EKLE ⬇️
console.log('✅ erkek.js yüklendi!');
console.log('📦 Toplam erkek ürünü:', erkekProducts.length);
console.log('🎯 İlk ürün:', erkekProducts[0]);
console.log('💰 İlk ürün fiyatı:', erkekProducts[0].currentPrice);

