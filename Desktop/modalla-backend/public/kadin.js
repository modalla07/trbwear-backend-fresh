// kadın.js - Kadın giyim kategorisi ürün veritabanı

const kadinProducts = [
    {
        id: 3001,
        title: 'Kadın Şifon Bluz Uzun Kollu',
        brand: 'Elegant Style',
        currentPrice: 169.99,
        oldPrice: 229.99,
        image: 'beyaaaz.jpg',
        category: 'bluz',
        rating: 4,
        reviewCount: 134,
        isNew: true,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Pembe', code: '#ec4899' },
            { name: 'Lacivert', code: '#000080' }
        ]
    },
    {
        id: 3002,
        title: 'Kadın Yüksek Bel Mom Jean',
        brand: 'Denim Queen',
        currentPrice: 249.99,
        oldPrice: 329.99,
        image: 'beyaaaz.jpg',
        category: 'pantolon',
        rating: 5,
        reviewCount: 198,
        isNew: false,
        sizes: ['26', '27', '28', '29', '30', '31', '32'],
        colors: [
            { name: 'Mavi', code: '#0066cc' },
            { name: 'Açık Mavi', code: '#87CEEB' },
            { name: 'Siyah', code: '#000000' }
        ]
    },
    {
        id: 3003,
        title: 'Kadın Triko Kazak V Yaka',
        brand: 'Cozy Knit',
        currentPrice: 139.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'kazak',
        rating: 4,
        reviewCount: 89,
        isNew: false,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Bej', code: '#f5f5dc' },
            { name: 'Gri', code: '#808080' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Bordo', code: '#800020' }
        ]
    },
    {
        id: 3004,
        title: 'Kadın Elbise Çiçek Desenli',
        brand: 'Floral Dreams',
        currentPrice: 199.99,
        oldPrice: 269.99,
        image: 'beyaaaz.jpg',
        category: 'elbise',
        rating: 5,
        reviewCount: 156,
        isNew: true,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Çiçek Desenli', code: '#FFB6C1' },
            { name: 'Pembe Çiçekli', code: '#ec4899' },
            { name: 'Mavi Çiçekli', code: '#0066cc' }
        ]
    },
    {
        id: 3005,
        title: 'Kadın Blazer Ceket Oversize',
        brand: 'Power Suit',
        currentPrice: 399.99,
        oldPrice: 549.99,
        image: 'beyaaaz.jpg',
        category: 'ceket',
        rating: 4,
        reviewCount: 76,
        isNew: true,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Bej', code: '#f5f5dc' },
            { name: 'Gri', code: '#808080' }
        ]
    },
    {
        id: 3006,
        title: 'Kadın Crop Top Basic',
        brand: 'Essential Wear',
        currentPrice: 79.99,
        oldPrice: 99.99,
        image: 'beyaaaz.jpg',
        category: 'tshirt',
        rating: 4,
        reviewCount: 203,
        isNew: false,
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Gri', code: '#808080' },
            { name: 'Pembe', code: '#ec4899' },
            { name: 'Yeşil', code: '#16a34a' }
        ]
    },
    {
        id: 3007,
        title: 'Kadın Pliseli Etek Midi',
        brand: 'Feminine Touch',
        currentPrice: 159.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'etek',
        rating: 4,
        reviewCount: 112,
        isNew: false,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Bordo', code: '#800020' },
            { name: 'Haki', code: '#8b8970' }
        ]
    },
    {
        id: 3008,
        title: 'Kadın Kimono Hırka Uzun',
        brand: 'Bohemian Style',
        currentPrice: 189.99,
        oldPrice: 249.99,
        image: 'beyaaaz.jpg',
        category: 'hirka',
        rating: 5,
        reviewCount: 87,
        isNew: true,
        sizes: ['S', 'M', 'L'],
        colors: [
            { name: 'Desenli', code: '#FFB6C1' },
            { name: 'Çiçekli', code: '#ec4899' },
            { name: 'Geometrik', code: '#0066cc' }
        ]
    }
];


console.log('✅ kadin.js yüklendi - Ürün sayısı:', kadinProducts.length);

