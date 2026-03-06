import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import Infrastructure from './views/Infrastructure';
import Anomalies from './views/Anomalies';
import Alerts from './views/Alerts';
import Settings from './views/Settings';
import Utilization from './views/Utilization';
import AssetMap from './components/AssetMap';
import { useStore } from './store/useStore';

// Standalone Asset Map Page
const AssetMapPage = () => {
  const { assets } = useStore();
  return (
    <div className="space-y-8 h-[calc(100vh-160px)] animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Interactive Asset Map</h2>
        <p className="text-muted-foreground mt-1">Geospatial distribution of structural health across Delhi.</p>
      </div>
      <AssetMap assets={assets} />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/asset-map" element={<AssetMapPage />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/anomalies" element={<Anomalies />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/utilization" element={<Utilization />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
