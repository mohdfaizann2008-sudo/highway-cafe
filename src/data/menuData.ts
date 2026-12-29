import type {
  GalleryImage,
  MenuItem,
  SpecialOffer,
  Testimonial,
} from '../types/index.ts';

export const FALLBACK_CAFE_IMAGE =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80';

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=85';

export const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85';

const PHOTO = {
  espresso:
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
  barista:
    'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
  latteArt:
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  cappuccino:
    'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80',
  icedCoffee:
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  cafeCounter:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  chai:
    'https://images.unsplash.com/photo-1528287942171-fbe365d1d9ac?auto=format&fit=crop&w=900&q=80',
  greenTea:
    'https://images.unsplash.com/photo-1517686469429-1ad5b4bfae9c?auto=format&fit=crop&w=900&q=80',
  burger:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  sandwich:
    'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
  pizzaPepperoni:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  pizzaMargherita:
    'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80',
  pasta:
    'https://images.unsplash.com/photo-1621996346565-e3d5d6281298?auto=format&fit=crop&w=900&q=80',
  fries:
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
  wings:
    'https://images.unsplash.com/photo-1544517175-98e4cc2b461b?auto=format&fit=crop&w=900&q=80',
  biryani:
    'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=900&q=80',
  biryaniVeg:
    'https://images.unsplash.com/photo-1559528896-c5310744cce8?auto=format&fit=crop&w=900&q=80',
  curry:
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
  curryPlate:
    'https://images.unsplash.com/photo-1742571217036-7c98da7c4491?auto=format&fit=crop&w=900&q=80',
  savoryBowl:
    'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
  brownie:
    'https://images.unsplash.com/photo-1461009312844-e80697a81cc7?auto=format&fit=crop&w=900&q=80',
  cheesecake:
    'https://images.unsplash.com/photo-1708175313856-8573b2bf8a3a?auto=format&fit=crop&w=900&q=80',
  basqueCake:
    'https://images.unsplash.com/photo-1623659194932-2029be969235?auto=format&fit=crop&w=900&q=80',
  tiramisu:
    'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80',
  waffles:
    'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80',
  iceCream:
    'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=900&q=80',
  mojito:
    'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=80',
};

export const MENU_ITEMS: MenuItem[] = [
  // ================= COFFEE (10) =================
  {
    id: 'coffee-espresso',
    name: 'Espresso',
    category: 'Coffee',
    price: 160,
    description:
      'Double-pulled single-origin Chikmagalur Arabica shot with rich hazelnut crema.',
    image: PHOTO.espresso,
    isVeg: true,
  },
  {
    id: 'coffee-americano',
    name: 'Americano',
    category: 'Coffee',
    price: 190,
    description:
      'Velvety double espresso lengthened over purified hot water for a crisp, clean finish.',
    image: PHOTO.barista,
    isVeg: true,
  },
  {
    id: 'coffee-cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    price: 240,
    description:
      'Equal harmony of bold espresso, steamed farm milk, and dense microfoam dusted with cocoa.',
    image: PHOTO.cappuccino,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'coffee-cafe-latte',
    name: 'Café Latte',
    category: 'Coffee',
    price: 250,
    description:
      'Silky steamed milk poured over artisan espresso with delicate hand-etched crema.',
    image: PHOTO.latteArt,
    isVeg: true,
  },
  {
    id: 'coffee-mocha',
    name: 'Mocha',
    category: 'Coffee',
    price: 270,
    description:
      'Dark Belgian couverture chocolate melted into fresh espresso and velvety milk.',
    image: PHOTO.cafeCounter,
    isVeg: true,
  },
  {
    id: 'coffee-flat-white',
    name: 'Flat White',
    category: 'Coffee',
    price: 250,
    description:
      'Ristretto-forward espresso folded with glossy micro-textured milk for coffee purists.',
    image: PHOTO.cappuccino,
    isVeg: true,
  },
  {
    id: 'coffee-caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Coffee',
    price: 290,
    description:
      'Madagascar vanilla steamed milk marked with espresso and house-simmered sea-salt caramel.',
    image: PHOTO.latteArt,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'coffee-cold-coffee',
    name: 'Cold Coffee',
    category: 'Coffee',
    price: 260,
    description:
      'Chilled signature roast blended with cream, brown sugar, and Madagascar vanilla gelato.',
    image: PHOTO.icedCoffee,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'coffee-iced-americano',
    name: 'Iced Americano',
    category: 'Coffee',
    price: 210,
    description:
      'Double espresso poured over crystal ice and chilled spring water for effortless refreshment.',
    image: PHOTO.icedCoffee,
    isVeg: true,
  },
  {
    id: 'coffee-vietnamese-coffee',
    name: 'Vietnamese Coffee',
    category: 'Coffee',
    price: 280,
    description:
      'Slow-dripped dark roast layered over sweet condensed milk and cracked ice.',
    image: PHOTO.espresso,
    isVeg: true,
    badge: 'Featured',
  },

  // ================= TEA (6) =================
  {
    id: 'tea-masala-chai',
    name: 'Masala Chai',
    category: 'Tea',
    price: 140,
    description:
      'Assam CTC simmered with crushed green cardamom, cloves, cinnamon bark, and fresh ginger.',
    image: PHOTO.chai,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'tea-green-tea',
    name: 'Green Tea',
    category: 'Tea',
    price: 150,
    description:
      'Delicate Himalayan first-flush whole leaves steeped for crisp botanical clarity.',
    image: PHOTO.greenTea,
    isVeg: true,
  },
  {
    id: 'tea-lemon-tea',
    name: 'Lemon Tea',
    category: 'Tea',
    price: 150,
    description:
      'Amber Darjeeling infusion brightened with fresh Gondhoraj lemon zest and wild honey.',
    image: PHOTO.greenTea,
    isVeg: true,
  },
  {
    id: 'tea-ginger-tea',
    name: 'Ginger Tea',
    category: 'Tea',
    price: 145,
    description:
      'Soothing highway brew infused with muddled organic ginger root and aromatic Assam leaves.',
    image: PHOTO.chai,
    isVeg: true,
  },
  {
    id: 'tea-peach-iced-tea',
    name: 'Peach Iced Tea',
    category: 'Tea',
    price: 210,
    description:
      'Cold-brewed black tea shaken with ripe orchard peach nectar and fresh mint.',
    image: PHOTO.mojito,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'tea-english-breakfast',
    name: 'English Breakfast Tea',
    category: 'Tea',
    price: 170,
    description:
      'Full-bodied single-estate black tea blend served in a stoneware pot with warm milk.',
    image: PHOTO.chai,
    isVeg: true,
  },

  // ================= BURGERS & SANDWICHES (8) =================
  {
    id: 'burger-classic-veg',
    name: 'Classic Veg Burger',
    category: 'Burgers & Sandwiches',
    price: 260,
    description:
      'Herb-crusted garden patty, aged cheddar, heirloom tomato, and truffle aioli in toasted brioche.',
    image: PHOTO.burger,
    isVeg: true,
  },
  {
    id: 'burger-chicken',
    name: 'Chicken Burger',
    category: 'Burgers & Sandwiches',
    price: 320,
    description:
      'Char-grilled herb chicken breast, caramelized onions, crisp lettuce, and smoky garlic mayo.',
    image: PHOTO.burger,
    isVeg: false,
  },
  {
    id: 'burger-cheese',
    name: 'Cheese Burger',
    category: 'Burgers & Sandwiches',
    price: 310,
    description:
      'Double melted sharp cheddar, house pickles, crisp greens, and spiced mustard glaze.',
    image: PHOTO.burger,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'burger-crispy-chicken',
    name: 'Crispy Chicken Burger',
    category: 'Burgers & Sandwiches',
    price: 350,
    description:
      'Buttermilk-brined crunchy chicken fillet with chipotle slaw and dill pickles on warm brioche.',
    image: PHOTO.burger,
    isVeg: false,
    badge: 'Bestseller',
  },
  {
    id: 'sandwich-club',
    name: 'Club Sandwich',
    category: 'Burgers & Sandwiches',
    price: 330,
    description:
      'Triple-decker sourdough toast layered with roasted chicken, cheddar, fried egg, and herb mayo.',
    image: PHOTO.sandwich,
    isVeg: false,
    badge: 'Featured',
  },
  {
    id: 'sandwich-grilled-cheese',
    name: 'Grilled Cheese Sandwich',
    category: 'Burgers & Sandwiches',
    price: 240,
    description:
      'Artisanal sourdough golden-pressed with gruyère, mozzarella, and caramelized garlic butter.',
    image: PHOTO.sandwich,
    isVeg: true,
  },
  {
    id: 'sandwich-paneer',
    name: 'Paneer Sandwich',
    category: 'Burgers & Sandwiches',
    price: 280,
    description:
      'Smoky tandoori-marinated malai paneer, mint chutney, and pickled shallots in multigrain bread.',
    image: PHOTO.sandwich,
    isVeg: true,
  },
  {
    id: 'sandwich-chicken-sub',
    name: 'Chicken Sub',
    category: 'Burgers & Sandwiches',
    price: 340,
    description:
      'Warm sesame baguette packed with roasted pepper chicken, olives, jalapeños, and herb vinaigrette.',
    image: PHOTO.sandwich,
    isVeg: false,
  },

  // ================= PIZZA (6) =================
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 390,
    description:
      '48-hour fermented sourdough crust, San Marzano tomato sauce, fior di latte, and fresh basil.',
    image: PHOTO.pizzaMargherita,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'pizza-farmhouse',
    name: 'Farmhouse Pizza',
    category: 'Pizza',
    price: 450,
    description:
      'Roasted bell peppers, cremini mushrooms, Kalamata olives, charred sweet corn, and mozzarella.',
    image: PHOTO.pizzaMargherita,
    isVeg: true,
  },
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni Pizza',
    category: 'Pizza',
    price: 540,
    description:
      'Crisp artisanal pepperoni cups, aged provolone, oregano oil, and blistered sourdough edge.',
    image: PHOTO.pizzaPepperoni,
    isVeg: false,
    badge: 'Bestseller',
  },
  {
    id: 'pizza-bbq-chicken',
    name: 'BBQ Chicken Pizza',
    category: 'Pizza',
    price: 520,
    description:
      'Hickory-smoked pulled chicken, red onion rings, cilantro, and bourbon BBQ glaze.',
    image: PHOTO.pizzaPepperoni,
    isVeg: false,
  },
  {
    id: 'pizza-four-cheese',
    name: 'Four Cheese Pizza',
    category: 'Pizza',
    price: 490,
    description:
      'Velvety blend of mozzarella, aged parmesan, creamy gorgonzola, and smoked scamorza.',
    image: PHOTO.pizzaMargherita,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'pizza-paneer-tikka',
    name: 'Paneer Tikka Pizza',
    category: 'Pizza',
    price: 480,
    description:
      'Char-grilled cottage cheese cubes, makhani drizzle, crispy capsicum, and pickled onions.',
    image: PHOTO.pizzaMargherita,
    isVeg: true,
  },

  // ================= PASTA (5) =================
  {
    id: 'pasta-alfredo',
    name: 'Alfredo Pasta',
    category: 'Pasta',
    price: 380,
    description:
      'Penne tossed in slow-simmered Parmigiano-Reggiano cream sauce, roasted garlic, and nutmeg.',
    image: PHOTO.pasta,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'pasta-arrabbiata',
    name: 'Arrabbiata Pasta',
    category: 'Pasta',
    price: 360,
    description:
      'Al dente penne coated in spicy crushed plum tomatoes, extra-virgin olive oil, and fresh basil.',
    image: PHOTO.pasta,
    isVeg: true,
  },
  {
    id: 'pasta-pink-sauce',
    name: 'Pink Sauce Pasta',
    category: 'Pasta',
    price: 390,
    description:
      'Silky blush emulsion of vine-ripened tomato reduction, cream, olives, and sweet basil.',
    image: PHOTO.pasta,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'pasta-pesto',
    name: 'Pesto Pasta',
    category: 'Pasta',
    price: 410,
    description:
      'Stone-ground Ligurian basil, toasted pine nuts, aged pecorino, and cold-pressed olive oil.',
    image: PHOTO.pasta,
    isVeg: true,
  },
  {
    id: 'pasta-chicken-alfredo',
    name: 'Chicken Alfredo Pasta',
    category: 'Pasta',
    price: 440,
    description:
      'Herb-seared chicken strips folded into rich parmesan cream sauce with cracked black pepper.',
    image: PHOTO.pasta,
    isVeg: false,
    badge: 'Bestseller',
  },

  // ================= STARTERS (8) =================
  {
    id: 'starter-french-fries',
    name: 'French Fries',
    category: 'Starters',
    price: 180,
    description:
      'Double-cooked skin-on Russet batons tossed in flaky Maldon sea salt.',
    image: PHOTO.fries,
    isVeg: true,
  },
  {
    id: 'starter-peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'Starters',
    price: 210,
    description:
      'Golden crisp fries dusted with smoky bird’s-eye chili spice and served with garlic dip.',
    image: PHOTO.fries,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'starter-loaded-cheese-fries',
    name: 'Loaded Cheese Fries',
    category: 'Starters',
    price: 270,
    description:
      'Crisp fries smothered in aged cheddar fondue, pickled jalapeños, and scallion confetti.',
    image: PHOTO.fries,
    isVeg: true,
  },
  {
    id: 'starter-garlic-bread',
    name: 'Garlic Bread',
    category: 'Starters',
    price: 220,
    description:
      'Toasted ciabatta brushed with roasted confit garlic butter, herbs, and melted mozzarella.',
    image: PHOTO.sandwich,
    isVeg: true,
  },
  {
    id: 'starter-chicken-nuggets',
    name: 'Chicken Nuggets',
    category: 'Starters',
    price: 280,
    description:
      'Tender panko-crusted chicken morsels served golden with honey-mustard dip.',
    image: PHOTO.wings,
    isVeg: false,
  },
  {
    id: 'starter-onion-rings',
    name: 'Onion Rings',
    category: 'Starters',
    price: 210,
    description:
      'Thick-cut sweet onions in airy golden batter with smoky paprika ranch.',
    image: PHOTO.fries,
    isVeg: true,
  },
  {
    id: 'starter-mozzarella-sticks',
    name: 'Mozzarella Sticks',
    category: 'Starters',
    price: 290,
    description:
      'Crisp herb-breaded Italian mozzarella batons paired with warm arrabbiata dip.',
    image: PHOTO.fries,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'starter-chicken-wings',
    name: 'Chicken Wings',
    category: 'Starters',
    price: 360,
    description:
      'Crispy-glazed wings tossed in caramelized honey-sriracha butter and toasted sesame.',
    image: PHOTO.wings,
    isVeg: false,
    badge: 'Bestseller',
  },

  // ================= MAIN COURSE (9) =================
  {
    id: 'main-grilled-chicken',
    name: 'Grilled Chicken',
    category: 'Main Course',
    price: 540,
    description:
      'Rosemary-thyme marinated chicken supreme with truffle mash, charred greens, and jus.',
    image: PHOTO.curryPlate,
    isVeg: false,
    badge: 'Featured',
  },
  {
    id: 'main-chicken-biryani',
    name: 'Chicken Biryani',
    category: 'Main Course',
    price: 460,
    description:
      'Saffron-kissed aged basmati slow-cooked on dum with spiced chicken, mint, and burhani raita.',
    image: PHOTO.biryani,
    isVeg: false,
    badge: 'Bestseller',
  },
  {
    id: 'main-veg-biryani',
    name: 'Veg Biryani',
    category: 'Main Course',
    price: 390,
    description:
      'Fragrant long-grain basmati layered with seasonal vegetables, rose water, and roasted cashews.',
    image: PHOTO.biryaniVeg,
    isVeg: true,
  },
  {
    id: 'main-butter-chicken',
    name: 'Butter Chicken',
    category: 'Main Course',
    price: 490,
    description:
      'Char-grilled tandoori chicken simmered in velvety fenugreek tomato butter gravy with garlic naan.',
    image: PHOTO.curry,
    isVeg: false,
    badge: 'Bestseller',
  },
  {
    id: 'main-paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    price: 430,
    description:
      'Soft malai cottage cheese simmered in rich heirloom tomato cashew makhani sauce with butter naan.',
    image: PHOTO.curry,
    isVeg: true,
  },
  {
    id: 'main-fried-rice',
    name: 'Fried Rice',
    category: 'Main Course',
    price: 310,
    description:
      'High-flame wok-tossed jasmine rice with charred scallions, snow peas, and toasted sesame.',
    image: PHOTO.biryaniVeg,
    isVeg: true,
  },
  {
    id: 'main-chicken-fried-rice',
    name: 'Chicken Fried Rice',
    category: 'Main Course',
    price: 370,
    description:
      'Smoky wok-seared rice with tender chicken, golden egg ribbons, and soy-chili oil.',
    image: PHOTO.biryani,
    isVeg: false,
  },
  {
    id: 'main-veg-noodles',
    name: 'Veg Noodles',
    category: 'Main Course',
    price: 300,
    description:
      'Hand-pulled wok noodles tossed with crisp julienned peppers, shiitake, and dark soy.',
    image: PHOTO.savoryBowl,
    isVeg: true,
  },
  {
    id: 'main-chicken-noodles',
    name: 'Chicken Noodles',
    category: 'Main Course',
    price: 360,
    description:
      'Street-luxury wok noodles seared with velvet chicken, charred garlic, and spring onions.',
    image: PHOTO.savoryBowl,
    isVeg: false,
  },

  // ================= DESSERTS (7) =================
  {
    id: 'dessert-chocolate-brownie',
    name: 'Chocolate Brownie',
    category: 'Desserts',
    price: 240,
    description:
      'Warm 70% dark chocolate walnut fudge brownie finished with sea-salt flakes.',
    image: PHOTO.brownie,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'dessert-lava-cake',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    price: 280,
    description:
      'Crisp-edged single-origin cocoa soufflé cake with molten ganache center and vanilla bean scoop.',
    image: PHOTO.brownie,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'dessert-cheesecake',
    name: 'Cheesecake',
    category: 'Desserts',
    price: 320,
    description:
      'Caramelized Basque-meets-New-York vanilla cheesecake served with seasonal berry compote.',
    image: PHOTO.cheesecake,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'dessert-tiramisu',
    name: 'Tiramisu',
    category: 'Desserts',
    price: 340,
    description:
      'Espresso-soaked savoiardi layered with whipped mascarpone zabaglione and bitter Valrhona cocoa.',
    image: PHOTO.tiramisu,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'dessert-waffles',
    name: 'Waffles',
    category: 'Desserts',
    price: 290,
    description:
      'Crisp Belgian pearl-sugar waffles crowned with warm maple butter, berries, and chantilly.',
    image: PHOTO.waffles,
    isVeg: true,
  },
  {
    id: 'dessert-chocolate-pancakes',
    name: 'Chocolate Pancakes',
    category: 'Desserts',
    price: 290,
    description:
      'Fluffy cocoa buttermilk stack layered with hazelnut praline ganache and roasted almonds.',
    image: PHOTO.waffles,
    isVeg: true,
  },
  {
    id: 'dessert-ice-cream',
    name: 'Ice Cream',
    category: 'Desserts',
    price: 190,
    description:
      'Artisanal small-batch duo: Madagascar vanilla bean & roasted Belgian dark chocolate.',
    image: PHOTO.iceCream,
    isVeg: true,
  },

  // ================= MILKSHAKES & BEVERAGES (9) =================
  {
    id: 'bev-chocolate-milkshake',
    name: 'Chocolate Milkshake',
    category: 'Milkshakes & Beverages',
    price: 260,
    description:
      'Belgian cocoa gelato spun thick with chilled whole milk and dark chocolate shavings.',
    image: PHOTO.icedCoffee,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'bev-oreo-milkshake',
    name: 'Oreo Milkshake',
    category: 'Milkshakes & Beverages',
    price: 270,
    description:
      'Crushed cocoa cookies blended with vanilla cream gelato and whipped chantilly.',
    image: PHOTO.icedCoffee,
    isVeg: true,
  },
  {
    id: 'bev-strawberry-milkshake',
    name: 'Strawberry Milkshake',
    category: 'Milkshakes & Beverages',
    price: 260,
    description:
      'Mahabaleshwar strawberry compote spun with chilled cream and berry crumble.',
    image: PHOTO.iceCream,
    isVeg: true,
  },
  {
    id: 'bev-vanilla-milkshake',
    name: 'Vanilla Milkshake',
    category: 'Milkshakes & Beverages',
    price: 240,
    description:
      'Pure Madagascar bourbon vanilla bean ice cream whipped to a silky highway classic.',
    image: PHOTO.iceCream,
    isVeg: true,
  },
  {
    id: 'bev-mango-smoothie',
    name: 'Mango Smoothie',
    category: 'Milkshakes & Beverages',
    price: 250,
    description:
      'Sun-ripened Alphonso mango purée blended with probiotic Greek yogurt and honey.',
    image: PHOTO.mojito,
    isVeg: true,
    badge: 'Featured',
  },
  {
    id: 'bev-fresh-lime-soda',
    name: 'Fresh Lime Soda',
    category: 'Milkshakes & Beverages',
    price: 150,
    description:
      'Hand-pressed Kagzi lime with chilled sparkling water, mint, and black salt.',
    image: PHOTO.mojito,
    isVeg: true,
  },
  {
    id: 'bev-mojito',
    name: 'Mojito',
    category: 'Milkshakes & Beverages',
    price: 210,
    description:
      'Zero-proof refresher with muddled garden mint, fresh lime wedges, cane syrup, and soda.',
    image: PHOTO.mojito,
    isVeg: true,
    badge: 'Bestseller',
  },
  {
    id: 'bev-fresh-juices',
    name: 'Fresh Juices',
    category: 'Milkshakes & Beverages',
    price: 220,
    description:
      'Cold-pressed seasonal Valencia orange, pomegranate, or watermelon pressed to order.',
    image: PHOTO.mojito,
    isVeg: true,
  },
  {
    id: 'bev-mineral-water',
    name: 'Mineral Water',
    category: 'Milkshakes & Beverages',
    price: 60,
    description:
      'Chilled Himalayan natural spring mineral water served in a 750ml glass bottle.',
    image: PHOTO.mojito,
    isVeg: true,
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-sunrise-drive',
    title: 'Sunrise Highway Express',
    tag: 'Morning Ritual • Save 22%',
    description:
      'Two Cappuccinos paired with a Golden Grilled Cheese Sandwich and Crisp Waffles to start the drive right.',
    price: 780,
    originalPrice: 1010,
    image: PHOTO.waffles,
    comboItemIds: [
      'coffee-cappuccino',
      'sandwich-grilled-cheese',
      'dessert-waffles',
    ],
  },
  {
    id: 'offer-artisan-duo',
    title: 'Artisan Pizza & Cold Brew Duo',
    tag: 'Travellers’ Favorite • Save 18%',
    description:
      'Stone-baked Margherita Pizza, Peri Peri Fries, and two signature Cold Coffees crafted for two.',
    price: 920,
    originalPrice: 1120,
    image: PHOTO.pizzaMargherita,
    comboItemIds: [
      'pizza-margherita',
      'starter-peri-peri-fries',
      'coffee-cold-coffee',
    ],
  },
  {
    id: 'offer-twilight-feast',
    title: 'Twilight Biryani & Chai Feast',
    tag: 'Evening Lounge • Save 20%',
    description:
      'Dum Chicken Biryani, crispy Chicken Wings, warm Chocolate Brownie, and two Masala Chais.',
    price: 1060,
    originalPrice: 1340,
    image: PHOTO.biryani,
    comboItemIds: [
      'main-chicken-biryani',
      'starter-chicken-wings',
      'dessert-chocolate-brownie',
      'tea-masala-chai',
    ],
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gal-1',
    title: 'Sunlit Brass & Espresso Lounge',
    tag: 'Café Interior',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
    layout: 'tall',
  },
  {
    id: 'gal-2',
    title: 'Single-Origin Pour & Latte Art',
    tag: 'Roastery Bar',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
    layout: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Timber-Clad Pavilion Dining',
    tag: 'Lounge Seating',
    image:
      'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'gal-4',
    title: 'Wood-Fired Sourdough Pizzas',
    tag: 'Artisan Kitchen',
    image: PHOTO.pizzaPepperoni,
  },
  {
    id: 'gal-5',
    title: 'Evening Veranda Ambience',
    tag: 'Outdoor Patio',
    image: ABOUT_IMAGE,
    layout: 'wide',
  },
  {
    id: 'gal-6',
    title: 'Velvet Basque Cheesecake',
    tag: 'Patisserie',
    image: PHOTO.basqueCake,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Aarav Mehta',
    route: 'Mumbai → Pune Expressway',
    rating: 5,
    quote:
      'We planned a 15-minute coffee pitstop and stayed nearly two hours. The Vietnamese Coffee and Four Cheese Pizza rival the finest city bistros.',
    favoriteOrder: 'Vietnamese Coffee & Four Cheese Pizza',
  },
  {
    id: 'rev-2',
    name: 'Nandini Kulkarni',
    route: 'Weekend Road-Tripper',
    rating: 5,
    quote:
      'Spotless acoustic calm right off the highway. Plush armchairs, fast EV bays, and a Masala Chai that tastes like home elevated to luxury.',
    favoriteOrder: 'Masala Chai & Paneer Sandwich',
  },
  {
    id: 'rev-3',
    name: 'Rohan & Meera Kapoor',
    route: 'Delhi → Jaipur Corridor',
    rating: 5,
    quote:
      'Rare to find a highway café where Chicken Biryani, Alfredo Pasta, and Tiramisu are all executed with genuine culinary restraint.',
    favoriteOrder: 'Chicken Biryani & Tiramisu',
  },
];
