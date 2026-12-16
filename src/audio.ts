let ctx: AudioContext | undefined;
let pad: OscillatorNode | undefined;
export function music(on: boolean) {
  if (!on) {
    voices.forEach((voice) => voice.pause());
    pad?.stop();
    pad = undefined;
    return;
  }
  prepareMeow();
  ctx ??= new AudioContext();
  void ctx.resume();
  if (pad) return;
  pad = ctx.createOscillator();
  const gain = ctx.createGain();
  gain.gain.value = 0.025;
  pad.frequency.value = 110;
  pad.type = "sine";
  pad.connect(gain).connect(ctx.destination);
  pad.start();
}
export function chime(on: boolean) {
  if (!on || !ctx) return;
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.frequency.setValueAtTime(440, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.13);
  g.gain.setValueAtTime(0.06, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.25);
}

const voices: HTMLAudioElement[] = [];
let lastMeow = -1;
function prepareMeow() {
  if (voices.length) return;
  for (const file of ["silas.ogg", "short.mp3", "small.mp3"]) {
    const voice = new Audio();
    if (!voice.canPlayType(file.endsWith(".ogg") ? "audio/ogg" : "audio/mpeg"))
      continue;
    voice.preload = "auto";
    voice.volume = 0.44;
    voice.src = "/audio/" + file;
    voices.push(voice);
  }
}
export function meow() {
  prepareMeow();
  if (!voices.length || voices.some((voice) => !voice.paused)) return;
  lastMeow =
    (lastMeow +
      1 +
      Math.floor(Math.random() * Math.max(1, voices.length - 1))) %
    voices.length;
  const voice = voices[lastMeow];
  voice.currentTime = 0;
  void voice.play().catch(() => {
    /* Some browsers restrict media in embedded views. */
  });
}
