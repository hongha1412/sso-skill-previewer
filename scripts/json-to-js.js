/**
 * SSO Game Data Converter
 * Converts JSON game data files to JS module files that can be loaded via script tags
 * 
 * Usage: node scripts/json-to-js.js <lang>
 * Example: node scripts/json-to-js.js vi
 * 
 * This creates a JS file that registers data to window.GAME_DATA['lang']
 */

const fs = require('fs');
const path = require('path');

const lang = process.argv[2];

if (!lang) {
    console.log('Usage: node scripts/json-to-js.js <lang>');
    console.log('Example: node scripts/json-to-js.js vi');
    process.exit(1);
}

const jsonPath = path.join(__dirname, '..', 'data', `game-data-${lang}.json`);
const jsPath = path.join(__dirname, '..', 'data', `game-data-${lang}.js`);

if (!fs.existsSync(jsonPath)) {
    console.error(`Error: ${jsonPath} not found`);
    process.exit(1);
}

try {
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(jsonData);

    const jsContent = `/**
 * SSO Game Data - ${lang.toUpperCase()}
 * Auto-generated from ${path.basename(jsonPath)}
 * Generated: ${new Date().toISOString()}
 */

window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA['${lang}'] = ${JSON.stringify(data, null, 2)};

console.log('Game data (${lang}) loaded via script tag');
`;

    fs.writeFileSync(jsPath, jsContent, 'utf8');
    console.log(`Successfully created: ${jsPath}`);
    console.log(`File size: ${(jsContent.length / 1024).toFixed(2)} KB`);

} catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
}
