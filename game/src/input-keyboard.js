const KEYS = {
  p1: {
    left: ['KeyA'], right: ['KeyD'], up: ['KeyW'], down: ['KeyS'],
    light: ['KeyF'], heavy: ['KeyG'], special: ['KeyH'], throw: ['KeyR'],
  },
  p2: {
    left: ['ArrowLeft', 'Numpad4'], right: ['ArrowRight', 'Numpad6'],
    up: ['ArrowUp', 'Numpad8'], down: ['ArrowDown', 'Numpad2'],
    light: ['KeyK', 'Numpad1'], heavy: ['KeyL', 'Numpad3'],
    special: ['Semicolon'], throw: ['KeyP'],
  },
};

export function createKeyboard() {
  const held = new Set(), pressed = [];
  window.addEventListener('keydown', event => {
    if (!held.has(event.code)) pressed.push({ code: event.code, age: 0 });
    held.add(event.code);
    if (Object.values(KEYS).some(map => Object.values(map).some(list => list.includes(event.code)))) event.preventDefault();
  });
  window.addEventListener('keyup', event => held.delete(event.code));
  window.addEventListener('blur', () => held.clear());
  return {
    frame() {
      const state = {};
      for (const [player, map] of Object.entries(KEYS)) {
        state[player] = {};
        for (const [action, codes] of Object.entries(map)) {
          state[player][action] = codes.some(code => held.has(code));
        }
      }
      for (const item of pressed) item.age++;
      return { state, pressed: pressed.splice(0) };
    },
    controls: KEYS,
  };
}
