// Calculate distance between two points
export function calculateDistance(a, b) {
  return Math.sqrt(
    (a.lat - b.lat) ** 2 + (a.lng - b.lng) ** 2
  );
}

// Detect crowd (if many users are close)
export function detectCrowd(users) {
  let count = 0;

  for (let i = 0; i < users.length; i++) {
    for (let j = i + 1; j < users.length; j++) {
      const dist = calculateDistance(users[i], users[j]);

      if (dist < 0.01) {
        count++;
      }
    }
  }

  return count > 5; // threshold
}