export type Platform = 'ios' | 'android' | 'desktop';

export interface InstallStep {
  text: string;
  pictures: string[];
}

// Drawn like the real browser controls, in each system's own colours and the device's own font.
type Look = 'ios' | 'android' | 'desktop';
const HOST = 'gmi-student-timetable.pages.dev';
const draw = (look: Look, height: number, content: string): string =>
  `<svg class="install-picture look-${look}" viewBox="0 0 300 ${height}" aria-hidden="true" focusable="false">${content}</svg>`;
const box = (x: number, y: number, width: number, height: number, radius: number, className: string): string =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" class="${className}"/>`;
const text = (x: number, y: number, content: string, className = ''): string =>
  `<text x="${x}" y="${y}" class="${className}">${content}</text>`;
const icon = (x: number, y: number, path: string, className = 'ui-icon'): string =>
  `<path transform="translate(${x} ${y})" d="${path}" class="${className}"/>`;
const divider = (x: number, y: number, width: number): string => `<path d="M${x} ${y}h${width}" class="ui-divider"/>`;
const tap = (x: number, y: number, width: number, height: number, radius: number): string =>
  box(x, y, width, height, radius, 'ui-tap');
const app = (x: number, y: number, size: number): string =>
  `<image href="./icon-192.png" x="${x}" y="${y}" width="${size}" height="${size}" clip-path="inset(0 round ${size * 0.22}px)"/>` +
  box(x, y, size, size, size * 0.22, 'ui-outline');

// 20 by 20 icons.
const BACK = 'M12.5 4 6.5 10l6 6';
const FORWARD = 'M7.5 4l6 6-6 6';
const RELOAD = 'M15.5 7.5A6 6 0 1 0 16 11M16 4v4h-4';
const SHARE = 'M10 12.5V2M6.5 5.5 10 2l3.5 3.5M7 8H4.5v10h11V8H13';
const BOOK = 'M10 5.5C8 4 5.5 4 2.5 4v11.5c3 0 5.5 0 7.5 1.5 2-1.5 4.5-1.5 7.5-1.5V4C14.5 4 12 4 10 5.5ZM10 5.5V17';
const TABS = 'M3 7h10v10H3zM7 7V3h10v10h-4';
const PLUS =
  'M5.5 3h9A2.5 2.5 0 0 1 17 5.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 14.5v-9A2.5 2.5 0 0 1 5.5 3ZM10 6.5v7M6.5 10h7';
const FIND = 'M4 2.5h8l4 4v5M4 2.5v15h5M11 13a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15.5 15l2.5 2.5';
const PEN = 'M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM7.5 14l1-4L10 6.5 11.5 10l1 4';
const HOME = 'M3 9.5 10 3.5l7 6M5 8.5V17h3.5v-5h3v5H15V8.5';
const PHONE_ADD =
  'M15 12v4.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 16.5v-13A1.5 1.5 0 0 1 6.5 2H9M14 2v7M11 6.5l3 3 3-3';
const TRANSLATE = 'M2.5 5h9M7 3v2M10 5c-1 4-4 6.5-7 7.5M4.5 7.5c1 2 3 4 5 4.5M10.5 17.5l3.5-9 3.5 9M11.7 14.5h4.6';
const SCREEN = 'M2.5 4h15v10h-15zM7 17h6M10 14v3';
const INSTALL = 'M9 3.5H2.5V14h15v-3M7 17h6M14 2v6.5M11 6l3 3 3-3';
const STAR = 'm10 3 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.3l5-.7Z';

const dots = (x: number, y: number, vertical: boolean): string =>
  [-5, 0, 5]
    .map(
      (offset) =>
        `<circle cx="${x + (vertical ? 0 : offset)}" cy="${y + (vertical ? offset : 0)}" r="1.8" class="ui-dot"/>`,
    )
    .join('');
const caption = (content: string): string => text(150, 15, content, 'ui-small ui-dim ui-middle');

const safariBar = draw(
  'ios',
  70,
  box(14, 15, 40, 40, 20, 'ui-raised') +
    icon(24, 25, BACK) +
    box(62, 15, 176, 40, 20, 'ui-raised') +
    text(76, 39, 'gmi-student-timetable…', 'ui-small') +
    icon(212, 25, RELOAD) +
    box(246, 15, 40, 40, 20, 'ui-raised') +
    dots(266, 35, false) +
    tap(243, 12, 46, 46, 23),
);
const safariMenu = draw(
  'ios',
  92,
  box(50, 8, 200, 100, 18, 'ui-raised') +
    icon(64, 20, SHARE) +
    text(96, 35, 'Share') +
    divider(96, 50, 140) +
    icon(64, 61, BOOK) +
    text(96, 76, 'Add to Bookmarks') +
    tap(54, 12, 192, 36, 14),
);
const olderSafariBar = draw(
  'ios',
  74,
  caption('Older iPhones') +
    box(0, 24, 300, 60, 0, 'ui-raised') +
    icon(22, 38, BACK, 'ui-icon ui-blue') +
    icon(81, 38, FORWARD, 'ui-icon ui-blue') +
    icon(140, 38, SHARE, 'ui-icon ui-blue') +
    icon(199, 38, BOOK, 'ui-icon ui-blue') +
    icon(258, 38, TABS, 'ui-icon ui-blue') +
    tap(130, 29, 40, 38, 11),
);
const shareSheet = draw(
  'ios',
  136,
  box(14, -14, 272, 164, 14, 'ui-raised') +
    text(30, 28, 'Find on Page') +
    icon(252, 13, FIND) +
    divider(30, 46, 256) +
    text(30, 73, 'Add to Home Screen') +
    icon(252, 58, PLUS) +
    divider(30, 90, 256) +
    text(30, 118, 'Markup') +
    icon(252, 103, PEN) +
    tap(18, 48, 264, 40, 10),
);
const addSheet = draw(
  'ios',
  150,
  text(18, 28, 'Cancel', 'ui-blue') +
    text(150, 28, 'Add to Home Screen', 'ui-strong ui-middle') +
    text(276, 28, 'Add', 'ui-blue ui-strong ui-end') +
    box(14, 46, 272, 52, 12, 'ui-raised') +
    app(24, 54, 36) +
    text(72, 69, 'Timetable') +
    text(72, 86, HOST, 'ui-small ui-dim') +
    box(14, 106, 272, 36, 12, 'ui-raised') +
    text(28, 129, 'Open as Web App') +
    box(234, 113, 40, 22, 11, 'ui-switch') +
    '<circle cx="263" cy="124" r="9" fill="#fff"/>' +
    tap(240, 9, 48, 30, 10),
);

const chromeBar = draw(
  'android',
  64,
  icon(14, 22, HOME) +
    box(46, 12, 168, 40, 20, 'ui-raised') +
    text(62, 36, 'gmi-student-timetable…', 'ui-small') +
    box(226, 23, 18, 18, 4, 'ui-icon') +
    text(235, 36, '1', 'ui-tiny ui-middle') +
    dots(272, 32, true) +
    tap(253, 11, 38, 42, 14),
);
const chromeMenu = draw(
  'android',
  140,
  box(28, -14, 244, 168, 14, 'ui-raised') +
    icon(44, 14, TRANSLATE) +
    text(80, 29, 'Translate…') +
    icon(44, 60, PHONE_ADD) +
    text(80, 75, 'Install and create shortcut') +
    icon(44, 106, SCREEN) +
    text(80, 121, 'Desktop site') +
    tap(33, 49, 234, 42, 10),
);
const chromeInstall = draw(
  'android',
  146,
  box(20, 10, 260, 126, 24, 'ui-raised') +
    text(40, 40, 'Install app', 'ui-strong') +
    app(40, 54, 36) +
    text(88, 69, 'Timetable') +
    text(88, 86, HOST, 'ui-small ui-dim') +
    text(168, 119, 'Cancel', 'ui-blue ui-strong ui-middle') +
    text(236, 119, 'Install', 'ui-blue ui-strong ui-middle') +
    tap(206, 101, 60, 28, 14),
);

const chromeAddress = draw(
  'desktop',
  64,
  box(0, 0, 300, 64, 0, 'ui-bar') +
    icon(10, 22, BACK) +
    icon(36, 22, RELOAD) +
    box(66, 14, 196, 36, 18, 'ui-raised') +
    text(80, 36, 'gmi-student-timeta…', 'ui-small') +
    icon(204, 22, INSTALL) +
    icon(232, 22, STAR) +
    dots(281, 32, true) +
    tap(199, 17, 30, 30, 8),
);
const safariFileMenu = draw(
  'desktop',
  104,
  box(0, 0, 300, 26, 0, 'ui-bar') +
    text(16, 18, 'Safari', 'ui-strong') +
    box(64, 3, 38, 20, 5, 'ui-selected') +
    text(83, 18, 'File', 'ui-middle') +
    text(114, 18, 'Edit') +
    text(150, 18, 'View') +
    box(64, 30, 170, 90, 9, 'ui-raised') +
    text(80, 50, 'Share') +
    text(80, 78, 'Add to Dock…') +
    tap(69, 60, 160, 28, 7),
);

export const INSTALL_STEPS: Record<Platform, InstallStep[]> = {
  ios: [
    { text: 'In Safari, tap ⋯ next to the address.', pictures: [safariBar] },
    { text: 'Tap Share. On older iPhones, it’s already in the bottom bar.', pictures: [safariMenu, olderSafariBar] },
    { text: 'Scroll down and tap “Add to Home Screen”.', pictures: [shareSheet] },
    { text: 'Tap “Add”. You may need to choose your class once more.', pictures: [addSheet] },
  ],
  android: [
    { text: 'In Chrome, tap ⋮ in the bottom bar. On some phones it’s at the top.', pictures: [chromeBar] },
    { text: 'Tap “Install and create shortcut” or “Add to Home screen”.', pictures: [chromeMenu] },
    { text: 'Tap “Install”, then open it from your home screen.', pictures: [chromeInstall] },
  ],
  desktop: [
    { text: 'In Chrome or Edge, select the install icon in the address bar.', pictures: [chromeAddress] },
    { text: 'In Safari on a Mac, choose File, then “Add to Dock”.', pictures: [safariFileMenu] },
  ],
};
