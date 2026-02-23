const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce?retryWrites=true&w=majority';

async function deleteProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const productsToDelete = [
      'Fresh Ginger',
      'Fresh Grapes',
      'Fresh Pomegranate',
      'Seedless Grapes'
    ];

    console.log('🗑️  Deleting products...\n');

    for (const productName of productsToDelete) {
      const product = await Product.findOne({ name: productName });
      
      if (product) {
        await Product.deleteOne({ _id: product._id });
        console.log(`✅ Deleted: ${productName}`);
      } else {
        console.log(`⚠️  Not found: ${productName}`);
      }
    }

    console.log('\n✅ Product deletion completed!');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
  }
}

deleteProducts();
