import {administrationUnlocked} from './gem-mission-core.mjs?v=17';
if(!administrationUnlocked())location.replace('index.html?v=20&mission=gemas');
else import('./pt102.mjs?v=20');

