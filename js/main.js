document.addEventListener('DOMContentLoaded', function () {
  const game = window.CorruptClickerGame.create();
  const ui = window.CorruptClickerUI;

  ui.init(game);
  ui.render(game.getSnapshot());

  window.setInterval(function () {
    game.tick();
    ui.render(game.getSnapshot());
  }, game.tickRateMs);

  window.setInterval(function () {
    game.advanceTicker();
    ui.render(game.getSnapshot());
  }, 9000);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      game.saveGame();
    }
  });

  window.addEventListener('beforeunload', function () {
    game.saveGame();
  });
});
