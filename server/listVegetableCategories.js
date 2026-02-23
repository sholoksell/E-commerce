const mongoose = require('mongoose');
const Category = require('./models/Category');

const uri = 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce?retryWrites=true&w=majority';

async function listVegetableCategories() {
  try {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');

    // Find categories related to vegetables
    const categories = await Category.find({
      $or: [
        { slug: /vegetable/i },
        { slug: /produce/i },
        { slug: /fruit/i },
        { 'name.en': /vegetable/i },
        { 'name.en': /produce/i },
        { 'name.en': /fruit/i }
      ]
    }).select('name slug');

    console.log('\n📦 Vegetable/Produce Categories:');
    categories.forEach(cat => {
      console.log(`- ${cat.name.en} (slug: ${cat.slug})`);
    });

    console.log(`\n✅ Found ${categories.length} categories`);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
  }
}

listVegetableCategories();
