const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://sholoksell1_db_user:s9X1N6Y57l9nWQHK@cluster0.9crcrtz.mongodb.net/sholok_ecommerce?retryWrites=true&w=majority&appName=Cluster0';

async function updateCornImage() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const newImage = '';
    
    const result = await Product.updateOne(
      { name: 'Frozen Sweet Corn' },
      { 
        $set: { 
          images: [newImage],
          thumbnail: newImage
        }
      }
    );

    if (result.modifiedCount > 0) {
      console.log('✅ Successfully updated Frozen Sweet Corn image');
    } else {
      console.log('⚠️  Product not found or already has the correct image');
    }

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
}

updateCornImage();
