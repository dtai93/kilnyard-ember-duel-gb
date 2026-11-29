export function createInputBuffer(controls, windowFrames = 4) {
  const queues = { p1: [], p2: [] };
  return {
    update(events) {
      for (const player of Object.keys(queues)) {
        const q = queues[player];
        for (const event of events) {
          const actions = controls[player];
          for (const [action, codes] of Object.entries(actions)) {
            if (codes.includes(event.code)) q.push({ action, age: 0 });
          }
        }
        for (const item of q) item.age++;
        queues[player] = q.filter(item => item.age <= windowFrames);
      }
    },
    take(player, action) {
      const q = queues[player], at = q.findIndex(item => item.action === action);
      if (at < 0) return false;
      q.splice(at, 1); return true;
    },
  };
}
