(function () {
  let game = null;
  let activeTab = 'businesses';
  let lastTickerText = '';
  const sectionSignatures = {
    goals: '',
    businesses: '',
    laundry: '',
    office: '',
    coalition: '',
    ministry: '',
    legacy: '',
    media: '',
    immunity: '',
    upgrades: '',
    people: '',
    roadmap: '',
    event: '',
    log: ''
  };
  const dom = {};

  function formatNumber(value) {
    const absolute = Math.abs(value);

    if (absolute >= 1e12) {
      return (value / 1e12).toFixed(2) + 'T';
    }

    if (absolute >= 1e9) {
      return (value / 1e9).toFixed(2) + 'B';
    }

    if (absolute >= 1e6) {
      return (value / 1e6).toFixed(2) + 'M';
    }

    if (absolute >= 1e3) {
      return (value / 1e3).toFixed(1) + 'K';
    }

    if (absolute >= 100) {
      return value.toFixed(0);
    }

    if (absolute >= 10) {
      return value.toFixed(1);
    }

    return value.toFixed(2);
  }

  function formatCash(value) {
    return 'Tk ' + formatNumber(value);
  }

  function formatBlackMoney(value) {
    return 'Black ' + formatCash(value);
  }

  function formatSigned(value) {
    return (value >= 0 ? '+' : '-') + formatNumber(Math.abs(value));
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cacheDom() {
    dom.banner = document.getElementById('banner');
    dom.portraitImage = document.getElementById('portrait-image');
    dom.portraitFallback = document.getElementById('portrait-fallback');
    dom.tierLocation = document.getElementById('tier-location');
    dom.tierName = document.getElementById('tier-name');
    dom.tierSummary = document.getElementById('tier-summary');
    dom.primaryAction = document.getElementById('primary-action');
    dom.clickFlavor = document.getElementById('click-flavor');
    dom.cashValue = document.getElementById('cash-value');
    dom.cashRate = document.getElementById('cash-rate');
    dom.blackMoneyValue = document.getElementById('black-money-value');
    dom.launderingRateValue = document.getElementById('laundering-rate-value');
    dom.influenceValue = document.getElementById('influence-value');
    dom.supportValue = document.getElementById('support-value');
    dom.fearValue = document.getElementById('fear-value');
    dom.connectionsValue = document.getElementById('connections-value');
    dom.goalList = document.getElementById('goal-list');
    dom.tierChip = document.getElementById('tier-label-chip');
    dom.businessesView = document.getElementById('businesses-view');
    dom.laundryView = document.getElementById('laundry-view');
    dom.officeView = document.getElementById('office-view');
    dom.coalitionView = document.getElementById('coalition-view');
    dom.ministryView = document.getElementById('ministry-view');
    dom.legacyView = document.getElementById('legacy-view');
    dom.mediaView = document.getElementById('media-view');
    dom.immunityView = document.getElementById('immunity-view');
    dom.upgradesView = document.getElementById('upgrades-view');
    dom.peopleView = document.getElementById('people-view');
    dom.roadmapView = document.getElementById('roadmap-view');
    dom.heatFill = document.getElementById('heat-fill');
    dom.heatLabel = document.getElementById('heat-label');
    dom.heatCopy = document.getElementById('heat-copy');
    dom.accFill = document.getElementById('acc-fill');
    dom.accLabel = document.getElementById('acc-label');
    dom.accCopy = document.getElementById('acc-copy');
    dom.mediaFill = document.getElementById('media-fill');
    dom.mediaLabel = document.getElementById('media-label');
    dom.mediaCopy = document.getElementById('media-copy');
    dom.institutionalFill = document.getElementById('institutional-fill');
    dom.institutionalLabel = document.getElementById('institutional-label');
    dom.institutionalCopy = document.getElementById('institutional-copy');
    dom.coalitionFill = document.getElementById('coalition-fill');
    dom.coalitionLabel = document.getElementById('coalition-label');
    dom.coalitionCopy = document.getElementById('coalition-copy');
    dom.ministryFill = document.getElementById('ministry-fill');
    dom.ministryLabel = document.getElementById('ministry-label');
    dom.ministryCopy = document.getElementById('ministry-copy');
    dom.legacyFill = document.getElementById('legacy-fill');
    dom.legacyLabel = document.getElementById('legacy-label');
    dom.legacyCopy = document.getElementById('legacy-copy');
    dom.incomeWarning = document.getElementById('income-warning');
    dom.eventCard = document.getElementById('event-card');
    dom.activityLog = document.getElementById('activity-log');
    dom.tickerTrack = document.getElementById('ticker-track');
    dom.floatingLayer = document.getElementById('floating-layer');
    dom.saveButton = document.getElementById('save-button');
    dom.resetButton = document.getElementById('reset-button');
    dom.jailOverlay = document.getElementById('jail-overlay');
    dom.jailCopy = document.getElementById('jail-copy');
    dom.jailCountdown = document.getElementById('jail-countdown');
    dom.bailButton = document.getElementById('bail-button');
    dom.tabs = Array.from(document.querySelectorAll('.tab'));
    dom.tabPanels = {
      businesses: dom.businessesView,
      laundry: dom.laundryView,
      office: dom.officeView,
      coalition: dom.coalitionView,
      ministry: dom.ministryView,
      legacy: dom.legacyView,
      media: dom.mediaView,
      immunity: dom.immunityView,
      upgrades: dom.upgradesView,
      people: dom.peopleView,
      roadmap: dom.roadmapView
    };
  }

  function getClosestActionTarget(event, selector) {
    const target = event.target;
    const element = target && target.nodeType === 1 ? target : target && target.parentElement;
    return element ? element.closest(selector) : null;
  }

  function bindActionPress(container, selector, handler) {
    container.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      const button = getClosestActionTarget(event, selector);
      if (!button || button.disabled) {
        return;
      }

      event.preventDefault();
      handler(button, event);
    });

    container.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }

      const button = getClosestActionTarget(event, selector);
      if (!button || button.disabled) {
        return;
      }

      event.preventDefault();
      handler(button, event);
    });
  }

  function getSignature(value) {
    return JSON.stringify(value);
  }

  function renderWhenChanged(key, value, renderSection) {
    const signature = getSignature(value);
    if (sectionSignatures[key] === signature) {
      return;
    }

    sectionSignatures[key] = signature;
    renderSection();
  }

  function canAffordCost(snapshotState, cost) {
    if (!cost) {
      return true;
    }

    if (cost.cash && snapshotState.cash < cost.cash) {
      return false;
    }

    if (cost.blackMoney && snapshotState.blackMoney < cost.blackMoney) {
      return false;
    }

    if (cost.influence && snapshotState.influence < cost.influence) {
      return false;
    }

    if (cost.connections && snapshotState.connections < cost.connections) {
      return false;
    }

    if (cost.publicSupport && snapshotState.publicSupport < cost.publicSupport) {
      return false;
    }

    return true;
  }

  function formatCostLabel(cost) {
    if (!cost) {
      return '';
    }

    const parts = [];
    if (cost.cash) {
      parts.push(formatCash(cost.cash));
    }
    if (cost.blackMoney) {
      parts.push(formatBlackMoney(cost.blackMoney));
    }
    if (cost.influence) {
      parts.push(formatNumber(cost.influence) + ' inf');
    }
    if (cost.connections) {
      parts.push(formatNumber(cost.connections) + ' conn');
    }
    if (cost.publicSupport) {
      parts.push(formatNumber(cost.publicSupport) + ' support');
    }
    return parts.join(' + ');
  }

  function getClickFloatLabel(result) {
    const parts = [];
    if (result.cash > 0) {
      parts.push(formatCash(result.cash));
    }
    if (result.blackMoney > 0) {
      parts.push(formatBlackMoney(result.blackMoney));
    }
    if (result.connections > 0) {
      parts.push('+' + formatNumber(result.connections) + ' conn');
    }
    return parts.join(' + ');
  }

  function bindEvents() {
    dom.primaryAction.addEventListener('click', function (event) {
      const result = game.performPrimaryAction();
      const floatLabel = getClickFloatLabel(result);
      if (floatLabel) {
        spawnFloat(floatLabel, event.clientX, event.clientY);
      }
      render(game.getSnapshot());
    });

    dom.saveButton.addEventListener('click', function () {
      game.manualSave();
      render(game.getSnapshot());
    });

    dom.resetButton.addEventListener('click', function () {
      const confirmed = window.confirm('Start over from the tea stall? This clears the local save.');
      if (!confirmed) {
        return;
      }

      game.hardReset();
      render(game.getSnapshot());
    });

    dom.tabs.forEach(function (button) {
      button.addEventListener('click', function () {
        activeTab = button.getAttribute('data-tab');
        setActiveTab();
        render(game.getSnapshot());
      });
    });

    bindActionPress(dom.businessesView, '[data-buy-business]', function (button) {
      game.buyBusiness(button.getAttribute('data-buy-business'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.laundryView, '[data-buy-laundry]', function (button) {
      game.buyLaundry(button.getAttribute('data-buy-laundry'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.officeView, '[data-start-election]', function () {
      game.startElection();
      render(game.getSnapshot());
    });

    bindActionPress(dom.officeView, '[data-campaign-click]', function (button, event) {
      const result = game.performCampaignAction();
      if (!result.blocked) {
        spawnFloat('+' + formatNumber(result.supportGain) + ' vote', event.clientX, event.clientY);
      }
      render(game.getSnapshot());
    });

    bindActionPress(dom.officeView, '[data-election-action]', function (button) {
      game.runElectionAction(button.getAttribute('data-election-action'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.coalitionView, '[data-coalition-action]', function (button) {
      game.runCoalitionAction(button.getAttribute('data-coalition-action'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.coalitionView, '[data-committee-choice]', function (button) {
      game.chooseCommittee(button.getAttribute('data-committee-choice'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.ministryView, '[data-ministry-action]', function (button) {
      game.runMinistryAction(button.getAttribute('data-ministry-action'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.ministryView, '[data-ministry-choice]', function (button) {
      game.chooseMinistry(button.getAttribute('data-ministry-choice'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.legacyView, '[data-legacy-action]', function (button) {
      game.runLegacyAction(button.getAttribute('data-legacy-action'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.legacyView, '[data-finalize-legacy]', function () {
      game.finalizeLegacy();
      render(game.getSnapshot());
    });

    bindActionPress(dom.legacyView, '[data-new-game-plus]', function () {
      game.startNewGamePlus();
      render(game.getSnapshot());
    });

    bindActionPress(dom.mediaView, '[data-media-action]', function (button) {
      game.runMediaAction(button.getAttribute('data-media-action'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.immunityView, '[data-immunity-action]', function (button) {
      game.runImmunityAction(button.getAttribute('data-immunity-action'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.upgradesView, '[data-buy-upgrade]', function (button) {
      game.buyUpgrade(button.getAttribute('data-buy-upgrade'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.peopleView, '[data-buy-person]', function (button) {
      game.buyPerson(button.getAttribute('data-buy-person'));
      render(game.getSnapshot());
    });

    bindActionPress(dom.eventCard, '[data-event-option]', function (button) {
      game.resolveEvent(Number(button.getAttribute('data-event-option')));
      render(game.getSnapshot());
    });

    bindActionPress(dom.jailOverlay, '#bail-button', function () {
      game.bailOut();
      render(game.getSnapshot());
    });

    dom.portraitImage.addEventListener('load', function () {
      dom.portraitImage.classList.remove('hidden');
      dom.portraitFallback.classList.add('hidden');
    });

    dom.portraitImage.addEventListener('error', function () {
      dom.portraitImage.classList.add('hidden');
      dom.portraitFallback.classList.remove('hidden');
    });
  }

  function setActiveTab() {
    dom.tabs.forEach(function (button) {
      button.classList.toggle('active', button.getAttribute('data-tab') === activeTab);
    });

    Object.keys(dom.tabPanels).forEach(function (panelKey) {
      dom.tabPanels[panelKey].classList.toggle('active', panelKey === activeTab);
    });
  }

  function spawnFloat(text, x, y) {
    const bubble = document.createElement('div');
    bubble.className = 'float-text';
    bubble.textContent = text;
    bubble.style.left = x + 'px';
    bubble.style.top = y + 'px';
    dom.floatingLayer.appendChild(bubble);
    window.setTimeout(function () {
      bubble.remove();
    }, 850);
  }

  function renderGoals(snapshot) {
    dom.goalList.innerHTML = snapshot.goals.map(function (goal) {
      return '' +
        '<li>' +
          '<strong>' + escapeHtml(goal.label) + '</strong>' +
          '<div class="goal-meta">' +
            '<span>' + formatNumber(goal.current) + ' / ' + formatNumber(goal.target) + '</span>' +
            '<span>' + (goal.met ? 'Ready' : 'In progress') + '</span>' +
          '</div>' +
        '</li>';
    }).join('');
  }

  function buildRateTags(entry) {
    const tags = [];

    if (entry.cashPerSecond) {
      tags.push('<span class="tag">+' + formatCash(entry.cashPerSecond) + '/sec</span>');
    }

    if (entry.blackMoneyPerSecond) {
      tags.push('<span class="tag">+' + formatBlackMoney(entry.blackMoneyPerSecond) + '/sec</span>');
    }

    if (entry.influencePerSecond) {
      tags.push('<span class="tag">' + formatSigned(entry.influencePerSecond) + ' inf/sec</span>');
    }

    if (entry.supportPerSecond) {
      tags.push('<span class="tag">' + formatSigned(entry.supportPerSecond) + ' support/sec</span>');
    }

    if (entry.fearPerSecond) {
      tags.push('<span class="tag">' + formatSigned(entry.fearPerSecond) + ' fear/sec</span>');
    }

    if (entry.connectionsPerSecond) {
      tags.push('<span class="tag">' + formatSigned(entry.connectionsPerSecond) + ' conn/sec</span>');
    }

    if (entry.heatPerSecond) {
      tags.push('<span class="tag">Heat ' + formatSigned(entry.heatPerSecond) + '/sec</span>');
    }

    if (entry.mediaPressurePerSecond) {
      tags.push('<span class="tag">Press ' + formatSigned(entry.mediaPressurePerSecond) + '/sec</span>');
    }

    if (entry.institutionalPressurePerSecond) {
      tags.push('<span class="tag">Inst ' + formatSigned(entry.institutionalPressurePerSecond) + '/sec</span>');
    }

    if (entry.coalitionStabilityPerSecond) {
      tags.push('<span class="tag">Coalition ' + formatSigned(entry.coalitionStabilityPerSecond) + '/sec</span>');
    }

    if (entry.bureaucraticControlPerSecond) {
      tags.push('<span class="tag">Control ' + formatSigned(entry.bureaucraticControlPerSecond) + '/sec</span>');
    }

    if (entry.legacyScorePerSecond) {
      tags.push('<span class="tag">Legacy ' + formatSigned(entry.legacyScorePerSecond) + '/sec</span>');
    }

    return tags.join('');
  }

  function renderBusinesses(snapshot) {
    dom.businessesView.innerHTML = snapshot.businesses.map(function (business) {
      const hasMedia = Boolean(business.visualAsset);
      const media = hasMedia
        ? '<div class="card-media"><img src="' + escapeHtml(business.visualAsset) + '" alt="' + escapeHtml(business.name) + '"></div>'
        : '';
      const countLabel = business.count > 0 ? 'Bought ' + business.count + 'x' : 'Not bought yet';
      const buyLabel = business.count > 0
        ? 'Buy #' + (business.count + 1) + ' for ' + formatCash(business.cost)
        : 'Buy ' + formatCash(business.cost);

      return '' +
        '<article class="card">' +
          '<div class="card-head' + (hasMedia ? ' has-media' : '') + '">' +
            media +
            '<div class="card-body">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Passive business</p>' +
                  '<h4>' + escapeHtml(business.name) + '</h4>' +
                '</div>' +
                '<div class="card-actions">' +
                  '<span class="count-badge">' + escapeHtml(countLabel) + '</span>' +
                  '<button class="card-button" data-buy-business="' + business.id + '"' + (business.affordable ? '' : ' disabled') + '>' +
                    escapeHtml(buyLabel) +
                  '</button>' +
                '</div>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(business.description) + '</p>' +
              '<div class="tag-row"><span class="tag">Owned ' + business.count + '</span>' + buildRateTags(business) + '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderLaundry(snapshot) {
    if (snapshot.laundry.length === 0) {
      dom.laundryView.innerHTML = '<article class="card"><h4>Laundry not unlocked yet</h4><p class="card-copy">Rahim does not need front businesses until the money starts arriving with awkward questions attached.</p></article>';
      return;
    }

    const cleanRatio = Math.round(snapshot.cleanRatio * 100);
    const dirtyRatio = 100 - cleanRatio;
    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">Money wash</p>' +
        '<h4>Clean ratio ' + cleanRatio + '%</h4>' +
        '<p class="card-copy">Front businesses convert black money into spendable cash. If dirty money piles up faster than it gets cleaned, ACC pressure rises fast.</p>' +
        '<div class="tag-row">' +
          '<span class="tag">Dirty ratio ' + dirtyRatio + '%</span>' +
          '<span class="tag">Cleaning ' + formatCash(snapshot.state.launderingPerSecond) + '/sec</span>' +
          '<span class="tag">ACC ' + formatNumber(snapshot.state.accPressure) + '%</span>' +
          (snapshot.laundryPauseSeconds > 0 ? '<span class="tag">Laundry disrupted ' + snapshot.laundryPauseSeconds + 's</span>' : '') +
        '</div>' +
      '</article>';

    const cards = snapshot.laundry.map(function (structure) {
      const countLabel = structure.count > 0 ? 'Owned ' + structure.count : 'Not opened yet';
      const buyLabel = structure.count > 0
        ? 'Expand #' + (structure.count + 1) + ' for ' + formatCash(structure.cost)
        : 'Open ' + formatCash(structure.cost);

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Front business</p>' +
              '<h4>' + escapeHtml(structure.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">' + escapeHtml(countLabel) + '</span>' +
              '<button class="card-button" data-buy-laundry="' + structure.id + '"' + (structure.affordable ? '' : ' disabled') + '>' + escapeHtml(buyLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(structure.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">Clean ' + formatCash(structure.cleanPerSecond) + '/sec</span>' +
            (structure.supportPerSecond ? '<span class="tag">' + formatSigned(structure.supportPerSecond) + ' support/sec</span>' : '') +
            (structure.influencePerSecond ? '<span class="tag">' + formatSigned(structure.influencePerSecond) + ' inf/sec</span>' : '') +
            (structure.heatPerSecond ? '<span class="tag">Heat ' + formatSigned(structure.heatPerSecond) + '/sec</span>' : '') +
          '</div>' +
        '</article>';
    }).join('');

    dom.laundryView.innerHTML = summary + cards;
  }

  function renderUpgrades(snapshot) {
    dom.upgradesView.innerHTML = snapshot.upgrades.map(function (upgrade) {
      let buttonLabel = 'Buy ' + formatCash(upgrade.cost);
      let buttonClass = 'card-button';
      let disabled = '';

      if (upgrade.purchased) {
        buttonLabel = 'Purchased';
        buttonClass = 'card-button secondary';
        disabled = ' disabled';
      } else if (!upgrade.unlocked || !upgrade.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Tier ' + snapshot.currentTier.id + ' upgrade</p>' +
              '<h4>' + escapeHtml(upgrade.name) + '</h4>' +
            '</div>' +
            '<button class="' + buttonClass + '" data-buy-upgrade="' + upgrade.id + '"' + disabled + '>' + buttonLabel + '</button>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(upgrade.description) + '</p>' +
          '<div class="tag-row"><span class="tag">' + (upgrade.unlocked ? 'Unlocked' : 'Needs more progress') + '</span></div>' +
        '</article>';
    }).join('');
  }

  function renderPeople(snapshot) {
    dom.peopleView.innerHTML = snapshot.people.length === 0
      ? '<article class="card"><h4>Network not unlocked yet</h4><p class="card-copy">Rahim is still too small to keep salaried loyalists.</p></article>'
      : snapshot.people.map(function (person) {
          let buttonLabel = 'Hire ' + formatCash(person.cost);
          let buttonClass = 'card-button';
          let disabled = '';

          if (person.owned) {
            buttonLabel = 'In network';
            buttonClass = 'card-button secondary';
            disabled = ' disabled';
          } else if (!person.unlocked || !person.affordable) {
            disabled = ' disabled';
          }

          return '' +
            '<article class="card">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Network</p>' +
                  '<h4>' + escapeHtml(person.name) + '</h4>' +
                '</div>' +
                '<button class="' + buttonClass + '" data-buy-person="' + person.id + '"' + disabled + '>' + buttonLabel + '</button>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(person.description) + '</p>' +
              '<div class="tag-row"><span class="tag">' + escapeHtml(person.effectSummary || 'Useful person') + '</span></div>' +
            '</article>';
        }).join('');
  }

  function renderRoadmap(snapshot) {
    dom.roadmapView.innerHTML = '<div class="roadmap-list">' + snapshot.roadmap.map(function (entry) {
      let stateClass = 'future';
      let stateLabel = 'Planned';

      if (entry.id === snapshot.state.tier) {
        stateClass = 'current';
        stateLabel = 'Current';
      } else if (entry.id < snapshot.state.tier) {
        stateClass = 'past';
        stateLabel = 'Reached';
      }

      return '' +
        '<article class="roadmap-card ' + stateClass + '">' +
          '<div class="roadmap-meta"><span>Tier ' + entry.id + '</span><span>' + stateLabel + '</span></div>' +
          '<h4>' + escapeHtml(entry.name) + '</h4>' +
          '<p class="card-copy">' + escapeHtml(entry.phase) + '</p>' +
        '</article>';
    }).join('') + '</div>';
  }

  function renderEvent(snapshot) {
    if (!snapshot.state.activeEvent) {
      dom.eventCard.classList.add('hidden');
      dom.eventCard.innerHTML = '';
      return;
    }

    dom.eventCard.classList.remove('hidden');
    dom.eventCard.innerHTML = '' +
      '<p class="kicker">Immediate problem</p>' +
      '<h3>' + escapeHtml(snapshot.state.activeEvent.title) + '</h3>' +
      '<p class="card-copy">' + escapeHtml(snapshot.state.activeEvent.body) + '</p>' +
      '<div class="event-options">' + snapshot.state.activeEvent.options.map(function (option, index) {
        const affordable = canAffordCost(snapshot.state, option.cost);
        const costLabel = formatCostLabel(option.cost);
        const label = costLabel ? option.label + ' (' + costLabel + ')' : option.label;
        return '<button class="event-button' + (index > 0 ? ' secondary' : '') + '" data-event-option="' + index + '"' + (affordable ? '' : ' disabled') + '>' + escapeHtml(label) + '</button>';
      }).join('') + '</div>';
  }

  function renderLog(snapshot) {
    dom.activityLog.innerHTML = snapshot.state.logs.map(function (entry) {
      return '<li class="' + entry.kind + '">' + escapeHtml(entry.message) + '</li>';
    }).join('');
  }

  function renderTicker(snapshot) {
    if (snapshot.state.currentTicker === lastTickerText) {
      return;
    }

    lastTickerText = snapshot.state.currentTicker;
    dom.tickerTrack.textContent = snapshot.state.currentTicker;
    dom.tickerTrack.classList.remove('animate');
    void dom.tickerTrack.offsetWidth;
    dom.tickerTrack.classList.add('animate');
  }

  function renderPortrait(snapshot) {
    const portraitAsset = snapshot.currentTier.portraitAsset || '';
    dom.portraitFallback.textContent = 'T' + snapshot.currentTier.id;

    if (!portraitAsset) {
      dom.portraitImage.removeAttribute('src');
      dom.portraitImage.classList.add('hidden');
      dom.portraitFallback.classList.remove('hidden');
      return;
    }

    if (dom.portraitImage.getAttribute('src') !== portraitAsset) {
      dom.portraitImage.classList.add('hidden');
      dom.portraitFallback.classList.remove('hidden');
      dom.portraitImage.setAttribute('src', portraitAsset);
    }

    dom.portraitImage.setAttribute('alt', snapshot.currentTier.name + ' portrait');

    if (dom.portraitImage.complete && dom.portraitImage.naturalWidth > 0) {
      dom.portraitImage.classList.remove('hidden');
      dom.portraitFallback.classList.add('hidden');
    }
  }

  function renderJail(snapshot) {
    const jailed = snapshot.jailRemainingSeconds > 0;
    dom.jailOverlay.classList.toggle('hidden', !jailed);
    if (!jailed) {
      return;
    }

    dom.jailCountdown.textContent = snapshot.jailRemainingSeconds + 's remaining';
    dom.bailButton.textContent = 'Pay bail ' + formatCash(snapshot.bailCost);
    dom.bailButton.disabled = snapshot.state.cash < snapshot.bailCost;
  }

  function renderAcc(snapshot) {
    dom.accFill.style.width = Math.min(snapshot.state.accPressure, 100) + '%';
    dom.accLabel.textContent = snapshot.accState.label;
    dom.accCopy.textContent = snapshot.laundryPauseSeconds > 0
      ? 'Laundry disrupted for ' + snapshot.laundryPauseSeconds + 's. ACC pressure is harder to cool down right now.'
      : snapshot.accState.copy;
  }

  function renderMediaStatus(snapshot) {
    dom.mediaFill.style.width = Math.min(snapshot.state.mediaPressure, 100) + '%';
    dom.mediaLabel.textContent = snapshot.mediaState.label;
    dom.mediaCopy.textContent = snapshot.mediaState.copy + ' Pressure drift ' + formatSigned(snapshot.state.mediaPressurePerSecond) + '/sec.';
  }

  function renderInstitutionalStatus(snapshot) {
    dom.institutionalFill.style.width = Math.min(snapshot.state.institutionalPressure, 100) + '%';
    dom.institutionalLabel.textContent = snapshot.institutionalState.label;
    dom.institutionalCopy.textContent = snapshot.institutionalState.copy + ' Pressure drift ' + formatSigned(snapshot.state.institutionalPressurePerSecond) + '/sec.';
  }

  function renderCoalitionStatus(snapshot) {
    const unlocked = snapshot.coalition && snapshot.coalition.unlocked;
    const active = snapshot.coalition && snapshot.coalition.active;
    dom.coalitionFill.style.width = (unlocked ? Math.min(snapshot.state.coalitionStability, 100) : 0) + '%';
    dom.coalitionLabel.textContent = snapshot.coalitionState.label;

    let copy = snapshot.coalitionState.copy;
    if (active) {
      copy += ' Stability drift ' + formatSigned(snapshot.state.coalitionStabilityPerSecond) + '/sec.';
    } else if (unlocked) {
      copy += ' Win the MP seat to make this meter live.';
    }

    dom.coalitionCopy.textContent = copy;
  }

  function renderMinistryStatus(snapshot) {
    const unlocked = snapshot.ministry && snapshot.ministry.unlocked;
    const active = snapshot.ministry && snapshot.ministry.active;
    dom.ministryFill.style.width = (unlocked ? Math.min(snapshot.state.bureaucraticControl, 100) : 0) + '%';
    dom.ministryLabel.textContent = snapshot.ministryState.label;

    let copy = snapshot.ministryState.copy;
    if (active) {
      copy += ' Control drift ' + formatSigned(snapshot.state.bureaucraticControlPerSecond) + '/sec.';
    } else if (unlocked) {
      copy += ' Secure a ministry to turn this meter live.';
    }

    dom.ministryCopy.textContent = copy;
  }

  function renderLegacyStatus(snapshot) {
    const unlocked = snapshot.legacy && snapshot.legacy.unlocked;
    const active = snapshot.legacy && snapshot.legacy.active;
    dom.legacyFill.style.width = (unlocked ? Math.min(snapshot.state.legacyScore, 100) : 0) + '%';
    dom.legacyLabel.textContent = snapshot.legacyState.label;

    let copy = snapshot.legacyState.copy;
    if (snapshot.legacy && snapshot.legacy.endingResult) {
      copy += ' Ending ' + snapshot.legacy.endingResult.name + '.';
    } else if (active) {
      copy += ' Legacy drift ' + formatSigned(snapshot.state.legacyScorePerSecond) + '/sec.';
    } else if (unlocked) {
      copy += ' Win the top office to make this meter final.';
    }

    dom.legacyCopy.textContent = copy;
  }

  function getEventRenderState(snapshot) {
    if (!snapshot.state.activeEvent) {
      return null;
    }

    return {
      title: snapshot.state.activeEvent.title,
      body: snapshot.state.activeEvent.body,
      optionStates: snapshot.state.activeEvent.options.map(function (option) {
        return {
          label: option.label,
          costLabel: formatCostLabel(option.cost),
          affordable: canAffordCost(snapshot.state, option.cost)
        };
      })
    };
  }

  function renderCoalition(snapshot) {
    if (!snapshot.coalition || !snapshot.coalition.unlocked) {
      dom.coalitionView.innerHTML = '<article class="card"><h4>Coalition management not unlocked yet</h4><p class="card-copy">Tier 10 turns parliament into a balancing act of allies, committees, and expensive reassurance tours.</p></article>';
      return;
    }

    if (!snapshot.coalition.active) {
      dom.coalitionView.innerHTML = '' +
        '<article class="card">' +
          '<p class="kicker">Coalition preview</p>' +
          '<h4>' + escapeHtml(snapshot.coalitionState.label) + '</h4>' +
          '<p class="card-copy">' + escapeHtml(snapshot.coalitionState.copy) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">Current office ' + escapeHtml(snapshot.coalition.currentOfficeName || 'No office yet') + '</span>' +
            '<span class="tag">Requires MP seat</span>' +
          '</div>' +
        '</article>';
      return;
    }

    const selectedCommittee = snapshot.coalition.selectedCommittee;
    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">Parliament floor math</p>' +
        '<h4>' + escapeHtml(snapshot.coalitionState.label) + '</h4>' +
        '<p class="card-copy">' + escapeHtml(snapshot.coalitionState.copy) + '</p>' +
        '<div class="coalition-metrics">' +
          '<div class="coalition-stat"><span class="kicker">Stability</span><strong>' + formatNumber(snapshot.state.coalitionStability) + '</strong></div>' +
          '<div class="coalition-stat"><span class="kicker">Drift</span><strong>' + formatSigned(snapshot.state.coalitionStabilityPerSecond) + '/sec</strong></div>' +
          '<div class="coalition-stat"><span class="kicker">Office</span><strong>' + escapeHtml(snapshot.coalition.currentOfficeName || 'MP') + '</strong></div>' +
          '<div class="coalition-stat"><span class="kicker">Committee</span><strong>' + escapeHtml(selectedCommittee ? selectedCommittee.name : 'Unclaimed') + '</strong></div>' +
        '</div>' +
      '</article>';

    const committeeSection = selectedCommittee
      ? '' +
        '<article class="card">' +
          '<p class="kicker">Secured committee</p>' +
          '<h4>' + escapeHtml(selectedCommittee.name) + '</h4>' +
          '<p class="card-copy">' + escapeHtml(selectedCommittee.description) + '</p>' +
          '<div class="tag-row"><span class="tag">' + escapeHtml(selectedCommittee.effectSummary || 'Committee advantage secured') + '</span></div>' +
        '</article>'
      : snapshot.coalition.committeeChoices.map(function (choice) {
          const costLabel = formatCostLabel(choice.cost);
          let buttonLabel = costLabel ? 'Secure ' + costLabel : 'Secure';
          let disabled = '';
          if (!choice.unlocked) {
            buttonLabel = 'Locked';
            disabled = ' disabled';
          } else if (!choice.canChoose) {
            disabled = ' disabled';
          }

          return '' +
            '<article class="card">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Committee option</p>' +
                  '<h4>' + escapeHtml(choice.name) + '</h4>' +
                '</div>' +
                '<button class="card-button" data-committee-choice="' + choice.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(choice.description) + '</p>' +
              '<div class="tag-row">' +
                '<span class="tag">' + escapeHtml(choice.effectSummary || 'Committee leverage') + '</span>' +
                (choice.unlocked ? '' : '<span class="tag">' + escapeHtml(choice.unlockReason || 'Locked') + '</span>') +
              '</div>' +
            '</article>';
        }).join('');

    const actionCards = snapshot.coalition.actions.map(function (action) {
      const costLabel = formatCostLabel(action.cost);
      let buttonLabel = costLabel ? 'Use ' + costLabel : 'Use';
      let disabled = '';
      if (!action.unlocked) {
        buttonLabel = 'Locked';
        disabled = ' disabled';
      } else if (!action.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Coalition move</p>' +
              '<h4>' + escapeHtml(action.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">Used ' + action.uses + 'x</span>' +
              '<button class="card-button" data-coalition-action="' + action.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(action.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">' + escapeHtml(action.effectSummary || 'Coalition response') + '</span>' +
            (action.unlocked ? '' : '<span class="tag">' + escapeHtml(action.unlockReason || 'Locked') + '</span>') +
          '</div>' +
        '</article>';
    }).join('');

    dom.coalitionView.innerHTML = summary + committeeSection + actionCards;
  }

  function renderMinistry(snapshot) {
    if (!snapshot.ministry || !snapshot.ministry.unlocked) {
      dom.ministryView.innerHTML = '<article class="card"><h4>Ministry control not unlocked yet</h4><p class="card-copy">Tier 11 turns cabinet power into a live system of portfolios, bureaucratic grip, and expensive procedural violence.</p></article>';
      return;
    }

    const selectedMinistry = snapshot.ministry.selectedMinistry;
    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">Cabinet control</p>' +
        '<h4>' + escapeHtml(snapshot.ministryState.label) + '</h4>' +
        '<p class="card-copy">' + escapeHtml(snapshot.ministryState.copy) + '</p>' +
        '<div class="ministry-metrics">' +
          '<div class="ministry-stat"><span class="kicker">Control</span><strong>' + formatNumber(snapshot.state.bureaucraticControl) + '</strong></div>' +
          '<div class="ministry-stat"><span class="kicker">Drift</span><strong>' + formatSigned(snapshot.state.bureaucraticControlPerSecond) + '/sec</strong></div>' +
          '<div class="ministry-stat"><span class="kicker">Office</span><strong>' + escapeHtml(snapshot.ministry.currentOfficeName || 'No office yet') + '</strong></div>' +
          '<div class="ministry-stat"><span class="kicker">Portfolio</span><strong>' + escapeHtml(selectedMinistry ? selectedMinistry.name : 'Unclaimed') + '</strong></div>' +
        '</div>' +
      '</article>';

    const choiceSection = selectedMinistry
      ? '' +
        '<article class="card">' +
          '<p class="kicker">Secured ministry</p>' +
          '<h4>' + escapeHtml(selectedMinistry.name) + '</h4>' +
          '<p class="card-copy">' + escapeHtml(selectedMinistry.description) + '</p>' +
          '<div class="tag-row"><span class="tag">' + escapeHtml(selectedMinistry.effectSummary || 'Cabinet leverage secured') + '</span></div>' +
        '</article>'
      : snapshot.ministry.ministryChoices.map(function (choice) {
          const costLabel = formatCostLabel(choice.cost);
          let buttonLabel = costLabel ? 'Secure ' + costLabel : 'Secure';
          let disabled = '';
          if (!choice.unlocked) {
            buttonLabel = 'Locked';
            disabled = ' disabled';
          } else if (!choice.canChoose) {
            disabled = ' disabled';
          }

          return '' +
            '<article class="card">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Portfolio option</p>' +
                  '<h4>' + escapeHtml(choice.name) + '</h4>' +
                '</div>' +
                '<button class="card-button" data-ministry-choice="' + choice.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(choice.description) + '</p>' +
              '<div class="tag-row">' +
                '<span class="tag">' + escapeHtml(choice.effectSummary || 'Cabinet leverage') + '</span>' +
                (choice.unlocked ? '' : '<span class="tag">' + escapeHtml(choice.unlockReason || 'Locked') + '</span>') +
              '</div>' +
            '</article>';
        }).join('');

    const actionCards = snapshot.ministry.actions.map(function (action) {
      const costLabel = formatCostLabel(action.cost);
      let buttonLabel = costLabel ? 'Use ' + costLabel : 'Use';
      let disabled = '';
      if (!action.unlocked) {
        buttonLabel = 'Locked';
        disabled = ' disabled';
      } else if (!action.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Ministry move</p>' +
              '<h4>' + escapeHtml(action.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">Used ' + action.uses + 'x</span>' +
              '<button class="card-button" data-ministry-action="' + action.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(action.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">' + escapeHtml(action.effectSummary || 'Ministry response') + '</span>' +
            (action.unlocked ? '' : '<span class="tag">' + escapeHtml(action.unlockReason || 'Locked') + '</span>') +
          '</div>' +
        '</article>';
    }).join('');

    dom.ministryView.innerHTML = summary + choiceSection + actionCards;
  }

  function renderLegacy(snapshot) {
    if (!snapshot.legacy || !snapshot.legacy.unlocked) {
      dom.legacyView.innerHTML = '<article class="card"><h4>Legacy planning not unlocked yet</h4><p class="card-copy">Tier 12 turns the endgame into a final fight over memory, dynasty, and what kind of verdict Rahim leaves behind.</p></article>';
      return;
    }

    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">Endgame legacy</p>' +
        '<h4>' + escapeHtml(snapshot.legacyState.label) + '</h4>' +
        '<p class="card-copy">' + escapeHtml(snapshot.legacyState.copy) + '</p>' +
        '<div class="ministry-metrics">' +
          '<div class="ministry-stat"><span class="kicker">Legacy</span><strong>' + formatNumber(snapshot.state.legacyScore) + '</strong></div>' +
          '<div class="ministry-stat"><span class="kicker">Drift</span><strong>' + formatSigned(snapshot.state.legacyScorePerSecond) + '/sec</strong></div>' +
          '<div class="ministry-stat"><span class="kicker">Office</span><strong>' + escapeHtml(snapshot.legacy.currentOfficeName || 'No office yet') + '</strong></div>' +
          '<div class="ministry-stat"><span class="kicker">Dynasty+</span><strong>' + formatNumber(snapshot.legacy.newGamePlusRuns || 0) + '</strong></div>' +
        '</div>' +
        '<div class="tag-row">' +
          '<span class="tag">Dynasty renown ' + formatNumber(snapshot.legacy.dynastyRenown || 0) + '</span>' +
        '</div>' +
      '</article>';

    const endingCard = snapshot.legacy.endingResult
      ? '' +
        '<article class="card">' +
          '<p class="kicker">Ending sealed</p>' +
          '<h4>' + escapeHtml(snapshot.legacy.endingResult.name) + '</h4>' +
          '<p class="card-copy">' + escapeHtml(snapshot.legacy.endingResult.summary) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">Score ' + formatNumber(snapshot.legacy.endingResult.score) + '</span>' +
            '<button class="card-button" data-new-game-plus="1">Begin New Game+</button>' +
          '</div>' +
        '</article>'
      : snapshot.legacy.previewEnding
        ? '' +
          '<article class="card">' +
            '<p class="kicker">Current likely ending</p>' +
            '<h4>' + escapeHtml(snapshot.legacy.previewEnding.name) + '</h4>' +
            '<p class="card-copy">' + escapeHtml(snapshot.legacy.previewEnding.summary) + '</p>' +
            '<div class="tag-row">' +
              '<button class="card-button" data-finalize-legacy="1"' + (snapshot.legacy.canFinalize ? '' : ' disabled') + '>Seal legacy</button>' +
            '</div>' +
          '</article>'
        : '' +
          '<article class="card">' +
            '<p class="kicker">Legacy preview</p>' +
            '<h4>Top office not secured yet</h4>' +
            '<p class="card-copy">Win the Prime Minister power struggle before the ending can be locked in.</p>' +
          '</article>';

    const actionCards = snapshot.legacy.actions.map(function (action) {
      const costLabel = formatCostLabel(action.cost);
      let buttonLabel = costLabel ? 'Use ' + costLabel : 'Use';
      let disabled = '';
      if (!action.unlocked) {
        buttonLabel = 'Locked';
        disabled = ' disabled';
      } else if (!action.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Legacy move</p>' +
              '<h4>' + escapeHtml(action.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">Used ' + action.uses + 'x</span>' +
              '<button class="card-button" data-legacy-action="' + action.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(action.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">' + escapeHtml(action.effectSummary || 'Legacy move') + '</span>' +
            (action.unlocked ? '' : '<span class="tag">' + escapeHtml(action.unlockReason || 'Locked') + '</span>') +
          '</div>' +
        '</article>';
    }).join('');

    const history = snapshot.legacy.history && snapshot.legacy.history.length > 0
      ? '<article class="card"><p class="kicker">Previous endings</p>' + snapshot.legacy.history.map(function (entry) {
          return '<div class="tag-row"><span class="tag">' + escapeHtml(entry.name) + '</span><span class="tag">Score ' + formatNumber(entry.score) + '</span></div>';
        }).join('') + '</article>'
      : '';

    dom.legacyView.innerHTML = summary + endingCard + actionCards + history;
  }

  function render(snapshot) {
    renderPortrait(snapshot);
    renderAcc(snapshot);
    dom.tierLocation.textContent = snapshot.currentTier.location;
    dom.tierName.textContent = snapshot.currentTier.name;
    dom.tierSummary.textContent = snapshot.currentTier.summary;
    dom.primaryAction.textContent = snapshot.jailRemainingSeconds > 0 ? 'Locked up' : snapshot.currentTier.clickLabel;
    dom.primaryAction.disabled = snapshot.jailRemainingSeconds > 0;
    dom.clickFlavor.textContent = snapshot.state.currentFlavor || snapshot.currentTier.summary;
    dom.cashValue.textContent = formatCash(snapshot.state.cash);
    dom.cashRate.textContent = formatCash(snapshot.state.cashPerSecond);
    dom.blackMoneyValue.textContent = formatBlackMoney(snapshot.state.blackMoney);
    dom.launderingRateValue.textContent = formatCash(snapshot.state.launderingPerSecond);
    dom.influenceValue.textContent = formatNumber(snapshot.state.influence);
    dom.supportValue.textContent = formatNumber(snapshot.state.publicSupport);
    dom.fearValue.textContent = formatNumber(snapshot.state.fear);
    dom.connectionsValue.textContent = formatNumber(snapshot.state.connections);
    dom.tierChip.textContent = 'Tier ' + snapshot.currentTier.id;
    dom.heatFill.style.width = Math.min(snapshot.state.heat, 100) + '%';
    dom.heatLabel.textContent = snapshot.heatState.label;
    dom.heatCopy.textContent = snapshot.heatState.copy;
    dom.incomeWarning.textContent = snapshot.incomePauseSeconds > 0
      ? 'Income disrupted for ' + snapshot.incomePauseSeconds + 's.'
      : '';
    dom.incomeWarning.classList.toggle('hidden', snapshot.incomePauseSeconds <= 0);

    if (snapshot.state.banner && snapshot.state.banner.text) {
      dom.banner.textContent = snapshot.state.banner.text;
      dom.banner.classList.remove('hidden');
    } else {
      dom.banner.classList.add('hidden');
      dom.banner.textContent = '';
    }

    renderWhenChanged('goals', snapshot.goals, function () {
      renderGoals(snapshot);
    });
    renderWhenChanged('businesses', snapshot.businesses, function () {
      renderBusinesses(snapshot);
    });
    renderWhenChanged('laundry', {
      structures: snapshot.laundry,
      cleanRatio: snapshot.cleanRatio,
      launderingPerSecond: snapshot.state.launderingPerSecond,
      accPressure: snapshot.state.accPressure,
      laundryPauseSeconds: snapshot.laundryPauseSeconds,
      blackMoney: snapshot.state.blackMoney
    }, function () {
      renderLaundry(snapshot);
    });
    renderWhenChanged('upgrades', snapshot.upgrades, function () {
      renderUpgrades(snapshot);
    });
    renderWhenChanged('people', snapshot.people, function () {
      renderPeople(snapshot);
    });
    renderWhenChanged('roadmap', {
      tier: snapshot.state.tier,
      roadmap: snapshot.roadmap
    }, function () {
      renderRoadmap(snapshot);
    });
    renderWhenChanged('event', getEventRenderState(snapshot), function () {
      renderEvent(snapshot);
    });
    renderWhenChanged('log', snapshot.state.logs, function () {
      renderLog(snapshot);
    });
    renderTicker(snapshot);
    renderJail(snapshot);
  }

  function renderGoals(snapshot) {
    dom.goalList.innerHTML = snapshot.goals.map(function (goal) {
      const currentLabel = goal.displayCurrent || formatNumber(goal.current);
      const targetLabel = goal.displayTarget || formatNumber(goal.target);
      return '' +
        '<li>' +
          '<strong>' + escapeHtml(goal.label) + '</strong>' +
          '<div class="goal-meta">' +
            '<span>' + escapeHtml(currentLabel) + ' / ' + escapeHtml(targetLabel) + '</span>' +
            '<span>' + (goal.met ? 'Ready' : 'In progress') + '</span>' +
          '</div>' +
        '</li>';
    }).join('');
  }

  function renderBusinesses(snapshot) {
    dom.businessesView.innerHTML = snapshot.businesses.map(function (business) {
      const hasMedia = Boolean(business.visualAsset);
      const media = hasMedia
        ? '<div class="card-media"><img src="' + escapeHtml(business.visualAsset) + '" alt="' + escapeHtml(business.name) + '"></div>'
        : '';
      const countLabel = business.count > 0 ? 'Bought ' + business.count + 'x' : (business.unlocked ? 'Not bought yet' : 'Locked');
      let buttonLabel = business.count > 0 ? 'Buy #' + (business.count + 1) + ' for ' + formatCostLabel(business.cost) : 'Buy ' + formatCostLabel(business.cost);
      if (!business.unlocked) {
        buttonLabel = 'Locked';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-head' + (hasMedia ? ' has-media' : '') + '">' +
            media +
            '<div class="card-body">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Passive business</p>' +
                  '<h4>' + escapeHtml(business.name) + '</h4>' +
                '</div>' +
                '<div class="card-actions">' +
                  '<span class="count-badge">' + escapeHtml(countLabel) + '</span>' +
                  '<button class="card-button" data-buy-business="' + business.id + '"' + (business.affordable ? '' : ' disabled') + '>' + escapeHtml(buttonLabel) + '</button>' +
                '</div>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(business.description) + '</p>' +
              '<div class="tag-row"><span class="tag">Owned ' + business.count + '</span>' + buildRateTags(business) + (business.unlocked ? '' : '<span class="tag">' + escapeHtml(business.unlockReason || 'Locked') + '</span>') + '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderLaundry(snapshot) {
    if (snapshot.laundry.length === 0) {
      dom.laundryView.innerHTML = '<article class="card"><h4>Laundry not unlocked yet</h4><p class="card-copy">Rahim does not need front businesses until the money starts arriving with awkward questions attached.</p></article>';
      return;
    }

    const cleanRatio = Math.round(snapshot.cleanRatio * 100);
    const dirtyRatio = 100 - cleanRatio;
    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">Money wash</p>' +
        '<h4>Clean ratio ' + cleanRatio + '%</h4>' +
        '<p class="card-copy">Front businesses convert black money into spendable cash. If dirty money piles up faster than it gets cleaned, ACC pressure rises fast.</p>' +
        '<div class="tag-row">' +
          '<span class="tag">Dirty ratio ' + dirtyRatio + '%</span>' +
          '<span class="tag">Cleaning ' + formatCash(snapshot.state.launderingPerSecond) + '/sec</span>' +
          '<span class="tag">ACC ' + formatNumber(snapshot.state.accPressure) + '%</span>' +
          (snapshot.laundryPauseSeconds > 0 ? '<span class="tag">Laundry disrupted ' + snapshot.laundryPauseSeconds + 's</span>' : '') +
        '</div>' +
      '</article>';

    const cards = snapshot.laundry.map(function (structure) {
      const countLabel = structure.count > 0 ? 'Owned ' + structure.count : (structure.unlocked ? 'Not opened yet' : 'Locked');
      let buttonLabel = structure.count > 0 ? 'Expand #' + (structure.count + 1) + ' for ' + formatCostLabel(structure.cost) : 'Open ' + formatCostLabel(structure.cost);
      if (!structure.unlocked) {
        buttonLabel = 'Locked';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Front business</p>' +
              '<h4>' + escapeHtml(structure.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">' + escapeHtml(countLabel) + '</span>' +
              '<button class="card-button" data-buy-laundry="' + structure.id + '"' + (structure.affordable ? '' : ' disabled') + '>' + escapeHtml(buttonLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(structure.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">Clean ' + formatCash(structure.cleanPerSecond) + '/sec</span>' +
            (structure.supportPerSecond ? '<span class="tag">' + formatSigned(structure.supportPerSecond) + ' support/sec</span>' : '') +
            (structure.influencePerSecond ? '<span class="tag">' + formatSigned(structure.influencePerSecond) + ' inf/sec</span>' : '') +
            (structure.heatPerSecond ? '<span class="tag">Heat ' + formatSigned(structure.heatPerSecond) + '/sec</span>' : '') +
            (structure.unlocked ? '' : '<span class="tag">' + escapeHtml(structure.unlockReason || 'Locked') + '</span>') +
          '</div>' +
        '</article>';
    }).join('');

    dom.laundryView.innerHTML = summary + cards;
  }

  function renderUpgrades(snapshot) {
    dom.upgradesView.innerHTML = snapshot.upgrades.map(function (upgrade) {
      const costLabel = formatCostLabel(upgrade.cost);
      let buttonLabel = costLabel ? 'Buy ' + costLabel : 'Buy';
      let buttonClass = 'card-button';
      let disabled = '';

      if (upgrade.purchased) {
        buttonLabel = 'Purchased';
        buttonClass = 'card-button secondary';
        disabled = ' disabled';
      } else if (!upgrade.unlocked || !upgrade.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Tier ' + snapshot.currentTier.id + ' upgrade</p>' +
              '<h4>' + escapeHtml(upgrade.name) + '</h4>' +
            '</div>' +
            '<button class="' + buttonClass + '" data-buy-upgrade="' + upgrade.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(upgrade.description) + '</p>' +
          '<div class="tag-row"><span class="tag">' + escapeHtml(upgrade.unlocked ? 'Unlocked' : (upgrade.unlockReason || 'Needs more progress')) + '</span></div>' +
        '</article>';
    }).join('');
  }

  function renderPeople(snapshot) {
    dom.peopleView.innerHTML = snapshot.people.length === 0
      ? '<article class="card"><h4>Network not unlocked yet</h4><p class="card-copy">Rahim is still too small to keep salaried loyalists.</p></article>'
      : snapshot.people.map(function (person) {
          const costLabel = formatCostLabel(person.cost);
          let buttonLabel = costLabel ? 'Hire ' + costLabel : 'Hire';
          let buttonClass = 'card-button';
          let disabled = '';

          if (person.owned) {
            buttonLabel = 'In network';
            buttonClass = 'card-button secondary';
            disabled = ' disabled';
          } else if (!person.unlocked || !person.affordable) {
            disabled = ' disabled';
          }

          return '' +
            '<article class="card">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Network</p>' +
                  '<h4>' + escapeHtml(person.name) + '</h4>' +
                '</div>' +
                '<button class="' + buttonClass + '" data-buy-person="' + person.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(person.description) + '</p>' +
              '<div class="tag-row"><span class="tag">' + escapeHtml(person.effectSummary || 'Useful person') + '</span>' + (person.unlocked ? '' : '<span class="tag">' + escapeHtml(person.unlockReason || 'Locked') + '</span>') + '</div>' +
            '</article>';
        }).join('');
  }

  function buildRewardTags(rewards) {
    if (!rewards) {
      return '';
    }

    const tags = [];
    if (rewards.cashDelta) {
      tags.push('<span class="tag">+' + formatCash(rewards.cashDelta) + '</span>');
    }
    if (rewards.blackMoneyDelta) {
      tags.push('<span class="tag">+' + formatBlackMoney(rewards.blackMoneyDelta) + '</span>');
    }
    if (rewards.influenceDelta) {
      tags.push('<span class="tag">+' + formatNumber(rewards.influenceDelta) + ' inf</span>');
    }
    if (rewards.supportDelta) {
      tags.push('<span class="tag">+' + formatNumber(rewards.supportDelta) + ' support</span>');
    }
    if (rewards.connectionsDelta) {
      tags.push('<span class="tag">+' + formatNumber(rewards.connectionsDelta) + ' conn</span>');
    }
    if (rewards.coalitionStabilitySet !== undefined) {
      tags.push('<span class="tag">Coalition ' + formatNumber(rewards.coalitionStabilitySet) + '</span>');
    }
    if (rewards.bureaucraticControlSet !== undefined) {
      tags.push('<span class="tag">Control ' + formatNumber(rewards.bureaucraticControlSet) + '</span>');
    }
    if (rewards.legacyScoreSet !== undefined) {
      tags.push('<span class="tag">Legacy ' + formatNumber(rewards.legacyScoreSet) + '</span>');
    }
    return tags.join('');
  }

  function renderMedia(snapshot) {
    if (!snapshot.media || snapshot.media.length === 0) {
      dom.mediaView.innerHTML = '<article class="card"><h4>Media control not unlocked yet</h4><p class="card-copy">Tier 8 introduces district papers, cable panels, and emergency story-management moves.</p></article>';
      return;
    }

    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">District press climate</p>' +
        '<h4>' + escapeHtml(snapshot.mediaState.label) + '</h4>' +
        '<p class="card-copy">' + escapeHtml(snapshot.mediaState.copy) + '</p>' +
        '<div class="media-metrics">' +
          '<div class="media-stat"><span class="kicker">Pressure</span><strong>' + formatNumber(snapshot.state.mediaPressure) + '</strong></div>' +
          '<div class="media-stat"><span class="kicker">Drift</span><strong>' + formatSigned(snapshot.state.mediaPressurePerSecond) + '/sec</strong></div>' +
          '<div class="media-stat"><span class="kicker">Heat</span><strong>' + formatNumber(snapshot.state.heat) + '</strong></div>' +
          '<div class="media-stat"><span class="kicker">Connections</span><strong>' + formatNumber(snapshot.state.connections) + '</strong></div>' +
        '</div>' +
      '</article>';

    const cards = snapshot.media.map(function (action) {
      const costLabel = formatCostLabel(action.cost);
      let buttonLabel = costLabel ? 'Use ' + costLabel : 'Use';
      let disabled = '';
      if (!action.unlocked) {
        buttonLabel = 'Locked';
        disabled = ' disabled';
      } else if (!action.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Media move</p>' +
              '<h4>' + escapeHtml(action.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">Used ' + action.uses + 'x</span>' +
              '<button class="card-button" data-media-action="' + action.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(action.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">' + escapeHtml(action.effectSummary || 'Media pressure response') + '</span>' +
            (action.unlocked ? '' : '<span class="tag">' + escapeHtml(action.unlockReason || 'Locked') + '</span>') +
          '</div>' +
        '</article>';
    }).join('');

    dom.mediaView.innerHTML = summary + cards;
  }

  function renderImmunity(snapshot) {
    if (!snapshot.immunity || snapshot.immunity.length === 0) {
      dom.immunityView.innerHTML = '<article class="card"><h4>Elite immunity not unlocked yet</h4><p class="card-copy">Tier 9 introduces the expensive calls, favors, and procedural disappearances that keep a regional crisis from becoming a national one.</p></article>';
      return;
    }

    const summary = '' +
      '<article class="card">' +
        '<p class="kicker">Institutional climate</p>' +
        '<h4>' + escapeHtml(snapshot.institutionalState.label) + '</h4>' +
        '<p class="card-copy">' + escapeHtml(snapshot.institutionalState.copy) + '</p>' +
        '<div class="immunity-metrics">' +
          '<div class="immunity-stat"><span class="kicker">Pressure</span><strong>' + formatNumber(snapshot.state.institutionalPressure) + '</strong></div>' +
          '<div class="immunity-stat"><span class="kicker">Drift</span><strong>' + formatSigned(snapshot.state.institutionalPressurePerSecond) + '/sec</strong></div>' +
          '<div class="immunity-stat"><span class="kicker">Media</span><strong>' + formatNumber(snapshot.state.mediaPressure) + '</strong></div>' +
          '<div class="immunity-stat"><span class="kicker">Connections</span><strong>' + formatNumber(snapshot.state.connections) + '</strong></div>' +
        '</div>' +
      '</article>';

    const cards = snapshot.immunity.map(function (action) {
      const costLabel = formatCostLabel(action.cost);
      let buttonLabel = costLabel ? 'Use ' + costLabel : 'Use';
      let disabled = '';
      if (!action.unlocked) {
        buttonLabel = 'Locked';
        disabled = ' disabled';
      } else if (!action.affordable) {
        disabled = ' disabled';
      }

      return '' +
        '<article class="card">' +
          '<div class="card-top">' +
            '<div>' +
              '<p class="kicker">Immunity move</p>' +
              '<h4>' + escapeHtml(action.name) + '</h4>' +
            '</div>' +
            '<div class="card-actions">' +
              '<span class="count-badge">Used ' + action.uses + 'x</span>' +
              '<button class="card-button" data-immunity-action="' + action.id + '"' + disabled + '>' + escapeHtml(buttonLabel) + '</button>' +
            '</div>' +
          '</div>' +
          '<p class="card-copy">' + escapeHtml(action.description) + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">' + escapeHtml(action.effectSummary || 'Institutional pressure response') + '</span>' +
            (action.unlocked ? '' : '<span class="tag">' + escapeHtml(action.unlockReason || 'Locked') + '</span>') +
          '</div>' +
        '</article>';
    }).join('');

    dom.immunityView.innerHTML = summary + cards;
  }

  function renderOffice(snapshot) {
    const office = snapshot.office;
    if (!office || !office.unlocked) {
      dom.officeView.innerHTML = '<article class="card"><h4>Office politics not unlocked yet</h4><p class="card-copy">Rahim still operates outside the formal offices. Tier 7 turns elections into a live system.</p></article>';
      return;
    }

    let actionArea = '';
    if (office.status === 'campaigning') {
      actionArea = '' +
        '<article class="card">' +
          '<p class="kicker">Campaign live</p>' +
          '<h4>' + escapeHtml(office.officeName) + ' race</h4>' +
          '<p class="card-copy">Spend money and connections to move the booths. Quick canvassing clicks keep momentum alive while the rival machine keeps climbing.</p>' +
          '<div class="office-metrics">' +
            '<div class="office-stat"><span class="kicker">Rahim</span><strong>' + formatNumber(office.support) + '%</strong></div>' +
            '<div class="office-stat"><span class="kicker">Rival</span><strong>' + formatNumber(office.rivalSupport) + '%</strong></div>' +
            '<div class="office-stat"><span class="kicker">Momentum</span><strong>' + formatNumber(office.momentum) + '</strong></div>' +
            '<div class="office-stat"><span class="kicker">Clock</span><strong>' + office.secondsRemaining + 's</strong></div>' +
          '</div>' +
          '<div class="support-meter-block">' +
            '<div class="support-meter-row"><span>Rahim</span><span>' + formatNumber(office.support) + '%</span></div>' +
            '<div class="support-meter-shell"><div class="support-meter-fill you" style="width:' + Math.min(office.support, 100) + '%"></div></div>' +
            '<div class="support-meter-row"><span>' + escapeHtml(office.rivalName) + '</span><span>' + formatNumber(office.rivalSupport) + '%</span></div>' +
            '<div class="support-meter-shell"><div class="support-meter-fill rival" style="width:' + Math.min(office.rivalSupport, 100) + '%"></div></div>' +
          '</div>' +
          '<button class="campaign-click-button" data-campaign-click="1">Canvass alleyways</button>' +
        '</article>' +
        office.actions.map(function (action) {
          const label = formatCostLabel(action.cost);
          return '' +
            '<article class="card">' +
              '<div class="card-top">' +
                '<div>' +
                  '<p class="kicker">Campaign move</p>' +
                  '<h4>' + escapeHtml(action.label) + '</h4>' +
                '</div>' +
                '<button class="card-button" data-election-action="' + action.id + '"' + (action.affordable ? '' : ' disabled') + '>' + escapeHtml(label ? label : 'Use') + '</button>' +
              '</div>' +
              '<p class="card-copy">' + escapeHtml(action.description) + '</p>' +
            '</article>';
        }).join('');
    } else {
      const readyLabel = office.status === 'cooldown'
        ? 'Retry in ' + office.cooldownSeconds + 's'
        : (office.promotable ? 'Launch ' + office.officeName + ' campaign' : (office.officeHeld ? 'Office secured' : 'Start campaign'));
      const currentOffice = office.currentOfficeName || 'No office yet';
      const nextOffice = office.promotable ? office.officeName : currentOffice;
      actionArea = '' +
        '<article class="card">' +
          '<p class="kicker">Office track</p>' +
          '<h4>' + escapeHtml(office.title || office.officeName) + '</h4>' +
          '<p class="card-copy">' + escapeHtml(office.description || office.summary || 'Rahim is preparing the next office move.') + '</p>' +
          '<div class="tag-row">' +
            '<span class="tag">Current office ' + escapeHtml(currentOffice) + '</span>' +
            '<span class="tag">Target ' + escapeHtml(nextOffice) + '</span>' +
            '<span class="tag">Wins ' + office.wins + '</span>' +
            '<span class="tag">Losses ' + office.losses + '</span>' +
            '<span class="tag">Status ' + escapeHtml(office.officeHeld ? 'Office held' : (office.lastResult || 'Not won yet')) + '</span>' +
            buildRewardTags(office.rewards) +
          '</div>' +
          '<button class="campaign-click-button" data-start-election="1"' + (office.canStart ? '' : ' disabled') + '>' + escapeHtml(readyLabel) + '</button>' +
        '</article>';
    }

    dom.officeView.innerHTML = actionArea;
  }

  function render(snapshot) {
    renderPortrait(snapshot);
    renderAcc(snapshot);
    renderMediaStatus(snapshot);
    renderInstitutionalStatus(snapshot);
    renderCoalitionStatus(snapshot);
    renderMinistryStatus(snapshot);
    renderLegacyStatus(snapshot);
    dom.tierLocation.textContent = snapshot.currentTier.location;
    dom.tierName.textContent = snapshot.currentTier.name;
    dom.tierSummary.textContent = snapshot.currentTier.summary;
    dom.primaryAction.textContent = snapshot.jailRemainingSeconds > 0 ? 'Locked up' : snapshot.currentTier.clickLabel;
    dom.primaryAction.disabled = snapshot.jailRemainingSeconds > 0;
    dom.clickFlavor.textContent = snapshot.state.currentFlavor || snapshot.currentTier.summary;
    dom.cashValue.textContent = formatCash(snapshot.state.cash);
    dom.cashRate.textContent = formatCash(snapshot.state.cashPerSecond);
    dom.blackMoneyValue.textContent = formatBlackMoney(snapshot.state.blackMoney);
    dom.launderingRateValue.textContent = formatCash(snapshot.state.launderingPerSecond);
    dom.influenceValue.textContent = formatNumber(snapshot.state.influence);
    dom.supportValue.textContent = formatNumber(snapshot.state.publicSupport);
    dom.fearValue.textContent = formatNumber(snapshot.state.fear);
    dom.connectionsValue.textContent = formatNumber(snapshot.state.connections);
    dom.tierChip.textContent = 'Tier ' + snapshot.currentTier.id;
    dom.heatFill.style.width = Math.min(snapshot.state.heat, 100) + '%';
    dom.heatLabel.textContent = snapshot.heatState.label;
    dom.heatCopy.textContent = snapshot.heatState.copy;
    dom.incomeWarning.textContent = snapshot.incomePauseSeconds > 0 ? 'Income disrupted for ' + snapshot.incomePauseSeconds + 's.' : '';
    dom.incomeWarning.classList.toggle('hidden', snapshot.incomePauseSeconds <= 0);

    if (snapshot.state.banner && snapshot.state.banner.text) {
      dom.banner.textContent = snapshot.state.banner.text;
      dom.banner.classList.remove('hidden');
    } else {
      dom.banner.classList.add('hidden');
      dom.banner.textContent = '';
    }

    renderWhenChanged('goals', snapshot.goals, function () { renderGoals(snapshot); });
    renderWhenChanged('businesses', snapshot.businesses, function () { renderBusinesses(snapshot); });
    renderWhenChanged('laundry', { structures: snapshot.laundry, cleanRatio: snapshot.cleanRatio, launderingPerSecond: snapshot.state.launderingPerSecond, accPressure: snapshot.state.accPressure, laundryPauseSeconds: snapshot.laundryPauseSeconds, blackMoney: snapshot.state.blackMoney }, function () { renderLaundry(snapshot); });
    renderWhenChanged('office', snapshot.office, function () { renderOffice(snapshot); });
    renderWhenChanged('coalition', { coalition: snapshot.coalition, state: snapshot.coalitionState, stability: snapshot.state.coalitionStability, drift: snapshot.state.coalitionStabilityPerSecond }, function () { renderCoalition(snapshot); });
    renderWhenChanged('ministry', { ministry: snapshot.ministry, state: snapshot.ministryState, control: snapshot.state.bureaucraticControl, drift: snapshot.state.bureaucraticControlPerSecond }, function () { renderMinistry(snapshot); });
    renderWhenChanged('legacy', { legacy: snapshot.legacy, state: snapshot.legacyState, score: snapshot.state.legacyScore, drift: snapshot.state.legacyScorePerSecond }, function () { renderLegacy(snapshot); });
    renderWhenChanged('media', { actions: snapshot.media, pressure: snapshot.state.mediaPressure, drift: snapshot.state.mediaPressurePerSecond, label: snapshot.mediaState.label }, function () { renderMedia(snapshot); });
    renderWhenChanged('immunity', { actions: snapshot.immunity, pressure: snapshot.state.institutionalPressure, drift: snapshot.state.institutionalPressurePerSecond, label: snapshot.institutionalState.label }, function () { renderImmunity(snapshot); });
    renderWhenChanged('upgrades', snapshot.upgrades, function () { renderUpgrades(snapshot); });
    renderWhenChanged('people', snapshot.people, function () { renderPeople(snapshot); });
    renderWhenChanged('roadmap', { tier: snapshot.state.tier, roadmap: snapshot.roadmap }, function () { renderRoadmap(snapshot); });
    renderWhenChanged('event', getEventRenderState(snapshot), function () { renderEvent(snapshot); });
    renderWhenChanged('log', snapshot.state.logs, function () { renderLog(snapshot); });
    renderTicker(snapshot);
    renderJail(snapshot);
  }

  function init(gameInstance) {
    game = gameInstance;
    cacheDom();
    bindEvents();
    setActiveTab();
  }

  window.CorruptClickerUI = {
    init: init,
    render: render
  };
})();



