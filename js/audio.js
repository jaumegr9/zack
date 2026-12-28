/* Zack · voz alemana del iPhone y efectos de sonido */
(function (G) {
  'use strict';
  const Z = G.Z, syn = G.speechSynthesis; let list = [], ctx = null;
  const bad = /Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bahh|Bells|Boing|Jester|Organ|Trinoids|Whisper|Wobble|Zarvox/i;
  const refresh = () => { try { list = (syn ? syn.getVoices() : []).filter(v => /^de([-_]|$)/i.test(v.lang)); } catch (e) { list = []; } return list; };
  const rank = v => (/premium/i.test(v.name + v.voiceURI) ? 0 : /enhanced|mejorada|erweitert/i.test(v.name + v.voiceURI) ? 1 : 2) + (bad.test(v.name) ? 5 : 0) + (/^de[-_]DE/i.test(v.lang) ? 0 : 1);
  const voices = () => (list.length ? list : refresh()).slice().sort((a, b) => rank(a) - rank(b));
  const voice = () => { const v = voices(), w = Z.store.S.set.voice; return v.find(x => x.voiceURI === w) || v[0] || null; };
  if (syn) { refresh(); if (syn.addEventListener) syn.addEventListener('voiceschanged', refresh); else syn.onvoiceschanged = refresh; let n = 0; const t = setInterval(() => { refresh(); if (list.length || ++n > 20) clearInterval(t); }, 300); }
  let keep = null; // Safari corta la voz si se pierde la referencia
  function say(text, slow, on) {
    const v = voice(); if (!syn || !v || !Z.store.S.set.audio) return false;
    try {
      if (syn.speaking || syn.pending) syn.cancel();
      const u = keep = new SpeechSynthesisUtterance(text.replace(/[„“"]/g, '').replace(/ – /g, ', '));
      u.voice = v; u.lang = v.lang.replace('_', '-'); u.rate = slow ? .5 : .92 * (Z.store.S.set.rate || 1);
      if (on) { on(true); u.onend = u.onerror = () => on(false); }
      syn.speak(u); return true;
    } catch (e) { return false; }
  }
  const stop = () => { try { syn && syn.cancel(); } catch (e) { /* nada */ } };
  function tone(seq) {
    if (!Z.store.S.set.sound) return;
    try {
      ctx = ctx || new (G.AudioContext || G.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume();
      seq.forEach(([f, at, d, type]) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d + .02); });
    } catch (e) { /* sin sonido */ }
  }
  Z.audio = { voices, voice, say, stop, has: () => !!voice(), ok: n => { const k = Math.pow(1.0595, Math.min(12, (n || 1) - 1)); tone([[587 * k, 0, .1, 'sine'], [880 * k, .08, .22, 'sine']]); }, ko: () => tone([[220, 0, .16, 'sine'], [165, .12, .24, 'sine']]), tap: () => tone([[440, 0, .05, 'sine']]), win: () => tone([[523, 0, .14], [659, .11, .14], [784, .22, .14], [1047, .33, .4]]) };
  Z.canHear = () => { const s = Z.store.S.set; return !!(s.audio && Date.now() > (s.mute || 0) && voice()); };
})(window);
