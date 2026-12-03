import {administrationUnlocked} from './gem-mission-core.mjs?v=17';
if(!administrationUnlocked())location.replace('index.html?v=18&mission=gemas');
else import('./pt102.mjs?v=18');

