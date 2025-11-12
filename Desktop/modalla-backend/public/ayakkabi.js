// ayakkabı.js - Ayakkabı kategorisi ürün veritabanı

const ayakkabiProducts = [
    {
        id: 4001,
        title: 'Nike Air Max 270 React',
        brand: 'Nike',
        currentPrice: 1299.99,
        oldPrice: 1599.99,
        image: 'beyaaaz.jpg',
        category: 'spor',
        rating: 4,
        reviewCount: 156,
        isNew: true,
        sizes: ['38', '39', '40', '41', '42', '43', '44'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Lacivert', code: '#000080' }
        ]
    },
    {
        id: 4002,
        title: 'Adidas Ultraboost 22',
        brand: 'Adidas',
        currentPrice: 1499.99,
        oldPrice: 1799.99,
        image: 'beyaaaz.jpg',
        category: 'spor',
        rating: 5,
        reviewCount: 220,
        isNew: false,
        sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Mavi', code: '#0066cc' }
        ]
    },
    {
        id: 4003,
        title: 'Converse Chuck Taylor All Star',
        brand: 'Converse',
        currentPrice: 449.99,
        oldPrice: 599.99,
        image: 'beyaaaz.jpg',
        category: 'sneaker',
        rating: 4,
        reviewCount: 89,
        isNew: false,
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Lacivert', code: '#000080' }
        ]
    },
    {
        id: 4004,
        title: 'Timberland 6-Inch Premium Boot',
        brand: 'Timberland',
        currentPrice: 1899.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'bot',
        rating: 5,
        reviewCount: 145,
        isNew: true,
        sizes: ['39', '40', '41', '42', '43', '44', '45'],
        colors: [
            { name: 'Kahverengi', code: '#8B4513' },
            { name: 'Siyah', code: '#000000' }
        ]
    },
    {
        id: 4005,
        title: 'Vans Old Skool Classic',
        brand: 'Vans',
        currentPrice: 649.99,
        oldPrice: 799.99,
        image: 'beyaaaz.jpg',
        category: 'sneaker',
        rating: 4,
        reviewCount: 203,
        isNew: false,
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
        colors: [
            { name: 'Siyah', code: '#000000' },
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Lacivert', code: '#000080' }
        ]
    },
    {
        id: 4006,
        title: 'New Balance 574 Core',
        brand: 'New Balance',
        currentPrice: 899.99,
        oldPrice: null,
        image: 'beyaaaz.jpg',
        category: 'spor',
        rating: 4,
        reviewCount: 167,
        isNew: false,
        sizes: ['38', '39', '40', '41', '42', '43', '44'],
        colors: [
            { name: 'Gri', code: '#808080' },
            { name: 'Lacivert', code: '#000080' },
            { name: 'Siyah', code: '#000000' }
        ]
    },
    {
        id: 4007,
        title: 'Puma RS-X Reinvention',
        brand: 'Puma',
        currentPrice: 749.99,
        oldPrice: 899.99,
        image: 'beyaaaz.jpg',
        category: 'spor',
        rating: 4,
        reviewCount: 134,
        isNew: true,
        sizes: ['38', '39', '40', '41', '42', '43', '44'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Siyah', code: '#000000' },
            { name: 'Kırmızı', code: '#dc2626' }
        ]
    },
    {
        id: 4008,
        title: 'Reebok Club C 85 Vintage',
        brand: 'Reebok',
        currentPrice: 599.99,
        oldPrice: 749.99,
        image: 'beyaaaz.jpg',
        category: 'klasik',
        rating: 4,
        reviewCount: 178,
        isNew: false,
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43'],
        colors: [
            { name: 'Beyaz', code: '#FFFFFF' },
            { name: 'Bej', code: '#f5f5dc' },
            { name: 'Yeşil', code: '#16a34a' }
        ]
    }
];


console.log('✅ ayakkabi.js yüklendi - Ürün sayısı:', ayakkabiProducts.length);


