/**
 * Script to move the last 3 special classes to a new "Ma Giáo" region
 * Run: node scripts/move-special-classes.js
 */

const fs = require('fs');
const path = require('path');

// Read files
const gameDataPath = path.join(__dirname, '..', 'data', 'game-data.json');
const dataJsPath = path.join(__dirname, '..', 'js', 'data.js');

const gameData = JSON.parse(fs.readFileSync(gameDataPath, 'utf8'));

// Get the jung-won region
const jungWonRegion = gameData.regions[0];

// Extract last 3 classes (yenicheri, magi, asasin)
const specialClasses = jungWonRegion.classes.splice(-3);

console.log('Moving special classes:', specialClasses.map(c => `${c.id} (${c.name})`).join(', '));

// Create new Ma Giáo region
const maGyoRegion = {
    "id": "ma-gyo",
    "name": "Ma Giáo (마교)",
    "icon": "👹",
    "description": "Vùng đất ma giáo, nơi các thế lực tà ác ẩn náu",
    "color": "#dc2626",
    "gradient": "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #ef4444 100%)",
    "classes": specialClasses
};

// Add new region to regions array
gameData.regions.push(maGyoRegion);

console.log('Created new region:', maGyoRegion.name);
console.log('Jung Won now has', jungWonRegion.classes.length, 'classes');
console.log('Ma Gyo has', maGyoRegion.classes.length, 'classes');

// Write back game-data.json
fs.writeFileSync(gameDataPath, JSON.stringify(gameData, null, 2), 'utf8');
console.log('Updated:', gameDataPath);

// Write data.js
const dataJsContent = `/**
 * SSO Skill Previewer - Fallback Data
 * This data is used when game-data.json cannot be loaded
 * Auto-generated from HON Online official data
 */

const DATA = ${JSON.stringify(gameData, null, 2)};
`;

fs.writeFileSync(dataJsPath, dataJsContent, 'utf8');
console.log('Updated:', dataJsPath);

console.log('\nDone! The last 3 classes have been moved to Ma Giáo (마교) region.');
