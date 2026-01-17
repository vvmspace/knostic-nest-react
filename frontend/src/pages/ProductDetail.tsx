import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../api';
import { Edit2, Store as StoreIcon, Tag } from 'lucide-react';

interface Store {
    id: string;
    name: string;
    address: string;
}

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    quantity: number;
    category: string;
    stores: Store[];
}

export const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        getProduct(id)
            .then(setProduct)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="p-8 text-center text-gray-500">Loading product...</div>;
    if (!product) return <div className="p-8 text-center text-red-500">Product not found</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-l-8 border-accent">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{product.name}</h1>
                            <Link to={`/products/${id}/edit`} className="text-gray-400 hover:text-primary transition p-1">
                                <Edit2 size={24} />
                            </Link>
                        </div>
                        <div className="flex items-center text-gray-500 dark:text-gray-400 gap-2 mb-4">
                            <Tag size={18} />
                            <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm">{product.category}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 max-w-2xl">{product.description}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Price</div>
                        <div className="text-3xl font-mono text-primary dark:text-accent font-bold mb-2">
                            ${Number(product.price).toFixed(2)}
                        </div>
                        <div className={product.quantity < 10 ? "text-red-500 font-bold" : "text-green-500 font-bold"}>
                            {product.quantity} in stock
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4 dark:text-white flex items-center gap-2">
                    <StoreIcon /> Available in Stores
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {product.stores && product.stores.length > 0 ? (
                        product.stores.map((store) => (
                            <Link to={`/stores/${store.id}`} key={store.id} className="group">
                                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-full text-primary dark:text-accent group-hover:bg-primary group-hover:text-white transition-colors">
                                        <StoreIcon size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{store.name}</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{store.address}</p>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full p-8 text-center bg-gray-50 dark:bg-gray-800/50 rounded-xl text-gray-500">
                            No stores assigned to this product yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
