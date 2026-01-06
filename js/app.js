/**
 * SSO Skill Previewer - Application Logic v4
 * Dynamic loading from JSON data file
 */

(function () {
    'use strict';

    // =============================================
    // STATE MANAGEMENT
    // =============================================
    const state = {
        data: null,
        selectedRegion: null,
        selectedClass: null,
        selectedJob: null,
        selectedSkill: null,
        selectedBranch: null,
        currentSkillIndex: 0,
        currentSkills: [],
        careerLayout: 'horizontal',
        sidebarOpen: false,
        currentLanguage: 'ko'
    };

    // =============================================
    // DOM ELEMENTS
    // =============================================
    const elements = {
        // Sections
        sectionRegion: document.getElementById('sectionRegion'),
        sectionClass: document.getElementById('sectionClass'),
        sectionCareer: document.getElementById('sectionCareer'),
        sectionSkills: document.getElementById('sectionSkills'),

        // Grids & Containers
        regionGrid: document.getElementById('regionGrid'),
        classGrid: document.getElementById('classGrid'),
        careerTreeContainer: document.getElementById('careerTreeContainer'),
        skillsTableBody: document.getElementById('skillsTableBody'),

        // Modal
        skillModal: document.getElementById('skillModal'),
        modalClose: document.getElementById('modalClose'),
        previewMedia: document.getElementById('previewMedia'),
        previewInfo: document.getElementById('previewInfo'),
        prevSkillBtn: document.getElementById('prevSkillBtn'),
        nextSkillBtn: document.getElementById('nextSkillBtn'),
        skillIndicator: document.getElementById('skillIndicator'),
        skillGridContainer: document.getElementById('skillGridContainer'),

        // Sidebar
        sidebar: document.getElementById('sidebar'),
        sidebarToggle: document.getElementById('sidebarToggle'),
        navRegionContent: document.getElementById('navRegionContent'),
        navClassContent: document.getElementById('navClassContent'),
        navJobContent: document.getElementById('navJobContent'),
        navClassValue: document.getElementById('navClassValue'),
        navJobValue: document.getElementById('navJobValue'),
        pathValue: document.getElementById('pathValue'),

        // Tooltip
        skillTooltip: document.getElementById('skillTooltip'),
        tooltipIcon: document.getElementById('tooltipIcon'),
        tooltipName: document.getElementById('tooltipName'),
        tooltipMeta: document.getElementById('tooltipMeta'),
        tooltipDesc: document.getElementById('tooltipDesc'),

        // UI Elements
        breadcrumb: document.getElementById('breadcrumb'),
        progressBar: document.getElementById('progressBar')
    };

    // =============================================
    // DATA LOADING
    // =============================================
    async function loadGameData(lang = null) {
        // Determine which language file to load
        const language = lang || state.currentLanguage || 'ko';

        // Method 0: Check for preview data from data-entry.html (one-time use)
        const previewData = localStorage.getItem('sso-preview-data');
        if (previewData) {
            try {
                state.data = JSON.parse(previewData);
                state.currentLanguage = language;
                localStorage.removeItem('sso-preview-data'); // Clear after use
                console.log(`Game data loaded from preview:`, state.data.app?.title || 'Preview');
                return true;
            } catch (e) {
                localStorage.removeItem('sso-preview-data');
            }
        }

        // Method 1: Try loading from GAME_DATA global (script tag - works with file://)
        if (typeof window.GAME_DATA !== 'undefined' && window.GAME_DATA[language]) {
            state.data = window.GAME_DATA[language];
            state.currentLanguage = language;
            console.log(`Game data (${language}) loaded from GAME_DATA global:`, state.data.app?.title || 'Unknown');
            return true;
        }

        // Method 2: Try fetch (works with http:// server)
        const files = [
            `data/game-data-${language}.json`,
            'data/game-data.json'
        ];

        for (const file of files) {
            try {
                const response = await fetch(file);
                if (response.ok) {
                    state.data = await response.json();
                    state.currentLanguage = language;
                    console.log(`Game data loaded from ${file}:`, state.data.app?.title || 'Unknown');
                    return true;
                }
            } catch (error) {
                console.log(`Could not load ${file}, trying next...`);
            }
        }

        // Fallback: try loading from inline DATA if available
        if (typeof DATA !== 'undefined') {
            state.data = {
                regions: DATA.regions,
                skills: DATA.skills,
                app: { title: 'SSO Skill Previewer', copyright: '© 2026' },
                ui: {
                    skillTypes: {
                        active: { label: 'Active' },
                        passive: { label: 'Passive' },
                        buff: { label: 'Buff' }
                    }
                }
            };
            console.log('Using fallback inline data');
            return true;
        }
        return false;
    }

    // =============================================
    // INITIALIZATION
    // =============================================
    async function init() {
        // Load saved language preference
        const savedLang = localStorage.getItem('sso-language') || 'ko';
        state.currentLanguage = savedLang;

        const loaded = await loadGameData(savedLang);
        if (!loaded) {
            console.error('Could not initialize app - no data available');
            return;
        }
        // Update page title from data
        if (state.data.app?.title) {
            document.title = state.data.app.title;
        }

        renderRegions();
        renderSidebarRegions();
        setupEventListeners();
        setupLanguageSelector();
        updateProgress(1);

        // Setup highlight listener for translation editor
        setupHighlightListener();
    }

    // =============================================
    // LANGUAGE SELECTOR
    // =============================================
    function setupLanguageSelector() {
        const languageBtn = document.getElementById('languageBtn');
        const languageSelector = document.getElementById('languageSelector');
        const languageDropdown = document.getElementById('languageDropdown');

        if (!languageBtn || !languageSelector) return;

        // Update display to current language
        updateLanguageDisplay(state.currentLanguage);

        // Toggle dropdown
        languageBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            languageSelector.classList.toggle('open');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            languageSelector.classList.remove('open');
        });

        // Language option click handlers
        if (languageDropdown) {
            languageDropdown.querySelectorAll('.language-option').forEach(option => {
                option.addEventListener('click', async () => {
                    const langCode = option.dataset.lang;
                    await changeLanguage(langCode);
                    languageSelector.classList.remove('open');
                });
            });
        }
    }

    function updateLanguageDisplay(langCode) {
        const langFlag = document.getElementById('langFlag');
        const langCodeEl = document.getElementById('langCode');
        const options = document.querySelectorAll('.language-option');

        // Find the selected option
        const selectedOption = document.querySelector(`.language-option[data-lang="${langCode}"]`);
        if (selectedOption && langFlag && langCodeEl) {
            langFlag.textContent = selectedOption.dataset.flag || '🌐';
            langCodeEl.textContent = langCode.toUpperCase();
        }

        // Update active state
        options.forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === langCode);
        });
    }

    async function changeLanguage(langCode) {
        if (langCode === state.currentLanguage) return;

        // Save preference
        localStorage.setItem('sso-language', langCode);

        // Load new data
        const loaded = await loadGameData(langCode);
        if (!loaded) {
            console.error(`Could not load data for language: ${langCode}`);
            return;
        }

        // Update display
        updateLanguageDisplay(langCode);

        // Re-render everything with new data
        refreshContent();
    }

    function refreshContent() {
        // Reset selections
        state.selectedRegion = null;
        state.selectedClass = null;
        state.selectedJob = null;

        // Re-render all content
        renderRegions();
        renderSidebarRegions();

        // Hide other sections
        elements.classSection.classList.add('hidden');
        elements.careerSection.classList.add('hidden');
        elements.skillSection.classList.add('hidden');

        // Reset progress
        updateProgress(1);
        updateCurrentPath();
    }

    // =============================================
    // TRANSLATION EDITOR HIGHLIGHT SUPPORT
    // =============================================
    let currentHighlight = null;

    function setupHighlightListener() {
        // Check initial hash
        handleHashHighlight();

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashHighlight);

        // Listen for postMessage from parent (translation editor)
        window.addEventListener('message', (e) => {
            if (e.data && e.data.type === 'highlight') {
                highlightComponent(e.data.itemType, e.data.itemKey, e.data.meta);
            }
        });
    }

    function handleHashHighlight() {
        const hash = window.location.hash;
        if (!hash.startsWith('#highlight=')) return;

        const params = hash.replace('#highlight=', '').split(':');
        if (params.length >= 2) {
            const type = params[0];
            const key = decodeURIComponent(params[1]);
            const meta = params.length > 2 ? JSON.parse(decodeURIComponent(params[2])) : {};
            highlightComponent(type, key, meta);
        }
    }

    function highlightComponent(type, key, meta = {}) {
        // Remove previous highlight
        removeHighlight();

        let targetElement = null;

        switch (type) {
            case 'region':
                // Navigate to region section and highlight
                scrollToSection('sectionRegion');
                setTimeout(() => {
                    targetElement = document.querySelector(`.region-card[data-region-id="${meta.regionId}"]`);
                    if (targetElement) applyHighlight(targetElement);
                }, 300);
                break;

            case 'class':
                // First select region, then highlight class
                if (meta.regionId) {
                    selectRegion(meta.regionId);
                    setTimeout(() => {
                        scrollToSection('sectionClass');
                        setTimeout(() => {
                            targetElement = document.querySelector(`.class-card[data-class-id="${meta.classId}"]`);
                            if (targetElement) applyHighlight(targetElement);
                        }, 200);
                    }, 300);
                }
                break;

            case 'job':
                // Navigate to region > class > career tree
                if (meta.regionId && meta.classId) {
                    selectRegion(meta.regionId);
                    setTimeout(() => {
                        selectClass(meta.classId);
                        setTimeout(() => {
                            scrollToSection('sectionCareer');
                            setTimeout(() => {
                                targetElement = document.querySelector(`.career-node[data-job-id="${meta.jobId}"]`);
                                if (targetElement) applyHighlight(targetElement);
                            }, 200);
                        }, 300);
                    }, 300);
                }
                break;

            case 'skill':
                // Navigate to region > class > job > skills
                if (meta.regionId && meta.classId && meta.jobId) {
                    selectRegion(meta.regionId);
                    setTimeout(() => {
                        selectClass(meta.classId);
                        setTimeout(() => {
                            selectJob(meta.jobId, 0, 'main');
                            setTimeout(() => {
                                scrollToSection('sectionSkills');
                                setTimeout(() => {
                                    // Find skill row by name
                                    const rows = document.querySelectorAll('#skillsTableBody tr');
                                    rows.forEach(row => {
                                        const nameCell = row.querySelector('td:nth-child(2)');
                                        if (nameCell && (nameCell.textContent.includes(key) ||
                                            nameCell.textContent === key)) {
                                            applyHighlight(row);
                                            row.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        }
                                    });
                                }, 300);
                            }, 300);
                        }, 300);
                    }, 300);
                }
                break;
        }
    }

    function applyHighlight(element) {
        removeHighlight();
        element.classList.add('translation-highlight');
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        currentHighlight = element;

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (currentHighlight === element) {
                removeHighlight();
            }
        }, 5000);
    }

    function removeHighlight() {
        if (currentHighlight) {
            currentHighlight.classList.remove('translation-highlight');
            currentHighlight = null;
        }
        // Also remove any others
        document.querySelectorAll('.translation-highlight').forEach(el => {
            el.classList.remove('translation-highlight');
        });
    }

    // Expose for external access
    window.highlightComponent = highlightComponent;

    function setupEventListeners() {
        // Sidebar toggle
        elements.sidebarToggle.addEventListener('click', toggleSidebar);

        // Sidebar section toggles
        document.querySelectorAll('.nav-section-header').forEach(header => {
            header.addEventListener('click', () => {
                const section = header.dataset.toggle;
                toggleNavSection(section);
            });
        });

        // Modal close
        elements.modalClose.addEventListener('click', closeModal);
        elements.skillModal.addEventListener('click', (e) => {
            if (e.target === elements.skillModal) closeModal();
        });

        // Modal navigation
        elements.prevSkillBtn.addEventListener('click', showPrevSkill);
        elements.nextSkillBtn.addEventListener('click', showNextSkill);

        // Keyboard shortcuts
        document.addEventListener('keydown', handleKeyboard);

        // Career layout toggle
        document.querySelectorAll('.layout-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const layout = btn.dataset.layout;
                setCareerLayout(layout);
            });
        });

        // Hide tooltip on scroll
        document.addEventListener('scroll', hideTooltip, true);

        // Smart section scroll navigation
        setupSmartScroll();
    }

    // =============================================
    // SMART SCROLL NAVIGATION
    // =============================================
    let scrollAccumulator = 0;
    let lastScrollTime = 0;
    let isNavigating = false;
    const SCROLL_THRESHOLD = 30; // Reduced threshold for more immediate response
    const SCROLL_COOLDOWN = 800;  // Cooldown in ms after navigation

    function setupSmartScroll() {
        window.addEventListener('wheel', handleSmartScroll, { passive: false });
    }

    function handleSmartScroll(e) {
        // Skip if modal is open
        if (elements.skillModal.classList.contains('active')) return;

        // Skip if scrolling within sidebar or toggle
        if (e.target.closest('.sidebar') || e.target.closest('.sidebar-toggle')) return;

        // Skip if scrolling within skills table container (allow table scrolling)
        if (e.target.closest('.skills-table-container')) return;

        // Allow dominant horizontal scrolling (e.g. for skills table or career tree)
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

        const now = Date.now();

        // Reset accumulator if enough time passed or direction changed
        if (now - lastScrollTime > 300) {
            scrollAccumulator = 0;
        }

        lastScrollTime = now;

        // ALWAYS prevent default vertical scroll to enforce "one section per view" behavior
        // logic: any vertical scroll attempts to navigate sections
        e.preventDefault();

        // Skip if we're in cooldown after navigation
        if (isNavigating) return;

        const currentSection = getCurrentVisibleSection();
        if (!currentSection) return;

        const delta = Math.abs(e.deltaY);

        // Scrolling DOWN
        if (e.deltaY > 0) {
            scrollAccumulator += delta;

            if (scrollAccumulator >= SCROLL_THRESHOLD) {
                scrollAccumulator = 0;
                navigateToNextSection(currentSection.name);
            }
        }
        // Scrolling UP
        else if (e.deltaY < 0) {
            scrollAccumulator += delta;

            if (scrollAccumulator >= SCROLL_THRESHOLD) {
                scrollAccumulator = 0;
                navigateToPrevSection(currentSection.name);
            }
        }
    }

    function getCurrentVisibleSection() {
        const sections = [
            { name: 'region', element: elements.sectionRegion },
            { name: 'class', element: elements.sectionClass },
            { name: 'career', element: elements.sectionCareer },
            { name: 'skills', element: elements.sectionSkills }
        ];

        const scrollTop = window.scrollY + window.innerHeight / 2;

        for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (section.element && !section.element.classList.contains('hidden')) {
                const top = section.element.offsetTop;
                if (scrollTop >= top) {
                    return section;
                }
            }
        }

        return sections[0];
    }

    function navigateToNextSection(currentSectionName) {
        const sectionOrder = ['region', 'class', 'career', 'skills'];
        const currentIndex = sectionOrder.indexOf(currentSectionName);

        if (currentIndex < sectionOrder.length - 1) {
            const nextSection = sectionOrder[currentIndex + 1];
            const nextElement = elements[`section${capitalize(nextSection)}`];

            // Only navigate if next section is visible (not hidden)
            if (nextElement && !nextElement.classList.contains('hidden')) {
                isNavigating = true;
                scrollToSection(`section${capitalize(nextSection)}`);
                setTimeout(() => { isNavigating = false; }, SCROLL_COOLDOWN);
            }
        }
    }

    function navigateToPrevSection(currentSectionName) {
        const sectionOrder = ['region', 'class', 'career', 'skills'];
        const currentIndex = sectionOrder.indexOf(currentSectionName);

        if (currentIndex > 0) {
            const prevSection = sectionOrder[currentIndex - 1];
            const prevElement = elements[`section${capitalize(prevSection)}`];

            // Only navigate if previous section is visible (not hidden)
            if (prevElement && !prevElement.classList.contains('hidden')) {
                isNavigating = true;
                scrollToSection(`section${capitalize(prevSection)}`);
                setTimeout(() => { isNavigating = false; }, SCROLL_COOLDOWN);
            }
        }
    }

    function handleKeyboard(e) {
        if (e.key === 'Escape' && elements.skillModal.classList.contains('active')) {
            closeModal();
        }
        if (elements.skillModal.classList.contains('active')) {
            if (e.key === 'ArrowLeft') showPrevSkill();
            if (e.key === 'ArrowRight') showNextSkill();
        }
    }

    // =============================================
    // DATA GETTERS
    // =============================================
    function getRegions() {
        return state.data?.regions || [];
    }

    function getSkillsForJob(jobId) {
        // First try to get skills from the job object in careerPath
        const job = findJobById(jobId);
        if (job && job.skills) {
            // Transform skills to expected format if needed
            return job.skills.map(skill => {
                // Extract skill info from description array if present
                let skillLevel = '';
                let weapon = '';
                let type = 'active';
                let descText = '';

                if (Array.isArray(skill.description)) {
                    skill.description.forEach(item => {
                        if (item['공력']) skillLevel = item['공력'];
                        if (item['무기종류']) weapon = item['무기종류'];
                        if (item['계열']) {
                            type = item['계열'].includes('Passive') ? 'passive' : 'active';
                        }
                        if (item['내용']) descText = item['내용'];
                    });
                }
                return {
                    id: skill.id || skill.name,
                    name: skill.name,
                    nameKr: skill.name,
                    icon: skill.icon ? `<img src="${skill.icon}" alt="${skill.name}" class="skill-icon-img">` : '⚔️',
                    image: skill.animation || skill.icon || '',
                    level: skillLevel,
                    weapon: weapon,
                    type: type,
                    description: descText || (typeof skill.description === 'string' ? skill.description : '')
                };
            });
        }
        // Fallback to old format
        return state.data?.skills?.[jobId] || state.data?.skills?.['default'] || [];
    }

    function getSkillTypeLabel(type) {
        return state.data?.ui?.skillTypes?.[type]?.label || type;
    }

    // =============================================
    // SIDEBAR FUNCTIONS
    // =============================================

    function toggleSidebar() {
        state.sidebarOpen = !state.sidebarOpen;
        document.body.classList.toggle('sidebar-open', state.sidebarOpen);
    }

    function toggleNavSection(section) {
        const content = document.getElementById(`nav${capitalize(section)}Content`);
        if (content) {
            content.classList.toggle('collapsed');
        }
    }

    function renderSidebarRegions() {
        const regions = getRegions();
        const html = regions.map(region => `
            <div class="nav-item ${region.id}" 
                 data-region-id="${region.id}"
                 onclick="window.selectRegionFromNav('${region.id}')">
                <div class="nav-item-icon">${renderIconHtml(region.icon, '🌍')}</div>
                <div class="nav-item-info">
                    <div class="nav-item-name">${region.name}</div>
                    <div class="nav-item-desc">${region.classes.length} classes</div>
                </div>
            </div>
        `).join('');
        elements.navRegionContent.innerHTML = html;
    }

    function updateSidebarClasses() {
        if (!state.selectedRegion) {
            elements.navClassContent.innerHTML = '<div class="nav-item disabled"><div class="nav-item-info"><div class="nav-item-name">Chọn khu vực trước</div></div></div>';
            elements.navClassValue.textContent = '--';
            return;
        }

        const html = state.selectedRegion.classes.map(cls => `
            <div class="nav-item ${state.selectedClass?.id === cls.id ? 'selected' : ''}" 
                 data-class-id="${cls.id}"
                 onclick="window.selectClassFromNav('${cls.id}')">
                <div class="nav-item-icon">${renderIconHtml(cls.icon, '⚔️')}</div>
                <div class="nav-item-info">
                    <div class="nav-item-name">${cls.name}</div>
                    <div class="nav-item-desc">${cls.type}</div>
                </div>
            </div>
        `).join('');
        elements.navClassContent.innerHTML = html;
        elements.navClassContent.classList.remove('collapsed');
    }

    function updateSidebarJobs() {
        if (!state.selectedClass) {
            elements.navJobContent.innerHTML = '<div class="nav-item disabled"><div class="nav-item-info"><div class="nav-item-name">Chọn class trước</div></div></div>';
            elements.navJobValue.textContent = '--';
            return;
        }

        const cp = state.selectedClass.careerPath;
        const jobs = cp.jobs || []; // Fallback if not migrated yet

        let html = '';
        jobs.forEach(job => {
            const isSelected = state.selectedJob?.id === job.id;
            html += `
                <div class="nav-item ${isSelected ? 'selected' : ''}" 
                     data-job-id="${job.id}"
                     onclick="window.selectJobFromNav('${job.id}')">
                    <div class="nav-item-icon">${renderIconHtml(job.icon, '⚔️')}</div>
                    <div class="nav-item-info">
                        <div class="nav-item-name">${job.name}</div>
                        <div class="nav-item-desc">Lv. ${job.levelReq}+</div>
                    </div>
                </div>
            `;
        });
        elements.navJobContent.innerHTML = html;
        elements.navJobContent.classList.remove('collapsed');
    }

    function updateCurrentPath() {
        let path = [];
        if (state.selectedRegion) path.push(state.selectedRegion.name);
        if (state.selectedClass) path.push(state.selectedClass.name);
        if (state.selectedJob) path.push(state.selectedJob.name);

        elements.pathValue.textContent = path.length > 0 ? path.join(' → ') : 'Chọn khu vực để bắt đầu';
    }

    // =============================================
    // TOOLTIP FUNCTIONS
    // =============================================

    function showTooltip(skill, element) {
        // Build tooltip icon (check if it's an image tag)
        if (skill.icon && skill.icon.includes('<img')) {
            elements.tooltipIcon.innerHTML = skill.icon;
        } else {
            elements.tooltipIcon.innerHTML = skill.icon || '⚔️';
        }

        elements.tooltipName.textContent = skill.name;

        // Build meta items with proper styling
        let metaHtml = '';
        if (skill.level) {
            metaHtml += `<span class="tooltip-meta-item level">Lv.${skill.level}</span>`;
        }
        if (skill.type) {
            metaHtml += `<span class="tooltip-meta-item ${skill.type}">${getSkillTypeLabel(skill.type)}</span>`;
        }
        if (skill.weapon) {
            metaHtml += `<span class="tooltip-meta-item">${skill.weapon}</span>`;
        }
        elements.tooltipMeta.innerHTML = metaHtml;

        elements.tooltipDesc.textContent = skill.description || '';

        const rect = element.getBoundingClientRect();
        const tooltip = elements.skillTooltip;

        // Position tooltip above the element
        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - 10}px`;
        tooltip.style.transform = 'translate(-50%, -100%)';

        tooltip.classList.add('visible');
    }

    function hideTooltip() {
        elements.skillTooltip.classList.remove('visible');
    }

    // =============================================
    // MODAL FUNCTIONS
    // =============================================

    function openModal() {
        elements.skillModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        renderSkillGrid();
    }

    function closeModal() {
        elements.skillModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrevSkill() {
        if (state.currentSkillIndex > 0) {
            state.currentSkillIndex--;
            const skill = state.currentSkills[state.currentSkillIndex];
            state.selectedSkill = skill;
            renderSkillPreview(skill);
            updateSkillIndicator();
            highlightCurrentSkillRow();
            updateSkillGridActive();
        }
    }

    function showNextSkill() {
        if (state.currentSkillIndex < state.currentSkills.length - 1) {
            state.currentSkillIndex++;
            const skill = state.currentSkills[state.currentSkillIndex];
            state.selectedSkill = skill;
            renderSkillPreview(skill);
            updateSkillIndicator();
            highlightCurrentSkillRow();
            updateSkillGridActive();
        }
    }

    function updateSkillIndicator() {
        elements.skillIndicator.textContent = `${state.currentSkillIndex + 1} / ${state.currentSkills.length}`;
        elements.prevSkillBtn.disabled = state.currentSkillIndex === 0;
        elements.nextSkillBtn.disabled = state.currentSkillIndex === state.currentSkills.length - 1;
    }

    function highlightCurrentSkillRow() {
        const rows = document.querySelectorAll('#skillsTableBody tr');
        rows.forEach((row, index) => {
            row.classList.toggle('selected', index === state.currentSkillIndex);
        });
    }

    // =============================================
    // SKILL GRID IN MODAL
    // =============================================

    function renderSkillGrid() {
        const html = state.currentSkills.map((skill, index) => `
            <div class="skill-grid-item ${index === state.currentSkillIndex ? 'active' : ''}"
                 data-skill-index="${index}"
                 title="${skill.name}">
                ${skill.icon}
            </div>
        `).join('');

        elements.skillGridContainer.innerHTML = html;

        document.querySelectorAll('.skill-grid-item').forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.skillIndex);
                selectSkillFromGrid(index);
            });

            item.addEventListener('mouseenter', (e) => {
                const index = parseInt(item.dataset.skillIndex);
                showTooltip(state.currentSkills[index], item);
            });

            item.addEventListener('mouseleave', hideTooltip);
        });
    }

    function selectSkillFromGrid(index) {
        if (index >= 0 && index < state.currentSkills.length) {
            state.currentSkillIndex = index;
            const skill = state.currentSkills[index];
            state.selectedSkill = skill;
            renderSkillPreview(skill);
            updateSkillIndicator();
            highlightCurrentSkillRow();
            updateSkillGridActive();
        }
    }

    function updateSkillGridActive() {
        document.querySelectorAll('.skill-grid-item').forEach((item, index) => {
            item.classList.toggle('active', index === state.currentSkillIndex);
        });
    }

    // =============================================
    // CAREER LAYOUT FUNCTIONS
    // =============================================

    function setCareerLayout(layout) {
        state.careerLayout = layout;

        document.querySelectorAll('.layout-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.layout === layout);
        });

        elements.careerTreeContainer.classList.remove('vertical', 'horizontal');
        elements.careerTreeContainer.classList.add(layout);

        if (state.selectedClass) {
            renderCareerTree(state.selectedClass);
        }
    }

    // =============================================
    // RENDER FUNCTIONS
    // =============================================

    function renderRegions() {
        const regions = getRegions();
        const html = regions.map(region => {
            // Apply translations
            const name = typeof I18n !== 'undefined' ? I18n.translate(region.name, 'name') || region.name : region.name;
            const desc = typeof I18n !== 'undefined' ? I18n.translate(region.name, 'description') || region.description : region.description;

            return `
            <div class="region-card ${region.id}" data-region-id="${region.id}">
                <span class="region-icon">${renderIconHtml(region.icon, '🌍')}</span>
                <h3 class="region-name">${name}</h3>
                <p class="region-description">${desc}</p>
            </div>
        `}).join('');

        elements.regionGrid.innerHTML = html;

        document.querySelectorAll('.region-card').forEach(card => {
            card.addEventListener('click', () => selectRegion(card.dataset.regionId));
        });
    }

    function renderClasses(region) {
        const html = region.classes.map(cls => {
            // Apply translations using Korean name as key
            const name = typeof I18n !== 'undefined' ? I18n.translate(cls.nameKr, 'name') || cls.name : cls.name;

            return `
            <div class="class-card" data-class-id="${cls.id}">
                <div class="class-icon">${renderIconHtml(cls.icon, '⚔️')}</div>
                <h3 class="class-name">${name}</h3>
                <p class="class-type">${cls.type}</p>
            </div>
        `}).join('');

        elements.classGrid.innerHTML = html;

        const regionName = typeof I18n !== 'undefined' ? I18n.translate(region.name, 'name') || region.name : region.name;
        document.getElementById('classSubtitle').textContent = `Các class thuộc ${regionName}`;

        document.querySelectorAll('.class-card').forEach(card => {
            card.addEventListener('click', () => selectClass(card.dataset.classId));
        });
    }

    function renderCareerTree(selectedClass) {
        const careerPath = selectedClass.careerPath;
        const jobs = careerPath.jobs || [];

        // If still in old format, migrate (handled by findJobById, but let's be safe)
        if (jobs.length === 0 && careerPath.nodes) {
            findJobById(null); // Triggers migration
        }

        let html = '<div class="career-tree" id="careerTree">';

        // Group jobs by "virtual levels" based on parentId
        const levelsData = [];
        const processedJobIds = new Set();
        let currentLevelJobs = (careerPath.jobs || []).filter(j => !j.parentId);

        while (currentLevelJobs.length > 0) {
            levelsData.push(currentLevelJobs);
            const nextLevelJobs = [];
            currentLevelJobs.forEach(pj => {
                processedJobIds.add(pj.id);
                const children = (careerPath.jobs || []).filter(j => j.parentId === pj.id);
                nextLevelJobs.push(...children);
            });
            // Avoid infinite loops if there's a cycle
            currentLevelJobs = nextLevelJobs.filter(j => !processedJobIds.has(j.id));
        }

        levelsData.forEach((levelJobs, levelIndex) => {
            html += `<div class="career-level" data-level="${levelIndex}">`;

            levelJobs.forEach((job, jobIndex) => {
                const selectedCls = state.selectedJob && state.selectedJob.id === job.id ? 'selected' : '';
                const jobName = typeof I18n !== 'undefined' ? I18n.translate(job.nameKr || job.name, 'name') || job.name : job.name;

                html += `
                    <div class="career-node ${selectedCls}" 
                         data-job-id="${job.id}" 
                         data-level="${levelIndex}"
                         data-job-index="${jobIndex}"
                         title="${jobName}">
                        <div class="job-icon">${renderIconHtml(job.icon, '⚔️')}</div>
                        <div class="job-name">${jobName}</div>
                        <div class="job-level-req">Lv. ${job.levelReq}+</div>
                    </div>
                `;
            });

            html += '</div>';
        });

        html += '</div>';

        elements.careerTreeContainer.innerHTML = html;

        // Apply translation to class name
        const className = typeof I18n !== 'undefined' ? I18n.translate(selectedClass.nameKr, 'name') || selectedClass.name : selectedClass.name;
        document.getElementById('careerSubtitle').textContent = `Lộ trình phát triển của ${className}`;

        requestAnimationFrame(() => {
            drawTreeConnections();
        });

        document.querySelectorAll('.career-node').forEach(node => {
            node.addEventListener('click', () => {
                const jobId = node.dataset.jobId;
                selectJob(jobId);
            });
        });
    }

    function drawTreeConnections() {
        const treeEl = document.getElementById('careerTree');
        if (!treeEl || !state.selectedClass) return;

        const treeRect = treeEl.getBoundingClientRect();

        // Clear existing SVG
        const existingSvg = treeEl.querySelector('.career-tree-svg');
        if (existingSvg) existingSvg.remove();

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.classList.add('career-tree-svg');
        svg.setAttribute('width', treeRect.width);
        svg.setAttribute('height', treeRect.height);
        svg.style.position = 'absolute';
        svg.style.top = '0';
        svg.style.left = '0';
        svg.style.pointerEvents = 'none';

        const nodes = treeEl.querySelectorAll('.career-node');

        nodes.forEach(toNode => {
            const jobId = toNode.dataset.jobId;
            const job = findJobById(jobId);
            if (!job || !job.parentId) return;

            const fromNode = treeEl.querySelector(`.career-node[data-job-id="${job.parentId}"]`);
            if (!fromNode) return;

            const fromRect = fromNode.getBoundingClientRect();
            const toRect = toNode.getBoundingClientRect();

            // Horizontal layout: connect from right edge of parent to left edge of child
            const fromX = fromRect.left - treeRect.left + fromRect.width;
            const fromY = fromRect.top - treeRect.top + fromRect.height / 2;
            const toX = toRect.left - treeRect.left;
            const toY = toRect.top - treeRect.top + toRect.height / 2;

            const isActive = fromNode.classList.contains('selected') || toNode.classList.contains('selected');

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const midX = (fromX + toX) / 2;
            const d = `M ${fromX} ${fromY} C ${midX} ${fromY}, ${midX} ${toY}, ${toX} ${toY}`;

            path.setAttribute('d', d);
            path.classList.add('tree-connection');
            if (isActive) path.classList.add('active');
            svg.appendChild(path);

            const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            dot.setAttribute('cx', toX);
            dot.setAttribute('cy', toY);
            dot.setAttribute('r', '4');
            dot.classList.add('tree-dot');
            if (isActive) dot.classList.add('active');
            svg.appendChild(dot);
        });

        treeEl.style.position = 'relative';
        treeEl.insertBefore(svg, treeEl.firstChild);
    }

    function shouldJobBeLocked(job, levelIndex, isBranching) {
        // Allow all jobs to be clickable for previewing convenience
        return false;
    }

    function renderSkills(jobId) {
        const skills = getSkillsForJob(jobId);
        state.currentSkills = skills;
        state.currentSkillIndex = 0;

        const html = skills.map((skill, index) => `
            <tr data-skill-id="${skill.id}" data-skill-index="${index}">
                <td class="skill-icon-cell">
                    <div class="skill-icon">${skill.icon}</div>
                </td>
                <td>
                    <span class="skill-name">${skill.name}</span>
                </td>
                <td>
                    <span class="skill-level">${skill.level}</span>
                </td>
                <td>
                    <span class="skill-weapon">${skill.weapon}</span>
                </td>
                <td>
                    <span class="skill-type ${skill.type}">${getSkillTypeLabel(skill.type)}</span>
                </td>
                <td>
                    <span class="skill-description">${skill.description}</span>
                </td>
            </tr>
        `).join('');

        elements.skillsTableBody.innerHTML = html;

        const job = findJobById(jobId);
        document.getElementById('skillsSubtitle').textContent = `Các kỹ năng của ${job ? job.name : 'Job'}`;

        document.querySelectorAll('#skillsTableBody tr').forEach(row => {
            row.addEventListener('click', () => {
                const index = parseInt(row.dataset.skillIndex);
                selectSkill(index);
            });
        });
    }

    function renderSkillPreview(skill) {
        // Check if skill has image or video
        let mediaHtml = '';
        if (skill.video) {
            mediaHtml = `<video src="${skill.video}" autoplay loop muted></video>`;
        } else if (skill.image) {
            mediaHtml = `<img src="${skill.image}" alt="${skill.name}">`;
        } else {
            mediaHtml = `
                <div class="preview-placeholder animate-in">
                    <span class="preview-placeholder-icon">${skill.icon}</span>
                    <p style="font-size: 1.2rem; font-weight: 600;">${skill.name}</p>
                    <p style="font-size: 0.875rem; margin-top: 10px; opacity: 0.7;">
                        Thêm hình ảnh/video vào assets để preview
                    </p>
                </div>
            `;
        }

        elements.previewMedia.innerHTML = mediaHtml;

        elements.previewInfo.innerHTML = `
            <div class="preview-skill-header animate-in">
                <div class="preview-skill-icon">${skill.icon}</div>
                <div class="preview-skill-title">
                    <h3 class="preview-skill-name">${skill.name}</h3>
                    <div class="preview-skill-meta">
                        <span>Level ${skill.level}</span>
                        <span>•</span>
                        <span>${skill.weapon}</span>
                        <span>•</span>
                        <span class="skill-type ${skill.type}">${getSkillTypeLabel(skill.type)}</span>
                        ${skill.cooldown ? `<span>•</span><span>CD: ${skill.cooldown}s</span>` : ''}
                        ${skill.mpCost ? `<span>•</span><span>MP: ${skill.mpCost}</span>` : ''}
                    </div>
                </div>
            </div>
            <p class="preview-skill-description animate-in" style="animation-delay: 0.1s">
                ${skill.description}
            </p>
        `;

        updateSkillIndicator();
    }

    // =============================================
    // SELECTION HANDLERS
    // =============================================

    function selectRegion(regionId) {
        const regions = getRegions();
        const region = regions.find(r => r.id === regionId);
        if (!region) return;

        state.selectedRegion = region;
        state.selectedClass = null;
        state.selectedJob = null;
        state.selectedSkill = null;
        state.selectedBranch = null;

        document.querySelectorAll('.region-card').forEach(card => {
            card.classList.toggle('selected', card.dataset.regionId === regionId);
        });

        document.querySelectorAll('#navRegionContent .nav-item').forEach(item => {
            item.classList.toggle('selected', item.dataset.regionId === regionId);
        });
        updateSidebarClasses();
        updateSidebarJobs();
        updateCurrentPath();

        renderClasses(region);
        showSection('class');
        updateBreadcrumb(['region', 'class']);
        updateProgress(2);

        scrollToSection('sectionClass');
    }

    function selectClass(classId) {
        const selectedClass = state.selectedRegion.classes.find(c => c.id === classId);
        if (!selectedClass) return;

        state.selectedClass = selectedClass;
        state.selectedJob = null;
        state.selectedSkill = null;
        state.selectedBranch = null;

        document.querySelectorAll('.class-card').forEach(card => {
            card.classList.toggle('selected', card.dataset.classId === classId);
        });

        elements.navClassValue.textContent = selectedClass.name;
        updateSidebarClasses();
        updateSidebarJobs();
        updateCurrentPath();

        renderCareerTree(selectedClass);
        showSection('career');
        updateBreadcrumb(['region', 'class', 'career']);
        updateProgress(3);

        scrollToSection('sectionCareer');
    }

    function selectJob(jobId) {
        const job = findJobById(jobId);
        if (!job) return;

        state.selectedJob = job;
        state.selectedSkill = null;

        // Simplified: render based on current structure
        renderCareerTree(state.selectedClass);

        elements.navJobValue.textContent = job.name;
        updateSidebarJobs();
        updateCurrentPath();

        renderSkills(jobId);
        showSection('skills');
        updateBreadcrumb(['region', 'class', 'career', 'skills']);
        updateProgress(4);

        scrollToSection('sectionSkills');
    }

    window.selectJobFromNav = function (jobId) {
        selectJob(jobId);
    };

    function selectSkill(index) {
        if (index < 0 || index >= state.currentSkills.length) return;

        state.currentSkillIndex = index;
        const skill = state.currentSkills[index];
        state.selectedSkill = skill;

        highlightCurrentSkillRow();
        renderSkillPreview(skill);
        openModal();
        updateProgress(5);
    }

    // =============================================
    // UI HELPERS
    // =============================================

    function showSection(sectionName) {
        const sections = ['region', 'class', 'career', 'skills'];
        const sectionIndex = sections.indexOf(sectionName);

        sections.forEach((name, index) => {
            const element = elements[`section${capitalize(name)}`];
            if (index <= sectionIndex) {
                element.classList.remove('hidden');
            }
        });
    }

    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function updateBreadcrumb(activeSections) {
        const breadcrumbItems = {
            region: { label: 'Khu vực', value: state.selectedRegion?.name },
            class: { label: 'Class', value: state.selectedClass?.name },
            career: { label: 'Career', value: state.selectedJob?.name },
            skills: { label: 'Skills', value: null }
        };

        let html = '';
        activeSections.forEach((section, index) => {
            const item = breadcrumbItems[section];
            const isLast = index === activeSections.length - 1;
            const isCompleted = !isLast;

            const displayText = item.value || item.label;
            const className = isLast ? 'active' : (isCompleted ? 'completed' : '');

            html += `
                <span class="breadcrumb-item ${className}" 
                      data-step="${section}"
                      onclick="window.navigateToStep('${section}')">
                    ${displayText}
                </span>
            `;

            if (!isLast) {
                html += '<span class="breadcrumb-separator">›</span>';
            }
        });

        elements.breadcrumb.innerHTML = html;
    }

    function updateProgress(step) {
        const percentage = (step / 5) * 100;
        elements.progressBar.style.width = `${percentage}%`;
    }

    // =============================================
    // UTILITY FUNCTIONS
    // =============================================

    // Check if a string is a URL
    function isUrl(str) {
        if (!str) return false;
        return str.startsWith('http://') || str.startsWith('https://') || str.startsWith('data:');
    }

    // Render icon as either emoji text or img tag
    function renderIconHtml(value, fallback = '⚔️') {
        const icon = value || fallback;
        if (isUrl(icon)) {
            return `<img src="${icon}" alt="icon" class="icon-img" onerror="this.style.display='none'">`;
        }
        return icon;
    }

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function findJobById(jobId) {
        if (!state.selectedClass) return null;

        // Support both old (nodes) and new (jobs) structure
        const cp = state.selectedClass.careerPath;
        if (!cp.jobs && cp.nodes) {
            // Simple migration if needed
            cp.jobs = [];
            cp.nodes.forEach((n, idx) => {
                n.jobs.forEach(j => {
                    j.parentId = idx === 0 ? null : (cp.nodes[idx - 1].jobs[0].id || null);
                    cp.jobs.push(j);
                });
            });
        }

        if (cp.jobs) {
            return cp.jobs.find(j => j.id === jobId) || null;
        }

        return null;
    }

    // =============================================
    // GLOBAL NAVIGATION HANDLERS
    // =============================================

    window.selectRegionFromNav = function (regionId) {
        selectRegion(regionId);
    };

    window.selectClassFromNav = function (classId) {
        selectClass(classId);
    };

    window.navigateToStep = function (step) {
        switch (step) {
            case 'region':
                state.selectedRegion = null;
                state.selectedClass = null;
                state.selectedJob = null;
                state.selectedSkill = null;
                state.selectedBranch = null;

                document.querySelectorAll('.region-card').forEach(card => {
                    card.classList.remove('selected');
                });
                document.querySelectorAll('#navRegionContent .nav-item').forEach(item => {
                    item.classList.remove('selected');
                });

                elements.sectionClass.classList.add('hidden');
                elements.sectionCareer.classList.add('hidden');
                elements.sectionSkills.classList.add('hidden');

                elements.navClassValue.textContent = '--';
                elements.navJobValue.textContent = '--';
                updateSidebarClasses();
                updateSidebarJobs();
                updateCurrentPath();

                updateBreadcrumb(['region']);
                updateProgress(1);
                scrollToSection('sectionRegion');
                break;

            case 'class':
                if (state.selectedRegion) {
                    state.selectedClass = null;
                    state.selectedJob = null;
                    state.selectedSkill = null;
                    state.selectedBranch = null;

                    document.querySelectorAll('.class-card').forEach(card => {
                        card.classList.remove('selected');
                    });

                    elements.sectionCareer.classList.add('hidden');
                    elements.sectionSkills.classList.add('hidden');

                    elements.navClassValue.textContent = '--';
                    elements.navJobValue.textContent = '--';
                    updateSidebarClasses();
                    updateSidebarJobs();
                    updateCurrentPath();

                    updateBreadcrumb(['region', 'class']);
                    updateProgress(2);
                    scrollToSection('sectionClass');
                }
                break;

            case 'career':
                if (state.selectedClass) {
                    state.selectedJob = null;
                    state.selectedSkill = null;
                    state.selectedBranch = null;

                    renderCareerTree(state.selectedClass);

                    elements.sectionSkills.classList.add('hidden');

                    elements.navJobValue.textContent = '--';
                    updateSidebarJobs();
                    updateCurrentPath();

                    updateBreadcrumb(['region', 'class', 'career']);
                    updateProgress(3);
                    scrollToSection('sectionCareer');
                }
                break;

            case 'skills':
                if (state.selectedJob) {
                    state.selectedSkill = null;

                    document.querySelectorAll('#skillsTableBody tr').forEach(row => {
                        row.classList.remove('selected');
                    });

                    updateBreadcrumb(['region', 'class', 'career', 'skills']);
                    updateProgress(4);
                    scrollToSection('sectionSkills');
                }
                break;
        }
    };

    // =============================================
    // INITIALIZE APP
    // =============================================
    document.addEventListener('DOMContentLoaded', init);
})();
