/* ==========================================================================
   CORELUME STUDIO // 04 — SECURE PASSWORD GENERATOR
   100% Client-Side | Bias-Free Web Crypto CSPRNG Engine
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Cryptographically Secure PRNG (Zero Modulo Bias)
  // --------------------------------------------------------------------------
  function secureRandomInt(max) {
    if (!Number.isInteger(max) || max <= 0) return 0;
    if (max === 1) return 0;
    const cryptoObj = window.crypto || window.msCrypto;
    if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
      throw new Error('Web Crypto CSPRNG is unavailable in this browser.');
    }
    const range = 0x100000000; // 2^32
    const limit = Math.floor(range / max) * max;
    const buf = new Uint32Array(1);
    let val = 0;
    do {
      cryptoObj.getRandomValues(buf);
      val = buf[0];
    } while (val >= limit);
    return val % max;
  }

  function secureShuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function pickRandom(collection) {
    return collection[secureRandomInt(collection.length)];
  }

  // --------------------------------------------------------------------------
  // 2. Curated 450-Word Diceware Dictionary (Crisp, Memorable, Unambiguous)
  // --------------------------------------------------------------------------
  const RAW_WORDS = [
    'acorn', 'actor', 'adapt', 'adobe', 'agent', 'aglow', 'ahead', 'aisle', 'alarm', 'album',
    'alder', 'alert', 'algae', 'alias', 'alibi', 'alien', 'align', 'alloy', 'almond', 'alpha',
    'alpine', 'amber', 'amble', 'amend', 'amigo', 'amuse', 'anchor', 'angel', 'angle', 'ankle',
    'annex', 'anvil', 'apart', 'apex', 'apple', 'apron', 'arbor', 'arcade', 'arch', 'ardor',
    'arena', 'argon', 'armor', 'aroma', 'arrow', 'arson', 'artsy', 'ascot', 'ashen', 'atlas',
    'atom', 'attic', 'audio', 'audit', 'auger', 'aura', 'avail', 'avian', 'avoid', 'awake',
    'award', 'aware', 'awful', 'axiom', 'azure', 'bacon', 'badge', 'badger', 'bagel', 'baker',
    'balmy', 'bamboo', 'banjo', 'banner', 'banyan', 'barber', 'barge', 'barley', 'baron', 'basil',
    'basin', 'basket', 'baste', 'batch', 'baton', 'bayou', 'beach', 'beacon', 'beagle', 'beaker',
    'beard', 'beast', 'beech', 'beetle', 'behold', 'belfry', 'belief', 'bell', 'bench', 'berry',
    'berth', 'beside', 'beta', 'bevel', 'beyond', 'biceps', 'biker', 'bingo', 'biome', 'birch',
    'bird', 'bison', 'bitter', 'blade', 'blame', 'bland', 'blank', 'blast', 'blaze', 'bleak',
    'blend', 'bless', 'blimp', 'blink', 'bliss', 'blitz', 'block', 'blond', 'bloom', 'blown',
    'bluff', 'blunt', 'blurb', 'blush', 'board', 'boast', 'boat', 'bobcat', 'bodega', 'bogey',
    'boiler', 'bold', 'bolt', 'bonus', 'book', 'boost', 'booth', 'border', 'botany', 'bottle',
    'bough', 'bounce', 'bound', 'bowel', 'boxer', 'brace', 'braid', 'brain', 'brake', 'brand',
    'brass', 'brave', 'bravo', 'brawl', 'brawn', 'bread', 'break', 'breeze', 'bribe', 'brick',
    'bride', 'brief', 'brier', 'bright', 'brim', 'brine', 'bring', 'brink', 'brisk', 'broad',
    'broil', 'broke', 'bronze', 'brooch', 'brook', 'broom', 'broth', 'brown', 'brush', 'brute',
    'bubble', 'bucket', 'buckle', 'budge', 'buffer', 'buggy', 'bugle', 'build', 'bulge', 'bulky',
    'bullet', 'bumper', 'bunch', 'bunker', 'bunny', 'buoy', 'burly', 'burner', 'burrow', 'burst',
    'bushy', 'butter', 'button', 'buyer', 'bylaw', 'cabin', 'cable', 'cacao', 'cache', 'cactus',
    'cadet', 'cadre', 'cagey', 'cairn', 'cajun', 'camel', 'camera', 'camp', 'canal', 'canary',
    'cancel', 'candid', 'candle', 'candy', 'canine', 'canna', 'canoe', 'canon', 'canyon', 'caper',
    'capon', 'carbon', 'cargo', 'carol', 'carpet', 'carry', 'carton', 'carve', 'castle', 'casual',
    'catch', 'cater', 'cause', 'cavern', 'caviar', 'cease', 'cedar', 'celery', 'cellar', 'cement',
    'census', 'center', 'cereal', 'chain', 'chair', 'chalk', 'champ', 'chant', 'chaos', 'chapel',
    'charm', 'chart', 'chase', 'chasm', 'cheap', 'check', 'cheek', 'cheer', 'cheese', 'cherry',
    'chess', 'chest', 'chick', 'chief', 'child', 'chili', 'chill', 'chime', 'chimp', 'china',
    'chip', 'chirp', 'chive', 'choice', 'choir', 'choke', 'chord', 'chore', 'chosen', 'chrome',
    'chuck', 'chunk', 'churn', 'cider', 'cigar', 'cinch', 'cipher', 'circle', 'circus', 'citrus',
    'civic', 'civil', 'clack', 'claim', 'clamp', 'clang', 'clank', 'clash', 'clasp', 'class',
    'clean', 'clear', 'cleat', 'cleft', 'clerk', 'click', 'cliff', 'climb', 'cling', 'clink',
    'cloak', 'clock', 'clone', 'close', 'cloth', 'cloud', 'clout', 'clove', 'clover', 'clown',
    'cluck', 'clump', 'clung', 'coach', 'coast', 'cobalt', 'cobra', 'cocoa', 'codex', 'coffee',
    'coffin', 'cohort', 'coil', 'coin', 'collar', 'colony', 'color', 'column', 'combat', 'combo',
    'comet', 'comic', 'comma', 'conch', 'condor', 'confer', 'conic', 'cook', 'cool', 'copper',
    'coral', 'cord', 'core', 'cork', 'corner', 'cornet', 'corona', 'corral', 'cortex', 'cosmic',
    'cosmos', 'costly', 'cotton', 'couch', 'cougar', 'count', 'county', 'couple', 'coupon', 'course',
    'court', 'cousin', 'cover', 'covet', 'cowboy', 'coyote', 'cozy', 'craft', 'crag', 'cramp',
    'crane', 'crank', 'crash', 'crate', 'crave', 'crawl', 'craze', 'crazy', 'creak', 'cream',
    'create', 'credit', 'creek', 'creep', 'creme', 'crepe', 'crest', 'crew', 'cricket', 'crisp',
    'critic', 'croak', 'crock', 'croft', 'crony', 'crook', 'crop', 'cross', 'crouch', 'crow',
    'crowd', 'crown', 'crude', 'cruel', 'cruise', 'crumb', 'crunch', 'crust', 'crypt', 'cubic',
    'cubit', 'cuddle', 'cuff', 'cumin', 'cupid', 'curb', 'curio', 'curl', 'curry', 'curse',
    'curve', 'curvy', 'cushy', 'custom', 'cycle', 'cymbal', 'cypress', 'dagger', 'daily', 'dairy',
    'daisy', 'dance', 'dandy', 'danger', 'dapper', 'daring', 'darken', 'dart', 'dash', 'data',
    'dated', 'datum', 'dawn', 'daze', 'deacon', 'dealer', 'dealt', 'debar', 'debit', 'debug',
    'debut', 'decade', 'decaf', 'decay', 'decent', 'decide', 'deck', 'decor', 'decoy', 'decry',
    'deed', 'deeply', 'deer', 'defect', 'defend', 'defer', 'define', 'defog', 'deft', 'defy',
    'deity', 'delay', 'delete', 'delta', 'deluge', 'deluxe', 'demand', 'demo', 'demon', 'demure',
    'denim', 'dense', 'dental', 'depart', 'depend', 'depot', 'depth', 'deputy', 'derby', 'desert'
  ];
  const WORD_LIST = Array.from(new Set(RAW_WORDS));

  // --------------------------------------------------------------------------
  // 3. State & DOM References
  // --------------------------------------------------------------------------
  const state = {
    workspace: 'generator',
    mode: 'password',
    preset: 'pin6',
    currentSecret: '',
    currentPoolSize: 94,
    currentEntropy: 0,
    isMasked: false,
    bulkSecrets: [],
    sessionHistory: [], // Strictly volatile RAM-only (never localStorage)
    sfxEnabled: false,
    theme: 'light'
  };

  try {
    state.sfxEnabled = localStorage.getItem('corelume-sfx') === 'true';
    state.theme = localStorage.getItem('corelume-theme') || 'light';
  } catch (_) {
    state.sfxEnabled = false;
    state.theme = 'light';
  }

  const $ = (id) => document.getElementById(id);

  const dom = {
    btnShortcuts: $('btn-shortcuts'),
    btnSfxToggle: $('btn-sfx-toggle'),
    btnThemeToggle: $('btn-theme-toggle'),
    shortcutsModal: $('shortcuts-modal'),
    shortcutsModalClose: $('shortcuts-modal-close'),
    legalModal: $('legal-modal'),
    legalModalClose: $('legal-modal-close'),
    toast: $('toast'),

    // Workspace tabs & views
    wsTabGenerator: $('ws-tab-generator'),
    wsTabAudit: $('ws-tab-audit'),
    wsTabBulk: $('ws-tab-bulk'),
    wsViewGenerator: $('ws-view-generator'),
    wsViewAudit: $('ws-view-audit'),
    wsViewBulk: $('ws-view-bulk'),

    // Mode buttons & panels
    modeBtnPassword: $('mode-btn-password'),
    modeBtnPassphrase: $('mode-btn-passphrase'),
    modeBtnPronounceable: $('mode-btn-pronounceable'),
    modeBtnPresets: $('mode-btn-presets'),
    panelModePassword: $('panel-mode-password'),
    panelModePassphrase: $('panel-mode-passphrase'),
    panelModePronounceable: $('panel-mode-pronounceable'),
    panelModePresets: $('panel-mode-presets'),
    activeModeBadge: $('active-mode-badge'),

    // Vault readout
    vaultSecret: $('vault-secret'),
    btnToggleMask: $('btn-toggle-mask'),
    btnCopySecret: $('btn-copy-secret'),
    secretCharCount: $('secret-char-count'),
    btnGenerate: $('btn-generate'),
    btnSendToAudit: $('btn-send-to-audit'),

    // Mode 1 controls
    lengthSlider: $('length-slider'),
    lengthVal: $('length-val'),
    optUppercase: $('opt-uppercase'),
    optLowercase: $('opt-lowercase'),
    optNumbers: $('opt-numbers'),
    optSymbols: $('opt-symbols'),
    optExcludeAmbiguous: $('opt-exclude-ambiguous'),
    optNoRepeat: $('opt-no-repeat'),
    customSymbolsInput: $('custom-symbols-input'),

    // Mode 2 controls
    wordCountSlider: $('word-count-slider'),
    wordCountVal: $('word-count-val'),
    separatorSelect: $('separator-select'),
    optCapitalizeWords: $('opt-capitalize-words'),
    optInjectNumber: $('opt-inject-number'),

    // Mode 3 controls
    syllableCountSlider: $('syllable-count-slider'),
    syllableCountVal: $('syllable-count-val'),
    optPronDigits: $('opt-pron-digits'),
    optPronSymbols: $('opt-pron-symbols'),

    // Mode 4 presets
    presetGrid: $('preset-grid'),

    // Telemetry
    entropyBits: $('entropy-bits'),
    entropyRatingPill: $('entropy-rating-pill'),
    telemetryPoolSize: $('telemetry-pool-size'),
    telemetryKeyspace: $('telemetry-keyspace'),
    telemetryLength: $('telemetry-length'),
    telemetryUnique: $('telemetry-unique'),
    segmentedGauge: $('segmented-gauge'),
    crackOnline: $('crack-online'),
    crackSlow: $('crack-slow'),
    crackGpu: $('crack-gpu'),
    crackSuper: $('crack-super'),

    // Audit & Breach Lab
    auditPasswordInput: $('audit-password-input'),
    btnAuditToggleVis: $('btn-audit-toggle-vis'),
    btnAuditClear: $('btn-audit-clear'),
    auditRatingPill: $('audit-rating-pill'),
    auditEntropyBits: $('audit-entropy-bits'),
    auditCrackSummary: $('audit-crack-summary'),
    chkLen12: $('chk-len12'),
    chkLen16: $('chk-len16'),
    chkUpper: $('chk-upper'),
    chkLower: $('chk-lower'),
    chkDigit: $('chk-digit'),
    chkSymbol: $('chk-symbol'),
    auditWarningsBox: $('audit-warnings-box'),
    hibpPrefixPreview: $('hibp-prefix-preview'),
    btnHibpCheck: $('btn-hibp-check'),
    hibpStatus: $('hibp-status'),

    // Bulk & Memory Vault
    bulkList: $('bulk-list'),
    btnDownloadTxt: $('btn-download-txt'),
    btnDownloadCsv: $('btn-download-csv'),
    historyList: $('history-list'),
    btnWipeMemory: $('btn-wipe-memory')
  };

  // --------------------------------------------------------------------------
  // 4. Tactile SFX, Toast & Theme
  // --------------------------------------------------------------------------
  let audioCtx = null;
  function triggerClickSynth(ctx, freq) {
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.85, now);
    master.connect(ctx.destination);

    // Layer 1: Tactile mechanical body thock (pitch sweep)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(freq * 1.35, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(Math.max(110, freq * 0.45), now + 0.042);
    bodyGain.gain.setValueAtTime(0.001, now);
    bodyGain.gain.linearRampToValueAtTime(0.45, now + 0.002);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(master);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.052);

    // Layer 2: Crisp high-frequency switch snap transient
    const snapOsc = ctx.createOscillator();
    const snapFilter = ctx.createBiquadFilter();
    const snapGain = ctx.createGain();
    snapOsc.type = 'square';
    snapOsc.frequency.setValueAtTime(freq * 3.0, now);
    snapOsc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + 0.018);
    snapFilter.type = 'bandpass';
    snapFilter.frequency.setValueAtTime(2200, now);
    snapFilter.Q.setValueAtTime(1.2, now);
    snapGain.gain.setValueAtTime(0.001, now);
    snapGain.gain.linearRampToValueAtTime(0.28, now + 0.0015);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
    snapOsc.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(master);
    snapOsc.start(now);
    snapOsc.stop(now + 0.025);
  }

  function playClick(freq = 540) {
    if (!state.sfxEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(() => triggerClickSynth(audioCtx, freq)).catch(() => {});
      } else {
        triggerClickSynth(audioCtx, freq);
      }
    } catch (_) {
      // Ignore Web Audio restrictions
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2200);
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem('corelume-theme', state.theme);
    } catch (_) {}
    if (dom.btnThemeToggle) {
      dom.btnThemeToggle.innerHTML = state.theme === 'dark'
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    }
  }

  function applySfxUi() {
    if (!dom.btnSfxToggle) return;
    dom.btnSfxToggle.classList.toggle('active', state.sfxEnabled);
    dom.btnSfxToggle.innerHTML = state.sfxEnabled
      ? '<i class="fa-solid fa-volume-high"></i><span>SFX</span>'
      : '<i class="fa-solid fa-volume-xmark"></i><span>SFX</span>';
  }

  // --------------------------------------------------------------------------
  // 5. Secret Generation Engines (All 4 Modes)
  // --------------------------------------------------------------------------
  const AMBIGUOUS_REGEX = /[il1Lo0O]/g;

  function buildStrongPassword() {
    const length = Math.max(6, Math.min(128, parseInt(dom.lengthSlider.value, 10) || 16));
    const useUpper = dom.optUppercase.checked;
    const useLower = dom.optLowercase.checked;
    const useNumbers = dom.optNumbers.checked;
    const useSymbols = dom.optSymbols.checked;
    const excludeAmbiguous = dom.optExcludeAmbiguous.checked;
    const noRepeat = dom.optNoRepeat.checked;

    const filterAmbiguous = (s) => (excludeAmbiguous ? s.replace(AMBIGUOUS_REGEX, '') : s);

    const sets = [];
    if (useUpper) sets.push(filterAmbiguous('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
    if (useLower) sets.push(filterAmbiguous('abcdefghijklmnopqrstuvwxyz'));
    if (useNumbers) sets.push(filterAmbiguous('0123456789'));
    if (useSymbols) {
      const rawCustom = (dom.customSymbolsInput.value || '!@#$%^&*()-_=+[]{}|;:,.<>?').replace(/\s+/g, '');
      const uniqueSyms = Array.from(new Set(filterAmbiguous(rawCustom).split(''))).join('');
      if (uniqueSyms.length > 0) sets.push(uniqueSyms);
    }

    const activeSets = sets.filter((s) => s.length > 0);
    if (activeSets.length === 0) {
      // Fallback to lowercase if user disabled everything
      dom.optLowercase.checked = true;
      activeSets.push(filterAmbiguous('abcdefghijklmnopqrstuvwxyz'));
    }

    const fullPool = Array.from(new Set(activeSets.join('').split(''))).join('');
    const chars = [];

    // Guarantee at least 1 char from every enabled set
    for (let i = 0; i < activeSets.length && chars.length < length; i++) {
      chars.push(pickRandom(activeSets[i]));
    }

    // Fill remainder from combined pool
    while (chars.length < length) {
      let candidate = pickRandom(fullPool);
      if (noRepeat && fullPool.length > 1 && chars.length > 0) {
        let guard = 0;
        while (candidate === chars[chars.length - 1] && guard < 12) {
          candidate = pickRandom(fullPool);
          guard++;
        }
      }
      chars.push(candidate);
    }

    // CSPRNG Fisher-Yates shuffle
    secureShuffle(chars);

    // Post-shuffle adjacent duplicate resolution if requested
    if (noRepeat && fullPool.length > 1) {
      for (let i = 1; i < chars.length; i++) {
        if (chars[i] === chars[i - 1]) {
          // Try swapping with a non-conflicting index
          let swapped = false;
          for (let j = 0; j < chars.length; j++) {
            if (j === i || j === i - 1) continue;
            const prevOk = chars[j] !== chars[i - 1];
            const nextOk = i + 1 >= chars.length || chars[j] !== chars[i + 1];
            const destPrevOk = j === 0 || chars[i] !== chars[j - 1];
            const destNextOk = j + 1 >= chars.length || chars[i] !== chars[j + 1];
            if (prevOk && nextOk && destPrevOk && destNextOk) {
              const tmp = chars[i];
              chars[i] = chars[j];
              chars[j] = tmp;
              swapped = true;
              break;
            }
          }
          if (!swapped) {
            // Replace with a distinct char from pool
            let alt = pickRandom(fullPool);
            let guard = 0;
            while ((alt === chars[i - 1] || (i + 1 < chars.length && alt === chars[i + 1])) && guard < 16) {
              alt = pickRandom(fullPool);
              guard++;
            }
            chars[i] = alt;
          }
        }
      }
    }

    const secret = chars.join('');
    const entropy = length * Math.log2(fullPool.length);
    return { secret, poolSize: fullPool.length, entropy, modeLabel: 'STRONG PASSWORD' };
  }

  function buildDicewarePassphrase() {
    const count = Math.max(3, Math.min(10, parseInt(dom.wordCountSlider.value, 10) || 4));
    const sep = dom.separatorSelect.value;
    const capitalize = dom.optCapitalizeWords.checked;
    const injectNumber = dom.optInjectNumber.checked;

    const chosen = [];
    for (let i = 0; i < count; i++) {
      let word = pickRandom(WORD_LIST);
      if (capitalize) {
        word = word.charAt(0).toUpperCase() + word.slice(1);
      }
      chosen.push(word);
    }

    let extraBits = 0;
    if (injectNumber) {
      const numStr = String(10 + secureRandomInt(90)); // 10..99
      const targetIdx = secureRandomInt(chosen.length);
      chosen[targetIdx] = chosen[targetIdx] + numStr;
      extraBits = Math.log2(90);
    }

    const secret = chosen.join(sep);
    const entropy = count * Math.log2(WORD_LIST.length) + extraBits;
    return { secret, poolSize: WORD_LIST.length, entropy, modeLabel: 'DICEWARE PASSPHRASE' };
  }

  function buildPronounceable() {
    const chunks = Math.max(2, Math.min(8, parseInt(dom.syllableCountSlider.value, 10) || 4));
    const includeDigits = dom.optPronDigits.checked;
    const includeSymbols = dom.optPronSymbols.checked;

    const consonants = 'bcdfghjklmnpqrstvwxyz';
    const vowels = 'aeiou';
    const syms = '!@#$%&*?';

    const parts = [];
    for (let i = 0; i < chunks; i++) {
      const c1 = pickRandom(consonants).toUpperCase();
      const v1 = pickRandom(vowels);
      const c2 = pickRandom(consonants);
      const v2 = pickRandom(vowels);
      parts.push(c1 + v1 + c2 + v2);
    }

    let secret = parts.join('-');
    // Each chunk has 21 * 5 * 21 * 5 = 11,025 combinations (~13.43 bits)
    let entropy = chunks * Math.log2(consonants.length * vowels.length * consonants.length * vowels.length);

    if (includeDigits) {
      const digits = String(10 + secureRandomInt(90));
      const insertAt = secureRandomInt(parts.length) + 1;
      parts.splice(insertAt, 0, digits);
      secret = parts.join('-');
      entropy += Math.log2(90);
    }
    if (includeSymbols) {
      secret += pickRandom(syms);
      entropy += Math.log2(syms.length);
    }

    return { secret, poolSize: 26, entropy, modeLabel: 'PRONOUNCEABLE' };
  }

  function buildPresetSecret() {
    const preset = state.preset;
    if (preset === 'pin6') {
      let pin = '';
      for (let i = 0; i < 6; i++) pin += String(secureRandomInt(10));
      return { secret: pin, poolSize: 10, entropy: 6 * Math.log2(10), modeLabel: '6-DIGIT PIN' };
    }
    if (preset === 'recovery') {
      const alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const groups = [];
      for (let g = 0; g < 4; g++) {
        let seg = '';
        for (let i = 0; i < 4; i++) seg += pickRandom(alpha);
        groups.push(seg);
      }
      return {
        secret: groups.join('-'),
        poolSize: alpha.length,
        entropy: 16 * Math.log2(alpha.length),
        modeLabel: 'RECOVERY CODE'
      };
    }
    if (preset === 'apikey') {
      const base62 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let token = 'sk_live_';
      for (let i = 0; i < 32; i++) token += pickRandom(base62);
      return {
        secret: token,
        poolSize: base62.length,
        entropy: 32 * Math.log2(base62.length),
        modeLabel: 'LIVE API KEY'
      };
    }
    if (preset === 'hex256') {
      const bytes = new Uint8Array(32);
      window.crypto.getRandomValues(bytes);
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      return { secret: hex, poolSize: 16, entropy: 256, modeLabel: '256-BIT HEX' };
    }
    // base64_256
    const bytes = new Uint8Array(32);
    window.crypto.getRandomValues(bytes);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin);
    return { secret: b64, poolSize: 64, entropy: 256, modeLabel: '256-BIT BASE64' };
  }

  function generateActiveSecret() {
    if (state.mode === 'password') return buildStrongPassword();
    if (state.mode === 'passphrase') return buildDicewarePassphrase();
    if (state.mode === 'pronounceable') return buildPronounceable();
    return buildPresetSecret();
  }

  // --------------------------------------------------------------------------
  // 6. Entropy Telemetry & Crack-Time Formatting
  // --------------------------------------------------------------------------
  function formatCrackTime(entropyBits, guessesPerSec) {
    if (entropyBits <= 0) return { text: 'Instant', tier: 'tier-bad' };
    // average guesses = 2^(entropyBits - 1)
    const log2Seconds = (entropyBits - 1) - Math.log2(guessesPerSec);
    if (log2Seconds < 0) return { text: 'Instant', tier: 'tier-bad' };
    const seconds = log2Seconds > 100 ? Infinity : Math.pow(2, log2Seconds);

    if (!Number.isFinite(seconds)) return { text: 'Centuries+', tier: 'tier-good' };
    if (seconds < 1) return { text: 'Instant', tier: 'tier-bad' };
    if (seconds < 60) return { text: `${Math.round(seconds)} sec`, tier: 'tier-bad' };

    const minutes = seconds / 60;
    if (minutes < 60) return { text: `${Math.round(minutes)} min`, tier: 'tier-bad' };

    const hours = minutes / 60;
    if (hours < 24) return { text: `${Math.round(hours)} hours`, tier: 'tier-warn' };

    const days = hours / 24;
    if (days < 365.25) return { text: `${Math.round(days)} days`, tier: 'tier-warn' };

    const years = days / 365.25;
    if (years < 100) return { text: `${Math.round(years)} years`, tier: 'tier-good' };

    const centuries = years / 100;
    if (centuries < 10000) return { text: `${Math.round(centuries).toLocaleString()} centuries`, tier: 'tier-good' };

    return { text: 'Centuries+', tier: 'tier-good' };
  }

  function getEntropyRating(bits) {
    if (bits < 40) return { label: 'WEAK', pillClass: 'rating-weak', segClass: 'lit-bad' };
    if (bits < 65) return { label: 'FAIR', pillClass: 'rating-fair', segClass: 'lit-warn' };
    if (bits < 95) return { label: 'STRONG', pillClass: 'rating-strong', segClass: 'lit-good' };
    return { label: 'MILITARY-GRADE', pillClass: 'rating-military', segClass: 'lit-military' };
  }

  function renderVaultReadout() {
    const secret = state.currentSecret;
    dom.vaultSecret.textContent = '';

    if (state.isMasked) {
      const span = document.createElement('span');
      span.className = 'char-masked';
      span.textContent = '•'.repeat(Math.min(secret.length, 48));
      dom.vaultSecret.appendChild(span);
    } else {
      for (let i = 0; i < secret.length; i++) {
        const ch = secret[i];
        const span = document.createElement('span');
        if (/[A-Za-z]/.test(ch)) {
          span.className = 'char-letter';
        } else if (/[0-9]/.test(ch)) {
          span.className = 'char-digit';
        } else {
          span.className = 'char-symbol';
        }
        span.textContent = ch;
        dom.vaultSecret.appendChild(span);
      }
    }

    dom.btnToggleMask.innerHTML = state.isMasked
      ? '<i class="fa-regular fa-eye"></i>'
      : '<i class="fa-regular fa-eye-slash"></i>';
    dom.secretCharCount.textContent = `${secret.length} chars`;
  }

  function renderTelemetry(poolSize, entropyBits, modeLabel) {
    const bits = Math.max(0, entropyBits);
    const rating = getEntropyRating(bits);

    dom.activeModeBadge.textContent = `MODE // ${modeLabel}`;
    dom.entropyBits.textContent = bits.toFixed(1);
    dom.entropyRatingPill.textContent = rating.label;
    dom.entropyRatingPill.className = `rating-pill ${rating.pillClass}`;

    dom.telemetryPoolSize.textContent = String(poolSize);
    dom.telemetryKeyspace.textContent = `2^${Math.round(bits)}`;
    dom.telemetryLength.textContent = String(state.currentSecret.length);
    dom.telemetryUnique.textContent = String(new Set(state.currentSecret.split('')).size);

    // 16-segment gauge (0..128+ bits -> 8 bits per segment)
    const litCount = Math.min(16, Math.max(1, Math.round((bits / 128) * 16)));
    const segments = dom.segmentedGauge.querySelectorAll('.gauge-seg');
    segments.forEach((seg, idx) => {
      seg.className = 'gauge-seg';
      if (idx < litCount) {
        seg.classList.add(rating.segClass);
      }
    });

    const tiers = [
      { el: dom.crackOnline, rate: 1e3 },
      { el: dom.crackSlow, rate: 1e4 },
      { el: dom.crackGpu, rate: 1e11 },
      { el: dom.crackSuper, rate: 1e13 }
    ];
    tiers.forEach(({ el, rate }) => {
      const res = formatCrackTime(bits, rate);
      el.textContent = res.text;
      el.className = `attack-time ${res.tier}`;
    });
  }

  // --------------------------------------------------------------------------
  // 7. Volatile RAM-Only Session History
  // --------------------------------------------------------------------------
  function pushSessionHistory(secret, modeLabel, entropy) {
    if (!secret) return;
    state.sessionHistory.unshift({
      secret,
      modeLabel,
      entropy: entropy.toFixed(1),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    });
    if (state.sessionHistory.length > 15) {
      state.sessionHistory.length = 15;
    }
    renderHistoryList();
  }

  function renderHistoryList() {
    dom.historyList.textContent = '';
    if (state.sessionHistory.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No secrets in volatile memory yet.';
      dom.historyList.appendChild(empty);
      return;
    }

    state.sessionHistory.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'secret-row';

      const textEl = document.createElement('div');
      textEl.className = 'secret-row-text';
      textEl.textContent = item.secret;

      const metaEl = document.createElement('span');
      metaEl.className = 'secret-row-meta';
      metaEl.textContent = `${item.entropy}b • ${item.time}`;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn-tactile btn-sm';
      copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      copyBtn.title = 'Copy secret';
      copyBtn.addEventListener('click', () => {
        playClick(600);
        copyText(item.secret);
      });

      row.appendChild(textEl);
      row.appendChild(metaEl);
      row.appendChild(copyBtn);
      dom.historyList.appendChild(row);
    });
  }

  function performGenerate(recordHistory = true) {
    const res = generateActiveSecret();
    state.currentSecret = res.secret;
    state.currentPoolSize = res.poolSize;
    state.currentEntropy = res.entropy;
    renderVaultReadout();
    renderTelemetry(res.poolSize, res.entropy, res.modeLabel);
    if (recordHistory) {
      pushSessionHistory(res.secret, res.modeLabel, res.entropy);
    }
  }

  async function copyText(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!');
    } catch (_) {
      // Fallback for restricted contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Copied to clipboard!');
      } catch (__) {
        showToast('Clipboard blocked by browser.');
      }
      document.body.removeChild(ta);
    }
  }

  // --------------------------------------------------------------------------
  // 8. Pure-JS SHA-1 Helper (Works on file:// & https:// without crypto.subtle)
  // --------------------------------------------------------------------------
  function sha1Hex(str) {
    const utf8 = unescape(encodeURIComponent(str));
    const words = [];
    for (let i = 0; i < utf8.length; i++) {
      words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    }
    const bitLen = utf8.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[((bitLen + 64) >> 9 << 4) + 15] = bitLen;

    let h0 = 0x67452301;
    let h1 = 0xefcdab89;
    let h2 = 0x98badcfe;
    let h3 = 0x10325476;
    let h4 = 0xc3d2e1f0;

    const rol = (n, c) => (n << c) | (n >>> (32 - c));

    for (let i = 0; i < words.length; i += 16) {
      const w = new Array(80);
      for (let t = 0; t < 16; t++) w[t] = words[i + t] | 0;
      for (let t = 16; t < 80; t++) w[t] = rol(w[t - 3] ^ w[t - 8] ^ w[t - 14] ^ w[t - 16], 1);

      let a = h0;
      let b = h1;
      let c = h2;
      let d = h3;
      let e = h4;

      for (let t = 0; t < 80; t++) {
        let f, k;
        if (t < 20) {
          f = (b & c) | (~b & d);
          k = 0x5a827999;
        } else if (t < 40) {
          f = b ^ c ^ d;
          k = 0x6ed9eba1;
        } else if (t < 60) {
          f = (b & c) | (b & d) | (c & d);
          k = 0x8f1bbcdc;
        } else {
          f = b ^ c ^ d;
          k = 0xca62c1d6;
        }
        const temp = (rol(a, 5) + f + e + k + w[t]) | 0;
        e = d;
        d = c;
        c = rol(b, 30);
        b = a;
        a = temp;
      }

      h0 = (h0 + a) | 0;
      h1 = (h1 + b) | 0;
      h2 = (h2 + c) | 0;
      h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0;
    }

    return [h0, h1, h2, h3, h4]
      .map((n) => (n >>> 0).toString(16).padStart(8, '0'))
      .join('')
      .toUpperCase();
  }

  // --------------------------------------------------------------------------
  // 9. Audit & Breach Lab Logic
  // --------------------------------------------------------------------------
  const COMMON_WEAK_TOKENS = [
    'password', 'qwerty', 'asdf', 'zxcvbn', '12345', '123456', 'admin',
    'welcome', 'letmein', 'iloveyou', 'dragon', 'monkey', 'football', 'master', 'passw0rd'
  ];

  function detectAuditHeuristics(pw) {
    const warnings = [];
    const lower = pw.toLowerCase();

    // Keyboard walks & numeric runs
    const walks = ['qwerty', 'qwert', 'asdfg', 'zxcvb', '12345', '23456', '34567', '45678', '56789', '98765', '54321', '09876'];
    if (walks.some((w) => lower.includes(w))) {
      warnings.push('Contains a predictable keyboard walk or sequential number run.');
    }

    // Alphabetical 3+ sequences
    for (let i = 0; i <= lower.length - 3; i++) {
      const c1 = lower.charCodeAt(i);
      const c2 = lower.charCodeAt(i + 1);
      const c3 = lower.charCodeAt(i + 2);
      if (c1 >= 97 && c1 <= 122 && ((c2 === c1 + 1 && c3 === c2 + 1) || (c2 === c1 - 1 && c3 === c2 - 1))) {
        warnings.push('Contains sequential alphabetical characters (e.g., "abc" or "cba").');
        break;
      }
    }

    // Repeated characters (3+)
    if (/(.)\1\1/.test(pw)) {
      warnings.push('Contains 3 or more repeated consecutive characters.');
    }

    // Common dictionary words
    const foundCommon = COMMON_WEAK_TOKENS.filter((tok) => lower.includes(tok));
    if (foundCommon.length > 0) {
      warnings.push(`Contains commonly cracked dictionary pattern ("${foundCommon[0]}").`);
    }

    // Year pattern
    if (/(19\d{2}|20[0-3]\d)/.test(pw)) {
      warnings.push('Contains a 4-digit year pattern (1900–2039), which attackers test early.');
    }

    return warnings;
  }

  function evaluateAuditPassword() {
    const pw = dom.auditPasswordInput.value;
    const setCheck = (el, pass) => {
      el.classList.toggle('pass', pass);
      el.querySelector('i').className = pass ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle';
    };

    if (!pw) {
      dom.auditEntropyBits.textContent = '0.0';
      dom.auditRatingPill.textContent = 'AWAITING INPUT';
      dom.auditRatingPill.className = 'rating-pill rating-weak';
      dom.auditCrackSummary.textContent = 'Est. GPU Crack: Instant';
      [dom.chkLen12, dom.chkLen16, dom.chkUpper, dom.chkLower, dom.chkDigit, dom.chkSymbol].forEach((el) => setCheck(el, false));
      dom.auditWarningsBox.innerHTML = '<div class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Enter a password above to run local heuristic checks.</div>';
      dom.hibpPrefixPreview.textContent = '—';
      return;
    }

    const hasUpper = /[A-Z]/.test(pw);
    const hasLower = /[a-z]/.test(pw);
    const hasDigit = /[0-9]/.test(pw);
    const hasSymbol = /[^A-Za-z0-9]/.test(pw);

    setCheck(dom.chkLen12, pw.length >= 12);
    setCheck(dom.chkLen16, pw.length >= 16);
    setCheck(dom.chkUpper, hasUpper);
    setCheck(dom.chkLower, hasLower);
    setCheck(dom.chkDigit, hasDigit);
    setCheck(dom.chkSymbol, hasSymbol);

    let pool = 0;
    if (hasUpper) pool += 26;
    if (hasLower) pool += 26;
    if (hasDigit) pool += 10;
    if (hasSymbol) pool += 32;
    if (pool === 0) pool = 1;

    const warnings = detectAuditHeuristics(pw);
    // Apply conservative penalty for detected heuristic flaws
    const rawBits = pw.length * Math.log2(pool);
    const effectiveBits = Math.max(0, rawBits - warnings.length * 14);
    const rating = getEntropyRating(effectiveBits);
    const gpuCrack = formatCrackTime(effectiveBits, 1e11);

    dom.auditEntropyBits.textContent = effectiveBits.toFixed(1);
    dom.auditRatingPill.textContent = rating.label;
    dom.auditRatingPill.className = `rating-pill ${rating.pillClass}`;
    dom.auditCrackSummary.textContent = `Est. GPU Crack: ${gpuCrack.text}`;

    dom.auditWarningsBox.textContent = '';
    if (warnings.length === 0) {
      const ok = document.createElement('div');
      ok.style.color = 'var(--good)';
      ok.style.fontSize = '0.85rem';
      ok.innerHTML = '<i class="fa-solid fa-circle-check"></i> No common keyboard walks, repeated runs, or year patterns detected locally.';
      dom.auditWarningsBox.appendChild(ok);
    } else {
      warnings.forEach((w) => {
        const div = document.createElement('div');
        div.className = 'warning-pill';
        div.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="margin-top:2px;"></i>';
        const span = document.createElement('span');
        span.textContent = w;
        div.appendChild(span);
        dom.auditWarningsBox.appendChild(div);
      });
    }

    const hash = sha1Hex(pw);
    dom.hibpPrefixPreview.textContent = hash.slice(0, 5);
  }

  async function runHibpCheck() {
    const pw = dom.auditPasswordInput.value;
    if (!pw) {
      dom.hibpStatus.className = 'hibp-status info';
      dom.hibpStatus.textContent = 'Enter a password first before running the k-Anonymity check.';
      return;
    }

    const fullHash = sha1Hex(pw);
    const prefix = fullHash.slice(0, 5);
    const suffix = fullHash.slice(5);
    dom.hibpPrefixPreview.textContent = prefix;

    dom.btnHibpCheck.disabled = true;
    dom.hibpStatus.className = 'hibp-status info';
    dom.hibpStatus.textContent = `Querying k-Anonymity range for SHA-1 prefix ${prefix}...`;

    try {
      const resp = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
        method: 'GET',
        headers: { 'Add-Padding': 'true' }
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const body = await resp.text();
      const lines = body.split(/\r?\n/);
      let matchCount = 0;
      for (let i = 0; i < lines.length; i++) {
        const [hashSuffix, countStr] = lines[i].split(':');
        if (hashSuffix && hashSuffix.trim().toUpperCase() === suffix) {
          matchCount = parseInt(countStr, 10) || 1;
          break;
        }
      }

      if (matchCount > 0) {
        dom.hibpStatus.className = 'hibp-status pwned';
        dom.hibpStatus.innerHTML = `<i class="fa-solid fa-skull-crossbones"></i> <strong>Breach Match Found:</strong> Seen <strong>${matchCount.toLocaleString()}</strong> times in known data breaches. Do not use this password.`;
      } else {
        dom.hibpStatus.className = 'hibp-status safe';
        dom.hibpStatus.innerHTML = `<i class="fa-solid fa-shield-check"></i> <strong>No Breach Match Found:</strong> Prefix <code>${prefix}</code> checked locally—0 matches in HaveIBeenPwned corpus.`;
      }
    } catch (err) {
      dom.hibpStatus.className = 'hibp-status info';
      dom.hibpStatus.textContent = `Offline or network blocked (${err.message || 'request failed'}). Local heuristic audit remains 100% functional without internet access.`;
    } finally {
      dom.btnHibpCheck.disabled = false;
    }
  }

  // --------------------------------------------------------------------------
  // 10. Bulk Generator & Export (.txt / .csv)
  // --------------------------------------------------------------------------
  function generateBulkBatch(count) {
    const batch = [];
    for (let i = 0; i < count; i++) {
      const res = generateActiveSecret();
      batch.push({
        secret: res.secret,
        mode: res.modeLabel,
        entropy: res.entropy.toFixed(1)
      });
    }
    state.bulkSecrets = batch;
    renderBulkList();
    showToast(`Generated ${count} secrets!`);
  }

  function renderBulkList() {
    dom.bulkList.textContent = '';
    if (state.bulkSecrets.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Choose 5, 10, or 25 to generate a batch using your current Generator mode settings.';
      dom.bulkList.appendChild(empty);
      return;
    }

    state.bulkSecrets.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'secret-row';

      const textEl = document.createElement('div');
      textEl.className = 'secret-row-text';
      textEl.textContent = item.secret;

      const metaEl = document.createElement('span');
      metaEl.className = 'secret-row-meta';
      metaEl.textContent = `#${idx + 1} • ${item.entropy}b`;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn-tactile btn-sm';
      copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
      copyBtn.title = 'Copy secret';
      copyBtn.addEventListener('click', () => {
        playClick(600);
        copyText(item.secret);
      });

      row.appendChild(textEl);
      row.appendChild(metaEl);
      row.appendChild(copyBtn);
      dom.bulkList.appendChild(row);
    });
  }

  function downloadTextFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // --------------------------------------------------------------------------
  // 11. Workspace, Mode, & Modal Switching
  // --------------------------------------------------------------------------
  function switchWorkspace(ws) {
    state.workspace = ws;
    const map = [
      { key: 'generator', tab: dom.wsTabGenerator, view: dom.wsViewGenerator },
      { key: 'audit', tab: dom.wsTabAudit, view: dom.wsViewAudit },
      { key: 'bulk', tab: dom.wsTabBulk, view: dom.wsViewBulk }
    ];
    map.forEach(({ key, tab, view }) => {
      const active = key === ws;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      view.classList.toggle('active', active);
    });
  }

  function switchGeneratorMode(mode) {
    state.mode = mode;
    const map = [
      { key: 'password', btn: dom.modeBtnPassword, panel: dom.panelModePassword },
      { key: 'passphrase', btn: dom.modeBtnPassphrase, panel: dom.panelModePassphrase },
      { key: 'pronounceable', btn: dom.modeBtnPronounceable, panel: dom.panelModePronounceable },
      { key: 'presets', btn: dom.modeBtnPresets, panel: dom.panelModePresets }
    ];
    map.forEach(({ key, btn, panel }) => {
      const active = key === mode;
      btn.classList.toggle('active', active);
      panel.classList.toggle('active', active);
    });
    performGenerate(true);
  }

  function openLegalTab(tabName) {
    const tabs = ['about', 'privacy', 'terms', 'contact'];
    tabs.forEach((t) => {
      const btn = $(`tab-${t}`);
      const content = $(`content-${t}`);
      const active = t === tabName;
      if (btn) btn.classList.toggle('active', active);
      if (content) content.classList.toggle('active', active);
    });
    dom.legalModal.classList.add('open');
  }

  function closeAllModals() {
    dom.shortcutsModal.classList.remove('open');
    dom.legalModal.classList.remove('open');
  }

  // --------------------------------------------------------------------------
  // 12. Event Bindings & Init
  // --------------------------------------------------------------------------
  function init() {
    applyTheme(state.theme);
    applySfxUi();

    // Topbar controls
    dom.btnThemeToggle.addEventListener('click', () => {
      playClick(480);
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    dom.btnSfxToggle.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      try {
        localStorage.setItem('corelume-sfx', state.sfxEnabled ? 'true' : 'false');
      } catch (_) {}
      applySfxUi();
      if (state.sfxEnabled) {
        playClick(600);
        setTimeout(() => playClick(840), 55);
      }
    });

    dom.btnShortcuts.addEventListener('click', () => {
      playClick(520);
      dom.shortcutsModal.classList.add('open');
    });
    dom.shortcutsModalClose.addEventListener('click', () => {
      playClick(460);
      dom.shortcutsModal.classList.remove('open');
    });
    dom.shortcutsModal.addEventListener('click', (e) => {
      if (e.target === dom.shortcutsModal) dom.shortcutsModal.classList.remove('open');
    });

    // Legal modal
    document.querySelectorAll('.open-legal-modal').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        playClick(500);
        openLegalTab(link.getAttribute('data-tab') || 'about');
      });
    });
    document.querySelectorAll('[data-legal-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playClick(500);
        openLegalTab(btn.getAttribute('data-legal-tab'));
      });
    });
    dom.legalModalClose.addEventListener('click', () => {
      playClick(460);
      dom.legalModal.classList.remove('open');
    });
    dom.legalModal.addEventListener('click', (e) => {
      if (e.target === dom.legalModal) dom.legalModal.classList.remove('open');
    });

    // Workspace tabs
    dom.wsTabGenerator.addEventListener('click', () => { playClick(520); switchWorkspace('generator'); });
    dom.wsTabAudit.addEventListener('click', () => { playClick(520); switchWorkspace('audit'); });
    dom.wsTabBulk.addEventListener('click', () => { playClick(520); switchWorkspace('bulk'); });

    // 4 Generator modes
    dom.modeBtnPassword.addEventListener('click', () => { playClick(560); switchGeneratorMode('password'); });
    dom.modeBtnPassphrase.addEventListener('click', () => { playClick(560); switchGeneratorMode('passphrase'); });
    dom.modeBtnPronounceable.addEventListener('click', () => { playClick(560); switchGeneratorMode('pronounceable'); });
    dom.modeBtnPresets.addEventListener('click', () => { playClick(560); switchGeneratorMode('presets'); });

    // Vault readout actions
    dom.btnToggleMask.addEventListener('click', () => {
      playClick(500);
      state.isMasked = !state.isMasked;
      renderVaultReadout();
    });
    dom.btnCopySecret.addEventListener('click', () => {
      playClick(640);
      copyText(state.currentSecret);
    });
    dom.btnGenerate.addEventListener('click', () => {
      playClick(580);
      performGenerate(true);
    });
    dom.btnSendToAudit.addEventListener('click', () => {
      playClick(540);
      dom.auditPasswordInput.value = state.currentSecret;
      evaluateAuditPassword();
      switchWorkspace('audit');
    });

    // Mode 1 listeners
    dom.lengthSlider.addEventListener('input', () => {
      dom.lengthVal.textContent = dom.lengthSlider.value;
      performGenerate(false);
    });
    [dom.optUppercase, dom.optLowercase, dom.optNumbers, dom.optSymbols, dom.optExcludeAmbiguous, dom.optNoRepeat]
      .forEach((cb) => cb.addEventListener('change', () => {
        playClick(520);
        performGenerate(true);
      }));
    dom.customSymbolsInput.addEventListener('input', () => performGenerate(false));

    // Mode 2 listeners
    dom.wordCountSlider.addEventListener('input', () => {
      dom.wordCountVal.textContent = dom.wordCountSlider.value;
      performGenerate(false);
    });
    dom.separatorSelect.addEventListener('change', () => { playClick(520); performGenerate(true); });
    dom.optCapitalizeWords.addEventListener('change', () => { playClick(520); performGenerate(true); });
    dom.optInjectNumber.addEventListener('change', () => { playClick(520); performGenerate(true); });

    // Mode 3 listeners
    dom.syllableCountSlider.addEventListener('input', () => {
      dom.syllableCountVal.textContent = dom.syllableCountSlider.value;
      performGenerate(false);
    });
    dom.optPronDigits.addEventListener('change', () => { playClick(520); performGenerate(true); });
    dom.optPronSymbols.addEventListener('change', () => { playClick(520); performGenerate(true); });

    // Mode 4 preset listeners
    dom.presetGrid.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playClick(560);
        dom.presetGrid.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.preset = btn.getAttribute('data-preset') || 'pin6';
        performGenerate(true);
      });
    });

    // Audit & Breach Lab listeners
    dom.auditPasswordInput.addEventListener('input', evaluateAuditPassword);
    dom.btnAuditToggleVis.addEventListener('click', () => {
      playClick(500);
      const isHidden = dom.auditPasswordInput.type === 'password';
      dom.auditPasswordInput.type = isHidden ? 'text' : 'password';
      dom.btnAuditToggleVis.innerHTML = isHidden
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';
    });
    dom.btnAuditClear.addEventListener('click', () => {
      playClick(460);
      dom.auditPasswordInput.value = '';
      evaluateAuditPassword();
      dom.hibpStatus.className = 'hibp-status info';
      dom.hibpStatus.textContent = 'Ready. Click the button above to perform an opt-in k-Anonymity range lookup.';
    });
    dom.btnHibpCheck.addEventListener('click', () => {
      playClick(560);
      runHibpCheck();
    });

    // Bulk & Memory Vault listeners
    document.querySelectorAll('.bulk-gen-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playClick(580);
        const count = parseInt(btn.getAttribute('data-count'), 10) || 5;
        generateBulkBatch(count);
      });
    });
    dom.btnDownloadTxt.addEventListener('click', () => {
      playClick(520);
      if (state.bulkSecrets.length === 0) {
        showToast('Generate a bulk batch first.');
        return;
      }
      const txt = state.bulkSecrets.map((s) => s.secret).join('\n');
      downloadTextFile('corelume-secrets.txt', txt, 'text/plain;charset=utf-8');
      showToast('Downloaded .TXT batch.');
    });
    dom.btnDownloadCsv.addEventListener('click', () => {
      playClick(520);
      if (state.bulkSecrets.length === 0) {
        showToast('Generate a bulk batch first.');
        return;
      }
      const header = 'index,mode,entropy_bits,secret';
      const rows = state.bulkSecrets.map((s, idx) => {
        const escaped = `"${String(s.secret).replace(/"/g, '""')}"`;
        return `${idx + 1},${s.mode},${s.entropy},${escaped}`;
      });
      downloadTextFile('corelume-secrets.csv', [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
      showToast('Downloaded .CSV batch.');
    });
    dom.btnWipeMemory.addEventListener('click', () => {
      playClick(440);
      state.sessionHistory.length = 0;
      renderHistoryList();
      showToast('Volatile session memory wiped.');
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        return;
      }

      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
      if (isTyping) return;

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        dom.shortcutsModal.classList.toggle('open');
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      } else if (e.code === 'Space' && state.workspace === 'generator') {
        e.preventDefault();
        playClick(580);
        performGenerate(true);
      } else if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && state.workspace === 'generator') {
        e.preventDefault();
        playClick(640);
        copyText(state.currentSecret);
      } else if ((e.key === 'm' || e.key === 'M') && state.workspace === 'generator') {
        e.preventDefault();
        playClick(500);
        state.isMasked = !state.isMasked;
        renderVaultReadout();
      }
    });

    // Initial secret generation
    performGenerate(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
