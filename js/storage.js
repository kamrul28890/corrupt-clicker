(function () {
  const SAVE_KEY = 'corrupt_clicker_save_v1';

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function encodeSave(state) {
    return btoa(JSON.stringify(state));
  }

  function decodeSave(raw) {
    return JSON.parse(atob(raw));
  }

  function save(state) {
    localStorage.setItem(SAVE_KEY, encodeSave(state));
  }

  function load() {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return null;
    }

    try {
      return decodeSave(raw);
    } catch (error) {
      console.warn('Failed to decode save.', error);
      return null;
    }
  }

  function clear() {
    localStorage.removeItem(SAVE_KEY);
  }

  window.CorruptClickerStorage = {
    SAVE_KEY: SAVE_KEY,
    clone: clone,
    save: save,
    load: load,
    clear: clear
  };
})();
