const mongoose = require('mongoose');
const Product = require('./models/Product');

const checkProducts = async () => {
  try {
    await mongoose.connect('mongodb+srv://sholoksell1_db_user:IWtdUkj6CzLHDd6K@cluster0.m6quu.mongodb.net/sholoksell_db?retryWrites=true&w=majority&appName=Cluster0');
    
    console.log('Connected to database...\n');
    
    // Count total products
    const totalProducts = await Product.countDocuments();
    console.log(`Total products: ${totalProducts}\n`);
    
    // Get first 5 products with images
    const products = await Product.find()
      .limit(5)
      .select('name slug thumbnail images categoryId');
    
    console.log('Sample products:');
    products.forEach((product, index) => {
      console.log(`\n${index + 1}. ${product.name}`);
      console.log(`   Slug: ${product.slug}`);
      console.log(`   Thumbnail: ${product.thumbnail || 'N/A'}`);
      console.log(`   Images: ${product.images?.length || 0} images`);
      if (product.images && product.images.length > 0) {
        console.log(`   First image: ${product.images[0]}`);
      }
    });
    
    await mongoose.connection.close();
    console.log('\n\nDatabase connection closed.');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkProducts();
