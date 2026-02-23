require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product = require('./models/Product');

const MONGODB_URI = 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce';

async function quickCheck() {
  try {
    await mongoose.connect(MONGODB_URI);

    const allProducts = await Product.find({ categoryId: { $exists: true } }).populate('categoryId');

    const eggsCereals = allProducts.filter(p => 
      p.categoryId && ['eggs', 'brown-eggs', 'white-eggs', 'duck-eggs', 'quail-eggs', 'breakfast-cereals'].includes(p.categoryId.slug)
    );

    const eggs = eggsCereals.filter(p => !p.categoryId.slug.includes('cereal'));
    const cereals = eggsCereals.filter(p => p.categoryId.slug.includes('cereal'));

    console.log('\n🥚 EGGS & CEREALS TAB:');
    console.log(`├─ Egg products: ${eggs.length}`);
    eggs.forEach(p => console.log(`│  • ${p.name} (৳${p.price})`));
    console.log(`├─ Cereal products: ${cereals.length}`);
    console.log(`└─ Total: ${eggsCereals.length} products\n`);

    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

quickCheck();
