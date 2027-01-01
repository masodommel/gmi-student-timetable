import { elements } from './elements.js';
import { INSTALL_STEPS, type Platform } from './install-steps.js';

interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>;
}

function platform(): Platform {
  const agent = navigator.userAgent;
  // iPads identify as Macs, but Macs have no touch screen.
  if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return 'ios';
  return /Android/.test(agent) ? 'android' : 'desktop';
}

function runningAsApp(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

// A slow timer moves the pictures between a few fixed looks, so phones do no work in between.
// Without a phase they rest on the finished look: menu scrolled, button ringed.
const PHASES = 8;
const PHASE_TIME = 850;
let timer = 0;

function playPictures(): void {
  let phase = 0;
  const show = (): void => {
    if (!document.hidden) elements.installSteps.dataset.phase = String(phase++ % PHASES);
  };
  window.clearInterval(timer);
  show();
  timer = window.setInterval(show, PHASE_TIME);
  elements.installPause.textContent = 'Pause animation';
}

function stopPictures(): void {
  window.clearInterval(timer);
  timer = 0;
  delete elements.installSteps.dataset.phase;
  elements.installPause.textContent = 'Play animation';
}

let installPrompt: InstallPromptEvent | null = null;

export function initInstall(openSteps: () => void): void {
  elements.installButton.hidden = runningAsApp();
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event as InstallPromptEvent;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    elements.installButton.hidden = true;
  });
  elements.installPause.addEventListener('click', () => {
    if (timer) stopPictures();
    else playPictures();
  });
  elements.installDialog.addEventListener('close', stopPictures);
  elements.installButton.addEventListener('click', () => {
    if (installPrompt) {
      const prompt = installPrompt;
      installPrompt = null;
      elements.settingsDialog.close();
      void prompt.prompt();
      return;
    }
    const target = platform();
    // Desktop entries are alternatives for different browsers, not steps in order.
    elements.installSteps.classList.toggle('install-choices', target === 'desktop');
    elements.installSteps.innerHTML = INSTALL_STEPS[target]
      .map((step) => `<li><span>${step.text}</span>${step.pictures.join('')}</li>`)
      .join('');
    const still =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.querySelector('.reduce-motion') !== null;
    elements.installPause.hidden = still;
    openSteps();
    if (!still) playPictures();
  });
}
