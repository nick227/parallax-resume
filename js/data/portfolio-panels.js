import { rightPanelHtml } from './right-panels/index.js';

const R = { name: 'revealRight', duration: 780 };

export const portfolioPanels = {
    about: {
        menuLabel: 'About',
        menuFontColor: '#000000',
        backdropStyle: '#ffffff',
        backdropImageOpacity: 0.14,
        leftAnimation: { name: 'slideUpFade', duration: 700 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>About Nick</span><strong>00</strong></div>`,
        rightPanel: rightPanelHtml.about
    },

    system: {
        menuLabel: 'System Design',
        menuFontColor: '#000000',
        backdropStyle: '#e8f0f8',
        leftAnimation: { name: 'slideUpFade', duration: 700 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>System architecture</span><strong>01</strong></div>`,
        rightPanel: rightPanelHtml.system
    },

    ai: {
        menuLabel: 'AI Automation',
        menuFontColor: '#000000',
        backdropStyle: '#f0ecfc',
        leftAnimation: { name: 'floatIn', duration: 800 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>AI platforms</span><strong>02</strong></div>`,
        rightPanel: rightPanelHtml.ai
    },

    forms: {
        menuLabel: 'Front-end',
        menuFontColor: '#000000',
        backdropStyle: '#f7f3eb',
        leftAnimation: { name: 'rotateSoft', duration: 900 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Front-end systems</span><strong>04</strong></div>`,
        rightPanel: rightPanelHtml.forms
    },

    personal: {
        menuLabel: 'Projects',
        menuFontColor: '#000000',
        backdropStyle: '#f4f0fb',
        backdropImage: 'https://picsum.photos/id/1/1920/1080',
        backdropImageOpacity: 0.18,
        backdropSize: '120% auto',
        backdropPosition: 'center 30%',
        leftAnimation: { name: 'driftUp', duration: 1000 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Repository work</span><strong>06</strong></div>`,
        rightPanel: rightPanelHtml.personal
    },

    employment: {
        menuLabel: 'Experience',
        menuFontColor: '#000000',
        backdropStyle: '#f0eeeb',
        leftAnimation: { name: 'timelineSweep', duration: 850 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Work history</span><strong>07</strong></div>`,
        rightPanel: rightPanelHtml.employment
    },

    databases: {
        menuLabel: 'Data Design',
        menuFontColor: '#ffffff',
        backdropStyle: '#0a1e12',
        leftAnimation: { name: 'gridPulse', duration: 900 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Persistence layers</span><strong>08</strong></div>`,
        rightPanel: rightPanelHtml.databases
    },

    project: {
        menuLabel: 'Projects',
        menuFontColor: '#ffffff',
        backdropStyle: '#1a1207',
        leftAnimation: { name: 'boardShuffle', duration: 800 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Planning boards</span><strong>09</strong></div>`,
        rightPanel: rightPanelHtml.project
    },

    leadership: {
        menuLabel: 'Leadership',
        menuFontColor: '#ffffff',
        backdropStyle: '#0b1524',
        leftAnimation: { name: 'orbitIn', duration: 950 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Team leadership</span><strong>03</strong></div>`,
        rightPanel: rightPanelHtml.leadership
    },

    engineering: {
        menuLabel: 'Engineering',
        menuFontColor: '#ffffff',
        backdropStyle: '#101318',
        leftAnimation: { name: 'principleLock', duration: 850 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Build principles</span><strong>10</strong></div>`,
        rightPanel: rightPanelHtml.engineering
    },

    creativity: {
        menuLabel: 'Design',
        menuFontColor: '#ffffff',
        backdropStyle: '#1b0c1d',
        backdropImage: 'https://picsum.photos/id/76/1920/1080',
        backdropImageOpacity: 0.35,
        leftAnimation: { name: 'sparkDrift', duration: 1000 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Design methods</span><strong>11</strong></div>`,
        rightPanel: rightPanelHtml.creativity
    },

    tech: {
        menuLabel: 'Tech Stack',
        menuFontColor: '#ffffff',
        backdropStyle: '#081220',
        leftAnimation: { name: 'terminalGlow', duration: 900 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Technology stack</span><strong>05</strong></div>`,
        rightPanel: rightPanelHtml.tech
    },

    art: {
        menuLabel: 'Art',
        menuFontColor: '#ffffff',
        backdropStyle: '#1a1620',
        backdropImage: 'https://picsum.photos/id/14/1920/1080',
        backdropImageOpacity: 0.55,
        leftAnimation: { name: 'gallerySnap', duration: 800 },
        rightAnimation: R,
        leftPanel: `<div class="index"><span>Visual archive</span><strong>12</strong></div>`,
        rightPanel: rightPanelHtml.art
    }
};

/** Menu order and inclusion: only keys listed here are rendered, in this order. */
export const portfolioPanelKeys = [
    'about',
    'system',
    'ai',
    'leadership',
    'forms',
    'tech',
    'personal',
    'employment',
    'engineering',
    'creativity',
    'art'
];
