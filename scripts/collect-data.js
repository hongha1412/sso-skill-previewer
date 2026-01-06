/**
 * Data Collection Script for HON (신선전 Online)
 * This script collects class, job, and skill data from https://hon.mgame.com/info/
 * 
 * Usage: Run this in the browser console on https://hon.mgame.com/info/?rtype=G
 */

const GameDataCollector = {
    // Base URL for API requests
    baseUrl: 'https://hon.mgame.com/info/',

    // Class mapping: tab ID -> class info
    classes: {
        // Trung Nguyên (중원)
        2: { id: 'musa', name: 'Võ Sĩ', nameKr: '무사', icon: '⚔️', faction: 'jung-won' },
        3: { id: 'jagaek', name: 'Thích Khách', nameKr: '자객', icon: '🗡️', faction: 'jung-won' },
        4: { id: 'dosa', name: 'Đạo Sĩ', nameKr: '도사', icon: '☯️', faction: 'jung-won' },
        5: { id: 'yeoksa', name: 'Lực Sĩ', nameKr: '역사', icon: '💪', faction: 'jung-won' },
        6: { id: 'sasu', name: 'Xạ Thủ', nameKr: '사수', icon: '🏹', faction: 'jung-won' },
        7: { id: 'gunsa', name: 'Quân Sư', nameKr: '군사', icon: '📜', faction: 'jung-won' },
        // Ma Giáo (마교)
        8: { id: 'yeniceri', name: 'Cấm Vệ Quân', nameKr: '예니체리', icon: '🛡️', faction: 'magyo' },
        9: { id: 'magi', name: 'Ma Kỵ', nameKr: '마기', icon: '🐎', faction: 'magyo' },
        10: { id: 'asasin', name: 'Thích Khách', nameKr: '아사신', icon: '🥷', faction: 'magyo' }
    },

    // Collected data
    collectedData: {
        regions: [],
        classes: {},
        skills: {}
    },

    // Fetch data from API
    async fetchJobData(tab, stab) {
        const formData = new FormData();
        formData.append('cmsType', 'general_job');
        formData.append('tab', tab);
        formData.append('stab', stab);

        try {
            const response = await fetch(this.baseUrl + 'general_job.mgame', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                console.error(`Failed to fetch tab=${tab}, stab=${stab}: ${response.status}`);
                return null;
            }

            const html = await response.text();
            return html;
        } catch (error) {
            console.error(`Error fetching tab=${tab}, stab=${stab}:`, error);
            return null;
        }
    },

    // Parse HTML response to extract skill data
    parseSkillData(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        const skills = [];
        const skillTables = doc.querySelectorAll('table.tableRow');

        skillTables.forEach(table => {
            const skill = {};

            // Extract skill information from table rows
            const rows = table.querySelectorAll('tr');
            rows.forEach(row => {
                const th = row.querySelector('th');
                const td = row.querySelector('td');

                if (!th || !td) return;

                const label = th.textContent.trim();
                const value = td.textContent.trim();

                // Map Korean labels to English keys
                switch (label) {
                    case '이름':
                        skill.name = value;
                        break;
                    case '공력':
                        skill.level = parseInt(value) || 0;
                        break;
                    case '무기종류':
                        skill.weapon = value;
                        break;
                    case '계열':
                        skill.type = value;
                        break;
                    case '내용':
                        skill.description = value;
                        break;
                }

                // Extract icon URL
                const photoCell = row.querySelector('td.photo');
                if (photoCell) {
                    const img = photoCell.querySelector('img');
                    if (img) {
                        skill.icon = img.src;

                        // Extract animation preview URL from onclick
                        const onclick = img.getAttribute('onclick');
                        if (onclick) {
                            const match = onclick.match(/imgLayerShow\('([^']+)'\)/);
                            if (match && match[1] && !match[1].includes('noimg.jpg')) {
                                skill.video = match[1];
                            }
                        }
                    }
                }
            });

            // Only add if we have at least a name
            if (skill.name) {
                // Generate ID from name
                skill.id = skill.name.toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[()]/g, '')
                    .replace(/[àáạảã]/g, 'a')
                    .replace(/[èéẹẻẽ]/g, 'e')
                    .replace(/[ìíịỉĩ]/g, 'i')
                    .replace(/[òóọỏõôồốộổỗ]/g, 'o')
                    .replace(/[ùúụủũưừứựửữ]/g, 'u')
                    .replace(/[ỳýỵỷỹ]/g, 'y')
                    .replace(/đ/g, 'd');

                skills.push(skill);
            }
        });

        return skills;
    },

    // Parse job name from tab content
    parseJobName(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Try to find job name in various locations
        const title = doc.querySelector('h3, h2, .title');
        if (title) {
            return title.textContent.trim();
        }

        // Try to find in the step menu
        const activeStep = doc.querySelector('ol.step li.on a');
        if (activeStep) {
            return activeStep.textContent.trim();
        }

        return null;
    },

    // Collect all data for a specific class
    async collectClassData(tab) {
        console.log(`\n=== Collecting data for tab ${tab} (${this.classes[tab].name}) ===`);

        const classData = {
            ...this.classes[tab],
            jobs: [],
            skills: {}
        };

        // Try stab values 1-10 (different advancement levels)
        for (let stab = 1; stab <= 10; stab++) {
            console.log(`  Fetching stab ${stab}...`);
            const html = await this.fetchJobData(tab, stab);

            if (!html) continue;

            // Parse skills
            const skills = this.parseSkillData(html);

            if (skills.length > 0) {
                const jobName = this.parseJobName(html) || `Job ${stab}`;
                console.log(`    Found ${skills.length} skills for ${jobName}`);

                classData.jobs.push({
                    level: stab,
                    name: jobName,
                    skillCount: skills.length
                });

                classData.skills[`stab-${stab}`] = skills;
            }

            // Add delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 300));
        }

        this.collectedData.classes[tab] = classData;
        return classData;
    },

    // Collect all game data
    async collectAllData() {
        console.log('Starting data collection...\n');

        // Collect data for all classes
        for (const tab of Object.keys(this.classes)) {
            await this.collectClassData(parseInt(tab));
        }

        console.log('\n=== Data collection complete! ===');
        console.log('Total classes:', Object.keys(this.collectedData.classes).length);

        return this.collectedData;
    },

    // Export collected data as JSON
    exportData() {
        const dataStr = JSON.stringify(this.collectedData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'hon-game-data.json';
        a.click();
        URL.revokeObjectURL(url);
        console.log('Data exported to hon-game-data.json');
    },

    // Log summary
    logSummary() {
        console.log('\n=== COLLECTION SUMMARY ===');

        Object.entries(this.collectedData.classes).forEach(([tab, data]) => {
            console.log(`\n${data.name} (${data.nameKr}):`);
            console.log(`  Jobs: ${data.jobs.length}`);

            let totalSkills = 0;
            Object.values(data.skills).forEach(skills => {
                totalSkills += skills.length;
            });
            console.log(`  Total Skills: ${totalSkills}`);

            // Show job details
            data.jobs.forEach(job => {
                console.log(`    - ${job.name}: ${job.skillCount} skills`);
            });
        });
    }
};

// Auto-run functions
async function runCollection() {
    const data = await GameDataCollector.collectAllData();
    GameDataCollector.logSummary();
    console.log('\nTo export the data, run: GameDataCollector.exportData()');
    return data;
}

// Instructions
console.log('HON Data Collector loaded!');
console.log('Run: runCollection() to start collecting all game data');
console.log('Or run: GameDataCollector.collectClassData(2) to collect data for a specific class');
