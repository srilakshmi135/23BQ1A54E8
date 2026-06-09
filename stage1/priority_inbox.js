
function getPriorityNotifications(notifications, topN = 10) {
  const weightMap = { Placement: 3, Result: 2, Event: 1 };
  const sorted = notifications.sort((a, b) => {
    const weightDiff = weightMap[b.Type] - weightMap[a.Type];
    if (weightDiff !== 0) return weightDiff;
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });
  return sorted.slice(0, topN);
}
const data = {
  notifications: [
    {
      ID: '1',
      Type: 'Placement',
      Message: 'Visa Inc. hiring',
      Timestamp: '2026-06-04 10:45:16'
    },
    {
      ID: '2',
      Type: 'Result',
      Message: 'mid-sem',
      Timestamp: '2026-06-05 04:46:46'
    },
    {
      ID: '3',
      Type: 'Event',
      Message: 'cult-fest',
      Timestamp: '2026-06-05 04:14:31'
    }
  ]
};

console.log(getPriorityNotifications(data.notifications, 10));
