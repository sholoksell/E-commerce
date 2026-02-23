const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');

const MONGODB_URI = 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce?retryWrites=true&w=majority';

async function checkGadgets() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Check Gadgets
    console.log('=== GADGETS & ELECTRONICS ===');
    const gadgetCategories = await Category.find({
      $or: [
        { slug: /gadget/i },
        { slug: /mobile/i },
        { slug: /audio/i },
        { slug: /smart-device/i },
        { slug: /computer/i },
        { slug: /camera/i },
        { slug: /headphone/i },
        { slug: /power-bank/i },
        { slug: /smart-watch/i },
        { slug: /electronic/i }
      ]
    });
    console.log('Gadget categories found:', gadgetCategories.length);
    gadgetCategories.forEach(cat => console.log(`  - ${cat.name} (${cat.slug})`));
    
    const gadgetProducts = await Product.find({
      categoryId: { $in: gadgetCategories.map(c => c._id) }
    }).select('name categoryId').populate('categoryId', 'name slug');
    console.log(`\nGadget products: ${gadgetProducts.length}`);
    gadgetProducts.forEach(p => console.log(`  - ${p.name} (${p.categoryId.name})`));

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
  }
}

checkGadgets();
