import React, { createContext, useContext, useState, useEffect } from "react";
import { trafficAPI } from "../services/api";
import { mockAlerts, mockZones } from "../services/mockData";

const TrafficContext = createContext(null);

export function TrafficProvider({ children }) {
  const [zones, setZones] = useState(mockZones);
  const [alerts, setAlerts] = useState(mockAlerts);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch real data from Django on load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [zonesData, alertsData] = await Promise.all([
          trafficAPI.getZones(),
          trafficAPI.getAlerts(),
        ]);
        setZones(zonesData);
        setAlerts(alertsData);
        setIsConnected(true);
      } catch (err) {
        console.log("Backend not reachable, using mock data:", err.message);
        // Falls back to mock data automatically — no crash
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Refresh data every 10 seconds
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  // Simulate live density fluctuations on top of real data
  useEffect(() => {
    const interval = setInterval(() => {
      setZones((prev) =>
        prev.map((z) => ({
          ...z,
          density: Math.min(100, Math.max(10, z.density + Math.floor(Math.random() * 5) - 2)),
          vehicles: Math.max(100, z.vehicles + Math.floor(Math.random() * 30) - 15),
        }))
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const resolveAlert = (id) =>
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, resolved: true } : a))
    );

  return (
    <TrafficContext.Provider
      value={{ zones, alerts, isConnected, selectedZone, setSelectedZone, resolveAlert, loading }}
    >
      {children}
    </TrafficContext.Provider>
  );
}

export const useTraffic = () => useContext(TrafficContext);