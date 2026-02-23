import { useState, useEffect } from 'react';
import { productService } from '@/services/productService';

// Hook to fetch and cache category products
export const useCategoryProducts = (categories) => {
  const [categoryProducts, setCategoryProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categories || categories.length === 0) {
      setLoading(false);
      return;
    }

    const fetchAllCategoryProducts = async () => {
      try {
        setLoading(true);
        
        // Collect all subcategories from all categories
        const allSubcategories = [];
        categories.forEach(category => {
          if (category.subcategories && category.subcategories.length > 0) {
            allSubcategories.push(...category.subcategories);
          }
        });

        console.log(`🎯 Fetching products for ${allSubcategories.length} subcategories...`);

        // Fetch products for all subcategories in parallel (limited batches)
        const batchSize = 10; // Process 10 categories at a time
        const productMap = {};

        for (let i = 0; i < allSubcategories.length; i += batchSize) {
          const batch = allSubcategories.slice(i, i + batchSize);
          
          const batchPromises = batch.map(async (subcat) => {
            try {
              const response = await productService.getAll({ 
                category: subcat.slug, 
                limit: 1 
              });
              
              console.log(`✅ ${subcat.name} (${subcat.slug}): ${response.products?.length || 0} products found`);
              
              if (response.products && response.products.length > 0) {
                const product = response.products[0];
                const imageUrl = product.thumbnail || product.images?.[0];
                
                console.log(`   📸 Image: ${imageUrl || 'No image'}`);
                
                return {
                  slug: subcat.slug,
                  image: imageUrl,
                  count: response.pagination?.total || response.products.length
                };
              }
              
              return {
                slug: subcat.slug,
                image: null,
                count: 0
              };
            } catch (error) {
              console.error(`❌ Error fetching products for ${subcat.name}:`, error);
              return {
                slug: subcat.slug,
                image: null,
                count: 0
              };
            }
          });

          const batchResults = await Promise.allSettled(batchPromises);
          
          batchResults.forEach((result) => {
            if (result.status === 'fulfilled' && result.value) {
              productMap[result.value.slug] = {
                image: result.value.image,
                count: result.value.count
              };
            }
          });
        }

        console.log(`✨ Successfully fetched product data for ${Object.keys(productMap).length} categories`);
        console.log('📦 Category Products Map:', productMap);

        setCategoryProducts(productMap);
      } catch (error) {
        console.error('❌ Error fetching category products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllCategoryProducts();
  }, [categories]);

  return { categoryProducts, loading };
};
