/**
 * Nova Foods - Mock Product Database
 * This file contains all the product listings from the Nova Foods flyer.
 * It serves as the primary data store for the frontend.
 * 
 * For Laravel Backend Connection:
 * -------------------------------------------------------------
 * When migrating to a Laravel backend:
 * 1. Create a Product model and a Category model in Laravel.
 * 2. Seed the database using the data structure below.
 * 3. Replace the dynamic JS rendering in HTML files with Laravel Blade `@foreach` loops.
 * 4. Pass the product data from the Laravel Controller.
 * -------------------------------------------------------------
 */

const categories = {
    'grains-foodstuff': {
        id: 'grains-foodstuff',
        name: 'Grains & Foodstuff',
        icon: '🌾',
        color: '#E2E8F0',
        textColor: '#1E293B',
        description: 'Quality grains, local staples and traditional foodstuffs.'
    },
    'flour-products': {
        id: 'flour-products',
        name: 'Flour Products',
        icon: '🥣',
        color: '#FEF3C7',
        textColor: '#92400E',
        description: 'Finely milled plantain, bean, and cassava flours.'
    },
    'dry-food-seafood': {
        id: 'dry-food-seafood',
        name: 'Dry Food & Seafood',
        icon: '🐟',
        color: '#E0F2FE',
        textColor: '#075985',
        description: 'Premium dried fish, crayfish, and stockfish.'
    },
    'soup-ingredients': {
        id: 'soup-ingredients',
        name: 'Soup Ingredients',
        icon: '🍲',
        color: '#DCFCE7',
        textColor: '#166534',
        description: 'Essential bases for traditional and rich African soups.'
    },
    'spices-seasonings': {
        id: 'spices-seasonings',
        name: 'Spices & Seasonings',
        icon: '🌶️',
        color: '#FEE2E2',
        textColor: '#991B1B',
        description: 'Aromatic spices and custom seasoning mixes.'
    },
    'natural-organic': {
        id: 'natural-organic',
        name: 'Natural & Organic Products',
        icon: '🌱',
        color: '#ECFDF5',
        textColor: '#065F46',
        description: 'Pure oils, organic leaves, and fresh vegetables.'
    },
    'kitchen-essentials': {
        id: 'kitchen-essentials',
        name: 'Kitchen Essentials',
        icon: '🧂',
        color: '#F3F4F6',
        textColor: '#374151',
        description: 'Must-have seasonings and pantry staples.'
    }
};

const products = [
    // Grains & Foodstuff
    {
        id: 'gf-rice',
        name: 'Premium Rice',
        category: 'grains-foodstuff',
        price: 2500,
        unit: '1 kg',
        featured: true,
        description: 'Locally sourced, clean, stone-free premium white rice. Perfect for Jollof, Fried Rice, or plain white rice recipes.',
        image: 'rice.svg'
    },
    {
        id: 'gf-beans',
        name: 'Brown Beans',
        category: 'grains-foodstuff',
        price: 1800,
        unit: '1 kg',
        featured: true,
        description: 'High-quality brown beans, quick-cooking and sweet to taste. Rich in protein.',
        image: 'beans.svg'
    },
    {
        id: 'gf-white-beans',
        name: 'White Beans',
        category: 'grains-foodstuff',
        price: 1900,
        unit: '1 kg',
        featured: false,
        description: 'Clean select white beans, ideal for making Akara, Moin Moin, or Gbegiri soup.',
        image: 'white-beans.svg'
    },
    {
        id: 'gf-honey-beans',
        name: 'Honey Beans (Oloyin)',
        category: 'grains-foodstuff',
        price: 2200,
        unit: '1 kg',
        featured: true,
        description: 'Naturally sweet premium Honey Beans (Oloyin). Highly nutritious and extremely delicious.',
        image: 'honey-beans.svg'
    },
    {
        id: 'gf-garri',
        name: 'Premium Garri',
        category: 'grains-foodstuff',
        price: 1200,
        unit: '1 kg',
        featured: true,
        description: 'Crisp, dry, and well-filtered Garri. Perfect for drinking (soaking) or making Eba.',
        image: 'garri.svg'
    },
    {
        id: 'gf-cornmeal',
        name: 'Yellow Cornmeal',
        category: 'grains-foodstuff',
        price: 1500,
        unit: '1 kg',
        featured: false,
        description: 'Finely ground yellow cornmeal, rich in fiber and vitamins. Ideal for making pap or baking.',
        image: 'cornmeal.svg'
    },
    {
        id: 'gf-ukwa',
        name: 'Premium Ukwa (Breadfruit)',
        category: 'grains-foodstuff',
        price: 5500,
        unit: '500g',
        featured: false,
        description: 'Freshly shelled and cleaned African Breadfruit (Ukwa). A highly nutritious local delicacy.',
        image: 'ukwa.svg'
    },

    // Flour Products
    {
        id: 'fp-plantain',
        name: 'Plantain Flour',
        category: 'flour-products',
        price: 3000,
        unit: '1 kg',
        featured: true,
        description: '100% natural unripe plantain flour. A healthy gluten-free alternative for making solid meals (Amala).',
        image: 'plantain-flour.svg'
    },
    {
        id: 'fp-beans',
        name: 'Beans Flour',
        category: 'flour-products',
        price: 2800,
        unit: '1 kg',
        featured: false,
        description: 'Cleanly processed beans flour. Save time on peeling and grinding beans; perfect for instant Akara and Moin Moin.',
        image: 'beans-flour.svg'
    },
    {
        id: 'fp-cassava',
        name: 'Cassava Flour (Lafun)',
        category: 'flour-products',
        price: 1500,
        unit: '1 kg',
        featured: false,
        description: 'Traditional fine cassava flour (Lafun). Prepared under hygienic conditions to ensure rich texture.',
        image: 'cassava-flour.svg'
    },

    // Dry Food & Seafood
    {
        id: 'df-bonga',
        name: 'Bonga Fish',
        category: 'dry-food-seafood',
        price: 4000,
        unit: 'Pack of 10',
        featured: true,
        description: 'Smoked Bonga fish. Adds a rich, traditional, and aromatic smoky flavor to your soups and stews.',
        image: 'bonga-fish.svg'
    },
    {
        id: 'df-stockfish',
        name: 'Stock Fish (Cod)',
        category: 'dry-food-seafood',
        price: 7500,
        unit: 'Medium Pack',
        featured: true,
        description: 'Premium imported Stock Fish cod cuts. Rich texture and deep flavor essential for traditional soups.',
        image: 'stock-fish.svg'
    },
    {
        id: 'df-driedfish',
        name: 'Dried Fish (Catfish)',
        category: 'dry-food-seafood',
        price: 5000,
        unit: 'Pack of 3',
        featured: false,
        description: 'Oven-dried premium catfish. Clean, sand-free, and well-preserved. Great for native soups.',
        image: 'dried-fish.svg'
    },
    {
        id: 'df-crayfish',
        name: 'Premium Crayfish',
        category: 'dry-food-seafood',
        price: 3500,
        unit: 'Large Custard Bucket',
        featured: true,
        description: 'Clean, sand-free, and blended/unblended crayfish. High-grade quality with rich seafood aroma.',
        image: 'crayfish.svg'
    },
    {
        id: 'df-umo',
        name: 'Dried Umo',
        category: 'dry-food-seafood',
        price: 3000,
        unit: 'Pack',
        featured: false,
        description: 'Traditionally prepared dried Umo. Highly flavorful seafood additions to boost local delicacies.',
        image: 'dried-umo.svg'
    },

    // Soup Ingredients
    {
        id: 'si-ogbono',
        name: 'Premium Ogbono Seeds',
        category: 'soup-ingredients',
        price: 6000,
        unit: '500g',
        featured: true,
        description: 'High-draw premium Ogbono (African Wild Mango seeds). Grinds smoothly and draws perfectly for a rich Ogbono soup.',
        image: 'ogbono.svg'
    },
    {
        id: 'si-egusi',
        name: 'Premium Melon Seeds (Egusi)',
        category: 'soup-ingredients',
        price: 5000,
        unit: '1 kg',
        featured: true,
        description: 'Hand-peeled, clean, and dry Egusi seeds. High oil content and sweet taste for the perfect Egusi soup.',
        image: 'egusi.svg'
    },

    // Spices & Seasonings
    {
        id: 'sp-redpepper',
        name: 'Ground Red Pepper',
        category: 'spices-seasonings',
        price: 1200,
        unit: '250g Jar',
        featured: false,
        description: 'Hot and fiery ground red pepper (Chili). Adds heat and rich color to any dish.',
        image: 'red-pepper.svg'
    },
    {
        id: 'sp-blackpepper',
        name: 'Black Pepper',
        category: 'spices-seasonings',
        price: 1500,
        unit: '250g Jar',
        featured: false,
        description: 'Premium ground black pepper. Strong aroma and sharp taste, perfect for seasoning meats and fish.',
        image: 'black-pepper.svg'
    },
    {
        id: 'sp-peppersoup',
        name: 'Pepper Soup Spice',
        category: 'spices-seasonings',
        price: 1000,
        unit: '150g Jar',
        featured: true,
        description: 'A traditional aromatic blend of spices for making authentic, warming African Pepper Soup.',
        image: 'peppersoup-spice.svg'
    },
    {
        id: 'sp-suya',
        name: 'Suya Spice (Yaji)',
        category: 'spices-seasonings',
        price: 1000,
        unit: '150g Jar',
        featured: true,
        description: 'The ultimate Yaji spice blend. Perfect for seasoning barbecued meat (Suya) or adding kick to any grilled dish.',
        image: 'suya-spice.svg'
    },
    {
        id: 'sp-garlicginger',
        name: 'Garlic Ginger Spice Mix',
        category: 'spices-seasonings',
        price: 1200,
        unit: '150g Jar',
        featured: false,
        description: 'A perfect dual blend of organic garlic and ginger. Enhances the baseline flavor of stews, sauces, and marinades.',
        image: 'garlic-ginger.svg'
    },
    {
        id: 'sp-jollof',
        name: 'Jollof Spice Blend',
        category: 'spices-seasonings',
        price: 1000,
        unit: '150g Jar',
        featured: true,
        description: 'A rich combination of spices that gives your Jollof Rice the authentic party flavor and color.',
        image: 'jollof-spice.svg'
    },
    {
        id: 'sp-friedrice',
        name: 'Fried Rice Spice Blend',
        category: 'spices-seasonings',
        price: 1000,
        unit: '150g Jar',
        featured: false,
        description: 'Curated mix of curry, thyme, and herbs to give your Fried Rice a beautiful golden green color and sweet aroma.',
        image: 'friedrice-spice.svg'
    },
    {
        id: 'sp-meat',
        name: 'Meat Seasoning Spice',
        category: 'spices-seasonings',
        price: 1000,
        unit: '150g Jar',
        featured: false,
        description: 'Perfect blend for boiling beef, goat meat, and other red meats to make them soft and richly infused with flavor.',
        image: 'meat-spice.svg'
    },
    {
        id: 'sp-chicken',
        name: 'Chicken Seasoning Spice',
        category: 'spices-seasonings',
        price: 1000,
        unit: '150g Jar',
        featured: false,
        description: 'Light, herbal blend specifically formulated to highlight the natural flavor of poultry and white meats.',
        image: 'chicken-spice.svg'
    },
    {
        id: 'sp-turmeric',
        name: 'Organic Turmeric Spice',
        category: 'spices-seasonings',
        price: 1200,
        unit: '150g Jar',
        featured: false,
        description: '100% pure turmeric powder. Famous for its anti-inflammatory properties and beautiful yellow coloring.',
        image: 'turmeric-spice.svg'
    },
    {
        id: 'sp-mix',
        name: 'Nova Mix Spice',
        category: 'spices-seasonings',
        price: 1500,
        unit: '200g Jar',
        featured: true,
        description: 'Nova Foods signature multi-purpose spice blend. Suitable for stews, soups, rice dishes, and marinades.',
        image: 'mix-spice.svg'
    },
    {
        id: 'sp-banga',
        name: 'Banga Spice Blend',
        category: 'spices-seasonings',
        price: 1200,
        unit: '150g Jar',
        featured: false,
        description: 'Traditional native spice blend for Banga (Palm Fruit) Soup. Delivers authentic Delta flavors.',
        image: 'banga-spice.svg'
    },
    {
        id: 'sp-nutmeg',
        name: 'Ground Nutmeg',
        category: 'spices-seasonings',
        price: 800,
        unit: '100g Jar',
        featured: false,
        description: 'Aromatic, sweet ground nutmeg. Adds depth to pastries, pies, stews, and egg dishes.',
        image: 'nutmeg.svg'
    },

    // Natural & Organic Products
    {
        id: 'no-palmoil',
        name: 'Pure Palm Oil',
        category: 'natural-organic',
        price: 4500,
        unit: '2 Liters',
        featured: true,
        description: 'Low acid, unadulterated red palm oil sourced directly from local mills. No artificial coloring or preservatives.',
        image: 'palm-oil.svg'
    },
    {
        id: 'no-groundnutoil',
        name: 'Pure Groundnut Oil',
        category: 'natural-organic',
        price: 5500,
        unit: '2 Liters',
        featured: true,
        description: 'Double refined, low-cholesterol pure vegetable oil. Light, clean, and perfect for frying or cooking.',
        image: 'groundnut-oil.svg'
    },
    {
        id: 'no-hibiscus',
        name: 'Hibiscus Leaf (Zobo)',
        category: 'natural-organic',
        price: 1500,
        unit: 'Large Pack',
        featured: false,
        description: 'Clean, sand-free, and deep-purple hibiscus leaves. Ideal for brewing refreshing Zobo drinks.',
        image: 'hibiscus-leaf.svg'
    },
    {
        id: 'no-onions',
        name: 'Fresh Onions',
        category: 'natural-organic',
        price: 2000,
        unit: 'Small Basket',
        featured: false,
        description: 'Crisp, pungent red onions. Perfect as a base for stews, soups, or garnishing foods.',
        image: 'onions.svg'
    },

    // Kitchen Essentials
    {
        id: 'ke-maggi',
        name: 'Maggi Seasoning Cubes',
        category: 'kitchen-essentials',
        price: 1200,
        unit: 'Pack of 100 cubes',
        featured: true,
        description: 'Standard Maggi seasoning cubes. The foundation seasoning for rich, savory flavors in African cooking.',
        image: 'maggi.svg'
    },
    {
        id: 'ke-salt',
        name: 'Iodized Salt',
        category: 'kitchen-essentials',
        price: 600,
        unit: '1 kg Pack',
        featured: false,
        description: 'Fine, refined iodized table salt. Essential for seasoning and food preservation.',
        image: 'salt.svg'
    }
];

// Helper Functions
function getProducts() {
    return products;
}

function getProductById(id) {
    return products.find(p => p.id === id);
}

function getProductsByCategory(categoryId) {
    if (!categoryId || categoryId === 'all') return products;
    return products.filter(p => p.category === categoryId);
}

function getFeaturedProducts() {
    return products.filter(p => p.featured);
}

function getCategories() {
    return categories;
}

function formatPrice(amount) {
    return '₦' + amount.toLocaleString('en-US');
}
