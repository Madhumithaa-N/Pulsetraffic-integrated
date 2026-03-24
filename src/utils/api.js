const BASE_URL = "http://127.0.0.1:8000/api";

// ✅ Get all users
export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/locations/`);
  return res.json();
};

// ✅ Send user location
export const sendUserLocation = async (data) => {
  await fetch(`${BASE_URL}/location/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

// ✅ Get alerts
export const getAlerts = async () => {
  const res = await fetch(`${BASE_URL}/alerts/`);
  return res.json();
};