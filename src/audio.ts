let ctx: AudioContext | undefined;
let pad: OscillatorNode | undefined;
export function music(on: boolean) {
  if (!on) {
    pad?.stop();
    pad = undefined;
    return;
  }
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
