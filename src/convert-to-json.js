import fs from 'fs';
import recipies from './fakedata.js';

const FILE_NAME = 'recipies.json';

fs.writeFileSync(FILE_NAME,
     JSON.stringify(recipies, null, 2), 
     'utf-8');
     
console.log(`Wrote ${recipies.length} recipies to ${FILE_NAME}`);