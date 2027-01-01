import { elements } from './elements.js';

interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>;
}

const STEPS = {
  ios: [
    'Open this page in Safari.',
    'Tap the Share button, then “Add to Home Screen”.',
    'Tap “Add”. You may need to choose your class once more in the app.',
  ],
  android: [
    'Open this page in Chrome.',
    'Tap the ⋮ menu, then “Add to Home screen” or “Install app”.',
    'Confirm to add it to your phone.',
  ],
  desktop: [
    'In Chrome or Edge, select the install icon in the address bar.',
    'In Safari on a Mac, choose File, then “Add to Dock”.',
  ],
};

function platform(): keyof typeof STEPS {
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
    elements.installSteps.replaceChildren(
      ...STEPS[platform()].map((step) => {
        const item = document.createElement('li');
        item.textContent = step;
        return item;
      }),
    );
    openSteps();
  });
}
