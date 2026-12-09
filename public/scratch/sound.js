// Sounds for the scratch-card picker (Web Audio, no files). Same feel as the quiz show's effects.
(function () {
  var ctx = null, master = null, scr = null
  function on () { try { return localStorage.getItem('cq.sound') !== '0' } catch (e) { return true } }
  function ac () {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext
      if (!C) return null
      ctx = new C()
      master = ctx.createGain(); master.gain.value = 0.55
      var comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') ctx.resume()
    return ctx
  }
  function noiseBuf (c, secs) {
    var b = c.createBuffer(1, Math.floor(c.sampleRate * secs), c.sampleRate), d = b.getChannelData(0)
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    return b
  }
  function tone (o) {
    var c = ac(); if (!c || !on()) return
    var t = c.currentTime + (o.t || 0), dur = o.dur || 0.2
    var os = c.createOscillator(), g = c.createGain()
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(o.f, t)
    if (o.glide) os.frequency.exponentialRampToValueAtTime(o.glide, t + dur)
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.25, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    os.connect(g); g.connect(master); os.start(t); os.stop(t + dur + 0.05)
  }
  var N = function (n) { return 440 * Math.pow(2, (n - 69) / 12) }

  // The scratching: a looping rasp of filtered noise whose loudness follows how fast you scratch
  function startScratch () {
    var c = ac(); if (!c) return null
    var src = c.createBufferSource(); src.buffer = noiseBuf(c, 1.5); src.loop = true
    var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800
    var bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4200; bp.Q.value = 0.7
    var grain = c.createGain(); grain.gain.value = 0.6
    var lfo = c.createOscillator(); lfo.type = 'sawtooth'; lfo.frequency.value = 38
    var lg = c.createGain(); lg.gain.value = 0.4
    lfo.connect(lg); lg.connect(grain.gain)
    var out = c.createGain(); out.gain.value = 0.0001
    src.connect(hp); hp.connect(bp); bp.connect(grain); grain.connect(out); out.connect(master)
    src.start(); lfo.start()
    return { src: src, lfo: lfo, out: out, bp: bp, lfo2: lfo, lastMove: 0, timer: null }
  }
  function stopScratch () {
    if (!scr) return
    var s = scr; scr = null
    try { s.out.gain.cancelScheduledValues(ctx.currentTime); s.out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.03) } catch (e) {}
    setTimeout(function () { try { s.src.stop(); s.lfo.stop() } catch (e) {} }, 200)
    clearInterval(s.timer)
  }
  window.sfxScratch = {
    // call on every bit of scratching; px = how far the pointer travelled
    move: function (px) {
      if (!on()) return
      if (!scr) {
        scr = startScratch(); if (!scr) return
        scr.timer = setInterval(function () { if (scr && performance.now() - scr.lastMove > 90) stopScratch() }, 40)
      }
      scr.lastMove = performance.now()
      var speed = Math.min(1, (px || 8) / 40)
      var t = ctx.currentTime
      scr.out.gain.cancelScheduledValues(t)
      scr.out.gain.setTargetAtTime(0.05 + 0.2 * speed, t, 0.015)
      scr.bp.frequency.setTargetAtTime(3000 + 3000 * speed + Math.random() * 600, t, 0.02)
      scr.lfo.frequency.setTargetAtTime(26 + 30 * speed, t, 0.02)
    },
    stop: stopScratch,
    click: function () { tone({ f: 520, glide: 820, dur: 0.09, vol: 0.22, type: 'triangle' }) },
    pop: function () { tone({ f: 660, glide: 990, dur: 0.1, vol: 0.2 }); tone({ f: 1320, t: 0.04, dur: 0.12, vol: 0.1 }) },
    open: function () { tone({ f: 392, dur: 0.12, vol: 0.2, type: 'triangle' }); tone({ f: 587, t: 0.07, dur: 0.18, vol: 0.2, type: 'triangle' }) },
    close: function () { tone({ f: 587, dur: 0.1, vol: 0.18, type: 'triangle' }); tone({ f: 392, t: 0.07, dur: 0.16, vol: 0.18, type: 'triangle' }) },
    whoosh: function () {
      var c = ac(); if (!c || !on()) return
      var s = c.createBufferSource(); s.buffer = noiseBuf(c, 0.7)
      var f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2
      f.frequency.setValueAtTime(500, c.currentTime); f.frequency.exponentialRampToValueAtTime(3500, c.currentTime + 0.5)
      var g = c.createGain(); g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(0.22, c.currentTime + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.6)
      s.connect(f); f.connect(g); g.connect(master); s.start(); s.stop(c.currentTime + 0.7)
    },
    // the name is revealed: sleigh-bell sparkle and a happy chord
    reveal: function () {
      stopScratch()
      var seq = [72, 76, 79, 84]
      seq.forEach(function (n, i) { tone({ f: N(n), t: i * 0.07, dur: 0.5, vol: 0.2, type: 'triangle' }); tone({ f: N(n + 12), t: i * 0.07, dur: 0.35, vol: 0.07 }) })
      for (var i = 0; i < 7; i++) tone({ f: 3200 + Math.random() * 2400, t: 0.1 + i * 0.05, dur: 0.14, vol: 0.05, type: 'square' })
    }
  }
  // soft click on every button / option in the picker
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button, label, .mode-label')
    if (!el) return
    if (el.id === 'settings-toggle') window.sfxScratch.open()
    else if (el.id === 'close-settings') window.sfxScratch.close()
    else if (el.id === 'new-bottom-btn' || el.id === 'reset-btn') window.sfxScratch.pop()
    else window.sfxScratch.click()
  }, true)
})()
