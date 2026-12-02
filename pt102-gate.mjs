import {administrationUnlocked} from './gem-mission-core.mjs?v=15';
if(!administrationUnlocked())location.replace('index.html?v=15&mission=gemas');
else import('./pt102.mjs?v=15');
