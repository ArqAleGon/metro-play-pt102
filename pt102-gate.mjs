import {administrationUnlocked} from './gem-mission-core.mjs?v=16';
if(!administrationUnlocked())location.replace('index.html?v=16&mission=gemas');
else import('./pt102.mjs?v=16');
