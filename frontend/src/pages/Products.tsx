import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts, getStores } from '../api';
import { Plus, Search, Pencil } from 'lucide-react';

export const Products: React.FC = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [stores, setStores] = useState<any[]>([]);
    const [meta, setMeta] = useState({ page: 1, limit: 10, totalPages: 1, total: 0 });
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();

    // Filters
    const category = searchParams.get('category') || '';
    const storeId = searchParams.get('storeId') || '';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const page = Number(searchParams.get('page')) || 1;

    const fetchData = async () => {
        setLoading(true);
        try {
            const [prodData, storeData] = await Promise.all([
                getProducts({ category, storeId, minPrice, maxPrice, page, limit: 10 }),
                getStores()
            ]);
            setProducts(prodData.items);
            setMeta(prodData.meta);
            setStores(storeData);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [searchParams]);

    const updateFilter = (key: string, value: string) => {
        const newParams = new URLSearchParams(searchParams);
        if (value) {
            newParams.set(key, value);
        } else {
            newParams.delete(key);
        }
        newParams.set('page', '1'); // Reset to page 1
        setSearchParams(newParams);
    };

    const changePage = (newPage: number) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage.toString());
        setSearchParams(newParams);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-danger dark:from-white dark:to-accent">
                    Products
                </h1>
                <Link to="/products/new" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition shadow-md flex items-center gap-2">
                    <Plus size={18} /> Add Product
                </Link>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Category</label>
                        <div className="relative">
                            <input
                                value={category}
                                onChange={e => updateFilter('category', e.target.value)}
                                placeholder="Search category..."
                                className="w-full pl-9 rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex-1 w-full">
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Store</label>
                        <select
                            value={storeId}
                            onChange={e => updateFilter('storeId', e.target.value)}
                            className="w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            <option value="">All Stores</option>
                            {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>

                    <div className="flex gap-2 w-full md:w-auto">
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Min Price</label>
                            <input
                                type="number"
                                value={minPrice}
                                onChange={e => updateFilter('minPrice', e.target.value)}
                                className="w-24 rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Max Price</label>
                            <input
                                type="number"
                                value={maxPrice}
                                onChange={e => updateFilter('maxPrice', e.target.value)}
                                className="w-24 rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
                {loading ? (
                    <div className="p-12 text-center text-gray-500">Loading products...</div>
                ) : (
                    <>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm uppercase tracking-wider">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Stores</th>
                                    <th className="p-4 text-right">Price</th>
                                    <th className="p-4 text-right">Stock</th>
                                    <th className="p-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="p-4 font-medium dark:text-gray-200">
                                            <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors hover:underline">
                                                {product.name}
                                            </Link>
                                        </td>
                                        <td className="p-4 text-gray-500 dark:text-gray-400">{product.category}</td>
                                        <td className="p-4 text-gray-500 dark:text-gray-400">
                                            {product.stores?.map((s: any) => s.name).join(', ') || '-'}
                                        </td>
                                        <td className="p-4 text-right dark:text-gray-300">${Number(product.price).toFixed(2)}</td>
                                        <td className="p-4 text-right dark:text-gray-300">{product.quantity}</td>
                                        <td className="p-4 text-right">
                                            <Link to={`/products/${product.id}/edit`} className="text-gray-400 hover:text-primary transition p-2 inline-block">
                                                <Pencil size={18} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                                {products.length === 0 && (
                                    <tr><td colSpan={6} className="p-8 text-center text-gray-500">No products found.</td></tr>
                                )}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 flex justify-between items-center border-t border-gray-100 dark:border-gray-700">
                            <button
                                disabled={page <= 1}
                                onClick={() => changePage(page - 1)}
                                className="px-3 py-1 bg-white dark:bg-gray-800 rounded border shadow-sm disabled:opacity-50"
                            >Previous</button>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                Page {page} of {meta.totalPages} (Total {meta.total})
                            </span>
                            <button
                                disabled={page >= meta.totalPages}
                                onClick={() => changePage(page + 1)}
                                className="px-3 py-1 bg-white dark:bg-gray-800 rounded border shadow-sm disabled:opacity-50"
                            >Next</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
