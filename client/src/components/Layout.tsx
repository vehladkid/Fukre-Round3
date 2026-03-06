import { useEffect } from 'react';
import Sidebar from './Sidebar';
import { Bell, Search } from 'lucide-react';
import { useStore } from '../store/useStore';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const { fetchAllData } = useStore();

    useEffect(() => {
        // Initial fetch
        fetchAllData();
        // Global polling interval (5 seconds) to match simulation
        const interval = setInterval(fetchAllData, 5000);
        return () => clearInterval(interval);
    }, [fetchAllData]);

    return (
        <div className="flex bg-background min-h-screen text-foreground">
            <Sidebar />

            <div className="flex-1 ml-64 flex flex-col">
                {/* Header */}
                <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 glass sticky top-0 z-40">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            placeholder="Search assets, sensors, or alerts..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                            <Bell size={20} className="text-muted-foreground" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
                        </button>
                        <div className="h-8 w-[1px] bg-white/5 mx-2"></div>
                        <div className="flex flex-col items-end">
                            <span className="text-xs font-medium text-emerald-400">System Online</span>
                            <span className="text-[10px] text-muted-foreground">Region: North America</span>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
