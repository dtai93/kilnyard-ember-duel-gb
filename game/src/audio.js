let audio = null;
let musicTimer = 0;
let beat = 0;

export function startAudio() {
  if (!audio) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    audio = new AudioCtor();
  }
  if (audio.state === 'suspended') audio.resume();
  if (!musicTimer) {
    musicTimer = window.setInterval(() => {
      if (!audio || audio.state !== 'running') return;
      const time = audio.currentTime;
      tone(beat % 4 === 0 ? 72 : 116, beat % 4 === 0 ? .09 : .035, .025, 'triangle', time);
      if (beat % 4 === 2) tone(410, .025, .012, 'square', time);
      beat++;
    }, 360);
  }
}

function tone(frequency, duration, volume, wave, start = audio?.currentTime) {
  if (!audio || start === undefined) return;
  const osc = audio.createOscillator(), gain = audio.createGain();
  osc.type = wave; osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(.001, start + duration);
  osc.connect(gain); gain.connect(audio.destination);
  osc.start(start); osc.stop(start + duration);
}

export function playSound(event) {
  if (!audio || audio.state !== 'running') return;
  const t = audio.currentTime;
  if (event === 'blocked') {
    tone(260, .07, .065, 'triangle', t); tone(190, .06, .04, 'sine', t + .025);
  } else if (event === 'ko') {
    tone(92, .55, .13, 'sine', t); tone(138, .42, .07, 'triangle', t + .08);
  } else if (event === 'round') {
    tone(620, .16, .08, 'triangle', t); tone(820, .24, .06, 'sine', t + .12);
  } else {
    const heavy = event === 'heavy';
    tone(heavy ? 105 : 185, heavy ? .16 : .08, heavy ? .12 : .07, 'sawtooth', t);
    tone(heavy ? 54 : 86, .11, .065, 'triangle', t);
  }
}
