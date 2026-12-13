const INITIAL_BALANCE = 2000000;

const SYMBOLS = [
  { id: 'tiger',   name: 'ខ្លា',   emoji: '🐅', bg: 'from-amber-100 to-orange-200' },
  { id: 'gourd',   name: 'ឃ្លោក', emoji: '🍐', bg: 'from-lime-100 to-emerald-200' },
  { id: 'rooster', name: 'មាន់',  emoji: '🐓', bg: 'from-red-100 to-rose-200' },
  { id: 'shrimp',  name: 'បង្កង', emoji: '🦐', bg: 'from-orange-100 to-red-200' },
  { id: 'crab',    name: 'ក្តាម',  emoji: '🦀', bg: 'from-amber-100 to-red-200' },
  { id: 'fish',    name: 'ត្រី',   emoji: '🐟', bg: 'from-sky-100 to-blue-200' }
];

const AI_PROFILES = [
  { id: 'ai1', name: 'សុខា (AI)',   avatar: '👨🏽‍🌾', style: 'aggressive' },
  { id: 'ai2', name: 'ចាន់ធូ (AI)', avatar: '👩🏽‍💼', style: 'balanced' },
  { id: 'ai3', name: 'ដារ៉ា (AI)',   avatar: '🧑🏽‍🎓', style: 'cautious' },
  { id: 'ai4', name: 'ពិសី (AI)',   avatar: '👩🏽‍🎤', style: 'balanced' },
  { id: 'ai5', name: 'វិបុល (AI)',  avatar: '🧔🏽',   style: 'wildcard' }
];

// Play banknotes use the user's supplied sample artwork.
const KHR_BANKNOTES = [
  {
    value: 100,
    khmerNum: '១០០',
    label: '100៛',
    sub: 'មួយរយរៀល',
    image: 'assets/banknotes/riel-100.png'
  },
  {
    value: 500,
    khmerNum: '៥០០',
    label: '500៛',
    sub: 'ប្រាំរយរៀល',
    image: 'assets/banknotes/riel-500.png'
  },
  {
    value: 1000,
    khmerNum: '១០០០',
    label: '1,000៛',
    sub: 'មួយពាន់រៀល',
    image: 'assets/banknotes/riel-1000.png'
  },
  {
    value: 2000,
    khmerNum: '២០០០',
    label: '2,000៛',
    sub: 'ពីរពាន់រៀល',
    image: 'assets/banknotes/riel-2000.png'
  },
  {
    value: 5000,
    khmerNum: '៥០០០',
    label: '5,000៛',
    sub: 'ប្រាំពាន់រៀល',
    image: 'assets/banknotes/riel-5000.png'
  },
  {
    value: 10000,
    khmerNum: '១០០០០',
    label: '10,000៛',
    sub: 'មួយម៉ឺនរៀល',
    image: 'assets/banknotes/riel-10000.png'
  },
  {
    value: 20000,
    khmerNum: '២០០០០',
    label: '20,000៛',
    sub: 'ពីរម៉ឺនរៀល',
    image: 'assets/banknotes/riel-20000.png'
  },
  {
    value: 50000,
    khmerNum: '៥០០០០',
    label: '50,000៛',
    sub: 'ប្រាំម៉ឺនរៀល',
    image: 'assets/banknotes/riel-50000.png'
  },
  {
    value: 100000,
    khmerNum: '១០០០០០',
    label: '100,000៛',
    sub: 'មួយសែនរៀល',
    image: 'assets/banknotes/riel-100000.png'
  }
];

function renderBanknoteHTML(note, isMini = false, extraStyle = '') {
  if (isMini) {
    return `
      <div class="khr-bill banknote-art board-bill-item w-16 h-8 sm:w-20 sm:h-9 select-none" style="${extraStyle}">
        <img src="${note.image}" alt="${note.label} លុយហ្គេម" class="banknote-image" draggable="false" />
        <span class="banknote-game-mark" aria-hidden="true">លុយហ្គេម</span>
      </div>
    `;
  }

  return `
    <div class="banknote-art w-full h-14 sm:h-16 select-none">
      <img src="${note.image}" alt="${note.label} លុយហ្គេម" class="banknote-image" draggable="false" />
      <span class="banknote-value-mark" aria-hidden="true">${note.label}</span>
      <span class="banknote-game-mark" aria-hidden="true">លុយហ្គេម</span>
    </div>
  `;
}

function decomposeAmountToBills(amount) {
  let rem = amount;
  const bills = [];
  const sortedNotes = [...KHR_BANKNOTES].sort((a, b) => b.value - a.value);

  for (const note of sortedNotes) {
    while (rem >= note.value && bills.length < 6) {
      bills.push(note);
      rem -= note.value;
    }
  }
  if (bills.length === 0 && amount > 0) {
    bills.push(KHR_BANKNOTES[0]);
  }
  return bills;
}

// ==========================================
// GAME STATE
// ==========================================
const GAME_SAVE_KEY = 'kla-klouk-khmer-save-v1';
const AI_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);
let state = {
  round: 1,
  phase: 'BETTING',
  players: [],
  dealerId: 'ai1',
  aiDifficulty: 'medium',
  selectedChip: 10000,
  bets: {},
  dice: ['tiger', 'gourd', 'rooster'],
  soundEnabled: true,
  roundHistory: []
};
let storageWarningShown = false;

// ==========================================
// AUDIO (Tone.js)
// ==========================================
let synth = null;
function initAudio() {
  if (!synth && window.Tone) {
    synth = new Tone.PolySynth(Tone.Synth).toDestination();
    synth.volume.value = -8;
  }
}

function playSound(type) {
  if (!state.soundEnabled || !window.Tone) return;
  try {
    if (Tone.context.state !== 'running') Tone.start();
    initAudio();
    const now = Tone.now();
    if (type === 'chip') {
      synth.triggerAttackRelease('C6', '32n', now);
    } else if (type === 'shake') {
      synth.triggerAttackRelease(['G3', 'B3'], '16n', now);
      synth.triggerAttackRelease(['A3', 'C4'], '16n', now + 0.12);
      synth.triggerAttackRelease(['G3', 'D4'], '16n', now + 0.24);
    } else if (type === 'win') {
      synth.triggerAttackRelease(['C5', 'E5', 'G5'], '8n', now);
      synth.triggerAttackRelease(['E5', 'G5', 'C6'], '4n', now + 0.15);
    } else if (type === 'lose') {
      synth.triggerAttackRelease(['E4', 'D4'], '8n', now);
      synth.triggerAttackRelease(['C4'], '4n', now + 0.15);
    }
  } catch (e) {}
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  document.getElementById('btnSound').textContent = state.soundEnabled ? '🔊' : '🔇';
  saveGameState();
  showToast(state.soundEnabled ? 'បានបើកសំឡេង' : 'បានបិទសំឡេង');
}

// ==========================================
// INITIALIZATION & RESET
// ==========================================
function createInitialPlayers() {
  return [
    {
      id: 'human',
      name: 'ខ្ញុំ (អ្នកលេង)',
      avatar: '😎',
      isHuman: true,
      balance: INITIAL_BALANCE,
      eliminated: false
    },
    ...AI_PROFILES.map(ai => ({
      id: ai.id,
      name: ai.name,
      avatar: ai.avatar,
      isHuman: false,
      style: ai.style,
      balance: INITIAL_BALANCE,
      eliminated: false
    }))
  ];
}

function initGame() {
  state.round = 1;
  state.phase = 'BETTING';
  state.selectedChip = 10000;
  state.dice = ['tiger', 'gourd', 'rooster'];
  state.players = createInitialPlayers();
  state.dealerId = 'ai1';
  state.roundHistory = [];
  renderBanknoteSelector();
  resetBetsStructure();
  placeAIBets();
  updateAllUI();
}

function isValidSavedGame(save) {
  if (!save || save.version !== 1 || !save.state || typeof save.state !== 'object') return false;

  const saved = save.state;
  const playerIds = new Set(['human', ...AI_PROFILES.map(player => player.id)]);
  const symbolIds = new Set(SYMBOLS.map(symbol => symbol.id));
  const phases = new Set(['BETTING', 'SHAKING', 'RESULT']);
  const savedPlayerIds = new Set();

  if (!Number.isInteger(saved.round) || saved.round < 1) return false;
  if (!phases.has(saved.phase) || !playerIds.has(saved.dealerId)) return false;
  if (saved.aiDifficulty !== undefined && !AI_DIFFICULTIES.has(saved.aiDifficulty)) return false;
  if (!Number.isFinite(saved.selectedChip) || saved.selectedChip < 0) return false;
  if (typeof saved.soundEnabled !== 'boolean') return false;
  if (!Array.isArray(saved.players) || saved.players.length !== playerIds.size) return false;

  for (const player of saved.players) {
    if (!player || typeof player !== 'object') return false;
    if (!playerIds.has(player.id) || savedPlayerIds.has(player.id)) return false;
    if (!Number.isFinite(player.balance) || player.balance < 0 || typeof player.eliminated !== 'boolean') return false;
    savedPlayerIds.add(player.id);
  }

  if (!Array.isArray(saved.dice) || saved.dice.length !== 3 || !saved.dice.every(id => symbolIds.has(id))) return false;
  if (!saved.bets || typeof saved.bets !== 'object' || Array.isArray(saved.bets)) return false;

  for (const symbol of SYMBOLS) {
    const bets = saved.bets[symbol.id];
    if (!Array.isArray(bets)) return false;
    if (!bets.every(bet => bet && playerIds.has(bet.playerId) && Number.isFinite(bet.amount) && bet.amount > 0)) return false;
  }

  if (!Array.isArray(saved.roundHistory)) return false;
  if (saved.phase === 'RESULT' && saved.roundHistory.length === 0) return false;
  return saved.roundHistory.every(entry =>
    entry &&
    Number.isInteger(entry.round) &&
    entry.round >= 1 &&
    entry.round <= saved.round &&
    Array.isArray(entry.dice) &&
    entry.dice.length === 3 &&
    entry.dice.every(id => symbolIds.has(id)) &&
    entry.netChanges &&
    typeof entry.netChanges === 'object' &&
    !Array.isArray(entry.netChanges) &&
    [...playerIds].every(id => Number.isFinite(entry.netChanges[id])) &&
    Array.isArray(entry.newlyEliminated) &&
    entry.newlyEliminated.every(id => playerIds.has(id))
  );
}

function saveGameState() {
  try {
    localStorage.setItem(GAME_SAVE_KEY, JSON.stringify({ version: 1, state }));
  } catch (error) {
    console.error('Unable to save the game state.', error);
    if (!storageWarningShown) {
      storageWarningShown = true;
      showToast('មិនអាចរក្សាទុកហ្គេមនៅលើឧបករណ៍នេះបានទេ');
    }
  }
}

function loadSavedGame() {
  try {
    const rawSave = localStorage.getItem(GAME_SAVE_KEY);
    if (!rawSave) return false;

    const save = JSON.parse(rawSave);
    if (!isValidSavedGame(save)) {
      console.warn('Saved game data is invalid; starting a new game.');
      localStorage.removeItem(GAME_SAVE_KEY);
      return false;
    }

    const saved = save.state;
    const savedPlayers = new Map(saved.players.map(player => [player.id, player]));
    state = {
      round: saved.round,
      phase: saved.phase,
      players: createInitialPlayers().map(player => ({
        ...player,
        balance: savedPlayers.get(player.id).balance,
        eliminated: savedPlayers.get(player.id).eliminated
      })),
      dealerId: saved.dealerId,
      aiDifficulty: saved.aiDifficulty || 'medium',
      selectedChip: saved.selectedChip,
      bets: Object.fromEntries(SYMBOLS.map(symbol => [
        symbol.id,
        saved.bets[symbol.id].map(bet => ({ playerId: bet.playerId, amount: bet.amount }))
      ])),
      dice: [...saved.dice],
      soundEnabled: saved.soundEnabled,
      roundHistory: saved.roundHistory
    };
    return true;
  } catch (error) {
    console.error('Unable to load the saved game.', error);
    if (!storageWarningShown) {
      storageWarningShown = true;
      showToast('មិនអាចអានទិន្នន័យហ្គេមដែលបានរក្សាទុកទេ');
    }
    return false;
  }
}

function renderRoundHistory() {
  const logBox = document.getElementById('roundLog');
  logBox.innerHTML = '';

  if (state.roundHistory.length === 0) {
    logBox.innerHTML = `
      <div class="text-yellow-100/70 italic text-center py-6">
        សូមដាក់ប្រាក់ភ្នាល់ ឬចុច «ក្រឡុកគ្រាប់ឡុកឡាក់» ដើម្បីចាប់ផ្តើម!
      </div>
    `;
    return;
  }

  state.roundHistory.slice().reverse().forEach(entry => {
    logBox.appendChild(createRoundLogEntry(entry));
  });
}

function openRulesModal() {
  document.getElementById('rulesModal').classList.remove('hidden');
}

function closeRulesModal() {
  document.getElementById('rulesModal').classList.add('hidden');
}

function getHumanStatistics() {
  const history = state.roundHistory;
  const netChanges = history.map(entry => entry.netChanges.human || 0);
  const bestWin = history.reduce((best, entry) => {
    const net = entry.netChanges.human || 0;
    return net > (best ? best.amount : 0)
      ? { amount: net, round: entry.round }
      : best;
  }, null);

  let currentStreak = 0;
  for (let index = netChanges.length - 1; index >= 0 && netChanges[index] > 0; index--) {
    currentStreak++;
  }

  let bestStreak = 0;
  let streak = 0;
  netChanges.forEach(net => {
    streak = net > 0 ? streak + 1 : 0;
    bestStreak = Math.max(bestStreak, streak);
  });

  return {
    roundsPlayed: history.length,
    roundsWon: netChanges.filter(net => net > 0).length,
    netProfit: netChanges.reduce((total, net) => total + net, 0),
    currentStreak,
    bestStreak,
    bestWin
  };
}

function openStatsModal() {
  const stats = getHumanStatistics();
  const netProfit = document.getElementById('statsNetProfit');
  const bestWinAmount = stats.bestWin ? stats.bestWin.amount : 0;

  document.getElementById('statsRoundsPlayed').textContent = stats.roundsPlayed;
  document.getElementById('statsRoundsWon').textContent = stats.roundsWon;
  netProfit.textContent = `${stats.netProfit > 0 ? '+' : stats.netProfit < 0 ? '-' : ''}${formatKHR(Math.abs(stats.netProfit))}`;
  netProfit.className = `text-lg font-extrabold mt-1 ${stats.netProfit >= 0 ? 'text-emerald-300' : 'text-rose-300'}`;
  document.getElementById('statsCurrentStreak').textContent = stats.currentStreak;
  document.getElementById('statsBestStreak').textContent = stats.bestStreak;
  document.getElementById('statsBestWin').textContent = formatKHR(bestWinAmount);
  document.getElementById('statsBestWinRound').textContent = stats.bestWin
    ? `កើតឡើងនៅជុំទី ${stats.bestWin.round}`
    : 'មិនទាន់ឈ្នះ';
  document.getElementById('statsModal').classList.remove('hidden');
}

function closeStatsModal() {
  document.getElementById('statsModal').classList.add('hidden');
}

function setAIDifficulty(difficulty) {
  if (!AI_DIFFICULTIES.has(difficulty)) {
    document.getElementById('aiDifficultySelect').value = state.aiDifficulty;
    showToast('សូមជ្រើសរើសកម្រិត AI ត្រឹមត្រូវ');
    return;
  }
  if (difficulty === state.aiDifficulty) return;

  state.aiDifficulty = difficulty;
  if (state.phase === 'BETTING') {
    SYMBOLS.forEach(symbol => {
      state.bets[symbol.id] = state.bets[symbol.id].filter(bet => bet.playerId === 'human');
    });
    placeAIBets();
    updateAllUI();
    showToast(`បានប្តូរកម្រិត AI ទៅជា ${getAIDifficultyLabel(difficulty)}`);
    return;
  }

  saveGameState();
  showToast(`កម្រិត AI ${getAIDifficultyLabel(difficulty)} នឹងចាប់ផ្តើមនៅជុំបន្ទាប់`);
}

function getAIDifficultyLabel(difficulty) {
  return { easy: 'ងាយ', medium: 'មធ្យម', hard: 'ពិបាក' }[difficulty];
}

function renderBanknoteSelector() {
  const grid = document.getElementById('banknoteSelectorGrid');
  if (!grid) return;

  const billsHtml = KHR_BANKNOTES.map(note => `
    <button onclick="selectChip(${note.value})" data-chip="${note.value}" class="khr-bill chip-btn text-left focus:outline-none">
      ${renderBanknoteHTML(note, false)}
    </button>
  `).join('');

  const allInHtml = `
    <button onclick="selectAllInChip()" data-chip="all" class="khr-bill chip-btn h-14 sm:h-16 rounded-md bg-gradient-to-br from-amber-500 via-orange-600 to-red-700 border-2 border-yellow-300 flex flex-col items-center justify-center p-1 text-white shadow-lg">
      <span class="text-base leading-none">🔥</span>
      <span class="text-[10px] sm:text-xs font-extrabold mt-0.5">ចាក់ទាំងអស់</span>
    </button>
  `;

  grid.innerHTML = billsHtml + allInHtml;
  renderBanknoteGallery();
}

function renderBanknoteGallery() {
  const grid = document.getElementById('banknoteGalleryGrid');
  if (!grid) return;

  grid.innerHTML = KHR_BANKNOTES.map(note => `
    <button
      type="button"
      onclick="selectChip(${note.value}); closeBanknoteGallery()"
      class="rounded-xl border border-yellow-500/40 bg-black/25 p-2 text-left transition hover:border-yellow-300 hover:bg-yellow-500/10 focus:outline-none focus:ring-2 focus:ring-yellow-400"
    >
      <span class="banknote-art block h-20 sm:h-24 w-full">
        <img src="${note.image}" alt="${note.label} លុយហ្គេម" class="banknote-image" draggable="false" />
        <span class="banknote-value-mark text-[10px] sm:text-xs" aria-hidden="true">${note.label}</span>
        <span class="banknote-game-mark text-[9px] sm:text-[10px]" aria-hidden="true">លុយហ្គេម</span>
      </span>
      <span class="mt-1 block text-center text-sm font-extrabold text-yellow-200">${note.label}</span>
    </button>
  `).join('');
}

function openBanknoteGallery() {
  const modal = document.getElementById('banknoteGalleryModal');
  modal.classList.remove('hidden');
  modal.querySelector('[data-gallery-close]').focus();
}

function closeBanknoteGallery() {
  document.getElementById('banknoteGalleryModal').classList.add('hidden');
  document.getElementById('btnOpenBanknoteGallery').focus();
}

function resetBetsStructure() {
  state.bets = {};
  SYMBOLS.forEach(s => {
    state.bets[s.id] = [];
  });
}

function confirmResetGame() {
  document.getElementById('resetConfirmModal').classList.remove('hidden');
}

function closeResetModal() {
  document.getElementById('resetConfirmModal').classList.add('hidden');
}

function resetFullGame() {
  closeResetModal();
  document.getElementById('gameOverModal').classList.add('hidden');
  document.getElementById('roundLog').innerHTML = `
    <div class="text-yellow-100/70 italic text-center py-6">
      ចាប់ផ្តើមការប្រកួតថ្មី! សូមដាក់ប្រាក់ភ្នាល់ ឬក្រឡុកគ្រាប់ឡុកឡាក់។
    </div>
  `;
  initGame();
  showToast('បានចាប់ផ្តើមការប្រកួតថ្មី!');
}

// ==========================================
// HELPERS
// ==========================================
function formatKHR(amount) {
  return Math.round(amount).toLocaleString('en-US') + ' ៛';
}

function showToast(msg) {
  const banner = document.getElementById('toastBanner');
  const text = document.getElementById('toastText');
  text.textContent = msg;
  banner.classList.remove('opacity-0', '-translate-y-4');
  banner.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    banner.classList.add('opacity-0', '-translate-y-4');
    banner.classList.remove('opacity-100', 'translate-y-0');
  }, 2600);
}

function getPlayerById(id) {
  return state.players.find(p => p.id === id);
}

function getHumanPlayer() {
  return getPlayerById('human');
}

function isHumanDealer() {
  return state.dealerId === 'human';
}

function getPlayerTotalBet(playerId) {
  let total = 0;
  SYMBOLS.forEach(s => {
    state.bets[s.id].forEach(b => {
      if (b.playerId === playerId) total += b.amount;
    });
  });
  return total;
}

function getPlayerBetOnSymbol(playerId, symbolId) {
  const found = state.bets[symbolId].find(b => b.playerId === playerId);
  return found ? found.amount : 0;
}

function getSymbolTotalBet(symbolId) {
  return state.bets[symbolId].reduce((sum, b) => sum + b.amount, 0);
}

// ==========================================
// ROLE SWITCHING
// ==========================================
function requestRoleChange(wantDealer) {
  if (state.phase !== 'BETTING') {
    showToast('សូមរង់ចាំចប់ជុំនេះសិន មុននឹងប្តូរតួនាទី!');
    return;
  }

  const human = getHumanPlayer();
  if (human.eliminated) {
    showToast('អ្នកបានអស់លុយហើយ មិនអាចប្តូរតួនាទីបានទេ!');
    return;
  }

  if (wantDealer && isHumanDealer()) return;
  if (!wantDealer && !isHumanDealer()) return;

  resetBetsStructure();

  if (wantDealer) {
    state.dealerId = 'human';
    showToast('👑 អ្នកបានប្តូរមកធ្វើជា «មេ»!');
  } else {
    const activeAIs = state.players.filter(p => !p.isHuman && !p.eliminated);
    if (activeAIs.length === 0) {
      showToast('មិនមាន AI នៅសល់ដើម្បីធ្វើជាមេទេ!');
      return;
    }
    activeAIs.sort((a, b) => b.balance - a.balance);
    state.dealerId = activeAIs[0].id;
    showToast(`👤 អ្នកធ្វើជា «អ្នកចាក់» • ${activeAIs[0].name} ធ្វើជាមេ`);
  }

  placeAIBets();
  updateAllUI();
}

// ==========================================
// BETTING LOGIC
// ==========================================
function selectChip(amount) {
  const human = getHumanPlayer();
  state.selectedChip = Math.min(amount, human.balance);
  document.getElementById('customBetInput').value = state.selectedChip;
  updateChipButtonsUI();
  saveGameState();
}

function selectAllInChip() {
  const human = getHumanPlayer();
  const remaining = Math.max(0, human.balance - getPlayerTotalBet('human'));
  state.selectedChip = remaining;
  document.getElementById('customBetInput').value = remaining;
  updateChipButtonsUI('all');
  saveGameState();
}

function handleCustomBetInput(val) {
  let num = parseInt(val, 10);
  if (isNaN(num) || num < 0) num = 0;
  state.selectedChip = num;
  updateChipButtonsUI('custom');
  saveGameState();
}

function updateChipButtonsUI(activeTag = null) {
  document.querySelectorAll('.chip-btn').forEach(btn => {
    const chipVal = btn.getAttribute('data-chip');
    const isMatch = (activeTag === 'all' && chipVal === 'all') ||
                    (!activeTag && parseInt(chipVal, 10) === state.selectedChip);
    btn.classList.toggle('khr-bill-active', isMatch);
  });
  document.getElementById('selectedChipDisplay').textContent = formatKHR(state.selectedChip);
}

function handleTileClick(symbolId) {
  if (state.phase !== 'BETTING') {
    showToast('មិនមែនពេលដាក់ប្រាក់ភ្នាល់ទេ!');
    return;
  }

  const human = getHumanPlayer();
  if (human.eliminated) {
    showToast('អ្នកបានអស់លុយហើយ មិនអាចចាក់បានទៀតទេ!');
    return;
  }

  if (isHumanDealer()) {
    showToast('អ្នកកំពុងធ្វើជា «មេ»! មិនអាចចាក់លើក្តារបានទេ');
    return;
  }

  const currentTotalBet = getPlayerTotalBet('human');
  const availableBalance = human.balance - currentTotalBet;

  if (availableBalance <= 0) {
    showToast('អ្នកបានដាក់ប្រាក់អស់ពីខ្លួនហើយ!');
    return;
  }

  let betToAdd = state.selectedChip;
  if (betToAdd <= 0) {
    showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់ច្រើនជាង ០ រៀល!');
    return;
  }

  if (betToAdd > availableBalance) {
    betToAdd = availableBalance;
    showToast(`ដាក់អស់ត្រឹមទឹកប្រាក់ដែលនៅសល់ (${formatKHR(betToAdd)})`);
  }

  addBet('human', symbolId, betToAdd);
  playSound('chip');
  updateAllUI();
}

function addBet(playerId, symbolId, amount) {
  if (amount <= 0) return;
  const existing = state.bets[symbolId].find(b => b.playerId === playerId);
  if (existing) {
    existing.amount += amount;
  } else {
    state.bets[symbolId].push({ playerId, amount });
  }
}

function clearHumanBets() {
  if (state.phase !== 'BETTING') return;
  SYMBOLS.forEach(s => {
    state.bets[s.id] = state.bets[s.id].filter(b => b.playerId !== 'human');
  });
  playSound('chip');
  showToast('បានលុបប្រាក់ភ្នាល់របស់អ្នកទាំងអស់');
  updateAllUI();
}

function placeAIBets() {
  state.players.forEach(ai => {
    if (ai.isHuman || ai.eliminated || ai.id === state.dealerId) return;
    const skipChance = state.aiDifficulty === 'easy' ? 0.25 : state.aiDifficulty === 'hard' ? 0 : 0.10;
    if (Math.random() < skipChance && ai.balance > 50000) return;

    const numPicks = state.aiDifficulty === 'easy'
      ? Math.floor(Math.random() * 3) + 2
      : state.aiDifficulty === 'hard'
        ? Math.floor(Math.random() * 2) + 1
        : Math.floor(Math.random() * 3) + 1;
    const shuffled = [...SYMBOLS].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, numPicks);

    let ratio = 0.15;
    if (state.aiDifficulty === 'easy') {
      ratio = 0.05 + Math.random() * 0.1;
    } else if (state.aiDifficulty === 'hard') {
      if (ai.style === 'aggressive') ratio = 0.4 + Math.random() * 0.25;
      else if (ai.style === 'cautious') ratio = 0.2 + Math.random() * 0.15;
      else if (ai.style === 'wildcard') ratio = Math.random() < 0.3 ? 0.75 : 0.35;
      else ratio = 0.3 + Math.random() * 0.2;
    } else if (ai.style === 'aggressive') ratio = 0.25 + Math.random() * 0.2;
    else if (ai.style === 'cautious') ratio = 0.05 + Math.random() * 0.1;
    else if (ai.style === 'wildcard') ratio = Math.random() < 0.2 ? 0.6 : 0.15;
    else ratio = 0.12 + Math.random() * 0.15;

    let budget = Math.max(10000, Math.floor((ai.balance * ratio) / 10000) * 10000);
    budget = Math.min(budget, ai.balance);

    let remaining = budget;
    chosen.forEach((sym, idx) => {
      if (remaining <= 0) return;
      let share = (idx === chosen.length - 1)
        ? remaining
        : Math.max(10000, Math.floor((remaining / (chosen.length - idx)) / 10000) * 10000);
      share = Math.min(share, remaining);
      if (share > 0) {
        addBet(ai.id, sym.id, share);
        remaining -= share;
      }
    });
  });
}

// ==========================================
// ROLLING & SETTLING PAYOUTS
// ==========================================
function startRoundRoll() {
  if (state.phase !== 'BETTING') return;

  state.phase = 'SHAKING';
  playSound('shake');

  const bowlLid = document.getElementById('bowlLid');
  bowlLid.classList.remove('lifted');
  bowlLid.classList.add('shaking');
  document.getElementById('bowlStatusText').textContent = 'កំពុងក្រឡុក...';

  state.dice = [
    SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)].id,
    SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)].id,
    SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)].id
  ];

  updateAllUI();

  setTimeout(() => {
    bowlLid.classList.remove('shaking');
    document.getElementById('bowlStatusText').textContent = 'រួចរាល់! ចុចបើកចាន';
    document.getElementById('btnOpenBowl').classList.remove('hidden');
  }, 1100);
}

function openBowlAndSettle() {
  if (state.phase !== 'SHAKING') return;
  state.phase = 'RESULT';

  const bowlLid = document.getElementById('bowlLid');
  bowlLid.classList.remove('shaking');
  bowlLid.classList.add('lifted');

  renderDice();
  settleBets();
  updateAllUI();
}

function settleBets() {
  const dealer = getPlayerById(state.dealerId);
  const counts = {};
  SYMBOLS.forEach(s => counts[s.id] = 0);
  state.dice.forEach(dId => counts[dId]++);

  const netChanges = {};
  state.players.forEach(p => netChanges[p.id] = 0);

  SYMBOLS.forEach(sym => {
    const matchCount = counts[sym.id];
    const symbolBets = state.bets[sym.id];

    symbolBets.forEach(bet => {
      const bettor = getPlayerById(bet.playerId);
      if (!bettor || bettor.id === dealer.id) return;

      if (matchCount > 0) {
        const winAmount = bet.amount * matchCount;
        dealer.balance -= winAmount;
        bettor.balance += winAmount;
        netChanges[dealer.id] -= winAmount;
        netChanges[bettor.id] += winAmount;
      } else {
        bettor.balance -= bet.amount;
        dealer.balance += bet.amount;
        netChanges[bettor.id] -= bet.amount;
        netChanges[dealer.id] += bet.amount;
      }
    });
  });

  let newlyEliminated = [];
  state.players.forEach(p => {
    if (p.balance <= 0) {
      p.balance = 0;
      if (!p.eliminated) {
        p.eliminated = true;
        newlyEliminated.push(p);
      }
    }
  });

  const humanNet = netChanges['human'];
  if (humanNet > 0) playSound('win');
  else if (humanNet < 0) playSound('lose');
  else playSound('chip');

  appendRoundLog(netChanges, newlyEliminated);
  showRoundResultModal(counts, netChanges, newlyEliminated);

  if (dealer.eliminated) {
    const remainingPlayers = state.players.filter(p => !p.eliminated);
    if (remainingPlayers.length > 1) {
      remainingPlayers.sort((a, b) => b.balance - a.balance);
      state.dealerId = remainingPlayers[0].id;
      showToast(`💥 មេចាស់បានអស់លុយ! ${remainingPlayers[0].name} ឡើងធ្វើជាមេថ្មី!`);
    }
  }

  const activePlayers = state.players.filter(p => !p.eliminated);
  if (activePlayers.length <= 1) {
    setTimeout(() => {
      closeRoundResultModal();
      showGameOverModal(activePlayers[0]);
    }, 2600);
  }
}

function showRoundResultModal(counts, netChanges, newlyEliminated) {
  const modal = document.getElementById('roundResultModal');
  document.getElementById('resModalRound').textContent = state.round;

  const diceHtml = state.dice.map(id => {
    const sym = SYMBOLS.find(s => s.id === id);
    return `
      <div class="flex items-center gap-1.5 bg-white text-red-950 px-3 py-1.5 rounded-xl border-2 border-amber-500 shadow">
        <span class="text-2xl">${sym.emoji}</span>
        <span class="font-bold text-sm">${sym.name}</span>
      </div>
    `;
  }).join('');
  document.getElementById('resModalDice').innerHTML = diceHtml;

  const human = getHumanPlayer();
  const humanNet = netChanges['human'] || 0;
  const personalBanner = document.getElementById('resModalPersonalBanner');

  if (human.eliminated && humanNet === 0) {
    personalBanner.className = 'rounded-xl p-3 mb-3 text-center font-bold text-sm bg-slate-800/80 border-slate-500 text-slate-300';
    personalBanner.innerHTML = '🚫 អ្នកបានអស់លុយហើយ (កំពុងទស្សនា)';
  } else if (humanNet > 0) {
    personalBanner.className = 'rounded-xl p-3 mb-3 text-center font-extrabold text-sm sm:text-base bg-emerald-900/85 border-emerald-400 text-emerald-200 shadow-lg';
    personalBanner.innerHTML = `🎉 អបអរសាទរ! ជុំនេះអ្នក <span class="text-yellow-300 underline">ឈ្នះ +${formatKHR(humanNet)}</span>`;
  } else if (humanNet < 0) {
    personalBanner.className = 'rounded-xl p-3 mb-3 text-center font-extrabold text-sm sm:text-base bg-rose-950/90 border-rose-500 text-rose-200 shadow-lg';
    personalBanner.innerHTML = `😢 សោកស្តាយ! ជុំនេះអ្នក <span class="text-yellow-300 underline">ចាញ់ -${formatKHR(Math.abs(humanNet))}</span>`;
  } else {
    personalBanner.className = 'rounded-xl p-3 mb-3 text-center font-bold text-sm bg-amber-950/70 border-amber-500/50 text-amber-200';
    personalBanner.innerHTML = `⚖️ ជុំនេះអ្នករួចខ្លួន (មិនឈ្នះ មិនចាញ់ 0 ៛)`;
  }

  const listHtml = state.players.map(p => {
    const net = netChanges[p.id] || 0;
    const isDealer = p.id === state.dealerId;
    const roleTag = isDealer
      ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-yellow-400 text-red-950 font-extrabold">👑 មេ</span>'
      : '<span class="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-yellow-100">អ្នកចាក់</span>';

    let statusText = '';
    let rowBg = 'bg-black/35 border-white/10';
    if (net > 0) {
      statusText = `<span class="text-emerald-300 font-extrabold">✅ ឈ្នះ +${formatKHR(net)}</span>`;
      rowBg = 'bg-emerald-950/50 border-emerald-500/40';
    } else if (net < 0) {
      statusText = `<span class="text-rose-400 font-extrabold">❌ ចាញ់ -${formatKHR(Math.abs(net))}</span>`;
      rowBg = 'bg-rose-950/50 border-rose-500/40';
    } else if (p.eliminated) {
      statusText = `<span class="text-slate-400 font-semibold">🚫 អស់លុយ</span>`;
    } else {
      statusText = `<span class="text-slate-300">➖ មិនបានចាក់ / 0 ៛</span>`;
    }

    const bankruptBadge = newlyEliminated.some(e => e.id === p.id)
      ? '<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-red-600 text-white font-bold animate-pulse">អស់លុយ!</span>'
      : '';

    return `
      <div class="flex items-center justify-between px-3 py-2 rounded-xl border ${rowBg}">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-lg">${p.avatar}</span>
          <div class="truncate">
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-xs sm:text-sm ${p.isHuman ? 'text-yellow-300' : 'text-white'}">${p.name}</span>
              ${roleTag}
              ${bankruptBadge}
            </div>
            <div class="text-[10px] text-yellow-100/70">សល់សរុប៖ ${formatKHR(p.balance)}</div>
          </div>
        </div>
        <div class="text-xs sm:text-sm text-right shrink-0 ml-2">${statusText}</div>
      </div>
    `;
  }).join('');

  document.getElementById('resModalPlayersList').innerHTML = listHtml;
  modal.classList.remove('hidden');
}

function closeRoundResultModal() {
  document.getElementById('roundResultModal').classList.add('hidden');
}

function createRoundLogEntry(roundEntry) {
  const diceIcons = roundEntry.dice.map(id => {
    const symbol = SYMBOLS.find(item => item.id === id);
    return `${symbol.emoji}${symbol.name}`;
  }).join(' • ');

  const lines = state.players
    .filter(player => roundEntry.netChanges[player.id] !== 0)
    .map(player => {
      const value = roundEntry.netChanges[player.id];
      const color = value > 0 ? 'text-emerald-300' : 'text-rose-400';
      const sign = value > 0 ? '+' : '';
      return `<span class="${color} font-semibold">${player.name}: ${sign}${formatKHR(value)}</span>`;
    })
    .join(' | ');

  const newlyEliminated = state.players.filter(player => roundEntry.newlyEliminated.includes(player.id));
  const elimHtml = newlyEliminated.length > 0
    ? `<div class="mt-1 text-red-400 font-bold">🚫 អស់លុយ (ក្ស័យធន)៖ ${newlyEliminated.map(player => player.name).join(', ')}</div>`
    : '';

  const entry = document.createElement('div');
  entry.className = 'bg-black/40 border border-yellow-500/25 rounded-xl p-2.5';
  entry.innerHTML = `
    <div class="flex justify-between items-center text-yellow-400 font-bold mb-1">
      <span>ជុំទី ${roundEntry.round}</span>
      <span>${diceIcons}</span>
    </div>
    <div class="text-[11px] leading-relaxed">${lines || '<span class="text-slate-400">គ្មានការចាញ់ឈ្នះប្រាក់ទេ</span>'}</div>
    ${elimHtml}
  `;
  return entry;
}

function appendRoundLog(netChanges, newlyEliminated) {
  const logBox = document.getElementById('roundLog');
  if (state.round === 1) logBox.innerHTML = '';

  const roundEntry = {
    round: state.round,
    dice: [...state.dice],
    netChanges: { ...netChanges },
    newlyEliminated: newlyEliminated.map(player => player.id)
  };
  state.roundHistory.push(roundEntry);
  logBox.prepend(createRoundLogEntry(roundEntry));
}

function prepareNextRound() {
  const activePlayers = state.players.filter(p => !p.eliminated);
  if (activePlayers.length <= 1) {
    showGameOverModal(activePlayers[0]);
    return;
  }

  state.round++;
  state.phase = 'BETTING';
  resetBetsStructure();

  const human = getHumanPlayer();
  if (!human.eliminated && state.selectedChip > human.balance) {
    state.selectedChip = Math.min(10000, human.balance);
    document.getElementById('customBetInput').value = state.selectedChip;
  }

  placeAIBets();
  updateAllUI();
}

function showGameOverModal(winner) {
  const modal = document.getElementById('gameOverModal');
  const title = document.getElementById('modalTitle');
  const msg = document.getElementById('modalMessage');
  const emoji = document.getElementById('modalEmoji');
  const standings = document.getElementById('finalStandings');

  if (winner && winner.isHuman) {
    emoji.textContent = '👑';
    title.textContent = 'អបអរសាទរ! អ្នកឈ្នះដាច់គេ!';
    msg.textContent = `អ្នកបានយកឈ្នះ AI ទាំង ៥ នាក់ និងប្រមូលលុយបានសរុប ${formatKHR(winner.balance)}!`;
  } else if (winner) {
    emoji.textContent = '🏆';
    title.textContent = 'ចប់ការប្រកួត!';
    msg.textContent = `${winner.name} គឺជាអ្នកឈ្នះចុងក្រោយជាមួយទឹកប្រាក់ ${formatKHR(winner.balance)}។`;
  } else {
    emoji.textContent = '🎲';
    title.textContent = 'ចប់ការប្រកួត!';
    msg.textContent = 'អ្នកលេងទាំងអស់បានអស់លុយហើយ!';
  }

  const sorted = [...state.players].sort((a, b) => b.balance - a.balance);
  standings.innerHTML = sorted.map((p, idx) => `
    <div class="flex justify-between items-center py-1 border-b border-white/10 last:border-0">
      <span>#${idx + 1} ${p.avatar} ${p.name}</span>
      <span class="font-bold ${p.balance > 0 ? 'text-yellow-300' : 'text-red-400'}">${formatKHR(p.balance)}</span>
    </div>
  `).join('');

  modal.classList.remove('hidden');
}

// ==========================================
// UI RENDERING
// ==========================================
function renderDice() {
  const container = document.getElementById('diceContainer');
  container.innerHTML = state.dice.map(id => {
    const sym = SYMBOLS.find(s => s.id === id);
    return `
      <div class="w-13 h-13 sm:w-14 sm:h-14 bg-white rounded-xl shadow-lg border-2 border-amber-500 flex flex-col items-center justify-center transform transition hover:scale-105">
        <span class="text-2xl sm:text-3xl leading-none">${sym.emoji}</span>
        <span class="text-[10px] font-bold text-red-900 mt-0.5">${sym.name}</span>
      </div>
    `;
  }).join('');

  const badges = document.getElementById('lastResultBadges');
  const names = state.dice.map(id => {
    const s = SYMBOLS.find(x => x.id === id);
    return `<span class="px-2 py-0.5 rounded-md bg-yellow-400/20 border border-yellow-400/40 text-yellow-200">${s.emoji} ${s.name}</span>`;
  }).join('');
  badges.innerHTML = `<span>លទ្ធផល៖</span> ${names}`;
}

function renderPlayersList() {
  const list = document.getElementById('playersList');
  const alivePlayers = state.players.filter(p => !p.eliminated);
  document.getElementById('aliveCount').textContent = alivePlayers.length;

  list.innerHTML = state.players.map(p => {
    const isDealer = p.id === state.dealerId;
    const roundBet = getPlayerTotalBet(p.id);
    const cardStyle = p.eliminated
      ? 'bg-black/40 border-red-900/50 opacity-55 grayscale'
      : isDealer
        ? 'bg-gradient-to-r from-amber-950/90 to-red-950/90 border-yellow-400 shadow-md'
        : p.isHuman
          ? 'bg-emerald-900/70 border-emerald-400/70'
          : 'bg-black/30 border-yellow-500/20';

    const roleBadge = p.eliminated
      ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-red-900 text-red-200 font-bold">🚫 អស់លុយ</span>`
      : isDealer
        ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-yellow-400 text-red-950 font-extrabold">👑 មេ</span>`
        : `<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-200 font-semibold">អ្នកចាក់</span>`;

    const betInfo = (!p.eliminated && !isDealer && roundBet > 0)
      ? `<div class="text-[11px] text-amber-300 mt-0.5">ចាក់ជុំនេះ៖ ${formatKHR(roundBet)}</div>`
      : (!p.eliminated && !isDealer && state.phase === 'BETTING')
        ? `<div class="text-[11px] text-slate-400 mt-0.5">មិនទាន់ចាក់ / ឈរមើល</div>`
        : '';

    return `
      <div class="rounded-xl p-2.5 border ${cardStyle} flex items-center justify-between gap-2 transition">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-10 h-10 rounded-full bg-black/40 border border-yellow-500/40 flex items-center justify-center text-xl shrink-0">
            ${p.avatar}
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-sm truncate ${p.isHuman ? 'text-yellow-300' : 'text-white'}">${p.name}</span>
              ${roleBadge}
            </div>
            <div class="text-xs font-extrabold ${p.balance > 0 ? 'text-emerald-300' : 'text-red-400'}">
              💰 ${formatKHR(p.balance)}
            </div>
            ${betInfo}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function togglePlayersList() {
  const list = document.getElementById('playersList');
  const button = document.getElementById('btnTogglePlayers');
  const expanded = button.getAttribute('aria-expanded') === 'true';
  const showPlayers = !expanded;

  list.classList.toggle('hidden', !showPlayers);
  button.setAttribute('aria-expanded', String(showPlayers));
  button.querySelector('[data-toggle-label]').textContent = showPlayers ? 'លាក់អ្នកលេង' : 'បង្ហាញអ្នកលេង';
  button.querySelector('[data-toggle-icon]').textContent = showPlayers ? '▲' : '▼';
}

function renderBoard() {
  const board = document.getElementById('bettingBoard');
  const human = getHumanPlayer();
  const canHumanClick = state.phase === 'BETTING' && !human.eliminated && !isHumanDealer();

  const winCounts = {};
  SYMBOLS.forEach(s => winCounts[s.id] = 0);
  if (state.phase === 'RESULT') {
    state.dice.forEach(d => winCounts[d]++);
  }

  board.innerHTML = SYMBOLS.map(sym => {
    const myBet = getPlayerBetOnSymbol('human', sym.id);
    const totalOnTile = getSymbolTotalBet(sym.id);
    const hits = winCounts[sym.id];
    const isWinner = state.phase === 'RESULT' && hits > 0;

    const bettorsBadges = state.bets[sym.id].map(b => {
      const p = getPlayerById(b.playerId);
      const shortName = p.isHuman ? 'ខ្ញុំ' : p.name.split(' ')[0];
      const pillClass = p.isHuman
        ? 'bg-yellow-400 text-red-950 font-extrabold border border-red-900'
        : 'bg-slate-800/90 text-yellow-100 border border-yellow-500/30';
      return `<span class="text-[10px] px-1.5 py-0.5 rounded-md ${pillClass}">${shortName}: ${(b.amount / 1000).toLocaleString()}k</span>`;
    }).join('');

    let billsStackHtml = '';
    if (totalOnTile > 0) {
      const bills = decomposeAmountToBills(totalOnTile);
      const angles = [-7, 5, -3, 8, -5, 2];
      billsStackHtml = `
        <div class="board-bill-stack flex items-center justify-center -space-x-7 sm:-space-x-9 my-1 py-0.5 min-h-[36px]">
          ${bills.map((note, idx) => renderBanknoteHTML(note, true, `--rot: ${angles[idx % angles.length]}deg; z-index: ${idx + 1};`)).join('')}
        </div>
      `;
    }

    return `
      <div
        onclick="handleTileClick('${sym.id}')"
        class="board-tile bg-gradient-to-b ${sym.bg} rounded-2xl p-3 sm:p-4 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] cursor-pointer ${!canHumanClick ? 'disabled-tile' : ''} ${isWinner ? 'winner-glow' : ''}"
      >
        <div class="flex items-center justify-between">
          <span class="font-moul text-base sm:text-lg text-red-950">${sym.name}</span>
          ${isWinner
            ? `<span class="px-2 py-0.5 rounded-full bg-red-600 text-white font-extrabold text-xs shadow animate-pulse">ចេញ x${hits}</span>`
            : `<span class="text-[11px] font-bold text-amber-900/70">សង 1x-3x</span>`
          }
        </div>

        <div class="my-1 flex items-center justify-center">
          <span class="text-4xl sm:text-5xl drop-shadow-md">${sym.emoji}</span>
        </div>

        ${billsStackHtml}

        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs font-bold bg-amber-950/15 rounded-lg px-2 py-1 text-red-950">
            <span>សរុបលើក្តារ៖</span>
            <span>${formatKHR(totalOnTile)}</span>
          </div>

          ${myBet > 0 ? `
            <div class="text-center bg-red-700 text-yellow-300 font-extrabold text-xs py-1 rounded-lg shadow">
              ប្រាក់ខ្ញុំចាក់៖ ${formatKHR(myBet)}
            </div>
          ` : ''}

          <div class="flex flex-wrap gap-1 pt-0.5 min-h-[20px]">
            ${bettorsBadges}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function updateAllUI() {
  document.getElementById('roundNumber').textContent = state.round;

  const dealer = getPlayerById(state.dealerId);
  const human = getHumanPlayer();
  document.getElementById('humanBalanceDisplay').textContent = formatKHR(human.balance);
  document.getElementById('currentDealerBadge').textContent = `👑 មេបច្ចុប្បន្ន៖ ${dealer ? dealer.name : '-'}`;
  document.getElementById('aiDifficultySelect').value = state.aiDifficulty;

  const btnBettor = document.getElementById('btnRoleBettor');
  const btnDealer = document.getElementById('btnRoleDealer');
  if (isHumanDealer()) {
    btnDealer.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-yellow-500 text-red-950 shadow';
    btnBettor.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition text-yellow-200 hover:bg-white/10';
  } else {
    btnBettor.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-yellow-500 text-red-950 shadow';
    btnDealer.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition text-yellow-200 hover:bg-white/10';
  }

  const bettingPanel = document.getElementById('bettingControlsPanel');
  if (isHumanDealer() || human.eliminated) {
    bettingPanel.classList.add('opacity-50', 'pointer-events-none');
  } else {
    bettingPanel.classList.remove('opacity-50', 'pointer-events-none');
  }

  document.getElementById('humanTotalBetDisplay').textContent = formatKHR(getPlayerTotalBet('human'));
  updateChipButtonsUI();

  const btnClear = document.getElementById('btnClearBets');
  const btnRoll = document.getElementById('btnRollDice');
  const btnOpen = document.getElementById('btnOpenBowl');
  const btnNext = document.getElementById('btnNextRound');
  const phaseTitle = document.getElementById('phaseTitle');
  const instruction = document.getElementById('instructionText');

  btnClear.classList.add('hidden');
  btnRoll.classList.add('hidden');
  btnOpen.classList.add('hidden');
  btnNext.classList.add('hidden');

  if (state.phase === 'BETTING') {
    phaseTitle.textContent = 'ដំណាក់កាល៖ ដាក់ប្រាក់ភ្នាល់';
    if (human.eliminated) {
      instruction.textContent = 'អ្នកបានអស់លុយហើយ! សូមទស្សនាការប្រកួតបន្ត ឬចុច «លេងសារថ្មី»។';
      btnRoll.classList.remove('hidden');
    } else if (isHumanDealer()) {
      instruction.textContent = 'អ្នកកំពុងធ្វើជា «មេ»! AI ទាំងអស់បានដាក់ប្រាក់រួចរាល់ សូមចុច «ក្រឡុកគ្រាប់ឡុកឡាក់»។';
      btnRoll.classList.remove('hidden');
    } else {
      instruction.textContent = 'ចុចលើរូបសត្វខាងក្រោមដើម្បីដាក់ប្រាក់ (ឬមិនបាច់ចាក់ក៏បាន) រួចចុច «ក្រឡុកគ្រាប់ឡុកឡាក់»។';
      btnClear.classList.remove('hidden');
      btnRoll.classList.remove('hidden');
    }
  } else if (state.phase === 'SHAKING') {
    phaseTitle.textContent = 'ដំណាក់កាល៖ កំពុងក្រឡុកចានគោម';
    instruction.textContent = 'គ្រាប់ឡុកឡាក់ទាំង ៣ កំពុងក្រឡុក... សូមចុច «បើកចានគោម!» ដើម្បីមើលលទ្ធផល!';
  } else if (state.phase === 'RESULT') {
    phaseTitle.textContent = 'ដំណាក់កាល៖ បង្ហាញលទ្ធផល និងសងប្រាក់';
    instruction.textContent = 'បានទូទាត់សងប្រាក់រួចរាល់! ចុច «ជុំបន្ទាប់» ដើម្បីបន្តលេង។';
    btnNext.classList.remove('hidden');
  }

  renderPlayersList();
  renderBoard();
  saveGameState();
}

window.onload = function () {
  if (!loadSavedGame()) {
    initGame();
    return;
  }

  renderBanknoteSelector();
  renderRoundHistory();
  document.getElementById('btnSound').textContent = state.soundEnabled ? '🔊' : '🔇';
  updateAllUI();
  showToast('បានបន្តហ្គេមពីកន្លែងដែលបានរក្សាទុក');

  if (state.phase === 'SHAKING') {
    const bowlLid = document.getElementById('bowlLid');
    bowlLid.classList.remove('lifted', 'shaking');
    document.getElementById('bowlStatusText').textContent = 'រួចរាល់! ចុចបើកចាន';
    document.getElementById('btnOpenBowl').classList.remove('hidden');
  } else if (state.phase === 'RESULT') {
    renderDice();
    const lastRound = state.roundHistory[state.roundHistory.length - 1];
    const counts = {};
    SYMBOLS.forEach(symbol => counts[symbol.id] = 0);
    lastRound.dice.forEach(id => counts[id]++);
    const newlyEliminated = lastRound.newlyEliminated.map(getPlayerById);
    const activePlayers = state.players.filter(player => !player.eliminated);

    if (activePlayers.length <= 1) {
      showGameOverModal(activePlayers[0]);
    } else {
      showRoundResultModal(counts, lastRound.netChanges, newlyEliminated);
    }
  }
};

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeRulesModal();
    closeStatsModal();
  }
});
