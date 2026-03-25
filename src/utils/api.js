import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  timeout: 10000,
});

export const trafficAPI = {
  getZones: () => api.get("/zones/").then(res => res.data.zones),
  getSignals: () => api.get("/signals/").then(res => res.data.signals),
  getAlerts: () => api.get("/alerts/").then(res => res.data.alerts),
  getEvents: () => api.get("/events/").then(res => res.data.events),
  getDashboard: () => api.get("/dashboard/").then(res => res.data),
};

export default api;