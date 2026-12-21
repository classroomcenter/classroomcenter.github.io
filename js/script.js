'use strict';
// Only static player functionality is used on this GitHub Pages website.
function setPlayerMaximized(active) {
  const player = document.getElementById('game-player');
  if (!player) return;
  player.classList.toggle('player-maximized', active);
  document.body.classList.toggle('player-open', active);
}
function open_fullscreen() {
  const player = document.getElementById('game-player');
  const game = document.getElementById('game-area');
  if (!player || !game) return;
  if (player.classList.contains('player-maximized')) {
    setPlayerMaximized(false);
    return;
  }
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) exit.call(document);
    return;
  }
  const request = game.requestFullscreen || game.webkitRequestFullscreen || game.msRequestFullscreen;
  if (!request) {
    setPlayerMaximized(true);
    return;
  }
  try {
    const pending = request.call(game);
    if (pending && typeof pending.catch === 'function') pending.catch(() => setPlayerMaximized(true));
  } catch (_) {
    setPlayerMaximized(true);
  }
}
document.addEventListener('DOMContentLoaded', () => {
  const close = document.getElementById('mobile-back-button');
  if (close) {
    close.setAttribute('role', 'button');
    close.setAttribute('tabindex', '0');
    close.setAttribute('aria-label', 'Exit fullscreen');
    close.addEventListener('click', () => setPlayerMaximized(false));
    close.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setPlayerMaximized(false);
      }
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setPlayerMaximized(false);
  });
});
