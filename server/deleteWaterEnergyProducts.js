const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce?retryWrites=true&w=majority&appName=Cluster0';

async function deleteProducts() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const productsToDelete = [
      'Spa Mineral Water',
      'Mum Water 1L',
      'Speed Energy Drink'
    ];

    console.log('🗑️  Deleting products...\n');

    for (const productName of productsToDelete) {
      const result = await Product.deleteOne({ name: productName });
      
      if (result.deletedCount > 0) {
        console.log(`✅ Deleted: ${productName}`);
      } else {
        console.log(`⚠️  Not found: ${productName}`);
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log('✅ Product deletion completed!');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
    process.exit(0);
  }
}

deleteProducts();
