(function () {
  const data = window.CorruptClickerData;
  const storage = window.CorruptClickerStorage;
  const TICK_MS = 100;
  const AUTO_SAVE_MS = 30000;
  const OFFLINE_CAP_SECONDS = 2 * 60 * 60;
  const OFFLINE_EFFICIENCY = 0.5;
  const MAX_LOG_ENTRIES = 12;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function now() {
    return Date.now();
  }

  function getTier(id) {
    return data.tiers.find(function (tier) {
      return tier.id === id;
    }) || data.tiers[data.tiers.length - 1];
  }

  function getDefaultElectionState() {
    return {
      activeId: null,
      officeHeld: false,
      officeName: '',
      officeRank: 0,
      support: 0,
      rivalSupport: 0,
      momentum: 0,
      secondsRemaining: 0,
      wins: 0,
      losses: 0,
      cooldownUntil: 0,
      lastResult: ''
    };
  }

  function getDefaultState() {
    const stamp = now();

    return {
      version: data.meta.version,
      startedAt: stamp,
      lastTick: stamp,
      lastSave: stamp,
      totalTimePlayed: 0,
      tier: 1,
      unlockedTiers: [1],
      cash: 0,
      totalCashEarned: 0,
      influence: 0,
      publicSupport: 0,
      fear: 0,
      blackMoney: 0,
      connections: 0,
      cashPerClick: 1,
      influencePerClick: 0,
      supportPerClick: 0,
      fearPerClick: 0,
      blackMoneyPerClick: 0,
      connectionsPerClick: 0,
      cashPerSecond: 0,
      influencePerSecond: 0,
      supportPerSecond: 0,
      fearPerSecond: 0,
      blackMoneyPerSecond: 0,
      connectionsPerSecond: 0,
      launderingPerSecond: 0,
      heat: 0,
      heatPerSecond: 0,
      heatMultiplier: 1,
      accPressure: 0,
      accPressureMultiplier: 1,
      mediaPressure: 0,
      mediaPressurePerSecond: 0,
      mediaPressureMultiplier: 1,
      mediaActionMultiplier: 1,
      institutionalPressure: 0,
      institutionalPressurePerSecond: 0,
      institutionalPressureMultiplier: 1,
      immunityActionMultiplier: 1,
      bureaucraticControl: 0,
      bureaucraticControlPerSecond: 0,
      bureaucraticControlMultiplier: 1,
      ministryActionMultiplier: 1,
      legacyScore: 0,
      legacyScorePerSecond: 0,
      legacyActionMultiplier: 1,
      coalitionStability: 0,
      coalitionStabilityPerSecond: 0,
      coalitionStabilityMultiplier: 1,
      coalitionActionMultiplier: 1,
      campaignActionMultiplier: 1,
      rivalCampaignMultiplier: 1,
      blockedEvents: [],
      eventChanceMultipliers: {},
      bailDiscount: 1,
      businesses: {},
      laundryOwned: {},
      peopleOwned: [],
      upgradesPurchased: [],
      mediaActionsUsed: {},
      immunityActionsUsed: {},
      coalitionActionsUsed: {},
      ministryActionsUsed: {},
      legacyActionsUsed: {},
      committeeChoice: '',
      ministryChoice: '',
      endingResult: null,
      legacyHistory: [],
      newGamePlusRuns: 0,
      dynastyRenown: 0,
      election: getDefaultElectionState(),
      activeEvent: null,
      eventCooldownUntil: 0,
      incomePenaltyUntil: 0,
      incomePenaltyMultiplier: 1,
      laundryPenaltyUntil: 0,
      laundryPenaltyMultiplier: 1,
      jailUntil: 0,
      jailCount: 0,
      logs: [],
      currentFlavor: 'Rahim begins with an empty pocket and a full imagination.',
      currentTicker: '',
      banner: null,
      offlineGrant: null
    };
  }

  function hydrateState(savedState) {
    const hydrated = getDefaultState();

    if (!savedState || typeof savedState !== 'object') {
      return hydrated;
    }

    Object.keys(hydrated).forEach(function (key) {
      if (key === 'election') {
        return;
      }

      if (savedState[key] !== undefined) {
        hydrated[key] = savedState[key];
      }
    });

    if (savedState.election && typeof savedState.election === 'object') {
      Object.keys(hydrated.election).forEach(function (key) {
        if (savedState.election[key] !== undefined) {
          hydrated.election[key] = savedState.election[key];
        }
      });
    }

    if (!Array.isArray(hydrated.unlockedTiers) || hydrated.unlockedTiers.length === 0) {
      hydrated.unlockedTiers = [1];
    }

    if (!hydrated.businesses || typeof hydrated.businesses !== 'object') {
      hydrated.businesses = {};
    }

    if (!hydrated.laundryOwned || typeof hydrated.laundryOwned !== 'object') {
      hydrated.laundryOwned = {};
    }

    if (!hydrated.mediaActionsUsed || typeof hydrated.mediaActionsUsed !== 'object') {
      hydrated.mediaActionsUsed = {};
    }

    if (!hydrated.immunityActionsUsed || typeof hydrated.immunityActionsUsed !== 'object') {
      hydrated.immunityActionsUsed = {};
    }

    if (!hydrated.coalitionActionsUsed || typeof hydrated.coalitionActionsUsed !== 'object') {
      hydrated.coalitionActionsUsed = {};
    }

    if (!hydrated.ministryActionsUsed || typeof hydrated.ministryActionsUsed !== 'object') {
      hydrated.ministryActionsUsed = {};
    }

    if (!hydrated.legacyActionsUsed || typeof hydrated.legacyActionsUsed !== 'object') {
      hydrated.legacyActionsUsed = {};
    }

    if (typeof hydrated.committeeChoice !== 'string') {
      hydrated.committeeChoice = '';
    }

    if (typeof hydrated.ministryChoice !== 'string') {
      hydrated.ministryChoice = '';
    }

    if (!Array.isArray(hydrated.peopleOwned)) {
      hydrated.peopleOwned = [];
    }

    if (!Array.isArray(hydrated.upgradesPurchased)) {
      hydrated.upgradesPurchased = [];
    }

    if (!Array.isArray(hydrated.logs)) {
      hydrated.logs = [];
    }

    if (!Array.isArray(hydrated.legacyHistory)) {
      hydrated.legacyHistory = [];
    }

    if (!hydrated.endingResult || typeof hydrated.endingResult !== 'object') {
      hydrated.endingResult = null;
    }

    if (typeof hydrated.newGamePlusRuns !== 'number') {
      hydrated.newGamePlusRuns = 0;
    }

    if (typeof hydrated.dynastyRenown !== 'number') {
      hydrated.dynastyRenown = 0;
    }

    if (!Array.isArray(hydrated.blockedEvents)) {
      hydrated.blockedEvents = [];
    }

    if (!hydrated.eventChanceMultipliers || typeof hydrated.eventChanceMultipliers !== 'object') {
      hydrated.eventChanceMultipliers = {};
    }

    if (!hydrated.election || typeof hydrated.election !== 'object') {
      hydrated.election = getDefaultElectionState();
    }

    return hydrated;
  }

  function createGame() {
    let state = getDefaultState();

    function addLog(message, kind) {
      state.logs.unshift({
        message: message,
        kind: kind || 'info',
        at: now()
      });
      state.logs = state.logs.slice(0, MAX_LOG_ENTRIES);
    }

    function getCurrentTier() {
      return getTier(state.tier);
    }

    function getNextTier() {
      const nextTier = getTier(state.tier + 1);
      return nextTier.id === state.tier ? null : nextTier;
    }

    function addCash(amount) {
      if (!amount) {
        return;
      }

      state.cash = Math.max(0, state.cash + amount);
      if (amount > 0) {
        state.totalCashEarned += amount;
      }
    }

    function addInfluence(amount) {
      if (!amount) {
        return;
      }

      state.influence = Math.max(0, state.influence + amount);
    }

    function addSupport(amount) {
      if (!amount) {
        return;
      }

      state.publicSupport = Math.max(0, state.publicSupport + amount);
    }

    function addFear(amount) {
      if (!amount) {
        return;
      }

      state.fear = clamp(state.fear + amount, 0, 100);
    }

    function addBlackMoney(amount) {
      if (!amount) {
        return;
      }

      state.blackMoney = Math.max(0, state.blackMoney + amount);
    }

    function addConnections(amount) {
      if (!amount) {
        return;
      }

      state.connections = Math.max(0, state.connections + amount);
    }

    function addLegacyScore(amount) {
      if (!amount) {
        return;
      }

      state.legacyScore = clamp(state.legacyScore + amount, 0, 100);
    }

    function canAfford(cost) {
      if (!cost) {
        return true;
      }

      if (cost.cash && state.cash < cost.cash) {
        return false;
      }

      if (cost.influence && state.influence < cost.influence) {
        return false;
      }

      if (cost.blackMoney && state.blackMoney < cost.blackMoney) {
        return false;
      }

      if (cost.connections && state.connections < cost.connections) {
        return false;
      }

      if (cost.publicSupport && state.publicSupport < cost.publicSupport) {
        return false;
      }

      return true;
    }

    function spendCost(cost) {
      if (!canAfford(cost)) {
        return false;
      }

      if (cost.cash) {
        state.cash -= cost.cash;
      }

      if (cost.influence) {
        state.influence -= cost.influence;
      }

      if (cost.blackMoney) {
        state.blackMoney -= cost.blackMoney;
      }

      if (cost.connections) {
        state.connections -= cost.connections;
      }

      if (cost.publicSupport) {
        state.publicSupport -= cost.publicSupport;
      }

      return true;
    }

    function hasUpgrade(id) {
      return state.upgradesPurchased.indexOf(id) !== -1;
    }

    function hasPerson(id) {
      return state.peopleOwned.indexOf(id) !== -1;
    }

    function getCleanRatio() {
      const total = state.cash + state.blackMoney;
      if (total <= 0) {
        return 1;
      }

      return state.cash / total;
    }

    function getScaledCost(cost, multiplier) {
      const normalized = normalizeCost(cost);
      if (!normalized) {
        return null;
      }

      const scaled = {};
      Object.keys(normalized).forEach(function (key) {
        scaled[key] = Math.ceil(normalized[key] * multiplier);
      });
      return scaled;
    }

    function meetsUnlock(entry) {
      if (!entry.unlock) {
        return true;
      }

      if (entry.unlock.minTier && state.tier < entry.unlock.minTier) {
        return false;
      }

      if (entry.unlock.minTotalCashEarned && state.totalCashEarned < entry.unlock.minTotalCashEarned) {
        return false;
      }

      if (entry.unlock.minFear && state.fear < entry.unlock.minFear) {
        return false;
      }

      if (entry.unlock.minInfluence && state.influence < entry.unlock.minInfluence) {
        return false;
      }

      if (entry.unlock.minPublicSupport && state.publicSupport < entry.unlock.minPublicSupport) {
        return false;
      }

      if (entry.unlock.minBlackMoney && state.blackMoney < entry.unlock.minBlackMoney) {
        return false;
      }

      if (entry.unlock.minConnections && state.connections < entry.unlock.minConnections) {
        return false;
      }

      if (entry.unlock.minAccPressure && state.accPressure < entry.unlock.minAccPressure) {
        return false;
      }

      if (entry.unlock.businessOwned && (state.businesses[entry.unlock.businessOwned] || 0) < 1) {
        return false;
      }

      if (entry.unlock.laundryOwned && (state.laundryOwned[entry.unlock.laundryOwned] || 0) < 1) {
        return false;
      }

      if (entry.unlock.personOwned && !hasPerson(entry.unlock.personOwned)) {
        return false;
      }

      return true;
    }

    function applyEffect(modifiers, effect) {
      switch (effect.type) {
        case 'clickMultiplier':
          modifiers.clickMultiplier *= effect.value;
          break;
        case 'globalCashMultiplier':
          modifiers.globalCashMultiplier *= effect.value;
          break;
        case 'blackMoneyMultiplier':
          modifiers.blackMoneyMultiplier *= effect.value;
          break;
        case 'laundryMultiplier':
          modifiers.laundryMultiplier *= effect.value;
          break;
        case 'businessMultiplier':
          modifiers.businessMultipliers[effect.target] = (modifiers.businessMultipliers[effect.target] || 1) * effect.value;
          break;
        case 'influenceMultiplier':
          modifiers.influenceMultiplier *= effect.value;
          break;
        case 'supportMultiplier':
          modifiers.supportMultiplier *= effect.value;
          break;
        case 'fearMultiplier':
          modifiers.fearMultiplier *= effect.value;
          break;
        case 'connectionsMultiplier':
          modifiers.connectionsMultiplier *= effect.value;
          break;
        case 'heatMultiplier':
          modifiers.heatMultiplier *= effect.value;
          break;
        case 'accPressureMultiplier':
          modifiers.accPressureMultiplier *= effect.value;
          break;
        case 'eventChanceMultiplier':
          modifiers.eventChanceMultipliers[effect.target] = (modifiers.eventChanceMultipliers[effect.target] || 1) * effect.value;
          break;
        case 'blockEvent':
          modifiers.blockedEvents[effect.target] = true;
          break;
        case 'influencePerClickFlat':
          modifiers.influencePerClickFlat += effect.value;
          break;
        case 'supportPerClickFlat':
          modifiers.supportPerClickFlat += effect.value;
          break;
        case 'fearPerClickFlat':
          modifiers.fearPerClickFlat += effect.value;
          break;
        case 'blackMoneyPerClickFlat':
          modifiers.blackMoneyPerClickFlat += effect.value;
          break;
        case 'connectionsPerClickFlat':
          modifiers.connectionsPerClickFlat += effect.value;
          break;
        case 'supportPerSecondFlat':
          modifiers.supportPerSecondFlat += effect.value;
          break;
        case 'fearPerSecondFlat':
          modifiers.fearPerSecondFlat += effect.value;
          break;
        case 'connectionsPerSecondFlat':
          modifiers.connectionsPerSecondFlat += effect.value;
          break;
        case 'coalitionStabilityFlatPerSecond':
          modifiers.coalitionStabilityFlatPerSecond += effect.value;
          break;
        case 'bailDiscount':
          modifiers.bailDiscount *= effect.value;
          break;
        default:
          break;
      }
    }

    function buildModifiers() {
      const modifiers = {
        clickMultiplier: 1,
        globalCashMultiplier: 1,
        blackMoneyMultiplier: 1,
        laundryMultiplier: 1,
        influenceMultiplier: 1,
        supportMultiplier: 1,
        fearMultiplier: 1,
        connectionsMultiplier: 1,
        heatMultiplier: 1,
        accPressureMultiplier: 1,
        bailDiscount: 1,
        businessMultipliers: {},
        blockedEvents: {},
        eventChanceMultipliers: {},
        influencePerClickFlat: 0,
        supportPerClickFlat: 0,
        fearPerClickFlat: 0,
        blackMoneyPerClickFlat: 0,
        connectionsPerClickFlat: 0,
        supportPerSecondFlat: 0,
        fearPerSecondFlat: 0,
        connectionsPerSecondFlat: 0,
        coalitionStabilityFlatPerSecond: 0
      };

      state.upgradesPurchased.forEach(function (upgradeId) {
        const upgrade = data.upgrades[upgradeId];
        if (!upgrade || !Array.isArray(upgrade.effects)) {
          return;
        }

        upgrade.effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      });

      state.peopleOwned.forEach(function (personId) {
        const person = data.people[personId];
        if (!person || !Array.isArray(person.effects)) {
          return;
        }

        person.effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      });

      const committee = data.committeeChoices && data.committeeChoices[state.committeeChoice];
      if (committee && Array.isArray(committee.effects)) {
        committee.effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      }

      return modifiers;
    }

    function recalculateEconomy() {
      const tier = getCurrentTier();
      const modifiers = buildModifiers();
      let cashPerSecond = 0;
      let blackMoneyPerSecond = 0;
      let influencePerSecond = 0;
      let supportPerSecond = modifiers.supportPerSecondFlat;
      let fearPerSecond = modifiers.fearPerSecondFlat;
      let connectionsPerSecond = modifiers.connectionsPerSecondFlat;
      let launderingPerSecond = 0;
      let heatPerSecond = 0;

      Object.keys(state.businesses).forEach(function (businessId) {
        const count = state.businesses[businessId];
        const business = data.businesses[businessId];
        const multiplier = modifiers.businessMultipliers[businessId] || 1;

        if (!business || !count) {
          return;
        }

        cashPerSecond += (business.cashPerSecond || 0) * count * multiplier;
        blackMoneyPerSecond += (business.blackMoneyPerSecond || 0) * count * multiplier;
        influencePerSecond += (business.influencePerSecond || 0) * count * multiplier;
        supportPerSecond += (business.supportPerSecond || 0) * count * multiplier;
        fearPerSecond += (business.fearPerSecond || 0) * count * multiplier;
        connectionsPerSecond += (business.connectionsPerSecond || 0) * count * multiplier;
        heatPerSecond += (business.heatPerSecond || 0) * count * multiplier;
      });

      Object.keys(state.laundryOwned).forEach(function (laundryId) {
        const count = state.laundryOwned[laundryId];
        const structure = data.laundry[laundryId];

        if (!structure || !count) {
          return;
        }

        launderingPerSecond += (structure.cleanPerSecond || 0) * count;
        supportPerSecond += (structure.supportPerSecond || 0) * count;
        influencePerSecond += (structure.influencePerSecond || 0) * count;
        heatPerSecond += (structure.heatPerSecond || 0) * count;
      });

      state.cashPerClick = (tier.clickBaseCash || 0) * modifiers.clickMultiplier;
      state.influencePerClick = (tier.clickBaseInfluence || 0) + modifiers.influencePerClickFlat;
      state.supportPerClick = (tier.clickBaseSupport || 0) + modifiers.supportPerClickFlat;
      state.fearPerClick = (tier.clickBaseFear || 0) + modifiers.fearPerClickFlat;
      state.blackMoneyPerClick = (tier.clickBaseBlackMoney || 0) + modifiers.blackMoneyPerClickFlat;
      state.connectionsPerClick = (tier.clickBaseConnections || 0) + modifiers.connectionsPerClickFlat;
      state.cashPerSecond = cashPerSecond * modifiers.globalCashMultiplier;
      state.blackMoneyPerSecond = blackMoneyPerSecond * modifiers.blackMoneyMultiplier;
      state.influencePerSecond = influencePerSecond * modifiers.influenceMultiplier;
      state.supportPerSecond = supportPerSecond * modifiers.supportMultiplier;
      state.fearPerSecond = fearPerSecond * modifiers.fearMultiplier;
      state.connectionsPerSecond = connectionsPerSecond * modifiers.connectionsMultiplier;
      state.launderingPerSecond = launderingPerSecond * modifiers.laundryMultiplier;
      state.heatPerSecond = heatPerSecond * modifiers.heatMultiplier;
      state.heatMultiplier = modifiers.heatMultiplier;
      state.accPressureMultiplier = modifiers.accPressureMultiplier;
      state.bailDiscount = modifiers.bailDiscount;
      state.blockedEvents = Object.keys(modifiers.blockedEvents);
      state.eventChanceMultipliers = modifiers.eventChanceMultipliers;
    }

    function getBusinessCost(businessId) {
      const business = data.businesses[businessId];
      const owned = state.businesses[businessId] || 0;
      return Math.ceil(business.baseCost * Math.pow(business.costScale, owned));
    }

    function getLaundryCost(laundryId) {
      const structure = data.laundry[laundryId];
      const owned = state.laundryOwned[laundryId] || 0;
      return Math.ceil(structure.baseCost * Math.pow(structure.costScale, owned));
    }

    function buyBusiness(businessId) {
      const business = data.businesses[businessId];
      if (!business || business.tier > state.tier) {
        return false;
      }

      const cost = getBusinessCost(businessId);
      if (!spendCost({ cash: cost })) {
        return false;
      }

      state.businesses[businessId] = (state.businesses[businessId] || 0) + 1;
      state.heat = clamp(state.heat + (business.heatPerSecond || 0) * 10, 0, 100);
      addLog('Bought ' + business.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function buyLaundry(laundryId) {
      const structure = data.laundry[laundryId];
      if (!structure || structure.tier > state.tier) {
        return false;
      }

      const cost = getLaundryCost(laundryId);
      if (!spendCost({ cash: cost })) {
        return false;
      }

      state.laundryOwned[laundryId] = (state.laundryOwned[laundryId] || 0) + 1;
      state.heat = clamp(state.heat + (structure.heatPerSecond || 0) * 6, 0, 100);
      addLog('Opened ' + structure.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function buyUpgrade(upgradeId) {
      const upgrade = data.upgrades[upgradeId];
      if (!upgrade || hasUpgrade(upgradeId) || upgrade.tier > state.tier || !meetsUnlock(upgrade)) {
        return false;
      }

      if (!spendCost({ cash: upgrade.cost })) {
        return false;
      }

      state.upgradesPurchased.push(upgradeId);
      addLog('Unlocked ' + upgrade.name + '.', 'system');
      recalculateEconomy();
      return true;
    }

    function buyPerson(personId) {
      const person = data.people[personId];
      if (!person || hasPerson(personId) || person.tier > state.tier || !meetsUnlock(person)) {
        return false;
      }

      if (!spendCost({ cash: person.cost })) {
        return false;
      }

      state.peopleOwned.push(personId);
      addLog('Added ' + person.name + ' to the network.', 'system');
      recalculateEconomy();
      return true;
    }

    function isInJail() {
      return state.jailUntil > now();
    }

    function getJailRemainingSeconds() {
      return Math.max(0, Math.ceil((state.jailUntil - now()) / 1000));
    }

    function getBailCost() {
      if (!isInJail()) {
        return 0;
      }

      const rawCost = state.tier * 1800 + getJailRemainingSeconds() * 900 + state.jailCount * 1200;
      return Math.ceil(rawCost * state.bailDiscount);
    }

    function bailOut() {
      const cost = getBailCost();
      if (!cost || !spendCost({ cash: cost })) {
        return false;
      }

      state.jailUntil = 0;
      addLog('Rahim makes bail and immediately resumes pretending this is all normal.', 'system');
      return true;
    }

    function meetsGoal(goal) {
      if (!goal) {
        return false;
      }

      if (goal.totalCashEarned && state.totalCashEarned < goal.totalCashEarned) {
        return false;
      }

      if (goal.influence && state.influence < goal.influence) {
        return false;
      }

      if (goal.publicSupport && state.publicSupport < goal.publicSupport) {
        return false;
      }

      if (goal.fear && state.fear < goal.fear) {
        return false;
      }

      if (goal.blackMoney && state.blackMoney < goal.blackMoney) {
        return false;
      }

      if (goal.connections && state.connections < goal.connections) {
        return false;
      }

      if (goal.launderingPerSecond && state.launderingPerSecond < goal.launderingPerSecond) {
        return false;
      }

      if (goal.cleanRatio && getCleanRatio() < goal.cleanRatio) {
        return false;
      }

      if (goal.accPressureMax && state.accPressure > goal.accPressureMax) {
        return false;
      }

      return true;
    }

    function checkTierProgress() {
      const currentTier = getCurrentTier();
      const nextTier = getNextTier();

      if (!nextTier || !meetsGoal(currentTier.goal)) {
        return;
      }

      state.tier = nextTier.id;
      if (state.unlockedTiers.indexOf(nextTier.id) === -1) {
        state.unlockedTiers.push(nextTier.id);
      }
      state.currentFlavor = nextTier.unlockText;
      state.banner = {
        text: 'Tier up: ' + nextTier.name,
        expiresAt: now() + 8000
      };
      addLog('Tier up: ' + nextTier.name + '.', 'system');
      recalculateEconomy();
    }

    function getEligibleEvents() {
      return data.events.filter(function (event) {
        if (event.tiers.indexOf(state.tier) === -1) {
          return false;
        }

        if (state.blockedEvents.indexOf(event.id) !== -1) {
          return false;
        }

        if (event.minHeat && state.heat < event.minHeat) {
          return false;
        }

        if (event.minFear && state.fear < event.minFear) {
          return false;
        }

        if (event.minAccPressure && state.accPressure < event.minAccPressure) {
          return false;
        }

        if (event.maxAccPressure && state.accPressure > event.maxAccPressure) {
          return false;
        }

        if (event.minBlackMoney && state.blackMoney < event.minBlackMoney) {
          return false;
        }

        return true;
      });
    }

    function maybeTriggerEvent(delta) {
      if (state.activeEvent || now() < state.eventCooldownUntil) {
        return;
      }

      const candidates = getEligibleEvents();

      candidates.some(function (event) {
        const multiplier = state.eventChanceMultipliers[event.id] || 1;
        const coalitionFactor = getCurrentOfficeRank() >= 2 ? Math.max(0, 50 - state.coalitionStability) / 180 : 0;
        const ministryFactor = hasMinistry() ? Math.max(0, 44 - state.bureaucraticControl) / 160 : 0;
        const threatFactor = 1 + state.heat / 40 + state.accPressure / 120 + state.mediaPressure / 160 + state.institutionalPressure / 140 + coalitionFactor + ministryFactor;
        const chance = event.chancePerSecond * delta * threatFactor * multiplier;

        if (Math.random() < chance) {
          state.activeEvent = storage.clone(event);
          addLog(event.alert, 'warning');
          return true;
        }

        return false;
      });
    }

    function applyEventEffects(effects) {
      if (!effects) {
        return;
      }

      if (effects.cashDelta) {
        addCash(effects.cashDelta);
      }

      if (effects.cashLossPercent) {
        state.cash *= 1 - effects.cashLossPercent;
      }

      if (effects.blackMoneyDelta) {
        addBlackMoney(effects.blackMoneyDelta);
      }

      if (effects.blackMoneyLossPercent) {
        state.blackMoney *= 1 - effects.blackMoneyLossPercent;
      }

      if (effects.influenceDelta) {
        addInfluence(effects.influenceDelta);
      }

      if (effects.supportDelta) {
        addSupport(effects.supportDelta);
      }

      if (effects.fearDelta) {
        addFear(effects.fearDelta);
      }

      if (effects.connectionsDelta) {
        addConnections(effects.connectionsDelta);
      }

      if (effects.heatDelta) {
        state.heat = clamp(state.heat + effects.heatDelta, 0, 100);
      }

      if (effects.accPressureDelta) {
        state.accPressure = clamp(state.accPressure + effects.accPressureDelta, 0, 100);
      }

      if (effects.pauseIncomeSeconds) {
        state.incomePenaltyUntil = now() + effects.pauseIncomeSeconds * 1000;
        state.incomePenaltyMultiplier = effects.pauseIncomeMultiplier === undefined ? 0 : effects.pauseIncomeMultiplier;
      }

      if (effects.pauseLaundrySeconds) {
        state.laundryPenaltyUntil = now() + effects.pauseLaundrySeconds * 1000;
        state.laundryPenaltyMultiplier = effects.pauseLaundryMultiplier === undefined ? 0 : effects.pauseLaundryMultiplier;
      }

      if (effects.jailSeconds) {
        state.jailUntil = Math.max(state.jailUntil, now() + effects.jailSeconds * 1000);
        state.jailCount += 1;
      }
    }

    function resolveEvent(optionIndex) {
      if (!state.activeEvent) {
        return false;
      }

      const option = state.activeEvent.options[optionIndex];
      if (!option || !canAfford(option.cost)) {
        return false;
      }

      spendCost(option.cost);
      applyEventEffects(option.effects);
      addLog(option.result, 'warning');
      state.eventCooldownUntil = now() + state.activeEvent.cooldownMs;
      state.activeEvent = null;
      recalculateEconomy();
      return true;
    }

    function updateTimedState() {
      if (state.banner && state.banner.expiresAt <= now()) {
        state.banner = null;
      }

      if (state.incomePenaltyUntil <= now()) {
        state.incomePenaltyUntil = 0;
        state.incomePenaltyMultiplier = 1;
      }

      if (state.laundryPenaltyUntil <= now()) {
        state.laundryPenaltyUntil = 0;
        state.laundryPenaltyMultiplier = 1;
      }

      if (state.jailUntil && state.jailUntil <= now()) {
        state.jailUntil = 0;
        addLog('Rahim is out again and already acting offended.', 'system');
      }
    }

    function updateAccPressure(delta) {
      const blackRatio = 1 - getCleanRatio();
      const launderingRelief = state.blackMoney > 0
        ? Math.min(1.35, (state.launderingPerSecond / state.blackMoney) * 45)
        : 0.4;
      let drift = blackRatio * 5.8 + Math.max(0, state.heat - 30) * 0.028 - 0.38 - launderingRelief;

      if (state.laundryPenaltyUntil > now()) {
        drift += 0.65;
      }

      drift *= state.accPressureMultiplier;
      state.accPressure = clamp(state.accPressure + drift * delta, 0, 100);
    }

    function updateMediaPressure(delta) {
      const connectionRelief = Math.min(0.18, state.connections / 2200);
      const controlPenalty = hasMinistry() ? Math.max(0, 40 - state.bureaucraticControl) * 0.01 : 0;
      const controlRelief = hasMinistry() ? Math.max(0, state.bureaucraticControl - 62) * 0.003 : 0;
      let drift = state.mediaPressurePerSecond + Math.max(0, state.heat - 24) * 0.024 + Math.max(0, state.accPressure - 18) * 0.016 + controlPenalty - 0.32 - connectionRelief - controlRelief;
      state.mediaPressure = clamp(state.mediaPressure + drift * delta, 0, 100);
    }

    function updateInstitutionalPressure(delta) {
      const connectionRelief = Math.min(0.42, state.connections / 1250);
      const officeRelief = isOfficeHeld() ? 0.08 : 0;
      const controlPenalty = hasMinistry() ? Math.max(0, 38 - state.bureaucraticControl) * 0.014 : 0;
      const controlRelief = hasMinistry() ? Math.max(0, state.bureaucraticControl - 54) * 0.006 : 0;
      let drift = state.institutionalPressurePerSecond
        + Math.max(0, state.mediaPressure - 22) * 0.018
        + Math.max(0, state.accPressure - 18) * 0.014
        + Math.max(0, state.heat - 28) * 0.012
        + Math.max(0, state.fear - 45) * 0.006
        + controlPenalty
        - 0.24
        - connectionRelief
        - officeRelief
        - controlRelief;
      state.institutionalPressure = clamp(state.institutionalPressure + drift * delta, 0, 100);
    }

    function updateCoalitionStability(delta) {
      if (getCurrentOfficeRank() < 2) {
        return;
      }

      const supportRelief = Math.max(0, state.publicSupport - 320) * 0.0022;
      const connectionRelief = Math.min(0.24, state.connections / 2600);
      const controlRelief = hasMinistry() ? Math.max(0, state.bureaucraticControl - 52) * 0.004 : 0;
      const controlPenalty = hasMinistry() ? Math.max(0, 36 - state.bureaucraticControl) * 0.01 : 0;
      let drift = state.coalitionStabilityPerSecond + supportRelief + connectionRelief + controlRelief - 0.22;
      drift -= Math.max(0, state.mediaPressure - 30) * 0.018;
      drift -= Math.max(0, state.institutionalPressure - 24) * 0.016;
      drift -= Math.max(0, state.heat - 26) * 0.01;
      drift -= controlPenalty;
      state.coalitionStability = clamp(state.coalitionStability + drift * delta, 0, 100);
    }

    function updateBureaucraticControl(delta) {
      if (!hasMinistry()) {
        return;
      }

      const supportRelief = Math.max(0, state.publicSupport - 620) * 0.0009;
      const coalitionRelief = Math.max(0, state.coalitionStability - 56) * 0.004;
      let drift = state.bureaucraticControlPerSecond + supportRelief + coalitionRelief - 0.26;
      drift -= Math.max(0, state.mediaPressure - 30) * 0.016;
      drift -= Math.max(0, state.institutionalPressure - 26) * 0.018;
      drift -= Math.max(0, state.heat - 28) * 0.008;
      state.bureaucraticControl = clamp(state.bureaucraticControl + drift * delta, 0, 100);
    }

    function updateLegacyScore(delta) {
      if (state.tier < 12 && !hasPrimeMinistership()) {
        return;
      }

      const officeBonus = hasPrimeMinistership() ? 0.16 : 0;
      const supportRelief = Math.max(0, state.publicSupport - 700) * 0.003;
      const coalitionRelief = Math.max(0, state.coalitionStability - 58) * 0.004;
      const controlRelief = hasMinistry() ? Math.max(0, state.bureaucraticControl - 58) * 0.004 : 0;
      const cleanRatioBonus = Math.max(0, getCleanRatio() - 0.52) * 0.7;
      let drift = state.legacyScorePerSecond + officeBonus + supportRelief + coalitionRelief + controlRelief + cleanRatioBonus - 0.12;
      drift -= Math.max(0, state.mediaPressure - 32) * 0.018;
      drift -= Math.max(0, state.institutionalPressure - 26) * 0.022;
      drift -= Math.max(0, state.fear - 75) * 0.006;
      drift -= Math.min(0.45, state.blackMoney / 5000000000);
      addLegacyScore(drift * delta);
    }

    function applyPassive(delta) {
      let incomeMultiplier = state.incomePenaltyUntil > now() ? state.incomePenaltyMultiplier : 1;
      let laundryMultiplier = state.laundryPenaltyUntil > now() ? state.laundryPenaltyMultiplier : 1;

      if (isInJail()) {
        incomeMultiplier *= 0.2;
      }

      addCash(state.cashPerSecond * delta * incomeMultiplier);
      addBlackMoney(state.blackMoneyPerSecond * delta * incomeMultiplier);
      addInfluence(state.influencePerSecond * delta * incomeMultiplier);
      addSupport(state.supportPerSecond * delta * incomeMultiplier);
      addFear(state.fearPerSecond * delta * incomeMultiplier - 0.12 * delta);
      addConnections(state.connectionsPerSecond * delta * incomeMultiplier);

      if (state.blackMoney > 0 && state.launderingPerSecond > 0) {
        const cleaned = Math.min(state.launderingPerSecond * delta * laundryMultiplier, state.blackMoney);
        if (cleaned > 0) {
          state.blackMoney -= cleaned;
          addCash(cleaned);
        }
      }

      state.heat = clamp(state.heat + state.heatPerSecond * delta - 0.35 * delta, 0, 100);
      updateAccPressure(delta);
      updateMediaPressure(delta);
      updateInstitutionalPressure(delta);
      updateCoalitionStability(delta);
      updateBureaucraticControl(delta);
      updateLegacyScore(delta);
    }

    function performPrimaryAction() {
      const tier = getCurrentTier();

      if (isInJail()) {
        state.currentFlavor = 'Rahim is in jail and currently limited to pacing and complaining.';
        return {
          cash: 0,
          blackMoney: 0,
          connections: 0,
          flavor: state.currentFlavor,
          blocked: 'jail'
        };
      }

      addCash(state.cashPerClick);
      addBlackMoney(state.blackMoneyPerClick);
      addInfluence(state.influencePerClick);
      addSupport(state.supportPerClick);
      addFear(state.fearPerClick);
      addConnections(state.connectionsPerClick);
      state.currentFlavor = tier.clickFlavors[Math.floor(Math.random() * tier.clickFlavors.length)];
      return {
        cash: state.cashPerClick,
        blackMoney: state.blackMoneyPerClick,
        connections: state.connectionsPerClick,
        flavor: state.currentFlavor,
        blocked: null
      };
    }

    function advanceTicker() {
      const templates = data.tickerTemplates.filter(function (entry) {
        return entry.tiers.indexOf(state.tier) !== -1;
      });
      const pool = templates.length > 0 ? templates : data.tickerTemplates;
      const choice = pool[Math.floor(Math.random() * pool.length)];
      state.currentTicker = choice.text;
      return state.currentTicker;
    }

    function loadGame() {
      const saved = storage.load();
      state = hydrateState(saved);
      recalculateEconomy();

      if (saved && saved.lastTick) {
        const secondsAway = clamp((now() - Number(saved.lastTick)) / 1000, 0, OFFLINE_CAP_SECONDS);
        if (secondsAway >= 10) {
          const factor = secondsAway * OFFLINE_EFFICIENCY;
          const offlineCash = state.cashPerSecond * factor;
          const offlineBlackMoney = state.blackMoneyPerSecond * factor;
          const offlineInfluence = state.influencePerSecond * factor;
          const offlineSupport = state.supportPerSecond * factor;
          const offlineFear = state.fearPerSecond * factor;
          const offlineConnections = state.connectionsPerSecond * factor;

          addCash(offlineCash);
          addBlackMoney(offlineBlackMoney);
          addInfluence(offlineInfluence);
          addSupport(offlineSupport);
          addFear(offlineFear);
          addConnections(offlineConnections);

          if (state.blackMoney > 0 && state.launderingPerSecond > 0) {
            const offlineCleaned = Math.min(state.blackMoney, state.launderingPerSecond * factor);
            state.blackMoney -= offlineCleaned;
            addCash(offlineCleaned);
            state.offlineGrant = {
              cash: offlineCash + offlineCleaned,
              blackMoney: offlineBlackMoney - offlineCleaned,
              influence: offlineInfluence,
              seconds: secondsAway
            };
          } else {
            state.offlineGrant = {
              cash: offlineCash,
              blackMoney: offlineBlackMoney,
              influence: offlineInfluence,
              seconds: secondsAway
            };
          }

          addLog('While you were away, Rahim kept the hustle alive.', 'system');
        }
      } else {
        addLog('Rahim begins at the tea stall.', 'system');
      }

      state.lastTick = now();
      state.lastSave = now();
      if (!state.currentTicker) {
        advanceTicker();
      }
      if (!state.currentFlavor) {
        state.currentFlavor = getCurrentTier().summary;
      }
    }

    function saveGame() {
      state.lastSave = now();
      storage.save(state);
    }

    function manualSave() {
      saveGame();
      addLog('Game saved. Rahim hides the receipts again.', 'system');
    }

    function hardReset() {
      state = getDefaultState();
      recalculateEconomy();
      advanceTicker();
      addLog('Fresh start. The empire is gone. The ambition remains.', 'system');
      storage.clear();
    }

    function tick() {
      const tickTime = now();
      const delta = Math.max(0, (tickTime - state.lastTick) / 1000);
      state.lastTick = tickTime;
      state.totalTimePlayed += delta;

      updateTimedState();
      recalculateEconomy();
      applyPassive(delta);
      maybeTriggerEvent(delta);
      checkTierProgress();

      if (tickTime - state.lastSave >= AUTO_SAVE_MS) {
        saveGame();
      }
    }

    function getGoalProgress() {
      const goal = getCurrentTier().goal;
      const rows = [];

      if (goal.totalCashEarned) {
        rows.push({
          label: 'Total cash earned',
          current: state.totalCashEarned,
          target: goal.totalCashEarned,
          met: state.totalCashEarned >= goal.totalCashEarned
        });
      }

      if (goal.influence) {
        rows.push({
          label: 'Influence',
          current: state.influence,
          target: goal.influence,
          met: state.influence >= goal.influence
        });
      }

      if (goal.publicSupport) {
        rows.push({
          label: 'Public support',
          current: state.publicSupport,
          target: goal.publicSupport,
          met: state.publicSupport >= goal.publicSupport
        });
      }

      if (goal.fear) {
        rows.push({
          label: 'Fear',
          current: state.fear,
          target: goal.fear,
          met: state.fear >= goal.fear
        });
      }

      if (goal.connections) {
        rows.push({
          label: 'Connections',
          current: state.connections,
          target: goal.connections,
          met: state.connections >= goal.connections
        });
      }

      if (goal.launderingPerSecond) {
        rows.push({
          label: 'Laundering per sec',
          current: state.launderingPerSecond,
          target: goal.launderingPerSecond,
          met: state.launderingPerSecond >= goal.launderingPerSecond
        });
      }

      if (goal.cleanRatio) {
        rows.push({
          label: 'Clean ratio',
          current: getCleanRatio() * 100,
          target: goal.cleanRatio * 100,
          met: getCleanRatio() >= goal.cleanRatio
        });
      }

      return rows;
    }

    function getAvailableBusinesses() {
      return getCurrentTier().businessIds.map(function (businessId) {
        const business = data.businesses[businessId];
        const count = state.businesses[businessId] || 0;
        const cost = getBusinessCost(businessId);
        return {
          id: business.id,
          name: business.name,
          description: business.description,
          visualAsset: business.visualAsset || '',
          count: count,
          cost: cost,
          affordable: state.cash >= cost,
          cashPerSecond: business.cashPerSecond || 0,
          blackMoneyPerSecond: business.blackMoneyPerSecond || 0,
          influencePerSecond: business.influencePerSecond || 0,
          supportPerSecond: business.supportPerSecond || 0,
          fearPerSecond: business.fearPerSecond || 0,
          connectionsPerSecond: business.connectionsPerSecond || 0,
          heatPerSecond: business.heatPerSecond || 0
        };
      });
    }

    function getAvailableLaundry() {
      const ids = getCurrentTier().laundryIds || [];
      return ids.map(function (laundryId) {
        const structure = data.laundry[laundryId];
        const count = state.laundryOwned[laundryId] || 0;
        const cost = getLaundryCost(laundryId);
        return {
          id: structure.id,
          name: structure.name,
          description: structure.description,
          count: count,
          cost: cost,
          affordable: state.cash >= cost,
          cleanPerSecond: structure.cleanPerSecond || 0,
          supportPerSecond: structure.supportPerSecond || 0,
          influencePerSecond: structure.influencePerSecond || 0,
          heatPerSecond: structure.heatPerSecond || 0
        };
      });
    }

    function getAvailablePeople() {
      const ids = getCurrentTier().peopleIds || [];
      return ids.map(function (personId) {
        const person = data.people[personId];
        return {
          id: person.id,
          name: person.name,
          description: person.description,
          effectSummary: person.effectSummary || '',
          cost: person.cost,
          owned: hasPerson(personId),
          unlocked: meetsUnlock(person),
          affordable: state.cash >= person.cost
        };
      });
    }

    function getAvailableUpgrades() {
      return getCurrentTier().upgradeIds.map(function (upgradeId) {
        const upgrade = data.upgrades[upgradeId];
        return {
          id: upgrade.id,
          name: upgrade.name,
          description: upgrade.description,
          cost: upgrade.cost,
          purchased: hasUpgrade(upgradeId),
          unlocked: meetsUnlock(upgrade),
          affordable: state.cash >= upgrade.cost,
          effects: upgrade.effects
        };
      });
    }

    function getHeatState() {
      if (state.heat < 20) {
        return { label: 'Calm', copy: 'Rahim is still small enough to ignore.' };
      }

      if (state.heat < 45) {
        return { label: 'Watched', copy: 'People are noticing, but not mobilizing yet.' };
      }

      if (state.heat < 70) {
        return { label: 'Tense', copy: 'Inspectors, rivals, and bullies are starting to care.' };
      }

      if (state.heat < 90) {
        return { label: 'Danger', copy: 'Every shady move is magnified now.' };
      }

      return { label: 'Boiling', copy: 'Rahim is one bad headline away from disaster.' };
    }

    function getAccState() {
      const cleanRatioPercent = Math.round(getCleanRatio() * 100);

      if (state.accPressure < 15) {
        return { label: 'Dormant', copy: 'The commission has heard the name. The file is still sleepy. Clean ratio ' + cleanRatioPercent + '%.' };
      }

      if (state.accPressure < 35) {
        return { label: 'Watching', copy: 'A desk somewhere now contains paper with Rahim on it. Clean ratio ' + cleanRatioPercent + '%.' };
      }

      if (state.accPressure < 55) {
        return { label: 'File Opened', copy: 'The money is getting harder to explain politely. Clean ratio ' + cleanRatioPercent + '%.' };
      }

      if (state.accPressure < 75) {
        return { label: 'Investigation', copy: 'Investigators are awake, underpaid, and increasingly curious. Clean ratio ' + cleanRatioPercent + '%.' };
      }

      if (state.accPressure < 90) {
        return { label: 'Red Flag', copy: 'Too much dirty money is moving too loudly. Somebody important may notice.' };
      }

      return { label: 'Crimson', copy: 'A national-level mess is forming. This is the part where lawyers get rich.' };
    }

    function getMediaState() {
      if (state.mediaPressure < 15) {
        return { label: 'Quiet', copy: 'District reporters are still bored, underfed, or aimed at somebody else.' };
      }

      if (state.mediaPressure < 35) {
        return { label: 'Sniffing', copy: 'A few editors have started asking practical questions about files, photos, and cousins.' };
      }

      if (state.mediaPressure < 55) {
        return { label: 'Chasing', copy: 'The press now sees Rahim as a beat, not a rumor. Stories can break if you leave this alone.' };
      }

      if (state.mediaPressure < 75) {
        return { label: 'Flashpoint', copy: 'Too many cameras and too few favors are lining up around the district contracts.' };
      }

      if (state.mediaPressure < 90) {
        return { label: 'Frenzy', copy: 'Panels, papers, and drone kids all smell blood in the same week.' };
      }

      return { label: 'Wildfire', copy: 'The story has become the district weather. Somebody needs to buy silence fast.' };
    }

    function getInstitutionalState() {
      if (state.institutionalPressure < 12) {
        return { label: 'Dormant', copy: 'The higher offices know Rahim exists, but the really expensive conversations have not started yet.' };
      }

      if (state.institutionalPressure < 28) {
        return { label: 'Watching', copy: 'Regional power brokers are quietly checking which files, banks, and officers touch Rahim now.' };
      }

      if (state.institutionalPressure < 45) {
        return { label: 'Concerned', copy: 'Too many serious rooms now consider Rahim a problem that may require coordination.' };
      }

      if (state.institutionalPressure < 62) {
        return { label: 'Alarmed', copy: 'Courts, agencies, and uniforms are starting to overlap in the same crisis map.' };
      }

      if (state.institutionalPressure < 82) {
        return { label: 'Containment', copy: 'Rahim is now expensive to protect and tempting to sacrifice.' };
      }

      return { label: 'National Headache', copy: 'The situation has become larger than one office. Immunity now costs almost as much as expansion.' };
    }

    function getCoalitionState() {
      if (getCurrentOfficeRank() < 2) {
        return { label: 'Locked', copy: 'Coalition management starts after Rahim wins the MP seat and has to keep allies fed.' };
      }

      if (state.coalitionStability < 20) {
        return { label: 'Mutiny', copy: 'Allies are openly counting alternatives, prices, and ministry doors.' };
      }

      if (state.coalitionStability < 40) {
        return { label: 'Fraying', copy: 'The floor still works, but every vote now arrives attached to a complaint and a bill.' };
      }

      if (state.coalitionStability < 60) {
        return { label: 'Manageable', copy: 'The coalition holds as long as Rahim keeps distributing benefits faster than rumors.' };
      }

      if (state.coalitionStability < 80) {
        return { label: 'Disciplined', copy: 'Allies are loyal enough to smile in public and extort in private, which counts as health.' };
      }

      return { label: 'Locked In', copy: 'The floor is obedient, the committees are fed, and rivals are forced to improvise from the hallway.' };
    }

    function getMinistryState() {
      if (!hasMinistry() && state.tier < 11) {
        return { label: 'Locked', copy: 'Ministry control starts once Rahim reaches the cabinet.' };
      }

      if (!hasMinistry()) {
        return { label: 'Waiting', copy: 'Choose a ministry portfolio to turn the bureaucracy into a live power system.' };
      }

      if (state.bureaucraticControl < 20) {
        return { label: 'Sabotaged', copy: 'Secretaries are dragging, files are stalling, and the building has started to test your limits.' };
      }

      if (state.bureaucraticControl < 40) {
        return { label: 'Wobbly', copy: 'The ministry still moves, but too many desks now require reassurance, fear, or transfer threats.' };
      }

      if (state.bureaucraticControl < 60) {
        return { label: 'Working', copy: 'The bureaucracy is bending more often than it resists, but it still needs feeding.' };
      }

      if (state.bureaucraticControl < 80) {
        return { label: 'Disciplined', copy: 'Files move on command, allies get serviced, and dissent mostly survives only in draft form.' };
      }

      return { label: 'Captured', copy: 'The ministry now behaves like Rahim built it personally, which is efficient, profitable, and deeply worrying.' };
    }

    function getLegacyState() {
      if (!hasPrimeMinistership() && state.tier < 12 && !state.endingResult) {
        return { label: 'Locked', copy: 'Legacy scoring begins once Rahim reaches the top office.' };
      }

      if (state.endingResult) {
        return { label: 'Sealed', copy: 'Rahim\'s final chapter is locked in. Start New Game+ to see how the dynasty mutates on the next climb.' };
      }

      if (!hasPrimeMinistership()) {
        return { label: 'Approaching', copy: 'Win the top office to turn legacy from a rumor into a final score.' };
      }

      if (state.legacyScore < 25) {
        return { label: 'Tarnished', copy: 'The money still flows, but the story people will tell about Rahim is getting darker by the minute.' };
      }

      if (state.legacyScore < 50) {
        return { label: 'Contested', copy: 'Rahim\'s record is a fight between development myths, whispered crimes, and whoever gets the last microphone.' };
      }

      if (state.legacyScore < 75) {
        return { label: 'Durable', copy: 'The machine still frightens people, but enough roads, speeches, and rituals exist to complicate the judgment.' };
      }

      return { label: 'Myth-Making', copy: 'Rahim is no longer just ruling the state. He is trying to rule the memory of what the state was.' };
    }

    function getSnapshot() {
      return {
        state: storage.clone(state),
        currentTier: getCurrentTier(),
        nextTier: getNextTier(),
        businesses: getAvailableBusinesses(),
        laundry: getAvailableLaundry(),
        people: getAvailablePeople(),
        upgrades: getAvailableUpgrades(),
        goals: getGoalProgress(),
        roadmap: storage.clone(data.roadmap),
        heatState: getHeatState(),
        accState: getAccState(),
        cleanRatio: getCleanRatio(),
        incomePauseSeconds: Math.max(0, Math.ceil((state.incomePenaltyUntil - now()) / 1000)),
        laundryPauseSeconds: Math.max(0, Math.ceil((state.laundryPenaltyUntil - now()) / 1000)),
        jailRemainingSeconds: getJailRemainingSeconds(),
        bailCost: getBailCost(),
        tickRateMs: TICK_MS
      };
    }

    function normalizeCost(cost) {
      if (!cost) {
        return null;
      }

      return typeof cost === 'number' ? { cash: cost } : cost;
    }

    function getElectionDefinition(id) {
      if (!data.elections) {
        return null;
      }

      if (id && data.elections[id]) {
        return data.elections[id];
      }

      return Object.keys(data.elections).map(function (key) {
        return data.elections[key];
      }).find(function (entry) {
        return entry.tier === state.tier;
      }) || null;
    }

    function isCampaignActive() {
      return Boolean(state.election && state.election.activeId);
    }

    function isOfficeHeld() {
      return Boolean(state.election && state.election.officeHeld);
    }

    function getCurrentOfficeRank() {
      return state.election && Number(state.election.officeRank) ? Number(state.election.officeRank) : 0;
    }

    function hasMinistry() {
      return Boolean(state.ministryChoice);
    }

    function hasPrimeMinistership() {
      return getCurrentOfficeRank() >= 3;
    }

    function getUnlockReason(entry) {
      if (!entry || !entry.unlock) {
        return '';
      }

      const unlock = entry.unlock;

      if (unlock.officeHeld !== undefined && isOfficeHeld() !== unlock.officeHeld) {
        return unlock.officeHeld ? 'Win the election first.' : 'Not available while holding office.';
      }

      if (unlock.campaignActive !== undefined && isCampaignActive() !== unlock.campaignActive) {
        return unlock.campaignActive ? 'Start the campaign first.' : 'Finish the campaign first.';
      }

      if (unlock.ministryHeld !== undefined && hasMinistry() !== unlock.ministryHeld) {
        return unlock.ministryHeld ? 'Secure a ministry first.' : 'Not available after taking a ministry.';
      }

      if (unlock.minBureaucraticControl) {
        return 'Needs bureaucratic control ' + unlock.minBureaucraticControl + ' or higher.';
      }

      if (unlock.maxBureaucraticControl) {
        return 'Needs bureaucratic control under ' + unlock.maxBureaucraticControl + '.';
      }

      if (unlock.minLegacyScore) {
        return 'Needs legacy score ' + unlock.minLegacyScore + ' or higher.';
      }

      if (unlock.maxLegacyScore) {
        return 'Needs legacy score under ' + unlock.maxLegacyScore + '.';
      }

      if (unlock.minMediaPressure) {
        return 'Needs media pressure ' + unlock.minMediaPressure + ' or higher.';
      }

      if (unlock.maxMediaPressure) {
        return 'Needs media pressure under ' + unlock.maxMediaPressure + '.';
      }

      if (unlock.minInstitutionalPressure) {
        return 'Needs institutional pressure ' + unlock.minInstitutionalPressure + ' or higher.';
      }

      if (unlock.maxInstitutionalPressure) {
        return 'Needs institutional pressure under ' + unlock.maxInstitutionalPressure + '.';
      }

      if (unlock.minCoalitionStability) {
        return 'Needs coalition stability ' + unlock.minCoalitionStability + ' or higher.';
      }

      if (unlock.maxCoalitionStability) {
        return 'Needs coalition stability under ' + unlock.maxCoalitionStability + '.';
      }

      if (unlock.electionWins) {
        return 'Needs ' + unlock.electionWins + ' election wins.';
      }

      if (unlock.minConnections) {
        return 'Needs ' + unlock.minConnections + ' connections.';
      }

      if (unlock.minPublicSupport) {
        return 'Needs ' + unlock.minPublicSupport + ' public support.';
      }

      if (unlock.minInfluence) {
        return 'Needs ' + unlock.minInfluence + ' influence.';
      }

      if (unlock.minTotalCashEarned) {
        return 'Needs ' + unlock.minTotalCashEarned + ' total cash earned.';
      }

      if (unlock.businessOwned && data.businesses[unlock.businessOwned]) {
        return 'Needs ' + data.businesses[unlock.businessOwned].name + '.';
      }

      if (unlock.personOwned && data.people[unlock.personOwned]) {
        return 'Needs ' + data.people[unlock.personOwned].name + ' in the network.';
      }

      return 'Needs more progress.';
    }

    function canAfford(cost) {
      const normalized = normalizeCost(cost);
      if (!normalized) {
        return true;
      }

      if (normalized.cash && state.cash < normalized.cash) {
        return false;
      }

      if (normalized.influence && state.influence < normalized.influence) {
        return false;
      }

      if (normalized.blackMoney && state.blackMoney < normalized.blackMoney) {
        return false;
      }

      if (normalized.connections && state.connections < normalized.connections) {
        return false;
      }

      if (normalized.publicSupport && state.publicSupport < normalized.publicSupport) {
        return false;
      }

      return true;
    }

    function spendCost(cost) {
      const normalized = normalizeCost(cost);
      if (!canAfford(normalized)) {
        return false;
      }

      if (!normalized) {
        return true;
      }

      if (normalized.cash) {
        state.cash -= normalized.cash;
      }

      if (normalized.influence) {
        state.influence -= normalized.influence;
      }

      if (normalized.blackMoney) {
        state.blackMoney -= normalized.blackMoney;
      }

      if (normalized.connections) {
        state.connections -= normalized.connections;
      }

      if (normalized.publicSupport) {
        state.publicSupport -= normalized.publicSupport;
      }

      return true;
    }

    function meetsUnlock(entry) {
      if (!entry || !entry.unlock) {
        return true;
      }

      if (entry.unlock.minTier && state.tier < entry.unlock.minTier) {
        return false;
      }

      if (entry.unlock.minTotalCashEarned && state.totalCashEarned < entry.unlock.minTotalCashEarned) {
        return false;
      }

      if (entry.unlock.minFear && state.fear < entry.unlock.minFear) {
        return false;
      }

      if (entry.unlock.minInfluence && state.influence < entry.unlock.minInfluence) {
        return false;
      }

      if (entry.unlock.minPublicSupport && state.publicSupport < entry.unlock.minPublicSupport) {
        return false;
      }

      if (entry.unlock.minBlackMoney && state.blackMoney < entry.unlock.minBlackMoney) {
        return false;
      }

      if (entry.unlock.minConnections && state.connections < entry.unlock.minConnections) {
        return false;
      }

      if (entry.unlock.minAccPressure && state.accPressure < entry.unlock.minAccPressure) {
        return false;
      }

      if (entry.unlock.maxAccPressure && state.accPressure > entry.unlock.maxAccPressure) {
        return false;
      }

      if (entry.unlock.minMediaPressure && state.mediaPressure < entry.unlock.minMediaPressure) {
        return false;
      }

      if (entry.unlock.maxMediaPressure && state.mediaPressure > entry.unlock.maxMediaPressure) {
        return false;
      }

      if (entry.unlock.minInstitutionalPressure && state.institutionalPressure < entry.unlock.minInstitutionalPressure) {
        return false;
      }

      if (entry.unlock.maxInstitutionalPressure && state.institutionalPressure > entry.unlock.maxInstitutionalPressure) {
        return false;
      }

      if (entry.unlock.minCoalitionStability && state.coalitionStability < entry.unlock.minCoalitionStability) {
        return false;
      }

      if (entry.unlock.maxCoalitionStability && state.coalitionStability > entry.unlock.maxCoalitionStability) {
        return false;
      }

      if (entry.unlock.businessOwned && (state.businesses[entry.unlock.businessOwned] || 0) < 1) {
        return false;
      }

      if (entry.unlock.laundryOwned && (state.laundryOwned[entry.unlock.laundryOwned] || 0) < 1) {
        return false;
      }

      if (entry.unlock.personOwned && !hasPerson(entry.unlock.personOwned)) {
        return false;
      }

      if (entry.unlock.officeHeld !== undefined && isOfficeHeld() !== entry.unlock.officeHeld) {
        return false;
      }

      if (entry.unlock.campaignActive !== undefined && isCampaignActive() !== entry.unlock.campaignActive) {
        return false;
      }

      if (entry.unlock.ministryHeld !== undefined && hasMinistry() !== entry.unlock.ministryHeld) {
        return false;
      }

      if (entry.unlock.minBureaucraticControl && state.bureaucraticControl < entry.unlock.minBureaucraticControl) {
        return false;
      }

      if (entry.unlock.maxBureaucraticControl && state.bureaucraticControl > entry.unlock.maxBureaucraticControl) {
        return false;
      }

      if (entry.unlock.minLegacyScore && state.legacyScore < entry.unlock.minLegacyScore) {
        return false;
      }

      if (entry.unlock.maxLegacyScore && state.legacyScore > entry.unlock.maxLegacyScore) {
        return false;
      }

      if (entry.unlock.electionWins && state.election.wins < entry.unlock.electionWins) {
        return false;
      }

      return true;
    }

    function applyEffect(modifiers, effect) {
      switch (effect.type) {
        case 'clickMultiplier':
          modifiers.clickMultiplier *= effect.value;
          break;
        case 'globalCashMultiplier':
          modifiers.globalCashMultiplier *= effect.value;
          break;
        case 'blackMoneyMultiplier':
          modifiers.blackMoneyMultiplier *= effect.value;
          break;
        case 'laundryMultiplier':
          modifiers.laundryMultiplier *= effect.value;
          break;
        case 'businessMultiplier':
          modifiers.businessMultipliers[effect.target] = (modifiers.businessMultipliers[effect.target] || 1) * effect.value;
          break;
        case 'influenceMultiplier':
          modifiers.influenceMultiplier *= effect.value;
          break;
        case 'supportMultiplier':
          modifiers.supportMultiplier *= effect.value;
          break;
        case 'fearMultiplier':
          modifiers.fearMultiplier *= effect.value;
          break;
        case 'connectionsMultiplier':
          modifiers.connectionsMultiplier *= effect.value;
          break;
        case 'heatMultiplier':
          modifiers.heatMultiplier *= effect.value;
          break;
        case 'accPressureMultiplier':
          modifiers.accPressureMultiplier *= effect.value;
          break;
        case 'mediaPressureMultiplier':
          modifiers.mediaPressureMultiplier *= effect.value;
          break;
        case 'mediaActionMultiplier':
          modifiers.mediaActionMultiplier *= effect.value;
          break;
        case 'institutionalPressureMultiplier':
          modifiers.institutionalPressureMultiplier *= effect.value;
          break;
        case 'immunityActionMultiplier':
          modifiers.immunityActionMultiplier *= effect.value;
          break;
        case 'bureaucraticControlMultiplier':
          modifiers.bureaucraticControlMultiplier *= effect.value;
          break;
        case 'ministryActionMultiplier':
          modifiers.ministryActionMultiplier *= effect.value;
          break;
        case 'legacyActionMultiplier':
          modifiers.legacyActionMultiplier *= effect.value;
          break;
        case 'coalitionStabilityMultiplier':
          modifiers.coalitionStabilityMultiplier *= effect.value;
          break;
        case 'coalitionActionMultiplier':
          modifiers.coalitionActionMultiplier *= effect.value;
          break;
        case 'campaignActionMultiplier':
          modifiers.campaignActionMultiplier *= effect.value;
          break;
        case 'rivalCampaignMultiplier':
          modifiers.rivalCampaignMultiplier *= effect.value;
          break;
        case 'eventChanceMultiplier':
          modifiers.eventChanceMultipliers[effect.target] = (modifiers.eventChanceMultipliers[effect.target] || 1) * effect.value;
          break;
        case 'blockEvent':
          modifiers.blockedEvents[effect.target] = true;
          break;
        case 'influencePerClickFlat':
          modifiers.influencePerClickFlat += effect.value;
          break;
        case 'supportPerClickFlat':
          modifiers.supportPerClickFlat += effect.value;
          break;
        case 'fearPerClickFlat':
          modifiers.fearPerClickFlat += effect.value;
          break;
        case 'blackMoneyPerClickFlat':
          modifiers.blackMoneyPerClickFlat += effect.value;
          break;
        case 'connectionsPerClickFlat':
          modifiers.connectionsPerClickFlat += effect.value;
          break;
        case 'supportPerSecondFlat':
          modifiers.supportPerSecondFlat += effect.value;
          break;
        case 'fearPerSecondFlat':
          modifiers.fearPerSecondFlat += effect.value;
          break;
        case 'connectionsPerSecondFlat':
          modifiers.connectionsPerSecondFlat += effect.value;
          break;
        case 'coalitionStabilityFlatPerSecond':
          modifiers.coalitionStabilityFlatPerSecond += effect.value;
          break;
        case 'bureaucraticControlFlatPerSecond':
          modifiers.bureaucraticControlFlatPerSecond += effect.value;
          break;
        case 'legacyScoreFlatPerSecond':
          modifiers.legacyScoreFlatPerSecond += effect.value;
          break;
        case 'bailDiscount':
          modifiers.bailDiscount *= effect.value;
          break;
        default:
          break;
      }
    }

    function buildModifiers() {
      const modifiers = {
        clickMultiplier: 1,
        globalCashMultiplier: 1,
        blackMoneyMultiplier: 1,
        laundryMultiplier: 1,
        influenceMultiplier: 1,
        supportMultiplier: 1,
        fearMultiplier: 1,
        connectionsMultiplier: 1,
        heatMultiplier: 1,
        accPressureMultiplier: 1,
        mediaPressureMultiplier: 1,
        mediaActionMultiplier: 1,
        institutionalPressureMultiplier: 1,
        immunityActionMultiplier: 1,
        bureaucraticControlMultiplier: 1,
        ministryActionMultiplier: 1,
        legacyActionMultiplier: 1,
        coalitionStabilityMultiplier: 1,
        coalitionActionMultiplier: 1,
        campaignActionMultiplier: 1,
        rivalCampaignMultiplier: 1,
        bailDiscount: 1,
        businessMultipliers: {},
        blockedEvents: {},
        eventChanceMultipliers: {},
        influencePerClickFlat: 0,
        supportPerClickFlat: 0,
        fearPerClickFlat: 0,
        blackMoneyPerClickFlat: 0,
        connectionsPerClickFlat: 0,
        supportPerSecondFlat: 0,
        fearPerSecondFlat: 0,
        connectionsPerSecondFlat: 0,
        coalitionStabilityFlatPerSecond: 0,
        bureaucraticControlFlatPerSecond: 0,
        legacyScoreFlatPerSecond: 0
      };

      state.upgradesPurchased.forEach(function (upgradeId) {
        const upgrade = data.upgrades[upgradeId];
        if (!upgrade || !Array.isArray(upgrade.effects)) {
          return;
        }

        upgrade.effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      });

      state.peopleOwned.forEach(function (personId) {
        const person = data.people[personId];
        if (!person || !Array.isArray(person.effects)) {
          return;
        }

        person.effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      });

      if (state.committeeChoice && data.committeeChoices && data.committeeChoices[state.committeeChoice] && Array.isArray(data.committeeChoices[state.committeeChoice].effects)) {
        data.committeeChoices[state.committeeChoice].effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      }

      if (state.ministryChoice && data.ministryChoices && data.ministryChoices[state.ministryChoice] && Array.isArray(data.ministryChoices[state.ministryChoice].effects)) {
        data.ministryChoices[state.ministryChoice].effects.forEach(function (effect) {
          applyEffect(modifiers, effect);
        });
      }

      if (state.dynastyRenown > 0) {
        modifiers.globalCashMultiplier *= 1 + Math.min(0.6, state.dynastyRenown * 0.03);
        modifiers.supportMultiplier *= 1 + Math.min(0.3, state.dynastyRenown * 0.015);
        modifiers.connectionsMultiplier *= 1 + Math.min(0.4, state.dynastyRenown * 0.02);
        modifiers.legacyScoreFlatPerSecond += Math.min(0.35, state.dynastyRenown * 0.025);
        modifiers.legacyActionMultiplier *= Math.max(0.7, 1 - state.dynastyRenown * 0.02);
      }

      return modifiers;
    }

    function recalculateEconomy() {
      const tier = getCurrentTier();
      const modifiers = buildModifiers();
      let cashPerSecond = 0;
      let blackMoneyPerSecond = 0;
      let influencePerSecond = 0;
      let supportPerSecond = modifiers.supportPerSecondFlat;
      let fearPerSecond = modifiers.fearPerSecondFlat;
      let connectionsPerSecond = modifiers.connectionsPerSecondFlat;
      let launderingPerSecond = 0;
      let heatPerSecond = 0;
      let mediaPressurePerSecond = 0;
      let institutionalPressurePerSecond = 0;
      let coalitionStabilityPerSecond = modifiers.coalitionStabilityFlatPerSecond;
      let bureaucraticControlPerSecond = modifiers.bureaucraticControlFlatPerSecond;
      let legacyScorePerSecond = modifiers.legacyScoreFlatPerSecond;

      Object.keys(state.businesses).forEach(function (businessId) {
        const count = state.businesses[businessId];
        const business = data.businesses[businessId];
        const multiplier = modifiers.businessMultipliers[businessId] || 1;

        if (!business || !count) {
          return;
        }

        cashPerSecond += (business.cashPerSecond || 0) * count * multiplier;
        blackMoneyPerSecond += (business.blackMoneyPerSecond || 0) * count * multiplier;
        influencePerSecond += (business.influencePerSecond || 0) * count * multiplier;
        supportPerSecond += (business.supportPerSecond || 0) * count * multiplier;
        fearPerSecond += (business.fearPerSecond || 0) * count * multiplier;
        connectionsPerSecond += (business.connectionsPerSecond || 0) * count * multiplier;
        heatPerSecond += (business.heatPerSecond || 0) * count * multiplier;
        mediaPressurePerSecond += (business.mediaPressurePerSecond || 0) * count * multiplier;
        institutionalPressurePerSecond += (business.institutionalPressurePerSecond || 0) * count * multiplier;
        coalitionStabilityPerSecond += (business.coalitionStabilityPerSecond || 0) * count * multiplier;
        bureaucraticControlPerSecond += (business.bureaucraticControlPerSecond || 0) * count * multiplier;
        legacyScorePerSecond += (business.legacyScorePerSecond || 0) * count * multiplier;
      });

      Object.keys(state.laundryOwned).forEach(function (laundryId) {
        const count = state.laundryOwned[laundryId];
        const structure = data.laundry[laundryId];

        if (!structure || !count) {
          return;
        }

        launderingPerSecond += (structure.cleanPerSecond || 0) * count;
        supportPerSecond += (structure.supportPerSecond || 0) * count;
        influencePerSecond += (structure.influencePerSecond || 0) * count;
        heatPerSecond += (structure.heatPerSecond || 0) * count;
      });

      state.cashPerClick = (tier.clickBaseCash || 0) * modifiers.clickMultiplier;
      state.influencePerClick = (tier.clickBaseInfluence || 0) + modifiers.influencePerClickFlat;
      state.supportPerClick = (tier.clickBaseSupport || 0) + modifiers.supportPerClickFlat;
      state.fearPerClick = (tier.clickBaseFear || 0) + modifiers.fearPerClickFlat;
      state.blackMoneyPerClick = (tier.clickBaseBlackMoney || 0) + modifiers.blackMoneyPerClickFlat;
      state.connectionsPerClick = (tier.clickBaseConnections || 0) + modifiers.connectionsPerClickFlat;
      state.cashPerSecond = cashPerSecond * modifiers.globalCashMultiplier;
      state.blackMoneyPerSecond = blackMoneyPerSecond * modifiers.blackMoneyMultiplier;
      state.influencePerSecond = influencePerSecond * modifiers.influenceMultiplier;
      state.supportPerSecond = supportPerSecond * modifiers.supportMultiplier;
      state.fearPerSecond = fearPerSecond * modifiers.fearMultiplier;
      state.connectionsPerSecond = connectionsPerSecond * modifiers.connectionsMultiplier;
      state.launderingPerSecond = launderingPerSecond * modifiers.laundryMultiplier;
      state.heatPerSecond = heatPerSecond * modifiers.heatMultiplier;
      state.mediaPressurePerSecond = Math.max(0, mediaPressurePerSecond * modifiers.mediaPressureMultiplier * 0.22);
      state.institutionalPressurePerSecond = Math.max(0, institutionalPressurePerSecond * modifiers.institutionalPressureMultiplier * 0.12);
      state.coalitionStabilityPerSecond = coalitionStabilityPerSecond * modifiers.coalitionStabilityMultiplier;
      state.bureaucraticControlPerSecond = bureaucraticControlPerSecond * modifiers.bureaucraticControlMultiplier;
      state.legacyScorePerSecond = legacyScorePerSecond;
      state.heatMultiplier = modifiers.heatMultiplier;
      state.accPressureMultiplier = modifiers.accPressureMultiplier;
      state.mediaPressureMultiplier = modifiers.mediaPressureMultiplier;
      state.mediaActionMultiplier = modifiers.mediaActionMultiplier;
      state.institutionalPressureMultiplier = modifiers.institutionalPressureMultiplier;
      state.immunityActionMultiplier = modifiers.immunityActionMultiplier;
      state.bureaucraticControlMultiplier = modifiers.bureaucraticControlMultiplier;
      state.ministryActionMultiplier = modifiers.ministryActionMultiplier;
      state.legacyActionMultiplier = modifiers.legacyActionMultiplier;
      state.coalitionStabilityMultiplier = modifiers.coalitionStabilityMultiplier;
      state.coalitionActionMultiplier = modifiers.coalitionActionMultiplier;
      state.campaignActionMultiplier = modifiers.campaignActionMultiplier;
      state.rivalCampaignMultiplier = modifiers.rivalCampaignMultiplier;
      state.bailDiscount = modifiers.bailDiscount;
      state.blockedEvents = Object.keys(modifiers.blockedEvents);
      state.eventChanceMultipliers = modifiers.eventChanceMultipliers;
    }

    function getBusinessCost(businessId) {
      const business = data.businesses[businessId];
      const owned = state.businesses[businessId] || 0;
      return Math.ceil(business.baseCost * Math.pow(business.costScale, owned));
    }

    function getLaundryCost(laundryId) {
      const structure = data.laundry[laundryId];
      const owned = state.laundryOwned[laundryId] || 0;
      return Math.ceil(structure.baseCost * Math.pow(structure.costScale, owned));
    }

    function getMediaActionCost(actionId) {
      const action = data.mediaActions && data.mediaActions[actionId];
      if (!action) {
        return null;
      }

      const uses = state.mediaActionsUsed[actionId] || 0;
      const multiplier = Math.pow(action.costScale || 1, uses) * Math.max(state.mediaActionMultiplier || 1, 0.1);
      return getScaledCost(action.baseCost, multiplier);
    }

    function getImmunityActionCost(actionId) {
      const action = data.immunityActions && data.immunityActions[actionId];
      if (!action) {
        return null;
      }

      const uses = state.immunityActionsUsed[actionId] || 0;
      const multiplier = Math.pow(action.costScale || 1, uses) * Math.max(state.immunityActionMultiplier || 1, 0.1);
      return getScaledCost(action.baseCost, multiplier);
    }

    function getCoalitionActionCost(actionId) {
      const action = data.coalitionActions && data.coalitionActions[actionId];
      if (!action) {
        return null;
      }

      const uses = state.coalitionActionsUsed[actionId] || 0;
      const multiplier = Math.pow(action.costScale || 1, uses) * Math.max(state.coalitionActionMultiplier || 1, 0.1);
      return getScaledCost(action.baseCost, multiplier);
    }

    function getMinistryActionCost(actionId) {
      const action = data.ministryActions && data.ministryActions[actionId];
      if (!action) {
        return null;
      }

      const uses = state.ministryActionsUsed[actionId] || 0;
      const multiplier = Math.pow(action.costScale || 1, uses) * Math.max(state.ministryActionMultiplier || 1, 0.1);
      return getScaledCost(action.baseCost, multiplier);
    }

    function getLegacyActionCost(actionId) {
      const action = data.legacyActions && data.legacyActions[actionId];
      if (!action) {
        return null;
      }

      const uses = state.legacyActionsUsed[actionId] || 0;
      const multiplier = Math.pow(action.costScale || 1, uses) * Math.max(state.legacyActionMultiplier || 1, 0.1);
      return getScaledCost(action.baseCost, multiplier);
    }

    function buyBusiness(businessId) {
      const business = data.businesses[businessId];
      if (!business || business.tier > state.tier || !meetsUnlock(business)) {
        return false;
      }

      const cost = getBusinessCost(businessId);
      if (!spendCost({ cash: cost })) {
        return false;
      }

      state.businesses[businessId] = (state.businesses[businessId] || 0) + 1;
      state.heat = clamp(state.heat + (business.heatPerSecond || 0) * 10, 0, 100);
      addLog('Bought ' + business.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function buyLaundry(laundryId) {
      const structure = data.laundry[laundryId];
      if (!structure || structure.tier > state.tier || !meetsUnlock(structure)) {
        return false;
      }

      const cost = getLaundryCost(laundryId);
      if (!spendCost({ cash: cost })) {
        return false;
      }

      state.laundryOwned[laundryId] = (state.laundryOwned[laundryId] || 0) + 1;
      state.heat = clamp(state.heat + (structure.heatPerSecond || 0) * 6, 0, 100);
      addLog('Opened ' + structure.name + '.', 'info');
      recalculateEconomy();
      return true;
    }
    function buyUpgrade(upgradeId) {
      const upgrade = data.upgrades[upgradeId];
      const cost = normalizeCost(upgrade && upgrade.cost);
      if (!upgrade || hasUpgrade(upgradeId) || upgrade.tier > state.tier || !meetsUnlock(upgrade)) {
        return false;
      }

      if (!spendCost(cost)) {
        return false;
      }

      state.upgradesPurchased.push(upgradeId);
      addLog('Unlocked ' + upgrade.name + '.', 'system');
      recalculateEconomy();
      return true;
    }

    function buyPerson(personId) {
      const person = data.people[personId];
      const cost = normalizeCost(person && person.cost);
      if (!person || hasPerson(personId) || person.tier > state.tier || !meetsUnlock(person)) {
        return false;
      }

      if (!spendCost(cost)) {
        return false;
      }

      state.peopleOwned.push(personId);
      addLog('Added ' + person.name + ' to the network.', 'system');
      recalculateEconomy();
      return true;
    }

    function chooseCommittee(choiceId) {
      const tierChoiceIds = getCurrentTier().committeeChoiceIds || [];
      const choice = data.committeeChoices && data.committeeChoices[choiceId];
      const cost = normalizeCost(choice && choice.cost);
      if (!choice || choice.tier > state.tier || tierChoiceIds.indexOf(choiceId) === -1 || state.committeeChoice || !meetsUnlock(choice)) {
        return false;
      }

      if (!spendCost(cost)) {
        return false;
      }

      state.committeeChoice = choiceId;
      state.coalitionStability = clamp(Math.max(state.coalitionStability, 58) + 4, 0, 100);
      state.currentFlavor = choice.description;
      addLog('Committee secured: ' + choice.name + '.', 'system');
      recalculateEconomy();
      return true;
    }

    function chooseMinistry(choiceId) {
      const tierChoiceIds = getCurrentTier().ministryChoiceIds || [];
      const choice = data.ministryChoices && data.ministryChoices[choiceId];
      const cost = normalizeCost(choice && choice.cost);
      if (!choice || choice.tier > state.tier || tierChoiceIds.indexOf(choiceId) === -1 || state.ministryChoice || getCurrentOfficeRank() < 2 || !meetsUnlock(choice)) {
        return false;
      }

      if (!spendCost(cost)) {
        return false;
      }

      state.ministryChoice = choiceId;
      state.bureaucraticControl = clamp(Math.max(state.bureaucraticControl, 46) + 10, 0, 100);
      state.coalitionStability = clamp(Math.max(state.coalitionStability, 60) + 3, 0, 100);
      state.currentFlavor = choice.description;
      state.banner = { text: 'Ministry secured: ' + choice.name, expiresAt: now() + 8000 };
      addLog('Ministry secured: ' + choice.name + '.', 'system');
      recalculateEconomy();
      return true;
    }

    function getEligibleEvents() {
      return data.events.filter(function (event) {
        if (event.tiers.indexOf(state.tier) === -1) {
          return false;
        }

        if (state.blockedEvents.indexOf(event.id) !== -1) {
          return false;
        }

        if (!meetsUnlock(event)) {
          return false;
        }

        if (event.minHeat && state.heat < event.minHeat) {
          return false;
        }

        if (event.minFear && state.fear < event.minFear) {
          return false;
        }

        if (event.minAccPressure && state.accPressure < event.minAccPressure) {
          return false;
        }

        if (event.maxAccPressure && state.accPressure > event.maxAccPressure) {
          return false;
        }

        if (event.minMediaPressure && state.mediaPressure < event.minMediaPressure) {
          return false;
        }

        if (event.maxMediaPressure && state.mediaPressure > event.maxMediaPressure) {
          return false;
        }

        if (event.minInstitutionalPressure && state.institutionalPressure < event.minInstitutionalPressure) {
          return false;
        }

        if (event.maxInstitutionalPressure && state.institutionalPressure > event.maxInstitutionalPressure) {
          return false;
        }

        if (event.minCoalitionStability && state.coalitionStability < event.minCoalitionStability) {
          return false;
        }

        if (event.maxCoalitionStability && state.coalitionStability > event.maxCoalitionStability) {
          return false;
        }

        if (event.minBlackMoney && state.blackMoney < event.minBlackMoney) {
          return false;
        }

        return true;
      });
    }

    function applyEventEffects(effects) {
      if (!effects) {
        return;
      }

      if (effects.cashDelta) {
        addCash(effects.cashDelta);
      }

      if (effects.cashLossPercent) {
        state.cash *= 1 - effects.cashLossPercent;
      }

      if (effects.blackMoneyDelta) {
        addBlackMoney(effects.blackMoneyDelta);
      }

      if (effects.blackMoneyLossPercent) {
        state.blackMoney *= 1 - effects.blackMoneyLossPercent;
      }

      if (effects.influenceDelta) {
        addInfluence(effects.influenceDelta);
      }

      if (effects.supportDelta) {
        addSupport(effects.supportDelta);
      }

      if (effects.fearDelta) {
        addFear(effects.fearDelta);
      }

      if (effects.connectionsDelta) {
        addConnections(effects.connectionsDelta);
      }

      if (effects.legacyScoreDelta) {
        addLegacyScore(effects.legacyScoreDelta);
      }

      if (effects.campaignSupportDelta && isCampaignActive()) {
        state.election.support = clamp(state.election.support + effects.campaignSupportDelta, 0, 100);
      }

      if (effects.rivalSupportDelta && isCampaignActive()) {
        state.election.rivalSupport = clamp(state.election.rivalSupport + effects.rivalSupportDelta, 0, 100);
      }

      if (effects.campaignMomentumDelta && isCampaignActive()) {
        state.election.momentum = clamp(state.election.momentum + effects.campaignMomentumDelta, 0, 100);
      }

      if (effects.heatDelta) {
        state.heat = clamp(state.heat + effects.heatDelta, 0, 100);
      }

      if (effects.accPressureDelta) {
        state.accPressure = clamp(state.accPressure + effects.accPressureDelta, 0, 100);
      }

      if (effects.mediaPressureDelta) {
        state.mediaPressure = clamp(state.mediaPressure + effects.mediaPressureDelta, 0, 100);
      }

      if (effects.institutionalPressureDelta) {
        state.institutionalPressure = clamp(state.institutionalPressure + effects.institutionalPressureDelta, 0, 100);
      }

      if (effects.coalitionStabilityDelta) {
        state.coalitionStability = clamp(state.coalitionStability + effects.coalitionStabilityDelta, 0, 100);
      }

      if (effects.coalitionStabilitySet !== undefined) {
        state.coalitionStability = clamp(effects.coalitionStabilitySet, 0, 100);
      }

      if (effects.bureaucraticControlDelta) {
        state.bureaucraticControl = clamp(state.bureaucraticControl + effects.bureaucraticControlDelta, 0, 100);
      }

      if (effects.bureaucraticControlSet !== undefined) {
        state.bureaucraticControl = clamp(effects.bureaucraticControlSet, 0, 100);
      }

      if (effects.legacyScoreSet !== undefined) {
        state.legacyScore = clamp(effects.legacyScoreSet, 0, 100);
      }

      if (effects.pauseIncomeSeconds) {
        state.incomePenaltyUntil = now() + effects.pauseIncomeSeconds * 1000;
        state.incomePenaltyMultiplier = effects.pauseIncomeMultiplier === undefined ? 0 : effects.pauseIncomeMultiplier;
      }

      if (effects.pauseLaundrySeconds) {
        state.laundryPenaltyUntil = now() + effects.pauseLaundrySeconds * 1000;
        state.laundryPenaltyMultiplier = effects.pauseLaundryMultiplier === undefined ? 0 : effects.pauseLaundryMultiplier;
      }

      if (effects.jailSeconds) {
        state.jailUntil = Math.max(state.jailUntil, now() + effects.jailSeconds * 1000);
        state.jailCount += 1;
      }
    }

    function scaleCampaignEffects(effects) {
      const scaled = storage.clone(effects || {});

      if (scaled.campaignSupportDelta) {
        scaled.campaignSupportDelta *= state.campaignActionMultiplier;
      }

      if (scaled.campaignMomentumDelta) {
        scaled.campaignMomentumDelta *= state.campaignActionMultiplier;
      }

      if (scaled.rivalSupportDelta) {
        scaled.rivalSupportDelta *= state.rivalCampaignMultiplier;
      }

      return scaled;
    }

    function finishElection(won) {
      const election = getElectionDefinition(state.election.activeId);
      if (!election) {
        state.election = getDefaultElectionState();
        return false;
      }

      if (won) {
        applyEventEffects(election.rewards);
        state.election.officeHeld = true;
        state.election.officeName = election.officeName;
        state.election.officeRank = Math.max(getCurrentOfficeRank(), election.officeRank || 1);
        state.election.wins += 1;
        state.election.lastResult = 'Won';
        state.banner = { text: 'Election won: ' + election.officeName, expiresAt: now() + 8000 };
        addLog('Rahim wins the ' + election.officeName + ' race.', 'system');
      } else {
        applyEventEffects(election.lossEffects);
        state.election.losses += 1;
        state.election.cooldownUntil = now() + (election.restartCooldownMs || 30000);
        state.election.lastResult = 'Lost';
        state.banner = { text: 'Election lost: regroup and try again', expiresAt: now() + 8000 };
        addLog('Rahim loses the ' + election.officeName + ' race and starts shopping for excuses.', 'warning');
      }

      state.election.activeId = null;
      state.election.support = 0;
      state.election.rivalSupport = 0;
      state.election.momentum = 0;
      state.election.secondsRemaining = 0;
      recalculateEconomy();
      checkTierProgress();
      return won;
    }

    function startElection(electionId) {
      const election = getElectionDefinition(electionId);
      const cooldownSeconds = Math.max(0, Math.ceil((state.election.cooldownUntil - now()) / 1000));
      const currentOfficeRank = getCurrentOfficeRank();
      const targetOfficeRank = election ? (election.officeRank || 1) : 0;
      if (!election || state.tier < election.tier || isCampaignActive() || currentOfficeRank >= targetOfficeRank || cooldownSeconds > 0) {
        return false;
      }

      state.election.activeId = election.id;
      state.election.officeName = election.officeName;
      state.election.support = clamp(election.startSupport + state.publicSupport * 0.04 + state.connections * 0.06 + state.influence / 700, 8, 78);
      state.election.rivalSupport = clamp(election.startRivalSupport + Math.max(0, state.heat - 25) * 0.16, 12, 82);
      state.election.momentum = 0;
      state.election.secondsRemaining = election.durationSeconds;
      state.election.lastResult = '';
      state.currentFlavor = election.unlockText || election.summary;
      state.banner = { text: 'Campaign launched: ' + election.officeName, expiresAt: now() + 8000 };
      addLog('Rahim launches the campaign for ' + election.officeName + '.', 'system');
      return true;
    }

    function performCampaignAction() {
      if (!isCampaignActive()) {
        return { supportGain: 0, momentumGain: 0, blocked: true };
      }

      const gain = (1.2 + state.publicSupport / 180 + state.connections / 120 + state.election.momentum * 0.03) * state.campaignActionMultiplier;
      const momentumGain = 0.9 * state.campaignActionMultiplier;
      state.election.support = clamp(state.election.support + gain, 0, 100);
      state.election.momentum = clamp(state.election.momentum + momentumGain, 0, 100);
      state.currentFlavor = 'Rahim works the alleys, shakes hands, and promises the exact same bridge to several different villages.';
      return { supportGain: gain, momentumGain: momentumGain, blocked: false };
    }

    function runElectionAction(actionId) {
      const election = getElectionDefinition(state.election.activeId);
      if (!election) {
        return false;
      }

      const action = election.actions.find(function (entry) {
        return entry.id === actionId;
      });
      if (!action || !spendCost(action.cost)) {
        return false;
      }

      applyEventEffects(scaleCampaignEffects(action.effects));
      addLog('Campaign move: ' + action.label + '.', 'info');
      return true;
    }

    function runMediaAction(actionId) {
      const tierActionIds = getCurrentTier().mediaActionIds || [];
      const action = data.mediaActions && data.mediaActions[actionId];
      if (!action || action.tier > state.tier || tierActionIds.indexOf(actionId) === -1 || !meetsUnlock(action)) {
        return false;
      }

      const cost = getMediaActionCost(actionId);
      if (!spendCost(cost)) {
        return false;
      }

      applyEventEffects(action.effects);
      state.mediaActionsUsed[actionId] = (state.mediaActionsUsed[actionId] || 0) + 1;
      state.currentFlavor = action.description;
      addLog('Media move: ' + action.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function runImmunityAction(actionId) {
      const tierActionIds = getCurrentTier().immunityActionIds || [];
      const action = data.immunityActions && data.immunityActions[actionId];
      if (!action || action.tier > state.tier || tierActionIds.indexOf(actionId) === -1 || !meetsUnlock(action)) {
        return false;
      }

      const cost = getImmunityActionCost(actionId);
      if (!spendCost(cost)) {
        return false;
      }

      applyEventEffects(action.effects);
      state.immunityActionsUsed[actionId] = (state.immunityActionsUsed[actionId] || 0) + 1;
      state.currentFlavor = action.description;
      addLog('Immunity move: ' + action.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function runCoalitionAction(actionId) {
      const tierActionIds = getCurrentTier().coalitionActionIds || [];
      const action = data.coalitionActions && data.coalitionActions[actionId];
      if (!action || action.tier > state.tier || tierActionIds.indexOf(actionId) === -1 || !meetsUnlock(action)) {
        return false;
      }

      const cost = getCoalitionActionCost(actionId);
      if (!spendCost(cost)) {
        return false;
      }

      applyEventEffects(action.effects);
      state.coalitionActionsUsed[actionId] = (state.coalitionActionsUsed[actionId] || 0) + 1;
      state.currentFlavor = action.description;
      addLog('Coalition move: ' + action.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function runMinistryAction(actionId) {
      const tierActionIds = getCurrentTier().ministryActionIds || [];
      const action = data.ministryActions && data.ministryActions[actionId];
      if (!action || action.tier > state.tier || tierActionIds.indexOf(actionId) === -1 || !meetsUnlock(action) || !hasMinistry()) {
        return false;
      }

      const cost = getMinistryActionCost(actionId);
      if (!spendCost(cost)) {
        return false;
      }

      applyEventEffects(action.effects);
      state.ministryActionsUsed[actionId] = (state.ministryActionsUsed[actionId] || 0) + 1;
      state.currentFlavor = action.description;
      addLog('Ministry move: ' + action.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function runLegacyAction(actionId) {
      const tierActionIds = getCurrentTier().legacyActionIds || [];
      const action = data.legacyActions && data.legacyActions[actionId];
      if (!action || action.tier > state.tier || tierActionIds.indexOf(actionId) === -1 || !meetsUnlock(action) || !hasPrimeMinistership()) {
        return false;
      }

      const cost = getLegacyActionCost(actionId);
      if (!spendCost(cost)) {
        return false;
      }

      applyEventEffects(action.effects);
      state.legacyActionsUsed[actionId] = (state.legacyActionsUsed[actionId] || 0) + 1;
      state.currentFlavor = action.description;
      addLog('Legacy move: ' + action.name + '.', 'info');
      recalculateEconomy();
      return true;
    }

    function matchesEndingConditions(conditions) {
      if (!conditions) {
        return true;
      }

      if (conditions.minLegacyScore && state.legacyScore < conditions.minLegacyScore) {
        return false;
      }
      if (conditions.maxLegacyScore && state.legacyScore > conditions.maxLegacyScore) {
        return false;
      }
      if (conditions.minInstitutionalPressure && state.institutionalPressure < conditions.minInstitutionalPressure) {
        return false;
      }
      if (conditions.maxInstitutionalPressure && state.institutionalPressure > conditions.maxInstitutionalPressure) {
        return false;
      }
      if (conditions.minMediaPressure && state.mediaPressure < conditions.minMediaPressure) {
        return false;
      }
      if (conditions.maxMediaPressure && state.mediaPressure > conditions.maxMediaPressure) {
        return false;
      }
      if (conditions.minPublicSupport && state.publicSupport < conditions.minPublicSupport) {
        return false;
      }
      if (conditions.minCoalitionStability && state.coalitionStability < conditions.minCoalitionStability) {
        return false;
      }
      if (conditions.minBureaucraticControl && state.bureaucraticControl < conditions.minBureaucraticControl) {
        return false;
      }
      if (conditions.minFear && state.fear < conditions.minFear) {
        return false;
      }
      if (conditions.maxFear && state.fear > conditions.maxFear) {
        return false;
      }
      if (conditions.minBlackMoney && state.blackMoney < conditions.minBlackMoney) {
        return false;
      }
      if (conditions.minConnections && state.connections < conditions.minConnections) {
        return false;
      }
      return true;
    }

    function getLegacyEndingPreview() {
      if (!data.endings) {
        return null;
      }

      let fallback = null;
      const endings = Object.keys(data.endings).map(function (key) {
        return data.endings[key];
      });

      for (let index = 0; index < endings.length; index += 1) {
        const ending = endings[index];
        if (ending.fallback) {
          fallback = ending;
          continue;
        }
        if (matchesEndingConditions(ending.conditions)) {
          return ending;
        }
      }

      return fallback;
    }

    function finalizeLegacy() {
      if (state.tier < 12 || !hasPrimeMinistership() || state.endingResult) {
        return false;
      }

      const ending = getLegacyEndingPreview();
      if (!ending) {
        return false;
      }

      const resolved = {
        id: ending.id,
        name: ending.name,
        summary: ending.summary,
        description: ending.description,
        score: Math.round(state.legacyScore),
        finalizedAt: now(),
        officeName: state.election.officeName || 'Prime Minister'
      };

      state.endingResult = resolved;
      state.legacyHistory.unshift(storage.clone(resolved));
      state.legacyHistory = state.legacyHistory.slice(0, 8);
      state.currentFlavor = ending.summary;
      state.banner = { text: 'Legacy sealed: ' + ending.name, expiresAt: now() + 9000 };
      addLog('Ending sealed: ' + ending.name + '.', 'system');
      saveGame();
      return true;
    }

    function startNewGamePlus() {
      if (!state.endingResult) {
        return false;
      }

      const nextRuns = (state.newGamePlusRuns || 0) + 1;
      const renownGain = Math.max(1, Math.round(state.legacyScore / 20));
      const nextRenown = (state.dynastyRenown || 0) + renownGain;
      const preservedHistory = Array.isArray(state.legacyHistory) ? storage.clone(state.legacyHistory) : [];

      state = getDefaultState();
      state.newGamePlusRuns = nextRuns;
      state.dynastyRenown = nextRenown;
      state.legacyHistory = preservedHistory;
      state.cash = nextRenown * 250;
      state.totalCashEarned = state.cash;
      state.publicSupport = nextRenown * 0.4;
      state.currentFlavor = 'The dynasty rewinds to the footpath, but the name travels ahead of it now.';
      state.banner = { text: 'New Game+ begins: Dynasty renown +' + renownGain, expiresAt: now() + 9000 };
      recalculateEconomy();
      advanceTicker();
      addLog('New Game+ begins. Rahim starts over with a longer shadow.', 'system');
      saveGame();
      return true;
    }

    function updateElection(delta) {
      if (!isCampaignActive()) {
        return;
      }

      const election = getElectionDefinition(state.election.activeId);
      if (!election) {
        state.election.activeId = null;
        return;
      }

      state.election.secondsRemaining = Math.max(0, state.election.secondsRemaining - delta);
      state.election.momentum = clamp(state.election.momentum - 0.18 * delta, 0, 100);

      const passiveGain = ((election.passiveSupportPerSecond || 0) + state.publicSupport / 320 + state.connections / 260 + state.influence / 6000 + state.election.momentum * 0.015) * delta;
      const rivalGain = ((election.rivalDriftPerSecond || 0) + Math.max(0, state.heat - 30) * 0.01 + Math.max(0, state.accPressure - 25) * 0.006) * state.rivalCampaignMultiplier * delta;

      state.election.support = clamp(state.election.support + passiveGain, 0, 100);
      state.election.rivalSupport = clamp(state.election.rivalSupport + rivalGain, 0, 100);

      if (state.election.support >= election.targetSupport && state.election.support >= state.election.rivalSupport + 3) {
        finishElection(true);
        return;
      }

      if (state.election.secondsRemaining <= 0) {
        finishElection(state.election.support >= state.election.rivalSupport);
      }
    }
    function meetsGoal(goal) {
      if (!goal) {
        return false;
      }

      if (goal.totalCashEarned && state.totalCashEarned < goal.totalCashEarned) {
        return false;
      }

      if (goal.influence && state.influence < goal.influence) {
        return false;
      }

      if (goal.publicSupport && state.publicSupport < goal.publicSupport) {
        return false;
      }

      if (goal.fear && state.fear < goal.fear) {
        return false;
      }

      if (goal.blackMoney && state.blackMoney < goal.blackMoney) {
        return false;
      }

      if (goal.connections && state.connections < goal.connections) {
        return false;
      }

      if (goal.launderingPerSecond && state.launderingPerSecond < goal.launderingPerSecond) {
        return false;
      }

      if (goal.cleanRatio && getCleanRatio() < goal.cleanRatio) {
        return false;
      }

      if (goal.officeHeld && !isOfficeHeld()) {
        return false;
      }

      if (goal.electionWins && state.election.wins < goal.electionWins) {
        return false;
      }

      if (goal.accPressureMax && state.accPressure > goal.accPressureMax) {
        return false;
      }

      if (goal.mediaPressureMax && state.mediaPressure > goal.mediaPressureMax) {
        return false;
      }

      if (goal.institutionalPressureMax && state.institutionalPressure > goal.institutionalPressureMax) {
        return false;
      }

      if (goal.coalitionStabilityMin && state.coalitionStability < goal.coalitionStabilityMin) {
        return false;
      }

      if (goal.ministryHeld && !hasMinistry()) {
        return false;
      }

      if (goal.bureaucraticControlMin && state.bureaucraticControl < goal.bureaucraticControlMin) {
        return false;
      }

      if (goal.bureaucraticControlMax && state.bureaucraticControl > goal.bureaucraticControlMax) {
        return false;
      }

      if (goal.legacyScoreMin && state.legacyScore < goal.legacyScoreMin) {
        return false;
      }

      if (goal.legacyScoreMax && state.legacyScore > goal.legacyScoreMax) {
        return false;
      }

      return true;
    }

    function tick() {
      const tickTime = now();
      const delta = Math.max(0, (tickTime - state.lastTick) / 1000);
      state.lastTick = tickTime;
      state.totalTimePlayed += delta;

      updateTimedState();
      recalculateEconomy();
      applyPassive(delta);
      updateElection(delta);
      maybeTriggerEvent(delta);
      checkTierProgress();

      if (tickTime - state.lastSave >= AUTO_SAVE_MS) {
        saveGame();
      }
    }

    function getGoalProgress() {
      const goal = getCurrentTier().goal;
      const rows = [];

      if (goal.totalCashEarned) {
        rows.push({ label: 'Total cash earned', current: state.totalCashEarned, target: goal.totalCashEarned, met: state.totalCashEarned >= goal.totalCashEarned });
      }

      if (goal.influence) {
        rows.push({ label: 'Influence', current: state.influence, target: goal.influence, met: state.influence >= goal.influence });
      }

      if (goal.publicSupport) {
        rows.push({ label: 'Public support', current: state.publicSupport, target: goal.publicSupport, met: state.publicSupport >= goal.publicSupport });
      }

      if (goal.fear) {
        rows.push({ label: 'Fear', current: state.fear, target: goal.fear, met: state.fear >= goal.fear });
      }

      if (goal.blackMoney) {
        rows.push({ label: 'Black money', current: state.blackMoney, target: goal.blackMoney, met: state.blackMoney >= goal.blackMoney });
      }

      if (goal.connections) {
        rows.push({ label: 'Connections', current: state.connections, target: goal.connections, met: state.connections >= goal.connections });
      }

      if (goal.launderingPerSecond) {
        rows.push({ label: 'Laundering per sec', current: state.launderingPerSecond, target: goal.launderingPerSecond, met: state.launderingPerSecond >= goal.launderingPerSecond });
      }

      if (goal.cleanRatio) {
        rows.push({ label: 'Clean ratio', current: getCleanRatio() * 100, target: goal.cleanRatio * 100, met: getCleanRatio() >= goal.cleanRatio });
      }

      if (goal.officeHeld) {
        rows.push({ label: 'Hold office', current: isOfficeHeld() ? 1 : 0, target: 1, met: isOfficeHeld(), displayCurrent: isOfficeHeld() ? 'Won' : 'Not yet', displayTarget: 'Win election' });
      }

      if (goal.electionWins) {
        rows.push({ label: 'Election wins', current: state.election.wins, target: goal.electionWins, met: state.election.wins >= goal.electionWins });
      }

      if (goal.mediaPressureMax) {
        rows.push({ label: 'Media pressure cap', current: state.mediaPressure, target: goal.mediaPressureMax, met: state.mediaPressure <= goal.mediaPressureMax, displayCurrent: Math.round(state.mediaPressure) + ' pressure', displayTarget: 'Stay under ' + goal.mediaPressureMax });
      }

      if (goal.institutionalPressureMax) {
        rows.push({ label: 'Institutional pressure cap', current: state.institutionalPressure, target: goal.institutionalPressureMax, met: state.institutionalPressure <= goal.institutionalPressureMax, displayCurrent: Math.round(state.institutionalPressure) + ' pressure', displayTarget: 'Stay under ' + goal.institutionalPressureMax });
      }

      if (goal.coalitionStabilityMin) {
        rows.push({ label: 'Coalition stability floor', current: state.coalitionStability, target: goal.coalitionStabilityMin, met: state.coalitionStability >= goal.coalitionStabilityMin, displayCurrent: Math.round(state.coalitionStability) + ' stability', displayTarget: 'Stay above ' + goal.coalitionStabilityMin });
      }

      if (goal.ministryHeld) {
        rows.push({ label: 'Secure a ministry', current: hasMinistry() ? 1 : 0, target: 1, met: hasMinistry(), displayCurrent: hasMinistry() ? 'Secured' : 'Not yet', displayTarget: 'Take cabinet control' });
      }

      if (goal.bureaucraticControlMin) {
        rows.push({ label: 'Bureaucratic control floor', current: state.bureaucraticControl, target: goal.bureaucraticControlMin, met: state.bureaucraticControl >= goal.bureaucraticControlMin, displayCurrent: Math.round(state.bureaucraticControl) + ' control', displayTarget: 'Stay above ' + goal.bureaucraticControlMin });
      }

      if (goal.bureaucraticControlMax) {
        rows.push({ label: 'Bureaucratic control cap', current: state.bureaucraticControl, target: goal.bureaucraticControlMax, met: state.bureaucraticControl <= goal.bureaucraticControlMax, displayCurrent: Math.round(state.bureaucraticControl) + ' control', displayTarget: 'Stay under ' + goal.bureaucraticControlMax });
      }

      if (goal.legacyScoreMin) {
        rows.push({ label: 'Legacy score floor', current: state.legacyScore, target: goal.legacyScoreMin, met: state.legacyScore >= goal.legacyScoreMin, displayCurrent: Math.round(state.legacyScore) + ' legacy', displayTarget: 'Reach ' + goal.legacyScoreMin });
      }

      if (goal.legacyScoreMax) {
        rows.push({ label: 'Legacy score cap', current: state.legacyScore, target: goal.legacyScoreMax, met: state.legacyScore <= goal.legacyScoreMax, displayCurrent: Math.round(state.legacyScore) + ' legacy', displayTarget: 'Stay under ' + goal.legacyScoreMax });
      }

      return rows;
    }

    function getAvailableBusinesses() {
      return getCurrentTier().businessIds.map(function (businessId) {
        const business = data.businesses[businessId];
        const count = state.businesses[businessId] || 0;
        const cost = getBusinessCost(businessId);
        const unlocked = meetsUnlock(business);
        return {
          id: business.id,
          name: business.name,
          description: business.description,
          visualAsset: business.visualAsset || '',
          count: count,
          cost: { cash: cost },
          affordable: unlocked && canAfford({ cash: cost }),
          unlocked: unlocked,
          unlockReason: getUnlockReason(business),
          cashPerSecond: business.cashPerSecond || 0,
          blackMoneyPerSecond: business.blackMoneyPerSecond || 0,
          influencePerSecond: business.influencePerSecond || 0,
          supportPerSecond: business.supportPerSecond || 0,
          fearPerSecond: business.fearPerSecond || 0,
          connectionsPerSecond: business.connectionsPerSecond || 0,
          heatPerSecond: business.heatPerSecond || 0,
          mediaPressurePerSecond: business.mediaPressurePerSecond || 0,
          institutionalPressurePerSecond: business.institutionalPressurePerSecond || 0,
          coalitionStabilityPerSecond: business.coalitionStabilityPerSecond || 0,
          bureaucraticControlPerSecond: business.bureaucraticControlPerSecond || 0,
          legacyScorePerSecond: business.legacyScorePerSecond || 0
        };
      });
    }

    function getAvailableLaundry() {
      const ids = getCurrentTier().laundryIds || [];
      return ids.map(function (laundryId) {
        const structure = data.laundry[laundryId];
        const count = state.laundryOwned[laundryId] || 0;
        const cost = getLaundryCost(laundryId);
        const unlocked = meetsUnlock(structure);
        return {
          id: structure.id,
          name: structure.name,
          description: structure.description,
          count: count,
          cost: { cash: cost },
          affordable: unlocked && canAfford({ cash: cost }),
          unlocked: unlocked,
          unlockReason: getUnlockReason(structure),
          cleanPerSecond: structure.cleanPerSecond || 0,
          supportPerSecond: structure.supportPerSecond || 0,
          influencePerSecond: structure.influencePerSecond || 0,
          heatPerSecond: structure.heatPerSecond || 0
        };
      });
    }

    function getAvailablePeople() {
      const ids = getCurrentTier().peopleIds || [];
      return ids.map(function (personId) {
        const person = data.people[personId];
        const cost = normalizeCost(person.cost);
        return {
          id: person.id,
          name: person.name,
          description: person.description,
          effectSummary: person.effectSummary || '',
          cost: cost,
          owned: hasPerson(personId),
          unlocked: meetsUnlock(person),
          affordable: canAfford(cost),
          unlockReason: getUnlockReason(person)
        };
      });
    }

    function getAvailableMediaActions() {
      const ids = getCurrentTier().mediaActionIds || [];
      return ids.map(function (actionId) {
        const action = data.mediaActions[actionId];
        const cost = getMediaActionCost(actionId);
        const unlocked = meetsUnlock(action);
        return {
          id: action.id,
          name: action.name,
          description: action.description,
          effectSummary: action.effectSummary || '',
          cost: cost,
          uses: state.mediaActionsUsed[actionId] || 0,
          unlocked: unlocked,
          affordable: unlocked && canAfford(cost),
          unlockReason: getUnlockReason(action)
        };
      });
    }

    function getAvailableImmunityActions() {
      const ids = getCurrentTier().immunityActionIds || [];
      return ids.map(function (actionId) {
        const action = data.immunityActions[actionId];
        const cost = getImmunityActionCost(actionId);
        const unlocked = meetsUnlock(action);
        return {
          id: action.id,
          name: action.name,
          description: action.description,
          effectSummary: action.effectSummary || '',
          cost: cost,
          uses: state.immunityActionsUsed[actionId] || 0,
          unlocked: unlocked,
          affordable: unlocked && canAfford(cost),
          unlockReason: getUnlockReason(action)
        };
      });
    }

    function getAvailableCoalitionActions() {
      const ids = getCurrentTier().coalitionActionIds || [];
      return ids.map(function (actionId) {
        const action = data.coalitionActions[actionId];
        const cost = getCoalitionActionCost(actionId);
        const unlocked = meetsUnlock(action);
        return {
          id: action.id,
          name: action.name,
          description: action.description,
          effectSummary: action.effectSummary || '',
          cost: cost,
          uses: state.coalitionActionsUsed[actionId] || 0,
          unlocked: unlocked,
          affordable: unlocked && canAfford(cost),
          unlockReason: getUnlockReason(action)
        };
      });
    }

    function getAvailableMinistryActions() {
      const ids = getCurrentTier().ministryActionIds || [];
      return ids.map(function (actionId) {
        const action = data.ministryActions[actionId];
        const cost = getMinistryActionCost(actionId);
        const unlocked = meetsUnlock(action);
        return {
          id: action.id,
          name: action.name,
          description: action.description,
          effectSummary: action.effectSummary || '',
          cost: cost,
          uses: state.ministryActionsUsed[actionId] || 0,
          unlocked: unlocked,
          affordable: unlocked && canAfford(cost) && hasMinistry(),
          unlockReason: getUnlockReason(action)
        };
      });
    }

    function getAvailableLegacyActions() {
      const ids = getCurrentTier().legacyActionIds || [];
      return ids.map(function (actionId) {
        const action = data.legacyActions[actionId];
        const cost = getLegacyActionCost(actionId);
        const unlocked = meetsUnlock(action);
        return {
          id: action.id,
          name: action.name,
          description: action.description,
          effectSummary: action.effectSummary || '',
          cost: cost,
          uses: state.legacyActionsUsed[actionId] || 0,
          unlocked: unlocked,
          affordable: unlocked && canAfford(cost) && hasPrimeMinistership(),
          unlockReason: getUnlockReason(action)
        };
      });
    }

    function getMinistryChoices() {
      const ids = getCurrentTier().ministryChoiceIds || [];
      return ids.map(function (choiceId) {
        const choice = data.ministryChoices[choiceId];
        const cost = normalizeCost(choice.cost);
        const unlocked = meetsUnlock(choice);
        return {
          id: choice.id,
          name: choice.name,
          description: choice.description,
          effectSummary: choice.effectSummary || '',
          cost: cost,
          selected: state.ministryChoice === choiceId,
          canChoose: !state.ministryChoice && unlocked && canAfford(cost) && getCurrentOfficeRank() >= 2,
          unlocked: unlocked,
          unlockReason: getUnlockReason(choice)
        };
      });
    }

    function getCommitteeChoices() {
      const ids = getCurrentTier().committeeChoiceIds || [];
      return ids.map(function (choiceId) {
        const choice = data.committeeChoices[choiceId];
        const cost = normalizeCost(choice.cost);
        const unlocked = meetsUnlock(choice);
        return {
          id: choice.id,
          name: choice.name,
          description: choice.description,
          effectSummary: choice.effectSummary || '',
          cost: cost,
          selected: state.committeeChoice === choiceId,
          canChoose: !state.committeeChoice && unlocked && canAfford(cost),
          unlocked: unlocked,
          unlockReason: getUnlockReason(choice)
        };
      });
    }

    function getAvailableUpgrades() {
      return getCurrentTier().upgradeIds.map(function (upgradeId) {
        const upgrade = data.upgrades[upgradeId];
        const cost = normalizeCost(upgrade.cost);
        return {
          id: upgrade.id,
          name: upgrade.name,
          description: upgrade.description,
          cost: cost,
          purchased: hasUpgrade(upgradeId),
          unlocked: meetsUnlock(upgrade),
          affordable: canAfford(cost),
          unlockReason: getUnlockReason(upgrade),
          effects: upgrade.effects
        };
      });
    }

    function getElectionSnapshot() {
      const definition = isCampaignActive() ? getElectionDefinition(state.election.activeId) : getElectionDefinition();
      const cooldownSeconds = Math.max(0, Math.ceil((state.election.cooldownUntil - now()) / 1000));
      const currentOfficeRank = getCurrentOfficeRank();
      const targetOfficeRank = definition ? (definition.officeRank || 1) : currentOfficeRank;
      const canStart = Boolean(definition) && !isCampaignActive() && currentOfficeRank < targetOfficeRank && cooldownSeconds <= 0;
      if (!definition && !isOfficeHeld() && state.tier < 7) {
        return { unlocked: false, status: 'locked', actions: [] };
      }

      return {
        unlocked: Boolean(definition) || isOfficeHeld() || state.tier >= 7,
        status: isCampaignActive() ? 'campaigning' : (canStart ? 'available' : (currentOfficeRank < targetOfficeRank && cooldownSeconds > 0 ? 'cooldown' : (isOfficeHeld() ? 'held' : 'available'))),
        title: definition ? definition.name : 'Office Track',
        officeName: (definition && definition.officeName) || state.election.officeName || 'No office yet',
        currentOfficeName: state.election.officeName || 'No office yet',
        currentOfficeRank: currentOfficeRank,
        targetOfficeRank: targetOfficeRank,
        promotable: Boolean(definition) && currentOfficeRank < targetOfficeRank,
        rivalName: definition ? definition.rivalName : '',
        summary: definition ? definition.summary : 'Rahim now operates inside the office walls.',
        description: definition ? definition.description : 'The office is secured for now.',
        support: state.election.support,
        rivalSupport: state.election.rivalSupport,
        momentum: state.election.momentum,
        targetSupport: definition ? definition.targetSupport : 0,
        secondsRemaining: isCampaignActive() ? Math.max(0, Math.ceil(state.election.secondsRemaining)) : 0,
        cooldownSeconds: cooldownSeconds,
        wins: state.election.wins,
        losses: state.election.losses,
        officeHeld: isOfficeHeld(),
        lastResult: state.election.lastResult,
        canStart: canStart,
        rewards: definition ? storage.clone(definition.rewards || {}) : null,
        actions: definition ? definition.actions.map(function (action) {
          const cost = normalizeCost(action.cost);
          return {
            id: action.id,
            label: action.label,
            description: action.description,
            cost: cost,
            affordable: canAfford(cost)
          };
        }) : []
      };
    }

    function getCoalitionSnapshot() {
      const selectedCommittee = state.committeeChoice && data.committeeChoices[state.committeeChoice]
        ? {
            id: data.committeeChoices[state.committeeChoice].id,
            name: data.committeeChoices[state.committeeChoice].name,
            description: data.committeeChoices[state.committeeChoice].description,
            effectSummary: data.committeeChoices[state.committeeChoice].effectSummary || ''
          }
        : null;

      return {
        unlocked: state.tier >= 10 || getCurrentOfficeRank() >= 2,
        active: getCurrentOfficeRank() >= 2,
        actions: getAvailableCoalitionActions(),
        committeeChoices: getCommitteeChoices(),
        selectedCommittee: selectedCommittee,
        currentOfficeName: state.election.officeName || 'No office yet'
      };
    }

    function getMinistrySnapshot() {
      const selectedMinistry = state.ministryChoice && data.ministryChoices[state.ministryChoice]
        ? {
            id: data.ministryChoices[state.ministryChoice].id,
            name: data.ministryChoices[state.ministryChoice].name,
            description: data.ministryChoices[state.ministryChoice].description,
            effectSummary: data.ministryChoices[state.ministryChoice].effectSummary || ''
          }
        : null;

      return {
        unlocked: state.tier >= 11 || hasMinistry(),
        active: hasMinistry(),
        actions: getAvailableMinistryActions(),
        ministryChoices: getMinistryChoices(),
        selectedMinistry: selectedMinistry,
        currentOfficeName: state.election.officeName || 'No office yet'
      };
    }

    function getLegacySnapshot() {
      const previewEnding = hasPrimeMinistership() && !state.endingResult ? getLegacyEndingPreview() : null;
      return {
        unlocked: state.tier >= 12 || hasPrimeMinistership() || Boolean(state.endingResult),
        active: hasPrimeMinistership(),
        actions: getAvailableLegacyActions(),
        previewEnding: previewEnding ? {
          id: previewEnding.id,
          name: previewEnding.name,
          summary: previewEnding.summary,
          description: previewEnding.description
        } : null,
        endingResult: state.endingResult ? storage.clone(state.endingResult) : null,
        canFinalize: hasPrimeMinistership() && !state.endingResult,
        canStartNewGamePlus: Boolean(state.endingResult),
        newGamePlusRuns: state.newGamePlusRuns || 0,
        dynastyRenown: state.dynastyRenown || 0,
        history: storage.clone(state.legacyHistory || []),
        currentOfficeName: state.election.officeName || 'No office yet'
      };
    }

    function getSnapshot() {
      return {
        state: storage.clone(state),
        currentTier: getCurrentTier(),
        nextTier: getNextTier(),
        businesses: getAvailableBusinesses(),
        laundry: getAvailableLaundry(),
        people: getAvailablePeople(),
        media: getAvailableMediaActions(),
        immunity: getAvailableImmunityActions(),
        coalition: getCoalitionSnapshot(),
        ministry: getMinistrySnapshot(),
        legacy: getLegacySnapshot(),
        upgrades: getAvailableUpgrades(),
        office: getElectionSnapshot(),
        goals: getGoalProgress(),
        roadmap: storage.clone(data.roadmap),
        heatState: getHeatState(),
        accState: getAccState(),
        mediaState: getMediaState(),
        institutionalState: getInstitutionalState(),
        coalitionState: getCoalitionState(),
        ministryState: getMinistryState(),
        legacyState: getLegacyState(),
        cleanRatio: getCleanRatio(),
        incomePauseSeconds: Math.max(0, Math.ceil((state.incomePenaltyUntil - now()) / 1000)),
        laundryPauseSeconds: Math.max(0, Math.ceil((state.laundryPenaltyUntil - now()) / 1000)),
        jailRemainingSeconds: getJailRemainingSeconds(),
        bailCost: getBailCost(),
        tickRateMs: TICK_MS
      };
    }

    loadGame();

    return {
      tickRateMs: TICK_MS,
      tick: tick,
      getSnapshot: getSnapshot,
      performPrimaryAction: performPrimaryAction,
      buyBusiness: buyBusiness,
      buyLaundry: buyLaundry,
      buyUpgrade: buyUpgrade,
      buyPerson: buyPerson,
      resolveEvent: resolveEvent,
      bailOut: bailOut,
      manualSave: manualSave,
      hardReset: hardReset,
      advanceTicker: advanceTicker,
      startElection: startElection,
      performCampaignAction: performCampaignAction,
      runElectionAction: runElectionAction,
      runMediaAction: runMediaAction,
      runImmunityAction: runImmunityAction,
      runCoalitionAction: runCoalitionAction,
      runMinistryAction: runMinistryAction,
      runLegacyAction: runLegacyAction,
      finalizeLegacy: finalizeLegacy,
      startNewGamePlus: startNewGamePlus,
      chooseCommittee: chooseCommittee,
      chooseMinistry: chooseMinistry,
      saveGame: saveGame
    };
  }

  window.CorruptClickerGame = {
    create: createGame
  };
})();











