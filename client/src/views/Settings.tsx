import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, RefreshCcw, Activity, Thermometer, Database } from 'lucide-react';
import { fetchSettings, updateSettings } from '../services/api';

const Settings = () => {
    const [settings, setSettings] = useState({
        temperature: 65,
        vibration: 6,
        pressure: 95
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            setLoading(true);
            const data = await fetchSettings();
            setSettings(data);
        } catch (error) {
            console.error('Failed to load settings:', error);
            setMessage({ type: 'error', text: 'Failed to load settings.' });
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            setMessage(null);
            await updateSettings(settings);
            setMessage({ type: 'success', text: 'Anomaly thresholds updated successfully.' });
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            console.error('Failed to update settings:', error);
            setMessage({ type: 'error', text: 'Failed to update thresholds.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <RefreshCcw className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">System Settings</h2>
                    <p className="text-muted-foreground mt-1">Configure real-time anomaly detection thresholds for 1000 infrastructure assets.</p>
                </div>
            </div>

            <div className="glass-card p-8 rounded-3xl space-y-10 border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <SettingsIcon size={120} />
                </div>

                <div className="space-y-8 relative z-10">
                    {/* Temperature Threshold */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
                                    <Thermometer size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">Temperature Threshold</h4>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Triggers critical alert above this value</p>
                                </div>
                            </div>
                            <span className="text-xl font-mono font-bold text-orange-400">{settings.temperature}°C</span>
                        </div>
                        <input
                            type="range"
                            min="30"
                            max="100"
                            value={settings.temperature}
                            onChange={(e) => setSettings({ ...settings, temperature: parseInt(e.target.value) })}
                            className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-orange-500"
                        />
                        <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                            <span>30°C</span>
                            <span>100°C</span>
                        </div>
                    </div>

                    {/* Vibration Threshold */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                                    <Activity size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">Vibration Threshold</h4>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Frequency limit for structural integrity</p>
                                </div>
                            </div>
                            <span className="text-xl font-mono font-bold text-indigo-400">{settings.vibration} Hz</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="15"
                            step="0.1"
                            value={settings.vibration}
                            onChange={(e) => setSettings({ ...settings, vibration: parseFloat(e.target.value) })}
                            className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-indigo-500"
                        />
                        <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                            <span>1 Hz</span>
                            <span>15 Hz</span>
                        </div>
                    </div>

                    {/* Pressure Threshold */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                                    <Database size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">Pressure Threshold</h4>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Max PSI for pipeline and tunnel stability</p>
                                </div>
                            </div>
                            <span className="text-xl font-mono font-bold text-sky-400">{settings.pressure} PSI</span>
                        </div>
                        <input
                            type="range"
                            min="50"
                            max="150"
                            value={settings.pressure}
                            onChange={(e) => setSettings({ ...settings, pressure: parseInt(e.target.value) })}
                            className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-sky-500"
                        />
                        <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                            <span>50 PSI</span>
                            <span>150 PSI</span>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-col gap-4">
                    {message && (
                        <div className={`p-3 rounded-xl text-xs font-bold text-center animate-in fade-in zoom-in duration-300 ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}>
                            {message.text}
                        </div>
                    )}

                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 glow-primary"
                    >
                        {saving ? <RefreshCcw className="animate-spin" size={20} /> : <Save size={20} />}
                        {saving ? 'UPDATING THRESHOLDS...' : 'SAVE CONFIGURATION'}
                    </button>

                    <p className="text-[10px] text-center text-muted-foreground italic">
                        Note: Changes apply instantly to all 1000 assets and will be reflected in the next simulation update (5s).
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Settings;
