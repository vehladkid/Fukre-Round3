import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, AlertTriangle, Map as MapIcon, Settings, Bell, Zap } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: MapIcon, label: 'Asset Map', path: '/asset-map' },
        { icon: Database, label: 'Infrastructure', path: '/infrastructure' },
        { icon: AlertTriangle, label: 'Anomalies', path: '/anomalies' },
        { icon: Bell, label: 'Alerts', path: '/alerts' },
        { icon: Zap, label: 'Utilization', path: '/utilization' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className="w-64 h-screen glass-card border-r border-white/5 flex flex-col fixed left-0 top-0 z-50">
            <div className="p-6">
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    InfraHealth AI
                </h1>
                <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-medium">
                    Structural Analysis System
                </p>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2">
                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) => `
                            w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                            ${isActive
                                ? 'bg-primary/10 text-primary border border-primary/20 glow-primary font-bold'
                                : 'text-muted-foreground hover:bg-white/5 hover:text-white font-medium border border-transparent'
                            }
                        `}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        AD
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium truncate">Admin User</p>
                        <p className="text-xs text-muted-foreground truncate">admin@infrahealth.io</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
