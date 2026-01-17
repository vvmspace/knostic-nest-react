import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStores, createStore } from '../api';
import { Store as StoreIcon, ChevronRight } from 'lucide-react';

interface Store {
    id: string;
    name: string;
    address: string;
    products: any[];
}

export const Stores: React.FC = () => {
    const [stores, setStores] = useState<Store[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newStore, setNewStore] = useState({ name: '', address: '' });

    const fetchStores = async () => {
        try {
            const data = await getStores();
            setStores(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStores();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        await createStore(newStore);
        setNewStore({ name: '', address: '' });
        setIsModalOpen(false);
        fetchStores();
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading stores...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-danger dark:from-white dark:to-accent">
                    Stores
                </h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition shadow-md"
                >
                    Add Store
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stores.map(store => (
                    <Link to={`/stores/${store.id}`} key={store.id} className="group">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 h-full flex flex-col">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-full text-primary dark:text-accent">
                                    <StoreIcon size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold dark:text-white group-hover:text-primary-light transition-colors">
                                        {store.name}
                                    </h2>
                                    <p className="text-gray-500 text-sm dark:text-gray-400">{store.address}</p>
                                </div>
                            </div>
                            <div className="mt-auto flex justify-between items-center text-sm text-gray-400">
                                <span>{store.products?.length || 0} Products</span>
                                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
                        <h2 className="text-2xl font-bold mb-4 dark:text-white">New Store</h2>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                <input
                                    value={newStore.name}
                                    onChange={e => setNewStore({ ...newStore, name: e.target.value })}
                                    className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-primary-light focus:ring-primary-light p-2 border"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
                                <input
                                    value={newStore.address}
                                    onChange={e => setNewStore({ ...newStore, address: e.target.value })}
                                    className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-primary-light focus:ring-primary-light p-2 border"
                                    required
                                />
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition"
                                >
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
