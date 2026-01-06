/**
 * Transform skill-data.json to project data structure
 * Generates both js/data.js and data/game-data.json
 */

const fs = require('fs');
const path = require('path');

// Read source data
const sourceData = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'skill-data.json'), 'utf8'));

// Class name mappings (Korean to Vietnamese and IDs)
const classMapping = {
    '무사': { id: 'musa', name: 'Võ Sĩ', icon: '⚔️', type: 'Võ sĩ' },
    '자객': { id: 'jagaek', name: 'Thích Khách', icon: '🗡️', type: 'Sát thủ' },
    '도사': { id: 'dosa', name: 'Đạo Sĩ', icon: '🔮', type: 'Pháp sư' },
    '역사': { id: 'yeoksa', name: 'Lực Sĩ', icon: '🪓', type: 'Chiến binh' },
    '사수': { id: 'sasu', name: 'Xạ Thủ', icon: '🏹', type: 'Cung thủ' },
    '군사': { id: 'gunsa', name: 'Quân Sĩ', icon: '🛡️', type: 'Chiến binh' },
    // Special classes
    '예니체리': { id: 'yenicheri', name: 'Dạ Xoa', icon: '⚔️', type: 'Đặc biệt' },
    '마기': { id: 'magi', name: 'Ma Kỵ', icon: '🐴', type: 'Đặc biệt' },
    '아사신': { id: 'asasin', name: 'Ám Sát', icon: '🗡️', type: 'Đặc biệt' }
};

// Job tier names based on index
const jobTierNames = [
    { name: '초보자', nameKr: '초보자', levelReq: 1 },
    { name: '숙련자', nameKr: '숙련자', levelReq: 10 },
    { name: '전문가', nameKr: '전문가', levelReq: 45 },
    { name: '달인', nameKr: '달인', levelReq: 45 },
    { name: '고수', nameKr: '고수', levelReq: 60 },
    { name: '절정고수', nameKr: '절정고수', levelReq: 60 },
    { name: '초절정', nameKr: '초절정', levelReq: 115 },
    { name: '무림고수', nameKr: '무림고수', levelReq: 115 },
    { name: '무림달인', nameKr: '무림달인', levelReq: 130 },
    { name: '무림천재', nameKr: '무림천재', levelReq: 130 }
];

// Base animation URL
const BASE_ANIMATION_URL = 'https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/';

// Extract clean description text
function extractDescription(htmlDesc) {
    if (!htmlDesc || !htmlDesc[0]) return '';
    // Strip HTML tags and limit length
    let text = htmlDesc[0].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    // Limit to 200 chars
    if (text.length > 200) {
        text = text.substring(0, 197) + '...';
    }
    return text;
}

// Transform a single skill
function transformSkill(skill) {
    // Handle animation URL - prepend base URL if not already full URL
    let animationUrl = skill.animation && skill.animation[0];
    if (animationUrl && !animationUrl.startsWith('http')) {
        animationUrl = BASE_ANIMATION_URL + animationUrl;
    }

    return {
        id: skill.name,
        name: skill.name,
        icon: skill.icon && skill.icon[0] ? skill.icon[0] : '',
        animation: animationUrl || '',
        description: skill.description || []
    };
}

// Transform source data to target format
function transformData() {
    const regions = [
        {
            id: 'jung-won',
            name: 'Trung Nguyên (중원)',
            icon: '🏯',
            description: 'Vùng đất trung tâm, nơi các võ phái chính quy tập trung',
            color: '#3b82f6',
            gradient: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)',
            classes: []
        }
    ];

    // Process each class
    sourceData.forEach(classData => {
        const className = classData.name && classData.name[0];
        if (!className || !classMapping[className]) {
            console.warn(`Unknown class: ${className}`);
            return;
        }

        const mapping = classMapping[className];

        const classObj = {
            id: mapping.id,
            name: mapping.name,
            nameKr: className,
            icon: mapping.icon,
            type: mapping.type,
            description: extractDescription(classData.description),
            image: classData.icon && classData.icon[0] ? classData.icon[0] : '',
            careerPath: {
                branching: true,
                nodes: []
            }
        };

        // Process jobs
        if (classData.jobs && Array.isArray(classData.jobs)) {
            classData.jobs.forEach((job, jobIndex) => {
                const tierInfo = jobTierNames[jobIndex] || {
                    name: `Tier ${jobIndex + 1}`,
                    nameKr: `Tier ${jobIndex + 1}`,
                    levelReq: 1
                };

                // Determine branch based on job position
                let branch = 'main';
                if (jobIndex >= 4 && jobIndex <= 5) {
                    branch = jobIndex === 4 ? 'light' : 'dark';
                } else if (jobIndex >= 6 && jobIndex <= 7) {
                    branch = jobIndex === 6 ? 'light' : 'dark';
                } else if (jobIndex >= 8 && jobIndex <= 9) {
                    branch = jobIndex === 8 ? 'light' : 'dark';
                }

                const jobObj = {
                    id: `${mapping.id}-${jobIndex + 1}`,
                    name: tierInfo.name,
                    nameKr: tierInfo.nameKr,
                    icon: mapping.icon,
                    levelReq: tierInfo.levelReq,
                    branch: branch,
                    description: `${job.skills ? job.skills.length : 0} skills`,
                    skills: []
                };

                // Process skills
                if (job.skills && Array.isArray(job.skills)) {
                    jobObj.skills = job.skills.map(transformSkill);
                }

                // Determine node level
                let nodeLevel;
                if (jobIndex < 4) {
                    nodeLevel = jobIndex;
                } else if (jobIndex < 6) {
                    nodeLevel = 4;
                } else if (jobIndex < 8) {
                    nodeLevel = 5;
                } else {
                    nodeLevel = 6;
                }

                // Find or create node
                let node = classObj.careerPath.nodes.find(n => n.level === nodeLevel);
                if (!node) {
                    node = { level: nodeLevel, jobs: [] };
                    classObj.careerPath.nodes.push(node);
                }
                node.jobs.push(jobObj);
            });

            // Sort nodes by level
            classObj.careerPath.nodes.sort((a, b) => a.level - b.level);
        }

        regions[0].classes.push(classObj);
    });

    return { regions };
}

// Generate output
const outputData = transformData();

// Write to game-data.json
const gameDataPath = path.join(__dirname, '..', 'data', 'game-data.json');
fs.writeFileSync(gameDataPath, JSON.stringify(outputData, null, 2), 'utf8');
console.log(`Written to ${gameDataPath}`);

// Write to data.js (with JS wrapper)
const dataJsPath = path.join(__dirname, '..', 'js', 'data.js');
const jsContent = `/**
 * SSO Skill Previewer - Fallback Data
 * This data is used when game-data.json cannot be loaded
 * Auto-generated from HON Online official data
 */

const DATA = ${JSON.stringify(outputData, null, 2)};
`;
fs.writeFileSync(dataJsPath, jsContent, 'utf8');
console.log(`Written to ${dataJsPath}`);

console.log('Transformation complete!');
console.log(`Total classes: ${outputData.regions[0].classes.length}`);
outputData.regions[0].classes.forEach(cls => {
    const totalSkills = cls.careerPath.nodes.reduce((sum, node) =>
        sum + node.jobs.reduce((s, j) => s + j.skills.length, 0), 0);
    console.log(`  ${cls.name} (${cls.nameKr}): ${cls.careerPath.nodes.length} nodes, ${totalSkills} skills`);
});
