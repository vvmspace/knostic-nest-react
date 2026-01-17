import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStore, getStoreInventoryValue } from '../api';
import { Package, MapPin, Edit2 } from 'lucide-react';
import clsx from 'clsx';

interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
}

interface Store {
    id: string;
    name: string;
    address: string;
    products: Product[];
}

export const StoreDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [store, setStore] = useState<Store | null>(null);
    const [inventoryValue, setInventoryValue] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        Promise.all([
            getStore(id),
            getStoreInventoryValue(id)
        ]).then(([storeData, valueData]) => {
            setStore(storeData);
            setInventoryValue(valueData);
        }).catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!store) return <div>Store not found</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-l-8 border-primary">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{store.name}</h1>
                            <Link to={`/stores/${id}/edit`} className="text-gray-400 hover:text-primary transition p-1">
                                <Edit2 size={24} />
                            </Link>
                        </div>
                        <div className="flex items-center text-gray-500 dark:text-gray-400 gap-2">
                            <MapPin size={18} />
                            <span>{store.address}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Total Inventory Value</div>
                        <div className="text-3xl font-mono text-primary dark:text-accent font-bold">
                            ${inventoryValue?.totalInventoryValue?.toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4 dark:text-white flex items-center gap-2">
                    <Package /> Inventory
                </h2>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm uppercase tracking-wider">
                            <tr>
                                <th className="p-4">Product Name</th>
                                <th className="p-4">Category</th>
                                <th className="p-4 text-right">Price</th>
                                <th className="p-4 text-right">Stock</th>
                                <th className="p-4 text-right">Value</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {store.products?.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="p-4 font-medium dark:text-gray-200">
                                        <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors hover:underline">
                                            {product.name}
                                        </Link>
                                    </td>
                                    <td className="p-4 text-gray-500 dark:text-gray-400">
                                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right dark:text-gray-300">${Number(product.price).toFixed(2)}</td>
                                    <td className="p-4 text-right dark:text-gray-300">
                                        <span className={clsx(
                                            "font-bold",
                                            product.quantity < 10 ? "text-red-500" : "text-green-500"
                                        )}>
                                            {product.quantity}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-mono dark:text-accent">
                                        ${(product.price * product.quantity).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                            {(!store.products || store.products.length === 0) && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-500">No products in this store yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
