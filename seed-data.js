const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/food-ordering-app')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ Error:', err));

const restaurantSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
  cuisine: String,
  rating: Number,
  deliveryTime: String,
  minOrder: Number,
  isActive: Boolean,
  createdAt: { type: Date, default: Date.now }
});

const menuItemSchema = new mongoose.Schema({
  restaurantId: mongoose.Schema.Types.ObjectId,
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  isAvailable: Boolean,
  createdAt: { type: Date, default: Date.now }
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
const MenuItem = mongoose.model('MenuItem', menuItemSchema);

async function seedData() {
  try {
    await Restaurant.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('🗑️ Cleared old data\n');

    // ========== RESTAURANT 1: Pizza Palace ==========
    const restaurant1 = await Restaurant.create({
      name: 'Pizza Palace',
      description: 'Authentic Italian pizzas with fresh ingredients and wood-fired perfection',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
      cuisine: 'Italian, Pizza',
      rating: 4.5,
      deliveryTime: '30-35 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 2: Burger King ==========
    const restaurant2 = await Restaurant.create({
      name: 'Burger King',
      description: 'Flame-grilled burgers and crispy fries delivered fast',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
      cuisine: 'American, Fast Food',
      rating: 4.2,
      deliveryTime: '25-30 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 3: Biryani House ==========
    const restaurant3 = await Restaurant.create({
      name: 'Biryani House',
      description: 'Traditional Hyderabadi biryani and authentic Indian curries',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      cuisine: 'Indian, Biryani',
      rating: 4.7,
      deliveryTime: '35-40 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 4: Sushi Express ==========
    const restaurant4 = await Restaurant.create({
      name: 'Sushi Express',
      description: 'Fresh Japanese sushi, sashimi and authentic Asian flavors',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
      cuisine: 'Japanese, Sushi',
      rating: 4.6,
      deliveryTime: '40-45 mins',
      minOrder: 200,
      isActive: true
    });

    // ========== RESTAURANT 5: Taco Fiesta ==========
    const restaurant5 = await Restaurant.create({
      name: 'Taco Fiesta',
      description: 'Authentic Mexican tacos, burritos and nachos',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400',
      cuisine: 'Mexican, Tacos',
      rating: 4.3,
      deliveryTime: '30-35 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 6: Pasta Paradise ==========
    const restaurant6 = await Restaurant.create({
      name: 'Pasta Paradise',
      description: 'Creamy Italian pasta and fresh salads',
      image: 'https://images.unsplash.com/photo-1498579397066-22750a3cb424?w=400',
      cuisine: 'Italian, Pasta',
      rating: 4.4,
      deliveryTime: '35-40 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 7: Wok & Roll ==========
    const restaurant7 = await Restaurant.create({
      name: 'Wok & Roll',
      description: 'Chinese stir-fry noodles, fried rice and dim sum',
      image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400',
      cuisine: 'Chinese, Asian',
      rating: 4.1,
      deliveryTime: '30-35 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 8: Dessert Dreams ==========
    const restaurant8 = await Restaurant.create({
      name: 'Dessert Dreams',
      description: 'Heavenly cakes, pastries, ice cream and sweet treats',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400',
      cuisine: 'Desserts, Bakery',
      rating: 4.8,
      deliveryTime: '25-30 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 9: Health Hub ==========
    const restaurant9 = await Restaurant.create({
      name: 'Health Hub',
      description: 'Fresh salads, smoothie bowls and healthy meal options',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      cuisine: 'Healthy, Salads',
      rating: 4.5,
      deliveryTime: '25-30 mins',
      minOrder: 0,
      isActive: true
    });

    // ========== RESTAURANT 10: Cafe Mocha ==========
    const restaurant10 = await Restaurant.create({
      name: 'Cafe Mocha',
      description: 'Premium coffee, sandwiches and breakfast all day',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
      cuisine: 'Cafe, Coffee',
      rating: 4.4,
      deliveryTime: '20-25 mins',
      minOrder: 0,
      isActive: true
    });

    console.log('✅ Added 10 restaurants\n');

    // ========================================
    // MENU ITEMS
    // ========================================

    console.log('📝 Adding menu items...\n');

    // ----- Pizza Palace Menu (12 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant1._id,
        name: 'Margherita Pizza',
        description: 'Classic cheese and tomato with fresh basil',
        price: 299,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Pepperoni Pizza',
        description: 'Spicy pepperoni with extra mozzarella cheese',
        price: 399,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Veggie Supreme',
        description: 'Bell peppers, onions, mushrooms, olives',
        price: 349,
        image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'BBQ Chicken Pizza',
        description: 'Grilled chicken with BBQ sauce',
        price: 429,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Four Cheese Pizza',
        description: 'Mozzarella, cheddar, parmesan, gorgonzola',
        price: 449,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Paneer Tikka Pizza',
        description: 'Indian-style pizza with paneer tikka',
        price: 379,
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Hawaiian Pizza',
        description: 'Ham and pineapple classic',
        price: 389,
        image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Garlic Bread',
        description: 'Toasted bread with garlic butter',
        price: 129,
        image: 'https://images.unsplash.com/photo-1573140401552-3fab0b24f2ab?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Cheese Garlic Bread',
        description: 'Garlic bread loaded with cheese',
        price: 159,
        image: 'https://images.unsplash.com/photo-1619095252864-dd009a39c7e5?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Pizza Fries',
        description: 'Fries topped with pizza sauce and cheese',
        price: 149,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Coke',
        description: 'Chilled Coca-Cola',
        price: 60,
        image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant1._id,
        name: 'Chocolate Lava Cake',
        description: 'Warm molten chocolate cake',
        price: 149,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Burger King Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant2._id,
        name: 'Classic Beef Burger',
        description: 'Juicy beef patty with lettuce, tomato, cheese',
        price: 149,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Veggie Burger',
        description: 'Plant-based patty with fresh vegetables',
        price: 129,
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Chicken Burger',
        description: 'Crispy fried chicken with mayo',
        price: 159,
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Double Cheese Burger',
        description: 'Two patties with double cheese',
        price: 199,
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'French Fries',
        description: 'Crispy golden fries',
        price: 89,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Cheese Fries',
        description: 'Fries loaded with melted cheese',
        price: 119,
        image: 'https://images.unsplash.com/photo-1630431341973-026b1c0e5c45?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Chicken Nuggets',
        description: '6 pieces crispy chicken nuggets',
        price: 139,
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Onion Rings',
        description: 'Crispy battered onion rings',
        price: 99,
        image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Milkshake - Chocolate',
        description: 'Thick chocolate milkshake',
        price: 129,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant2._id,
        name: 'Pepsi',
        description: 'Chilled Pepsi',
        price: 60,
        image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=300',
        category: 'Beverage',
        isAvailable: true
      }
    ]);

    // ----- Biryani House Menu (12 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant3._id,
        name: 'Chicken Biryani',
        description: 'Aromatic basmati rice with tender chicken',
        price: 249,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Mutton Biryani',
        description: 'Rich and flavorful mutton biryani',
        price: 299,
        image: 'https://images.unsplash.com/photo-1633945274309-7b5ab0b3c3ef?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Veg Biryani',
        description: 'Fragrant rice with mixed vegetables',
        price: 199,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Egg Biryani',
        description: 'Boiled eggs in aromatic rice',
        price: 179,
        image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Chicken 65',
        description: 'Spicy fried chicken appetizer',
        price: 179,
        image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Paneer Tikka',
        description: 'Grilled cottage cheese cubes',
        price: 159,
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Butter Chicken',
        description: 'Creamy tomato-based chicken curry',
        price: 269,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Dal Makhani',
        description: 'Creamy black lentils',
        price: 149,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Raita',
        description: 'Cooling yogurt with cucumber',
        price: 49,
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Naan',
        description: 'Soft Indian flatbread',
        price: 39,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Gulab Jamun (2 pcs)',
        description: 'Sweet milk-solid dessert',
        price: 69,
        image: 'https://images.unsplash.com/photo-1571167508077-0ccfeb7ba1f8?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant3._id,
        name: 'Lassi',
        description: 'Sweet yogurt drink',
        price: 79,
        image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=300',
        category: 'Beverage',
        isAvailable: true
      }
    ]);

    // ----- Sushi Express Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant4._id,
        name: 'California Roll',
        description: 'Crab, avocado, cucumber roll',
        price: 299,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Salmon Nigiri (4 pcs)',
        description: 'Fresh salmon over rice',
        price: 349,
        image: 'https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Veggie Roll',
        description: 'Cucumber, avocado, carrot roll',
        price: 249,
        image: 'https://images.unsplash.com/photo-1617196035796-4fdb3e4c9e7e?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Dragon Roll',
        description: 'Eel, cucumber, avocado',
        price: 399,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Tuna Sashimi (6 pcs)',
        description: 'Fresh sliced tuna',
        price: 379,
        image: 'https://images.unsplash.com/photo-1580959375944-1ab5ba1c23b1?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Tempura Prawns',
        description: 'Crispy fried prawns',
        price: 329,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Edamame',
        description: 'Steamed soybeans',
        price: 129,
        image: 'https://images.unsplash.com/photo-1597305877032-0668b3b6413a?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Miso Soup',
        description: 'Traditional Japanese soup',
        price: 99,
        image: 'https://images.unsplash.com/photo-1606850780554-b55847cae1ea?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Green Tea',
        description: 'Hot Japanese green tea',
        price: 79,
        image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant4._id,
        name: 'Mochi Ice Cream (3 pcs)',
        description: 'Japanese rice cake ice cream',
        price: 179,
        image: 'https://images.unsplash.com/photo-1582716401667-ca71a6a1d6f8?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Taco Fiesta Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant5._id,
        name: 'Chicken Tacos (3 pcs)',
        description: 'Grilled chicken with salsa',
        price: 199,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Beef Tacos (3 pcs)',
        description: 'Seasoned beef with toppings',
        price: 219,
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Veggie Tacos (3 pcs)',
        description: 'Black beans and vegetables',
        price: 179,
        image: 'https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Chicken Burrito',
        description: 'Large tortilla wrap with chicken',
        price: 249,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Veggie Burrito',
        description: 'Beans, rice, veggies wrap',
        price: 219,
        image: 'https://images.unsplash.com/photo-1641420583078-296eac171e1e?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Nachos Supreme',
        description: 'Tortilla chips with cheese, salsa',
        price: 169,
        image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Quesadilla',
        description: 'Cheese-filled tortilla',
        price: 189,
        image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Guacamole & Chips',
        description: 'Fresh avocado dip with chips',
        price: 149,
        image: 'https://images.unsplash.com/photo-1623961990415-e1fff6ddbc16?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Mexican Rice Bowl',
        description: 'Rice with beans and veggies',
        price: 159,
        image: 'https://images.unsplash.com/photo-1598511757337-fe2cafc31ba1?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant5._id,
        name: 'Churros',
        description: 'Sweet fried dough with chocolate',
        price: 129,
        image: 'https://images.unsplash.com/photo-1630680980726-0037be5f6a21?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Pasta Paradise Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant6._id,
        name: 'Spaghetti Carbonara',
        description: 'Creamy pasta with bacon',
        price: 279,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Penne Arrabiata',
        description: 'Spicy tomato sauce pasta',
        price: 249,
        image: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Fettuccine Alfredo',
        description: 'Creamy white sauce pasta',
        price: 269,
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Lasagna',
        description: 'Layered pasta with meat sauce',
        price: 319,
        image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Pesto Pasta',
        description: 'Basil pesto with pine nuts',
        price: 289,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Mac & Cheese',
        description: 'Classic cheesy macaroni',
        price: 199,
        image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Caesar Salad',
        description: 'Romaine lettuce with dressing',
        price: 179,
        image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Garlic Bread Sticks',
        description: 'Soft breadsticks with garlic',
        price: 119,
        image: 'https://images.unsplash.com/photo-1573140401552-3fab0b24f2ab?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Iced Tea',
        description: 'Refreshing lemon iced tea',
        price: 79,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant6._id,
        name: 'Tiramisu',
        description: 'Italian coffee dessert',
        price: 169,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Wok & Roll Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant7._id,
        name: 'Chicken Fried Rice',
        description: 'Wok-tossed rice with chicken',
        price: 199,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Veg Fried Rice',
        description: 'Mixed vegetables fried rice',
        price: 169,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles Indo-Chinese style',
        price: 179,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Chicken Noodles',
        description: 'Noodles with chicken and veggies',
        price: 209,
        image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Chilli Chicken',
        description: 'Spicy chicken with peppers',
        price: 249,
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Manchurian (Dry)',
        description: 'Fried veggie balls in sauce',
        price: 189,
        image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Spring Rolls (4 pcs)',
        description: 'Crispy vegetable rolls',
        price: 139,
        image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Sweet & Sour Chicken',
        description: 'Tangy sweet chicken',
        price: 239,
        image: 'https://images.unsplash.com/photo-1603073006292-72042e540d9f?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Hot & Sour Soup',
        description: 'Spicy Chinese soup',
        price: 119,
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant7._id,
        name: 'Fortune Cookie',
        description: 'Traditional Chinese cookie',
        price: 29,
        image: 'https://images.unsplash.com/photo-1576072446881-c99d8a9f5e3f?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Dessert Dreams Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant8._id,
        name: 'Chocolate Cake Slice',
        description: 'Rich chocolate layer cake',
        price: 149,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Red Velvet Cake',
        description: 'Classic red velvet with cream cheese',
        price: 169,
        image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Cheesecake',
        description: 'New York style cheesecake',
        price: 189,
        image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Brownie with Ice Cream',
        description: 'Warm brownie with vanilla ice cream',
        price: 159,
        image: 'https://images.unsplash.com/photo-1606312619070-d48b4ccd8e46?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Vanilla Ice Cream (2 scoops)',
        description: 'Premium vanilla ice cream',
        price: 99,
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Chocolate Ice Cream (2 scoops)',
        description: 'Rich chocolate ice cream',
        price: 99,
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Strawberry Ice Cream (2 scoops)',
        description: 'Fresh strawberry ice cream',
        price: 109,
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Chocolate Mousse',
        description: 'Light and fluffy chocolate dessert',
        price: 139,
        image: 'https://images.unsplash.com/photo-1606312617954-1a0d47fba5ef?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Cupcake (3 pcs)',
        description: 'Assorted cupcakes',
        price: 129,
        image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant8._id,
        name: 'Macarons (6 pcs)',
        description: 'French almond cookies',
        price: 179,
        image: 'https://images.unsplash.com/photo-1571506165871-ee72a35f28f8?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Health Hub Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant9._id,
        name: 'Greek Salad',
        description: 'Feta cheese, olives, cucumber, tomatoes',
        price: 199,
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Caesar Salad with Chicken',
        description: 'Grilled chicken on romaine',
        price: 249,
        image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Quinoa Bowl',
        description: 'Quinoa with roasted vegetables',
        price: 229,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Acai Bowl',
        description: 'Acai smoothie bowl with fruits',
        price: 269,
        image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Protein Smoothie',
        description: 'Banana, peanut butter, protein powder',
        price: 179,
        image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Green Smoothie',
        description: 'Spinach, apple, banana, ginger',
        price: 159,
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Avocado Toast',
        description: 'Whole grain bread with avocado',
        price: 189,
        image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Grilled Chicken Wrap',
        description: 'Whole wheat wrap with grilled chicken',
        price: 219,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Fresh Juice - Orange',
        description: 'Freshly squeezed orange juice',
        price: 99,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant9._id,
        name: 'Chia Pudding',
        description: 'Chia seeds with almond milk and berries',
        price: 149,
        image: 'https://images.unsplash.com/photo-1541716991701-75489c0c6c2e?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    // ----- Cafe Mocha Menu (10 items) -----
    await MenuItem.create([
      {
        restaurantId: restaurant10._id,
        name: 'Cappuccino',
        description: 'Espresso with steamed milk foam',
        price: 129,
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Latte',
        description: 'Espresso with steamed milk',
        price: 139,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Americano',
        description: 'Espresso with hot water',
        price: 109,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Cold Coffee',
        description: 'Iced coffee with milk',
        price: 149,
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Mocha',
        description: 'Chocolate espresso drink',
        price: 159,
        image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=300',
        category: 'Beverage',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Croissant',
        description: 'Buttery French pastry',
        price: 99,
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Blueberry Muffin',
        description: 'Fresh blueberry muffin',
        price: 89,
        image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300',
        category: 'Dessert',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Sandwich - Club',
        description: 'Triple-decker chicken sandwich',
        price: 179,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300',
        category: 'Non-Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Veggie Sandwich',
        description: 'Fresh vegetables with cheese',
        price: 149,
        image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300',
        category: 'Veg',
        isAvailable: true
      },
      {
        restaurantId: restaurant10._id,
        name: 'Chocolate Chip Cookie',
        description: 'Warm chocolate chip cookie',
        price: 69,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300',
        category: 'Dessert',
        isAvailable: true
      }
    ]);

    console.log('✅ Added 100+ menu items');
    console.log('\n🎉 DATABASE POPULATED SUCCESSFULLY!');
    console.log('📊 Summary:');
    console.log('   - 10 Restaurants');
    console.log('   - 100+ Food Items');
    console.log('   - Mix of Veg, Non-Veg, Beverages, Desserts\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedData();