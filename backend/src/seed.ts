import { AppDataSource } from './data-source';
import { Store } from './stores/entities/store.entity';
import { Product } from './products/entities/product.entity';

async function seed() {
    await AppDataSource.initialize();

    const storeRepo = AppDataSource.getRepository(Store);
    const productRepo = AppDataSource.getRepository(Product);

    // Clear existing
    await AppDataSource.query('TRUNCATE TABLE "product", "store" CASCADE');

    // Create Stores
    const downtown = storeRepo.create({
        name: 'Downtown Electronics',
        address: '123 Main St',
    });
    const uptown = storeRepo.create({
        name: 'Uptown Gadgets',
        address: '456 High Ave',
    });

    await storeRepo.save([downtown, uptown]);

    // Create Products
    const products = [
        { name: 'Smartphone X', category: 'Electronics', price: 999.99, quantity: 50, store: downtown },
        { name: 'Laptop Pro', category: 'Computing', price: 1999.99, quantity: 20, store: downtown },
        { name: 'Wireless Buds', category: 'Accessories', price: 149.99, quantity: 100, store: downtown },

        { name: 'Smartphone X', category: 'Electronics', price: 999.99, quantity: 10, store: uptown },
        { name: 'Smart Watch', category: 'Wearables', price: 299.99, quantity: 30, store: uptown },
    ];

    for (const p of products) {
        const product = productRepo.create(p);
        await productRepo.save(product);
    }

    console.log('Seeding complete!');
    await AppDataSource.destroy();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
