const ProductStore = (() => {
  const STORAGE_ADMIN_PRODUCTS = 'nakalowosha_admin_products';
  const STORAGE_CART = 'nakalowosha_cart';

  const initialProducts = [
    {
      id: 'p1',
      name: 'Mosquito Net',
      description: 'Protective mosquito net canopy offering comfortable and safe sleeping protection.',
      price: 'K370 000.00',
      promotion: '47%',
      sizes: 'Single, Double, Queen, King',
      tags: ['bed net', 'bedroom', 'canopy', 'mosquito', 'net', 'protection'],
      image: 'images/products/IMG-20251009-WA0010.jpg'
    },
    {
      id: 'p2',
      name: 'Mosquito Net',
      description: 'Protective mosquito net canopy offering comfortable and safe sleeping protection.',
      price: 'K370 000.00',
      promotion: '47%',
      sizes: 'Single, Double, Queen, King',
      tags: ['bed net', 'bedroom', 'canopy', 'mosquito', 'net', 'protection'],
      image: 'images/products/IMG-20251009-WA0012.jpg'
    },
    {
      id: 'p3',
      name: 'Vacuum Flask / Thermos',
      description: 'High-quality vacuum flask / thermos designed for durability, convenience, and everyday use.',
      price: 'K75 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['flask', 'thermos', 'vacuum', 'coffee'],
      image: 'images/products/IMG-20251010-WA0014.jpg'
    },
    {
      id: 'p4',
      name: 'Decorative Curtains',
      description: 'Elegant decorative curtains designed to enhance home interiors with style, privacy, and light control.',
      price: 'K220 000.00 / 3 Pieces',
      promotion: '47%',
      sizes: '5x7ft, 7x7ft, 9x9ft, Custom sizes',
      tags: ['curtains', 'decorative', 'home decor', 'living room', 'window curtains'],
      image: 'images/products/IMG-20251017-WA0020.jpg'
    },
    {
      id: 'p5',
      name: 'Sofa & Chair Stretch Covers',
      description: 'High-quality sofa & chair stretch covers designed for durability, convenience, and everyday use.',
      price: 'K270 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['chair', 'covers', 'sofa', 'stretch'],
      image: 'images/products/IMG-20251030-WA0023.jpg'
    },
    {
      id: 'p6',
      name: 'Stretch Sofa Cover',
      description: 'High-quality jacquard sofa cover designed for durability, convenience, and everyday use.',
      price: 'K270 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['cover', 'jacquard', 'sofa'],
      image: 'images/products/IMG-20251030-WA0025.jpg'
    },
    {
      id: 'p7',
      name: 'Jean Trouser',
      description: 'Stylish and durable jean trousers suitable for casual and everyday fashion wear.',
      price: 'K55 000.00',
      promotion: '47%',
      sizes: '28, 30, 32, 34, 36, 38',
      tags: ['denim', 'fashion', 'jean', 'trouser', 'trousers'],
      image: 'images/products/IMG-20251107-WA0079.jpg'
    },
    {
      id: 'p8',
      name: 'Modern Geometric Area Rug',
      description: 'Soft modern geometric area rug designed to add comfort and beauty to living spaces.',
      price: 'K70 000.00',
      promotion: '47%',
      sizes: '120x160cm, 160x230cm, 200x300cm',
      tags: ['area', 'carpet', 'floor mat', 'geometric', 'home decor', 'modern', 'rug'],
      image: 'images/products/IMG-20251112-WA0018.jpg'
    },
    {
      id: 'p9',
      name: 'Electric Kettle',
      description: 'Fast boiling electric kettle ideal for preparing tea, coffee, and hot water efficiently.',
      price: 'K80 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['boiler', 'electric', 'kettle', 'kitchen appliance'],
      image: 'images/products/IMG-20251207-WA0025.jpg'
    },
    {
      id: 'p10',
      name: 'Floral Dinnerware Set',
      description: 'High-quality floral dinnerware set designed for durability, convenience, and everyday use.',
      price: 'K250 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['dinnerware', 'floral', 'set'],
      image: 'images/products/IMG-20251212-WA0013.jpg'
    },
    {
      id: 'p11',
      name: 'Metal Mesh Basket Storage Cart',
      description: 'High-quality metal mesh basket storage cart designed for durability, convenience, and everyday use.',
      price: 'K275 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['basket', 'cart', 'mesh', 'metal', 'storage'],
      image: 'images/products/IMG-20260110-WA0001.jpg'
    },
    {
      id: 'p12',
      name: 'Serving Tray',
      description: 'High-quality serving tray designed for durability, convenience, and everyday use.',
      price: 'K50 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['serving', 'tray'],
      image: 'images/products/IMG-20260110-WA0003.jpg'
    },
    {
      id: 'p13',
      name: 'Plates Set',
      description: 'High-quality plates designed for durability, convenience, and everyday use.',
      price: 'K75 000.00 / Dozen',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['plates'],
      image: 'images/products/IMG-20260110-WA0008.jpg'
    },
    {
      id: 'p14',
      name: 'Pots Set',
      description: 'High-quality pots set designed for durability, convenience, and everyday use.',
      price: 'K200 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['pots', 'set'],
      image: 'images/products/IMG-20260119-WA0029.jpg'
    },
    {
      id: 'p15',
      name: 'Digital Air Fryer',
      description: 'High-quality digital air fryer designed for durability, convenience, and everyday use.',
      price: 'K290 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['air', 'digital', 'fryer'],
      image: 'images/products/IMG-20260218-WA0049.jpg'
    },
    {
      id: 'p16',
      name: 'Coffee/Tea Thermos',
      description: 'High-quality coffee/tea thermos designed for durability, convenience, and everyday use.',
      price: 'K75 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['vacuum', 'coffee', 'flask', 'tea', 'thermos'],
      image: 'images/products/IMG-20260203-WA0002.jpg'
    },
    {
      id: 'p17',
      name: 'Kids Jersey Set (16 Pieces)',
      description: 'High-quality jersey set designed for durability, convenience, and everyday wear.',
      price: 'K475 000.00 / 16 pieces',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['16', 'jersey', 'pieces', 'set'],
      image: 'images/products/IMG-20260205-WA0010.jpg'
    },
    {
      id: 'p18',
      name: 'Baby Walker',
      description: 'High-quality baby walker designed for durability, convenience, and everyday use.',
      price: 'K130 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['baby', 'walker'],
      image: 'images/products/IMG-20260218-WA0027.jpg'
    },
    {
      id: 'p19',
      name: 'Children Bicycle',
      description: 'High-quality children bicycle designed for durability, convenience, and everyday use.',
      price: 'K475 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['bicycle', 'children'],
      image: 'images/products/IMG-20260219-WA0003.jpg'
    },
    {
      id: 'p20',
      name: 'Plush Burgundy Blanket',
      description: 'High-quality plush burgundy blanket designed for durability, convenience, and everyday use.',
      price: 'K50 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['blanket', 'burgundy', 'plush'],
      image: 'images/products/IMG-20260220-WA0014.jpg'
    },
    {
      id: 'p21',
      name: 'Tablecloths / Cushions / Wall Hangings',
      description: 'High-quality tablecloths, cushions, and wall hangings designed for durability and style.',
      price: 'K10 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['cushions', 'hangings', 'tablecloths', 'wall'],
      image: 'images/products/IMG-20260220-WA0017.jpg'
    },
    {
      id: 'p22',
      name: 'Descent Suits',
      description: 'High-quality descent suits designed for durability, convenience, and everyday use.',
      price: 'K370 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['descent', 'suits'],
      image: 'images/products/IMG-20260312-WA0079.jpg'
    },
    {
      id: 'p23',
      name: 'Women Flat Shoes',
      description: 'High-quality women flat shoes designed for durability, convenience, and everyday use.',
      price: 'K20 000.00',
      promotion: '47%',
      sizes: '36, 37, 38, 39, 40, 41',
      tags: ['flat', 'shoes', 'women'],
      image: 'images/products/IMG-20260315-WA0025.jpg'
    },
    {
      id: 'p24',
      name: 'Double Tank Electric Deep Fryer',
      description: 'High-quality double tank electric deep fryer designed for durability, convenience, and everyday use.',
      price: 'K360 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['deep', 'double', 'electric', 'fryer', 'tank'],
      image: 'images/products/IMG-20260409-WA0004.jpg'
    },
    {
      id: 'p25',
      name: 'Popcorn Machine',
      description: 'High-quality popcorn machine designed for durability, convenience, and everyday use.',
      price: 'K700 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['machine', 'popcorn'],
      image: 'images/products/IMG-20260409-WA0006.jpg'
    },
    {
      id: 'p26',
      name: 'Dinnerware Set',
      description: 'High-quality dinnerware set designed for durability, convenience, and everyday use.',
      price: 'K280 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['dinnerware', 'set'],
      image: 'images/products/IMG-20260501-WA0012.jpg'
    },
    {
      id: 'p27',
      name: 'Lunch Box (Thermos Containers)',
      description: 'High-quality lunch box thermos containers designed for durability, convenience, and everyday use.',
      price: 'K170 000.00',
      promotion: '47%',
      sizes: 'Standard size',
      tags: ['thermos', 'box', 'containers', 'lunch'],
      image: 'images/products/IMG-20260501-WA0013.jpg'
    }
  ];

  const categoryMap = {
    'Kitchen Tools': ['kitchen', 'boiler', 'cooker', 'pots', 'fryer', 'tray', 'dish', 'rack', 'juice', 'carrier', 'plates', 'food', 'thermos', 'electric', 'cooking', 'dinnerware'],
    'Fashion and Clothing': ['jean', 'trouser', 'trousers', 'suits', 'shoes', 'jersey', 'fashion', 'cover', 'blanket', 'dress', 'flat', 'women'],
    'Household Tools': ['net', 'curtains', 'rug', 'sofa', 'basket', 'storage', 'home', 'decor', 'cushions', 'wall', 'tablecloths', 'dish', 'rack', 'tray'],
    'Sports Clothing': ['jersey', 'children', 'bicycle', 'bicycles', 'sports', 'active'],
    'Others': ['machine', 'popcorn', 'flask', 'vacuum']
  };

  function getAdminProducts() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_ADMIN_PRODUCTS) || '[]');
      return Array.isArray(stored) ? stored : [];
    } catch (error) {
      return [];
    }
  }

  function saveAdminProducts(products) {
    localStorage.setItem(STORAGE_ADMIN_PRODUCTS, JSON.stringify(products));
  }

  function getProducts() {
    return [...initialProducts, ...getAdminProducts()];
  }

  function getProductById(id) {
    return getProducts().find((product) => product.id === id);
  }

  function sanitize(text) {
    return String(text || '').toLowerCase();
  }

  function classifyCategories(product) {
    const text = `${product.name} ${product.description} ${product.tags.join(' ')}`.toLowerCase();
    const categories = new Set();
    Object.entries(categoryMap).forEach(([category, keys]) => {
      keys.forEach((keyword) => {
        if (text.includes(keyword.toLowerCase())) {
          categories.add(category);
        }
      });
    });
    if (categories.size === 0) categories.add('Others');
    return Array.from(categories);
  }

  function searchProducts(query) {
    const term = sanitize(query);
    if (!term) return getProducts();
    return getProducts().filter((product) => {
      return [product.name, product.description, product.price, product.sizes, ...product.tags]
        .some((value) => sanitize(value).includes(term));
    });
  }

  function addAdminProduct(payload) {
    const stored = getAdminProducts();
    const product = {
      id: `admin-${Date.now()}`,
      name: payload.name,
      description: payload.description,
      price: payload.price,
      promotion: payload.promotion,
      sizes: payload.sizes,
      tags: payload.tags,
      image: payload.image
    };
    stored.unshift(product);
    saveAdminProducts(stored);
    return product;
  }

  function getRelatedProducts(currentId) {
    const products = getProducts().filter((product) => product.id !== currentId);
    return products.slice(0, 4);
  }

  return {
    getProducts,
    getProductById,
    classifyCategories,
    searchProducts,
    addAdminProduct,
    getRelatedProducts,
    getCart() {
      try { return JSON.parse(localStorage.getItem(STORAGE_CART) || '[]'); } catch (error) { return []; }
    },
    saveCart(cart) {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    },
    addToCart(productId, quantity = 1) {
      const cart = this.getCart();
      const existing = cart.find((item) => item.id === productId);
      if (existing) {
        existing.quantity = Math.max(1, existing.quantity + quantity);
      } else {
        cart.push({ id: productId, quantity });
      }
      this.saveCart(cart);
    }
  };
})();

window.ProductStore = ProductStore;
