require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce';

async function checkAllTabs() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Tab 1: Fresh Vegetables
    const vegProducts = await Product.find({
      categoryId: { $exists: true }
    }).populate('categoryId');
    
    const veggies = vegProducts.filter(p => 
      p.categoryId && ['fresh-vegetables', 'fresh-fruits', 'fresh-produce'].includes(p.categoryId.slug)
    );
    console.log(`🥬 Fresh Vegetables: ${veggies.length} products`);
    
    // Tab 2: Eggs & Cereals
    const eggs = vegProducts.filter(p => 
      p.categoryId && ['eggs', 'brown-eggs', 'white-eggs', 'duck-eggs', 'quail-eggs', 'breakfast-cereals'].includes(p.categoryId.slug)
    );
    console.log(`🥚 Eggs & Cereals: ${eggs.length} products`);
    
    // Tab 3: Frozen Snacks
    const frozen = vegProducts.filter(p => 
      p.categoryId && ['dairy-and-frozen', 'ice-cream', 'frozen-vegetables', 'frozen-snacks', 'yogurt'].includes(p.categoryId.slug)
    );
    console.log(`❄️ Frozen Snacks: ${frozen.length} products`);
    
    // Tab 4: Diabetic Corner
    const diabetic = vegProducts.filter(p => 
      p.categoryId && ['health-supplements', 'beauty-and-health'].includes(p.categoryId.slug)
    );
    console.log(`💊 Diabetic Corner: ${diabetic.length} products`);
    
    console.log(`\n✅ TOTAL: ${veggies.length + eggs.length + frozen.length + diabetic.length} products across all tabs`);

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkAllTabs();
