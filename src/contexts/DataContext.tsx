import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface ZoneData {
  id: string;
  name: string;
  capacity: number;
  currentCrowd: number;
  crowdDensity: number; // percentage 0-100
  waitMinutes: number;
  category: 'gate' | 'food' | 'restroom' | 'merch';
  status: 'open' | 'congested' | 'closed';
  coordinates: { x: number; y: number }; // Relative coordinates for heatmap
}

export interface AlertData {
  id: string;
  type: 'surge' | 'clear' | 'info';
  message: string;
  targetZoneId?: string;
  timestamp: Date;
}

interface DataContextType {
  zones: ZoneData[];
  alerts: AlertData[];
  addAlert: (alert: Omit<AlertData, 'id' | 'timestamp'>) => void;
  removeAlert: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial state
const INITIAL_ZONES: ZoneData[] = [
  { id: 'z1', name: 'Gate 1 (North)', capacity: 1000, currentCrowd: 850, crowdDensity: 85, waitMinutes: 15, category: 'gate', status: 'congested', coordinates: { x: 50, y: 10 } },
  { id: 'z2', name: 'Gate 2 (East)', capacity: 1000, currentCrowd: 300, crowdDensity: 30, waitMinutes: 2, category: 'gate', status: 'open', coordinates: { x: 90, y: 50 } },
  { id: 'z3', name: 'Food Court A', capacity: 500, currentCrowd: 480, crowdDensity: 96, waitMinutes: 25, category: 'food', status: 'congested', coordinates: { x: 20, y: 30 } },
  { id: 'z4', name: 'Food Court B', capacity: 500, currentCrowd: 120, crowdDensity: 24, waitMinutes: 4, category: 'food', status: 'open', coordinates: { x: 80, y: 30 } },
  { id: 'z5', name: 'Restrooms West', capacity: 50, currentCrowd: 45, crowdDensity: 90, waitMinutes: 8, category: 'restroom', status: 'congested', coordinates: { x: 10, y: 50 } },
  { id: 'z6', name: 'Restrooms South', capacity: 50, currentCrowd: 10, crowdDensity: 20, waitMinutes: 0, category: 'restroom', status: 'open', coordinates: { x: 50, y: 90 } },
  { id: 'z7', name: 'Merch Stand Pro', capacity: 200, currentCrowd: 150, crowdDensity: 75, waitMinutes: 12, category: 'merch', status: 'open', coordinates: { x: 70, y: 70 } },
  { id: 'z8', name: 'Gate 3 (South)', capacity: 1000, currentCrowd: 600, crowdDensity: 60, waitMinutes: 8, category: 'gate', status: 'open', coordinates: { x: 50, y: 80 } },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [zones, setZones] = useState<ZoneData[]>(INITIAL_ZONES);
  const [alerts, setAlerts] = useState<AlertData[]>([]);

  // Simulate Firebase Realtime DB Updates
  useEffect(() => {
    const interval = setInterval(() => {
      setZones(currentZones =>
        currentZones.map(zone => {
          // Random walk for crowd density
          const change = Math.floor(Math.random() * 11) - 5; // -5 to +5
          let newDensity = zone.crowdDensity + change;
          if (newDensity > 100) newDensity = 100;
          if (newDensity < 0) newDensity = 0;

          let newStatus = zone.status;
          if (newDensity > 80) newStatus = 'congested';
          else if (newDensity < 80 && zone.status === 'congested') newStatus = 'open';

          // Update wait times loosely based on density
          let newWait = Math.floor((newDensity / 100) * (zone.category === 'food' ? 30 : 15));

          return {
            ...zone,
            crowdDensity: newDensity,
            currentCrowd: Math.floor((newDensity / 100) * zone.capacity),
            status: newStatus as ZoneData['status'],
            waitMinutes: newWait
          };
        })
      );
    }, 5000); // very fast update interval for demo purposes

    return () => clearInterval(interval);
  }, []);

  const addAlert = (alert: Omit<AlertData, 'id' | 'timestamp'>) => {
    const newAlert: AlertData = {
      ...alert,
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date()
    };
    setAlerts(prev => [...prev, newAlert]);
  };

  const removeAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <DataContext.Provider value={{ zones, alerts, addAlert, removeAlert }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
