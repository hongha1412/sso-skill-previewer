/**
 * Transform Scraped Data to SSO Skill Previewer Format
 * 
 * Reads skill-data.json from sso-revolution-dashboard and transforms it
 * into the format expected by the skill previewer application.
 * 
 * Usage: node scripts/transform-data.js
 */

const fs = require('fs');
const path = require('path');

// Class metadata mapping (Korean name to class info)
const CLASS_METADATA = {
    '무사': { id: 'musa', name: 'Võ Sĩ', icon: '⚔️', type: 'Võ sĩ', region: 'jung-won' },
    '자객': { id: 'jagaek', name: 'Thích Khách', icon: '🗡️', type: 'Thích khách', region: 'jung-won' },
    '도사': { id: 'dosa', name: 'Đạo Sĩ', icon: '☯️', type: 'Đạo sĩ', region: 'jung-won' },
    '역사': { id: 'yeoksa', name: 'Lực Sĩ', icon: '💪', type: 'Lực sĩ', region: 'jung-won' },
    '사수': { id: 'sasu', name: 'Xạ Thủ', icon: '🏹', type: 'Xạ thủ', region: 'jung-won' },
    '군사': { id: 'gunsa', name: 'Quân Sư', icon: '📜', type: 'Quân sư', region: 'jung-won' },
    // Ma Giáo classes (if available in scraped data)
    '예니체리': { id: 'yeniceri', name: 'Cấm Vệ Quân', icon: '🛡️', type: 'Cấm vệ quân', region: 'magyo' },
    '마기': { id: 'magi', name: 'Ma Kỵ', icon: '🐎', type: 'Ma kỵ', region: 'magyo' },
    '아사신': { id: 'asasin', name: 'Thích Khách', icon: '🥷', type: 'Thích khách', region: 'magyo' }
};

// Region definitions
const REGIONS = {
    'jung-won': {
        id: 'jung-won',
        name: 'Trung Nguyên (중원)',
        icon: '🏯',
        description: 'Vùng đất trung tâm, nơi các võ phái chính quy tập trung',
        color: '#3b82f6',
        gradient: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)'
    },
    'magyo': {
        id: 'magyo',
        name: 'Ma Giáo (마교)',
        icon: '👹',
        description: 'Thế lực hắc ám, các môn phái ma đạo',
        color: '#dc2626',
        gradient: 'linear-gradient(135deg, #991b1b 0%, #dc2626 50%, #ef4444 100%)'
    }
};

// Job branching structure (level requirements based on job index)
// Jobs 0-3: linear progression (levels 0-3)
// Jobs 4-5: branch at level 4
// Jobs 6-7: branch at level 5
// Jobs 8-9: branch at level 6
const JOB_LEVEL_CONFIG = [
    { level: 0, levelReq: 1, branch: 'main' },   // Job 0 - Basic skills
    { level: 1, levelReq: 10, branch: 'main' },  // Job 1 - First advancement
    { level: 2, levelReq: 45, branch: 'main' },  // Job 2 - Second advancement
    { level: 3, levelReq: 45, branch: 'main' },  // Job 3 - Third advancement
    { level: 4, levelReq: 60, branch: 'righteous' },  // Job 4 - Righteous path
    { level: 4, levelReq: 60, branch: 'evil' },       // Job 5 - Evil path
    { level: 5, levelReq: 115, branch: 'righteous' }, // Job 6 - Righteous path cont.
    { level: 5, levelReq: 115, branch: 'evil' },      // Job 7 - Evil path cont.
    { level: 6, levelReq: 130, branch: 'righteous' }, // Job 8 - Final righteous
    { level: 6, levelReq: 130, branch: 'evil' }       // Job 9 - Final evil
];

/**
 * Extract job name from job icon URL or generate from index
 */
function extractJobName(job, classNameKr, jobIndex) {
    // Try to extract meaningful name from icon URL
    // Format: img_xxx1_Y.gif where xxx is class name part
    const iconUrl = job.icon?.[0] || '';

    // Generic job names based on level
    const jobNames = {
        0: '초보자',      // Beginner
        1: '숙련자',      // Skilled
        2: '전문가',      // Expert
        3: '달인',        // Master
        4: '정파 고수',   // Righteous Expert
        5: '사파 고수',   // Evil Expert
        6: '정파 대가',   // Righteous Grandmaster
        7: '사파 대가',   // Evil Grandmaster
        8: '정파 종사',   // Righteous Legend
        9: '사파 종사'    // Evil Legend
    };

    return jobNames[jobIndex] || `전직 ${jobIndex + 1}`;
}

/**
 * Transform a single skill from source format to target format
 */
function transformSkill(skill) {
    const description = skill.description || [];

    // Extract data from description array
    let name = skill.name || '';
    let level = '1';
    let weapon = '공용';
    let type = 'active';
    let content = '';

    description.forEach(item => {
        if (item['이름']) name = item['이름'];
        if (item['공력']) level = item['공력'];
        if (item['무기종류']) weapon = item['무기종류'];
        if (item['계열']) {
            const typeStr = item['계열'];
            type = typeStr.includes('Passive') ? 'passive' : 'active';
        }
        if (item['내용']) content = item['내용'];
    });

    // Animation URL - convert from relative to absolute if needed
    let animation = skill.animation?.[0] || 'noimg.jpg';
    if (!animation.startsWith('http')) {
        animation = `https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/${animation}`;
    }

    return {
        id: name,
        name: name,
        icon: skill.icon?.[0] || '',
        animation: animation,
        description: description
    };
}

/**
 * Transform a class from source format to target format
 */
function transformClass(sourceClass) {
    const classNameKr = sourceClass.name?.[0] || '?';
    const metadata = CLASS_METADATA[classNameKr];

    if (!metadata) {
        console.warn(`Unknown class: ${classNameKr}`);
        return null;
    }

    // Extract class description text (remove HTML tags)
    let classDescription = sourceClass.description?.[0] || '';
    classDescription = classDescription.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

    // Build career path nodes from jobs
    const jobs = sourceClass.jobs || [];
    const nodesMap = new Map(); // level -> jobs array

    jobs.forEach((job, jobIndex) => {
        const config = JOB_LEVEL_CONFIG[jobIndex] || { level: jobIndex, levelReq: jobIndex * 10, branch: 'main' };

        if (!nodesMap.has(config.level)) {
            nodesMap.set(config.level, []);
        }

        const transformedJob = {
            id: `${metadata.id}-${jobIndex + 1}`,
            name: extractJobName(job, classNameKr, jobIndex),
            nameKr: extractJobName(job, classNameKr, jobIndex),
            icon: metadata.icon,
            levelReq: config.levelReq,
            branch: config.branch,
            description: `${jobs.length > 0 ? job.skills?.length || 0 : 0} skills`,
            skills: (job.skills || []).map(transformSkill)
        };

        nodesMap.get(config.level).push(transformedJob);
    });

    // Convert map to sorted array
    const nodes = [];
    const sortedLevels = [...nodesMap.keys()].sort((a, b) => a - b);
    sortedLevels.forEach(level => {
        nodes.push({
            level: level,
            jobs: nodesMap.get(level)
        });
    });

    return {
        id: metadata.id,
        name: metadata.name,
        nameKr: classNameKr,
        icon: metadata.icon,
        type: metadata.type,
        description: classDescription.substring(0, 200) + '...',
        image: sourceClass.icon?.[0] || null,
        careerPath: {
            branching: nodes.some(n => n.jobs.length > 1),
            nodes: nodes
        },
        region: metadata.region
    };
}

/**
 * Main transformation function
 */
function transformData() {
    // Read source data
    const sourcePath = path.join(__dirname, '../sso-revolution-dashboard/public/skill-data.json');

    if (!fs.existsSync(sourcePath)) {
        console.error(`Source file not found: ${sourcePath}`);
        process.exit(1);
    }

    console.log('Reading source data...');
    const sourceData = JSON.parse(fs.readFileSync(sourcePath, 'utf-8'));
    console.log(`Found ${sourceData.length} classes in source data`);

    // Transform each class
    const transformedClasses = sourceData
        .map(transformClass)
        .filter(cls => cls !== null);

    console.log(`Transformed ${transformedClasses.length} classes`);

    // Group classes by region
    const regionClasses = {
        'jung-won': [],
        'magyo': []
    };

    transformedClasses.forEach(cls => {
        const region = cls.region || 'jung-won';
        delete cls.region; // Remove region property from class
        regionClasses[region].push(cls);
    });

    // Build final data structure
    const outputData = {
        regions: Object.entries(REGIONS).map(([regionId, regionInfo]) => ({
            ...regionInfo,
            classes: regionClasses[regionId]
        })),
        app: {
            title: 'SSO Skill Previewer',
            version: '2.0',
            copyright: '© 2026'
        },
        ui: {
            skillTypes: {
                active: { label: 'Active', color: '#3b82f6' },
                passive: { label: 'Passive', color: '#10b981' },
                buff: { label: 'Buff', color: '#f59e0b' }
            }
        }
    };

    // Output paths
    const jsonOutputPath = path.join(__dirname, '../data/game-data.json');
    const jsOutputPath = path.join(__dirname, '../js/data.js');

    // Write JSON file
    console.log(`Writing ${jsonOutputPath}...`);
    fs.writeFileSync(jsonOutputPath, JSON.stringify(outputData, null, 2), 'utf-8');

    // Write JS file (as fallback)
    console.log(`Writing ${jsOutputPath}...`);
    const jsContent = `/**
 * SSO Skill Previewer - Fallback Data
 * This data is used when game-data.json cannot be loaded
 * Auto-generated from HON Online official data
 */

const DATA = ${JSON.stringify(outputData, null, 2)};
`;
    fs.writeFileSync(jsOutputPath, jsContent, 'utf-8');

    // Print summary
    console.log('\n=== Transformation Complete ===');
    outputData.regions.forEach(region => {
        console.log(`\n${region.name}: ${region.classes.length} classes`);
        region.classes.forEach(cls => {
            const totalSkills = cls.careerPath.nodes.reduce((sum, node) =>
                sum + node.jobs.reduce((jSum, job) => jSum + job.skills.length, 0), 0);
            console.log(`  - ${cls.name} (${cls.nameKr}): ${cls.careerPath.nodes.length} levels, ${totalSkills} skills`);
        });
    });
}

// Run transformation
transformData();
