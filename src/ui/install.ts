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
    openSteps();
  });
}
