/**
 * SSO Data Entry - JavaScript Logic
 * CRUD operations for game data with JSON export/import
 */

(function () {
    'use strict';

    // =============================================
    // STATE MANAGEMENT
    // =============================================
    const state = {
        regions: [],
        selectedRegionId: null,
        selectedClassId: null,
        selectedJobId: null,
        selectedSkillIndex: null,
        currentLanguage: 'ko',
        currentView: 'empty', // 'empty', 'region', 'class', 'jobPath', 'job'
        currentView: 'empty', // 'empty', 'region', 'class', 'jobPath', 'job'
        editingSkillIndex: null,
        clipboardJob: null
    };

    // =============================================
    // DOM ELEMENTS
    // =============================================
    const elements = {
        // Lists
        regionList: document.getElementById('regionList'),
        classList: document.getElementById('classList'),
        skillList: document.getElementById('skillList'),
        skillEmptyState: document.getElementById('skillEmptyState'),
        skillListContainer: document.getElementById('skillListContainer'),

        // Buttons
        addRegionBtn: document.getElementById('addRegionBtn'),
        addClassBtn: document.getElementById('addClassBtn'),
        addSkillBtn: document.getElementById('addSkillBtn'),
        importBtn: document.getElementById('importBtn'),
        exportBtn: document.getElementById('exportBtn'),
        clearBtn: document.getElementById('clearBtn'),

        // Language
        languageSelect: document.getElementById('languageSelect'),

        // Editor Sections
        emptyState: document.getElementById('emptyState'),
        regionEditor: document.getElementById('regionEditor'),
        classEditor: document.getElementById('classEditor'),
        jobPathEditor: document.getElementById('jobPathEditor'),
        jobEditor: document.getElementById('jobEditor'),

        // Region Form
        regionForm: document.getElementById('regionForm'),
        regionName: document.getElementById('regionName'),
        regionDescription: document.getElementById('regionDescription'),
        regionIcon: document.getElementById('regionIcon'),
        regionIconPreview: document.getElementById('regionIconPreview'),
        regionColor: document.getElementById('regionColor'),
        deleteRegionBtn: document.getElementById('deleteRegionBtn'),

        // Class Form
        classForm: document.getElementById('classForm'),
        className: document.getElementById('className'),
        classNameKr: document.getElementById('classNameKr'),
        classDescription: document.getElementById('classDescription'),
        classIcon: document.getElementById('classIcon'),
        classIconPreview: document.getElementById('classIconPreview'),
        classType: document.getElementById('classType'),
        classImage: document.getElementById('classImage'),
        classImagePreview: document.getElementById('classImagePreview'),
        deleteClassBtn: document.getElementById('deleteClassBtn'),
        editCareerPathBtn: document.getElementById('editCareerPathBtn'),

        // Job Path
        jobPathContainer: document.getElementById('jobPathContainer'),
        addJobNodeBtn: document.getElementById('addJobNodeBtn'),
        backToClassBtn: document.getElementById('backToClassBtn'),

        // Job Form
        jobForm: document.getElementById('jobForm'),
        jobName: document.getElementById('jobName'),
        jobNameKr: document.getElementById('jobNameKr'),
        jobIcon: document.getElementById('jobIcon'),
        jobIconPreview: document.getElementById('jobIconPreview'),
        jobLevelReq: document.getElementById('jobLevelReq'),
        jobParent: document.getElementById('jobParent'),
        jobDescription: document.getElementById('jobDescription'),
        deleteJobBtn: document.getElementById('deleteJobBtn'),
        moveJobUpBtn: document.getElementById('moveJobUpBtn'),
        moveJobDownBtn: document.getElementById('moveJobDownBtn'),
        moveJobDownBtn: document.getElementById('moveJobDownBtn'),
        backToPathBtn: document.getElementById('backToPathBtn'),
        duplicateClassBtn: document.getElementById('duplicateClassBtn'),
        copyJobBtn: document.getElementById('copyJobBtn'),
        pasteJobBtn: document.getElementById('pasteJobBtn'),

        // Skill Modal
        skillModal: document.getElementById('skillModal'),
        skillModalClose: document.getElementById('skillModalClose'),
        skillForm: document.getElementById('skillForm'),
        skillName: document.getElementById('skillName'),
        skillLevel: document.getElementById('skillLevel'),
        skillWeapon: document.getElementById('skillWeapon'),
        skillDescription: document.getElementById('skillDescription'),
        skillIcon: document.getElementById('skillIcon'),
        skillIconPreview: document.getElementById('skillIconPreview'),
        skillAnimation: document.getElementById('skillAnimation'),
        skillAnimationPreview: document.getElementById('skillAnimationPreview'),
        deleteSkillBtn: document.getElementById('deleteSkillBtn'),
        cancelSkillBtn: document.getElementById('cancelSkillBtn'),

        // Import Modal
        importModal: document.getElementById('importModal'),
        importModalClose: document.getElementById('importModalClose'),
        importFromFile: document.getElementById('importFromFile'),
        importFromGameData: document.getElementById('importFromGameData'),
        fileInput: document.getElementById('fileInput'),

        // Preview Modal
        previewModal: document.getElementById('previewModal'),
        previewModalClose: document.getElementById('previewModalClose'),
        previewFrame: document.getElementById('previewFrame'),
        previewBtn: document.getElementById('previewBtn'),
        refreshPreviewBtn: document.getElementById('refreshPreviewBtn'),
        openInNewTabBtn: document.getElementById('openInNewTabBtn'),

        // Toast
        toast: document.getElementById('toast')
    };

    // =============================================
    // INITIALIZATION
    // =============================================
    function init() {
        loadFromLocalStorage();
        setupEventListeners();
        renderRegionList();
        updateClassListState();
        updateSkillListState();
    }

    function setupEventListeners() {
        // Header Actions
        elements.importBtn.addEventListener('click', openImportModal);
        elements.exportBtn.addEventListener('click', exportData);
        elements.clearBtn.addEventListener('click', clearAllData);
        elements.languageSelect.addEventListener('change', handleLanguageChange);

        // Add Buttons
        elements.addRegionBtn.addEventListener('click', addNewRegion);
        elements.addClassBtn.addEventListener('click', addNewClass);
        elements.addSkillBtn.addEventListener('click', openSkillModalForNew);

        // Region Form
        elements.regionForm.addEventListener('submit', saveRegion);
        elements.deleteRegionBtn.addEventListener('click', deleteSelectedRegion);
        elements.regionIcon.addEventListener('input', previewRegionIcon);

        // Class Form
        elements.classForm.addEventListener('submit', saveClass);
        elements.deleteClassBtn.addEventListener('click', deleteSelectedClass);
        elements.editCareerPathBtn.addEventListener('click', openJobPathEditor);
        elements.classImage.addEventListener('input', previewClassImage);
        elements.classImage.addEventListener('input', previewClassImage);
        elements.classIcon.addEventListener('input', previewClassIcon);

        if (elements.duplicateClassBtn) {
            elements.duplicateClassBtn.addEventListener('click', duplicateClass);
        }

        // Job Path
        elements.addJobNodeBtn.addEventListener('click', addJobLevel);
        elements.addJobNodeBtn.addEventListener('click', addJobLevel);
        elements.backToClassBtn.addEventListener('click', backToClassEditor);

        if (elements.pasteJobBtn) {
            elements.pasteJobBtn.addEventListener('click', pasteJob);
        }

        // Job Form
        elements.jobForm.addEventListener('submit', saveJob);
        elements.deleteJobBtn.addEventListener('click', deleteSelectedJob);
        elements.moveJobUpBtn.addEventListener('click', moveJobUp);
        elements.moveJobDownBtn.addEventListener('click', moveJobDown);
        elements.backToPathBtn.addEventListener('click', backToJobPath);
        elements.backToPathBtn.addEventListener('click', backToJobPath);
        elements.jobIcon.addEventListener('input', previewJobIcon);

        if (elements.copyJobBtn) {
            elements.copyJobBtn.addEventListener('click', copyJob);
        }

        // Skill Modal
        elements.skillModalClose.addEventListener('click', closeSkillModal);
        elements.cancelSkillBtn.addEventListener('click', closeSkillModal);
        elements.skillForm.addEventListener('submit', saveSkill);
        elements.deleteSkillBtn.addEventListener('click', deleteSelectedSkill);
        elements.skillIcon.addEventListener('input', previewSkillIcon);
        elements.skillAnimation.addEventListener('input', previewSkillAnimation);

        // Import Modal
        elements.importModalClose.addEventListener('click', closeImportModal);
        elements.importFromFile.addEventListener('click', triggerFileInput);
        elements.importFromGameData.addEventListener('click', importFromGameData);
        elements.fileInput.addEventListener('change', handleFileImport);

        // Preview Modal
        elements.previewBtn.addEventListener('click', openPreviewModal);
        elements.previewModalClose.addEventListener('click', closePreviewModal);
        elements.refreshPreviewBtn.addEventListener('click', refreshPreview);
        elements.openInNewTabBtn.addEventListener('click', openPreviewInNewTab);

        // Modal overlay clicks
        elements.skillModal.addEventListener('click', (e) => {
            if (e.target === elements.skillModal) closeSkillModal();
        });
        elements.importModal.addEventListener('click', (e) => {
            if (e.target === elements.importModal) closeImportModal();
        });
        elements.previewModal.addEventListener('click', (e) => {
            if (e.target === elements.previewModal) closePreviewModal();
        });
    }

    // =============================================
    // VIEW MANAGEMENT
    // =============================================
    function showView(viewName) {
        state.currentView = viewName;

        // Hide all views
        elements.emptyState.style.display = 'none';
        elements.regionEditor.style.display = 'none';
        elements.classEditor.style.display = 'none';
        elements.jobPathEditor.style.display = 'none';
        elements.jobEditor.style.display = 'none';

        // Show selected view
        switch (viewName) {
            case 'region':
                elements.regionEditor.style.display = 'block';
                break;
            case 'class':
                elements.classEditor.style.display = 'block';
                break;
            case 'jobPath':
                elements.jobPathEditor.style.display = 'block';
                break;
            case 'job':
                elements.jobEditor.style.display = 'block';
                break;
            default:
                elements.emptyState.style.display = 'block';
        }
    }

    // =============================================
    // REGION CRUD
    // =============================================
    function addNewRegion() {
        const newRegion = {
            id: generateId('region'),
            name: 'New Region',
            description: '',
            icon: '🌍',
            color: '#3b82f6',
            gradient: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)',
            classes: []
        };

        state.regions.push(newRegion);
        state.selectedRegionId = newRegion.id;
        state.selectedClassId = null;
        state.selectedJobId = null;

        renderRegionList();
        populateRegionForm(newRegion);
        showView('region');
        updateClassListState();
        updateSkillListState();
        saveToLocalStorage();

        showToast('New region created', 'success');
    }

    function selectRegion(regionId) {
        state.selectedRegionId = regionId;
        state.selectedClassId = null;
        state.selectedJobId = null;

        const region = getRegionById(regionId);
        if (region) {
            renderRegionList();
            populateRegionForm(region);
            showView('region');
            renderClassList(region.classes);
            updateSkillListState();
        }
    }

    function populateRegionForm(region) {
        elements.regionName.value = region.name || '';
        elements.regionDescription.value = region.description || '';
        elements.regionIcon.value = region.icon || '🌍';
        elements.regionColor.value = region.color || '#3b82f6';
        previewRegionIcon();
    }

    function saveRegion(e) {
        e.preventDefault();

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        region.name = elements.regionName.value;
        region.description = elements.regionDescription.value;
        region.icon = elements.regionIcon.value || '🌍';
        region.color = elements.regionColor.value;

        renderRegionList();
        saveToLocalStorage();
        showToast('Region saved', 'success');
    }

    function deleteSelectedRegion() {
        if (!state.selectedRegionId) return;

        if (!confirm('Delete this region and all its classes? This cannot be undone.')) return;

        state.regions = state.regions.filter(r => r.id !== state.selectedRegionId);
        state.selectedRegionId = null;
        state.selectedClassId = null;
        state.selectedJobId = null;

        renderRegionList();
        renderClassList([]);
        showView('empty');
        updateClassListState();
        updateSkillListState();
        saveToLocalStorage();

        showToast('Region deleted', 'success');
    }

    function renderRegionList() {
        if (state.regions.length === 0) {
            elements.regionList.innerHTML = '<div class="empty-state">No regions yet</div>';
            return;
        }

        elements.regionList.innerHTML = state.regions.map(region => `
            <div class="list-item ${region.id === state.selectedRegionId ? 'selected' : ''}" 
                 data-id="${region.id}" onclick="window.selectRegion('${region.id}')">
                <div class="list-item-icon" style="background: ${region.color}">${renderIconHtml(region.icon, '🌍')}</div>
                <div class="list-item-info">
                    <div class="list-item-name">${region.name}</div>
                    <div class="list-item-desc">${region.classes.length} classes</div>
                </div>
            </div>
        `).join('');
    }

    // =============================================
    // CLASS CRUD
    // =============================================
    function addNewClass() {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const newClass = {
            id: generateId('class'),
            name: 'New Class',
            nameKr: '',
            icon: '⚔️',
            type: '',
            description: '',
            image: '',
            careerPath: {
                branching: false,
                nodes: []
            }
        };

        region.classes.push(newClass);
        state.selectedClassId = newClass.id;
        state.selectedJobId = null;

        renderClassList(region.classes);
        populateClassForm(newClass);
        showView('class');
        updateSkillListState();
        saveToLocalStorage();

        showToast('New class created', 'success');
    }

    function selectClass(classId) {
        state.selectedClassId = classId;
        state.selectedJobId = null;

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === classId);
        if (cls) {
            renderClassList(region.classes);
            populateClassForm(cls);
            showView('class');
            updateSkillListState();
        }
    }

    function populateClassForm(cls) {
        elements.className.value = cls.name || '';
        elements.classNameKr.value = cls.nameKr || '';
        elements.classDescription.value = cls.description || '';
        elements.classIcon.value = cls.icon || '⚔️';
        elements.classType.value = cls.type || '';
        elements.classImage.value = cls.image || '';
        previewClassImage();
        previewClassIcon();
    }

    function saveClass(e) {
        e.preventDefault();

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        cls.name = elements.className.value;
        cls.nameKr = elements.classNameKr.value;
        cls.description = elements.classDescription.value;
        cls.icon = elements.classIcon.value || '⚔️';
        cls.type = elements.classType.value;
        cls.image = elements.classImage.value;

        renderClassList(region.classes);
        saveToLocalStorage();
        showToast('Class saved', 'success');
    }

    function deleteSelectedClass() {
        if (!state.selectedClassId) return;

        if (!confirm('Delete this class and all its jobs/skills? This cannot be undone.')) return;

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        region.classes = region.classes.filter(c => c.id !== state.selectedClassId);
        state.selectedClassId = null;
        state.selectedJobId = null;

        renderClassList(region.classes);
        showView('region');
        updateSkillListState();
        saveToLocalStorage();

        showToast('Class deleted', 'success');
    }

    function duplicateClass() {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const originalClass = region.classes.find(c => c.id === state.selectedClassId);
        if (!originalClass) return;

        // Deep clone the class object
        const newClass = JSON.parse(JSON.stringify(originalClass));
        newClass.id = generateId('class');
        newClass.name += ' (Copy)';

        // Regenerate IDs for jobs to prevent collisions
        if (newClass.careerPath && newClass.careerPath.jobs) {
            const idMap = {};
            // First pass: Generate new IDs
            newClass.careerPath.jobs.forEach(job => {
                const oldId = job.id;
                const newId = generateId('job');
                idMap[oldId] = newId;
                job.id = newId;
            });
            // Second pass: Update parent references
            newClass.careerPath.jobs.forEach(job => {
                if (job.parentId && idMap[job.parentId]) {
                    job.parentId = idMap[job.parentId];
                }
            });
        }

        region.classes.push(newClass);
        state.selectedClassId = newClass.id;
        state.selectedJobId = null;

        renderClassList(region.classes);
        populateClassForm(newClass);
        showView('class');
        updateSkillListState();
        saveToLocalStorage();

        showToast('Class duplicated', 'success');
    }

    function renderClassList(classes) {
        if (!state.selectedRegionId) {
            elements.classList.innerHTML = '<div class="empty-state">Select a region first</div>';
            elements.addClassBtn.disabled = true;
            return;
        }

        elements.addClassBtn.disabled = false;

        if (classes.length === 0) {
            elements.classList.innerHTML = '<div class="empty-state">No classes yet</div>';
            return;
        }

        elements.classList.innerHTML = classes.map(cls => `
            <div class="list-item ${cls.id === state.selectedClassId ? 'selected' : ''}" 
                 data-id="${cls.id}" onclick="window.selectClass('${cls.id}')">
                <div class="list-item-icon">${renderIconHtml(cls.icon, '⚔️')}</div>
                <div class="list-item-info">
                    <div class="list-item-name">${cls.name}</div>
                    <div class="list-item-desc">${getJobsArray(cls).length} jobs</div>
                </div>
            </div>
        `).join('');
    }

    function updateClassListState() {
        if (state.selectedRegionId) {
            const region = getRegionById(state.selectedRegionId);
            if (region) {
                renderClassList(region.classes);
            }
        } else {
            renderClassList([]);
        }
    }

    function previewClassImage() {
        const url = elements.classImage.value;
        if (url) {
            elements.classImagePreview.src = url;
            elements.classImagePreview.style.display = 'block';
            elements.classImagePreview.onerror = () => {
                elements.classImagePreview.style.display = 'none';
            };
        } else {
            elements.classImagePreview.style.display = 'none';
        }
    }

    // =============================================
    // ICON PREVIEW HELPERS (emoji or URL)
    // =============================================
    function isUrl(str) {
        if (!str) return false;
        return str.startsWith('http://') || str.startsWith('https://') || str.startsWith('data:');
    }

    function renderIconPreview(previewElement, value) {
        if (!previewElement) return;

        if (!value) {
            previewElement.innerHTML = '';
            previewElement.classList.add('empty');
            return;
        }

        previewElement.classList.remove('empty');

        if (isUrl(value)) {
            previewElement.innerHTML = `<img src="${value}" alt="icon" onerror="this.parentElement.classList.add('empty'); this.remove();">`;
        } else {
            previewElement.innerHTML = value;
        }
    }

    function renderIconHtml(value, fallback = '⚔️') {
        const icon = value || fallback;
        if (isUrl(icon)) {
            return `<img src="${icon}" alt="icon" onerror="this.style.display='none'">`;
        }
        return icon;
    }

    function previewRegionIcon() {
        renderIconPreview(elements.regionIconPreview, elements.regionIcon.value);
    }

    function previewClassIcon() {
        renderIconPreview(elements.classIconPreview, elements.classIcon.value);
    }

    function previewJobIcon() {
        renderIconPreview(elements.jobIconPreview, elements.jobIcon.value);
    }

    // =============================================
    // JOB PATH MANAGEMENT
    // =============================================
    function openJobPathEditor() {
        showView('jobPath');
        renderJobPath();
    }

    function backToClassEditor() {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (cls) {
            populateClassForm(cls);
            showView('class');
        }
    }

    // =============================================
    // JOB PATH MANAGEMENT (Flat array with parentId)
    // =============================================

    function getJobsArray(cls) {
        // Flat array of all jobs in the class
        if (!cls.careerPath.jobs) {
            // Migrate from old structure if needed
            cls.careerPath.jobs = [];
            if (cls.careerPath.nodes) {
                cls.careerPath.nodes.forEach((node, levelIndex) => {
                    node.jobs.forEach((job, jobIndex) => {
                        job.parentId = levelIndex === 0 ? null :
                            cls.careerPath.nodes[levelIndex - 1]?.jobs[0]?.id || null;
                        job.order = jobIndex;
                        cls.careerPath.jobs.push(job);
                    });
                });
                delete cls.careerPath.nodes;
            }
        }
        return cls.careerPath.jobs;
    }

    function addJobLevel() {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        const jobs = getJobsArray(cls);

        // New job - parentId based on selected job or null for root
        const newJob = {
            id: generateId('job'),
            name: jobs.length === 0 ? 'Starting Job' : 'New Job',
            nameKr: '',
            icon: '⚔️',
            levelReq: jobs.length * 20 + 1,
            parentId: state.selectedJobId || null, // If a job is selected, new job is its child
            order: jobs.length,
            description: '',
            skills: []
        };

        jobs.push(newJob);
        renderJobPath();
        saveToLocalStorage();

        showToast('Job added', 'success');
    }

    function selectJob(jobId) {
        state.selectedJobId = jobId;

        const job = getJobById(jobId);
        if (job) {
            populateJobForm(job);
            showView('job');
            renderSkillList(job.skills);
        }
    }

    function populateJobForm(job) {
        elements.jobName.value = job.name || '';
        elements.jobNameKr.value = job.nameKr || '';
        elements.jobIcon.value = job.icon || '⚔️';
        elements.jobLevelReq.value = job.levelReq || 1;
        elements.jobDescription.value = job.description || '';
        previewJobIcon();

        // Populate parent dropdown
        populateParentDropdown(job);
    }

    function populateParentDropdown(currentJob) {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        const jobs = getJobsArray(cls);

        // Build options - exclude current job and its descendants
        const descendants = getDescendantIds(jobs, currentJob.id);

        let html = '<option value="">-- Root (Starting Job) --</option>';
        jobs.forEach(job => {
            if (job.id !== currentJob.id && !descendants.includes(job.id)) {
                const selected = job.id === currentJob.parentId ? 'selected' : '';
                html += `<option value="${job.id}" ${selected}>${job.name} (Lv.${job.levelReq}+)</option>`;
            }
        });

        elements.jobParent.innerHTML = html;
    }

    function getDescendantIds(jobs, parentId) {
        const descendants = [];
        const children = jobs.filter(j => j.parentId === parentId);
        children.forEach(child => {
            descendants.push(child.id);
            descendants.push(...getDescendantIds(jobs, child.id));
        });
        return descendants;
    }

    function saveJob(e) {
        e.preventDefault();

        const job = getJobById(state.selectedJobId);
        if (!job) return;

        job.name = elements.jobName.value;
        job.nameKr = elements.jobNameKr.value;
        job.icon = elements.jobIcon.value || '⚔️';
        job.levelReq = parseInt(elements.jobLevelReq.value) || 1;
        job.parentId = elements.jobParent.value || null;
        job.description = elements.jobDescription.value;

        renderJobPath();
        saveToLocalStorage();
        showToast('Job saved', 'success');
    }

    function deleteSelectedJob() {
        if (!state.selectedJobId) return;

        if (!confirm('Delete this job and all its skills? Children will be orphaned (become root jobs).')) return;

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        const jobs = getJobsArray(cls);
        const deletedId = state.selectedJobId;

        // Find and remove the job
        const jobIndex = jobs.findIndex(j => j.id === deletedId);
        if (jobIndex !== -1) {
            jobs.splice(jobIndex, 1);
        }

        // Orphan children (set their parentId to null)
        jobs.forEach(job => {
            if (job.parentId === deletedId) {
                job.parentId = null;
            }
        });

        state.selectedJobId = null;
        renderJobPath();
        showView('jobPath');
        updateSkillListState();
        saveToLocalStorage();

        showToast('Job deleted', 'success');
    }

    function moveJobUp() {
        const job = getJobById(state.selectedJobId);
        if (!job) return;

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        const jobs = getJobsArray(cls);
        const currentIndex = jobs.findIndex(j => j.id === state.selectedJobId);

        if (currentIndex > 0) {
            // Swap with previous job
            [jobs[currentIndex], jobs[currentIndex - 1]] = [jobs[currentIndex - 1], jobs[currentIndex]];
            renderJobPath();
            saveToLocalStorage();
            showToast('Job moved up', 'success');
        }
    }

    function moveJobDown() {
        const job = getJobById(state.selectedJobId);
        if (!job) return;

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        const jobs = getJobsArray(cls);
        const currentIndex = jobs.findIndex(j => j.id === state.selectedJobId);

        if (currentIndex !== -1 && currentIndex < jobs.length - 1) {
            // Swap with next job
            [jobs[currentIndex], jobs[currentIndex + 1]] = [jobs[currentIndex + 1], jobs[currentIndex]];
            renderJobPath();
            saveToLocalStorage();
            showToast('Job moved down', 'success');
        }
        showToast('Job moved down', 'success');
    }

    function copyJob() {
        const job = getJobById(state.selectedJobId);
        if (!job) return;

        // Deep clone to clipboard
        state.clipboardJob = JSON.parse(JSON.stringify(job));
        showToast('Job copied to clipboard', 'info');
    }

    function pasteJob() {
        if (!state.clipboardJob) {
            showToast('No job in clipboard', 'error');
            return;
        }

        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return;

        const jobs = getJobsArray(cls);

        // Create new job from clipboard
        const newJob = JSON.parse(JSON.stringify(state.clipboardJob));
        newJob.id = generateId('job');
        newJob.name += ' (Copy)';
        // Paste as root or child of selected job (if in path view but a job was previously selected... wait, if strictly in path view selectedJobId might be null unless we track last selected)
        // Let's simpler logic: if selectedJobId is set AND valid, paste as child. Otherwise root.
        // But backToJobPath clears selectedJobId. So it will be root.
        // However, user might want to paste as child. 
        // Logic: The paste button is in the Job Path toolbar. Typically user sees the tree.
        // If they click a node (selecting it), they go to Job Editor. Paste btn is not there.
        // So Paste is only available in Job Path view where selectedJobId is null.
        // So pasting will always be Root unless we change how selection works.
        // For now: Always paste as Root node.
        newJob.parentId = null;
        newJob.order = jobs.length;

        jobs.push(newJob);
        renderJobPath();
        saveToLocalStorage();

        showToast('Job pasted', 'success');
    }

    function backToJobPath() {
        showView('jobPath');
        renderJobPath();
        state.selectedJobId = null;
        updateSkillListState();
    }

    function renderJobPath() {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) {
            elements.jobPathContainer.innerHTML = '';
            return;
        }

        const jobs = getJobsArray(cls);

        if (jobs.length === 0) {
            elements.jobPathContainer.innerHTML = `
                <div class="empty-state-large">
                    <span class="empty-icon">⚔️</span>
                    <h3>No Jobs</h3>
                    <p>Click "Add Job" to create the first job</p>
                </div>
            `;
            return;
        }

        // Build job tree for rendering
        const rootJobs = jobs.filter(j => !j.parentId);

        let html = '<div class="job-path-tree">';
        html += renderJobTree(jobs, rootJobs, 0);
        html += '</div>';

        elements.jobPathContainer.innerHTML = html;
    }

    function renderJobTree(allJobs, jobsAtLevel, depth) {
        if (jobsAtLevel.length === 0) return '';

        let html = `<div class="job-tree-level" style="--depth: ${depth}">`;

        jobsAtLevel.forEach((job, index) => {
            const children = allJobs.filter(j => j.parentId === job.id);
            const hasChildren = children.length > 0;

            html += `
                <div class="job-tree-node">
                    <div class="job-node ${job.id === state.selectedJobId ? 'selected' : ''}" 
                         onclick="window.selectJob('${job.id}')">
                        <div class="job-node-icon">${renderIconHtml(job.icon, '⚔️')}</div>
                        <div class="job-node-info">
                            <div class="job-node-name">${job.name}</div>
                            <div class="job-node-level">Lv.${job.levelReq}+</div>
                        </div>
                    </div>
                    ${hasChildren ? `
                        <div class="job-children">
                            <div class="job-connector-line"></div>
                            ${renderJobTree(allJobs, children, depth + 1)}
                        </div>
                    ` : ''}
                </div>
            `;
        });

        html += '</div>';
        return html;
    }

    // =============================================
    // SKILL CRUD
    // =============================================
    function openSkillModalForNew() {
        state.editingSkillIndex = null;

        elements.skillName.value = '';
        elements.skillLevel.value = 1;
        elements.skillWeapon.value = '공용';
        document.querySelector('input[name="skillType"][value="active"]').checked = true;
        elements.skillDescription.value = '';
        elements.skillIcon.value = '';
        elements.skillIconPreview.style.display = 'none';
        elements.skillAnimation.value = '';
        elements.skillAnimationPreview.style.display = 'none';

        elements.deleteSkillBtn.style.display = 'none';
        elements.skillModal.classList.add('active');
    }

    function openSkillModalForEdit(skillIndex) {
        const job = getJobById(state.selectedJobId);
        if (!job || !job.skills[skillIndex]) return;

        state.editingSkillIndex = skillIndex;
        const skill = job.skills[skillIndex];

        elements.skillName.value = skill.name || '';
        elements.skillLevel.value = extractSkillLevel(skill) || 1;
        elements.skillWeapon.value = extractSkillWeapon(skill) || '공용';

        const type = extractSkillType(skill);
        document.querySelector(`input[name="skillType"][value="${type}"]`).checked = true;

        elements.skillDescription.value = extractSkillDescription(skill) || '';
        elements.skillIcon.value = skill.icon || '';
        previewSkillIcon();
        elements.skillAnimation.value = skill.animation || '';
        previewSkillAnimation();

        elements.deleteSkillBtn.style.display = 'block';
        elements.skillModal.classList.add('active');
    }

    function closeSkillModal() {
        elements.skillModal.classList.remove('active');
        state.editingSkillIndex = null;
    }

    function saveSkill(e) {
        e.preventDefault();

        const job = getJobById(state.selectedJobId);
        if (!job) return;

        const skillType = document.querySelector('input[name="skillType"]:checked').value;

        const skillData = {
            id: elements.skillName.value,
            name: elements.skillName.value,
            icon: elements.skillIcon.value,
            animation: elements.skillAnimation.value,
            description: [
                { '이름': elements.skillName.value },
                { '공력': elements.skillLevel.value.toString() },
                { '무기종류': elements.skillWeapon.value },
                { '계열': skillType === 'active' ? '외공[Active]' : '내공[Passive]' },
                { '내용': elements.skillDescription.value }
            ]
        };

        if (state.editingSkillIndex !== null) {
            job.skills[state.editingSkillIndex] = skillData;
        } else {
            job.skills.push(skillData);
        }

        renderSkillList(job.skills);
        closeSkillModal();
        saveToLocalStorage();

        showToast('Skill saved', 'success');
    }

    function deleteSelectedSkill() {
        if (state.editingSkillIndex === null) return;

        if (!confirm('Delete this skill?')) return;

        const job = getJobById(state.selectedJobId);
        if (!job) return;

        job.skills.splice(state.editingSkillIndex, 1);

        renderSkillList(job.skills);
        closeSkillModal();
        saveToLocalStorage();

        showToast('Skill deleted', 'success');
    }

    function renderSkillList(skills) {
        if (!skills || skills.length === 0) {
            elements.skillList.style.display = 'none';
            elements.skillEmptyState.style.display = 'block';
            elements.skillEmptyState.textContent = 'No skills yet. Click + to add.';
            return;
        }

        elements.skillEmptyState.style.display = 'none';
        elements.skillList.style.display = 'flex';

        elements.skillList.innerHTML = skills.map((skill, index) => {
            const type = extractSkillType(skill);
            return `
                <div class="skill-item" data-index="${index}" draggable="true">
                    <img class="skill-item-icon" src="${skill.icon || ''}" alt="${skill.name}" 
                         onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22/>'">
                    <div class="skill-item-info">
                        <div class="skill-item-name">${skill.name}</div>
                        <div class="skill-item-meta">
                            <span class="skill-item-badge ${type}">${type}</span>
                            <span>Lv.${extractSkillLevel(skill)}</span>
                        </div>
                    </div>
                    <div class="skill-item-actions">
                        <button class="skill-item-btn" onclick="window.openSkillEdit(${index})" title="Edit">✏️</button>
                        <button class="skill-item-btn delete" onclick="window.deleteSkill(${index})" title="Delete">🗑️</button>
                    </div>
                </div>
            `;
        }).join('');

        setupSkillDragDrop();
    }

    function updateSkillListState() {
        if (state.selectedJobId) {
            const job = getJobById(state.selectedJobId);
            if (job) {
                elements.addSkillBtn.disabled = false;
                renderSkillList(job.skills);
                return;
            }
        }

        elements.addSkillBtn.disabled = true;
        elements.skillList.style.display = 'none';
        elements.skillEmptyState.style.display = 'block';
        elements.skillEmptyState.textContent = 'Select a job to view skills';
    }

    function setupSkillDragDrop() {
        const items = elements.skillList.querySelectorAll('.skill-item');
        let draggedItem = null;

        items.forEach(item => {
            item.addEventListener('dragstart', () => {
                draggedItem = item;
                item.classList.add('dragging');
            });

            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
                draggedItem = null;
            });

            item.addEventListener('dragover', (e) => {
                e.preventDefault();
                const afterElement = getDragAfterElement(elements.skillList, e.clientY);
                if (afterElement === null) {
                    elements.skillList.appendChild(draggedItem);
                } else {
                    elements.skillList.insertBefore(draggedItem, afterElement);
                }
            });
        });

        elements.skillList.addEventListener('dragend', () => {
            // Update skill order in data
            const job = getJobById(state.selectedJobId);
            if (!job) return;

            const newOrder = [];
            elements.skillList.querySelectorAll('.skill-item').forEach(item => {
                const index = parseInt(item.dataset.index);
                newOrder.push(job.skills[index]);
            });

            job.skills = newOrder;
            renderSkillList(job.skills);
            saveToLocalStorage();
        });
    }

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.skill-item:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset, element: child };
            }
            return closest;
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    function previewSkillIcon() {
        const url = elements.skillIcon.value;
        if (url) {
            elements.skillIconPreview.src = url;
            elements.skillIconPreview.style.display = 'block';
            elements.skillIconPreview.onerror = () => {
                elements.skillIconPreview.style.display = 'none';
            };
        } else {
            elements.skillIconPreview.style.display = 'none';
        }
    }

    function previewSkillAnimation() {
        const url = elements.skillAnimation.value;
        if (url) {
            elements.skillAnimationPreview.src = url;
            elements.skillAnimationPreview.style.display = 'block';
            elements.skillAnimationPreview.onerror = () => {
                elements.skillAnimationPreview.style.display = 'none';
            };
        } else {
            elements.skillAnimationPreview.style.display = 'none';
        }
    }

    // =============================================
    // SKILL DATA HELPERS
    // =============================================
    function extractSkillLevel(skill) {
        if (Array.isArray(skill.description)) {
            const item = skill.description.find(d => d['공력']);
            return item ? item['공력'] : '1';
        }
        return '1';
    }

    function extractSkillWeapon(skill) {
        if (Array.isArray(skill.description)) {
            const item = skill.description.find(d => d['무기종류']);
            return item ? item['무기종류'] : '공용';
        }
        return '공용';
    }

    function extractSkillType(skill) {
        if (Array.isArray(skill.description)) {
            const item = skill.description.find(d => d['계열']);
            if (item) {
                return item['계열'].includes('Passive') ? 'passive' : 'active';
            }
        }
        return 'active';
    }

    function extractSkillDescription(skill) {
        if (Array.isArray(skill.description)) {
            const item = skill.description.find(d => d['내용']);
            return item ? item['내용'] : '';
        }
        return typeof skill.description === 'string' ? skill.description : '';
    }

    // =============================================
    // IMPORT / EXPORT
    // =============================================
    function openImportModal() {
        elements.importModal.classList.add('active');
    }

    function closeImportModal() {
        elements.importModal.classList.remove('active');
    }

    function triggerFileInput() {
        elements.fileInput.click();
    }

    function handleFileImport(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            try {
                let data;
                // Check if it's the exported JS file format
                if (content.includes('window.GAME_DATA')) {
                    // Extract JSON object from JS assignment
                    // Find the assignment to the specific language key, e.g., window.GAME_DATA['vi'] = {
                    const assignmentIndex = content.indexOf("window.GAME_DATA['");
                    // Fallback for double quotes just in case
                    const effectiveAssignmentIndex = assignmentIndex !== -1 ? assignmentIndex : content.indexOf('window.GAME_DATA["');

                    if (effectiveAssignmentIndex !== -1) {
                        const jsonStart = content.indexOf('{', effectiveAssignmentIndex);
                        const jsonEnd = content.lastIndexOf('}');
                        if (jsonStart !== -1 && jsonEnd !== -1) {
                            const jsonString = content.substring(jsonStart, jsonEnd + 1);
                            data = JSON.parse(jsonString);
                        } else {
                            throw new Error('Could not find valid JSON object in JS file');
                        }
                    } else {
                        // Fallback: try finding the last assignment if specific pattern fails
                        const lastEqualIndex = content.lastIndexOf('=');
                        const jsonStart = content.indexOf('{', lastEqualIndex);
                        const jsonEnd = content.lastIndexOf('}');
                        if (jsonStart !== -1 && jsonEnd !== -1) {
                            const jsonString = content.substring(jsonStart, jsonEnd + 1);
                            data = JSON.parse(jsonString);
                        } else {
                            throw new Error('Could not identify data assignment in JS file');
                        }
                    }
                } else {
                    // Assume standard JSON
                    data = JSON.parse(content);
                }

                importData(data);
                closeImportModal();
            } catch (error) {
                console.error('Import error:', error);
                showToast('Invalid file format. Please select a valid JSON or exported JS file.', 'error');
            }
        };
        reader.readAsText(file);
        e.target.value = ''; // Reset input
    }

    async function importFromGameData() {
        try {
            const response = await fetch('data/game-data.json');
            if (!response.ok) throw new Error('File not found');

            const data = await response.json();
            importData(data);
            closeImportModal();
        } catch (error) {
            showToast('Could not load game-data.json', 'error');
        }
    }

    function importData(data) {
        if (!data.regions || !Array.isArray(data.regions)) {
            showToast('Invalid data format', 'error');
            return;
        }

        state.regions = data.regions;
        state.selectedRegionId = null;
        state.selectedClassId = null;
        state.selectedJobId = null;

        renderRegionList();
        updateClassListState();
        updateSkillListState();
        showView('empty');
        saveToLocalStorage();

        showToast(`Imported ${state.regions.length} regions`, 'success');
    }

    function migrateAllClasses() {
        state.regions.forEach(region => {
            region.classes.forEach(cls => {
                getJobsArray(cls); // This helper handles migration
            });
        });
    }

    function exportData() {
        migrateAllClasses();
        const language = state.currentLanguage;
        const filename = `game-data-${language}.js`;

        const data = {
            regions: state.regions,
            app: {
                title: `SSO Skill Previewer - ${language.toUpperCase()}`,
                copyright: '© 2026'
            },
            ui: {
                skillTypes: {
                    active: { label: 'Active' },
                    passive: { label: 'Passive' },
                    buff: { label: 'Buff' }
                }
            }
        };

        // Generate JS file with GAME_DATA wrapper
        const jsContent = `/**
 * SSO Game Data - ${language.toUpperCase()}
 * Auto-generated from data-entry.html
 * Generated: ${new Date().toISOString()}
 */

window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA['${language}'] = ${JSON.stringify(data, null, 2)};

console.log('Game data (${language}) loaded via script tag');
`;

        const blob = new Blob([jsContent], { type: 'application/javascript' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast(`Exported to ${filename}`, 'success');
    }

    // =============================================
    // PREVIEW MODAL
    // =============================================
    function getPreviewData() {
        migrateAllClasses();
        const language = state.currentLanguage;
        return {
            regions: state.regions,
            app: {
                title: `SSO Skill Previewer - ${language.toUpperCase()}`,
                copyright: '© 2026'
            },
            ui: {
                skillTypes: {
                    active: { label: 'Active' },
                    passive: { label: 'Passive' },
                    buff: { label: 'Buff' }
                }
            }
        };
    }

    function openPreviewModal() {
        elements.previewModal.classList.add('active');
        refreshPreview();
    }

    function closePreviewModal() {
        elements.previewModal.classList.remove('active');
        elements.previewFrame.src = 'about:blank';
    }

    function refreshPreview() {
        const language = state.currentLanguage;
        const data = getPreviewData();

        // Create a modified version of index.html that injects the current data
        const previewHtml = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Preview - SSO Skill Previewer</title>
    <link rel="stylesheet" href="css/style.css">
    <script>
        window.GAME_DATA = window.GAME_DATA || {};
        window.GAME_DATA['${language}'] = ${JSON.stringify(data)};
        localStorage.setItem('sso-language', '${language}');
    </script>
</head>
<body>
    <script>
        // Redirect to the actual index.html after setting data
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#0f0f1a;color:white;font-family:sans-serif;"><h2>Loading preview...</h2></div>';
    </script>
</body>
</html>`;

        const blob = new Blob([previewHtml], { type: 'text/html' });
        const blobUrl = URL.createObjectURL(blob);

        // Use simple iframe navigation with data injection
        elements.previewFrame.src = 'index.html';

        // Wait for iframe to load, then inject data
        elements.previewFrame.onload = function () {
            try {
                const win = elements.previewFrame.contentWindow;
                win.GAME_DATA = win.GAME_DATA || {};
                win.GAME_DATA[language] = data;
                win.localStorage.setItem('sso-language', language);
                // Trigger re-initialization if app is loaded
                if (win.location && win.document.readyState === 'complete') {
                    win.location.reload();
                }
            } catch (e) {
                console.log('Cross-origin restriction - preview will use current saved data');
            }
        };

        showToast('Preview updated', 'success');
    }

    function openPreviewInNewTab() {
        const language = state.currentLanguage;
        const data = getPreviewData();

        // Open index.html in new tab - it will use localStorage data
        localStorage.setItem('sso-language', language);
        localStorage.setItem('sso-preview-data', JSON.stringify(data));

        window.open('index.html', '_blank');
        showToast('Opened in new tab', 'success');
    }

    function clearAllData() {
        if (!confirm('Clear ALL data? This cannot be undone.')) return;

        state.regions = [];
        state.selectedRegionId = null;
        state.selectedClassId = null;
        state.selectedJobId = null;

        renderRegionList();
        updateClassListState();
        updateSkillListState();
        showView('empty');
        saveToLocalStorage();

        showToast('All data cleared', 'success');
    }

    function handleLanguageChange(e) {
        state.currentLanguage = e.target.value;
        saveToLocalStorage();
    }

    // =============================================
    // LOCAL STORAGE
    // =============================================
    function saveToLocalStorage() {
        const data = {
            regions: state.regions,
            currentLanguage: state.currentLanguage
        };
        localStorage.setItem('sso-data-entry', JSON.stringify(data));
    }

    function loadFromLocalStorage() {
        const saved = localStorage.getItem('sso-data-entry');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                state.regions = data.regions || [];
                state.currentLanguage = data.currentLanguage || 'ko';
                elements.languageSelect.value = state.currentLanguage;
            } catch (e) {
                console.error('Failed to load from localStorage:', e);
            }
        }
    }

    // =============================================
    // HELPERS
    // =============================================
    function generateId(prefix) {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    function getRegionById(id) {
        return state.regions.find(r => r.id === id);
    }

    function getJobById(jobId) {
        const region = getRegionById(state.selectedRegionId);
        if (!region) return null;

        const cls = region.classes.find(c => c.id === state.selectedClassId);
        if (!cls) return null;

        const jobs = getJobsArray(cls);
        return jobs.find(j => j.id === jobId) || null;
    }

    function showToast(message, type = 'success') {
        elements.toast.textContent = message;
        elements.toast.className = `toast ${type} show`;

        setTimeout(() => {
            elements.toast.classList.remove('show');
        }, 3000);
    }

    // =============================================
    // GLOBAL FUNCTIONS (for onclick handlers)
    // =============================================
    window.selectRegion = selectRegion;
    window.selectClass = selectClass;
    window.selectJob = selectJob;
    window.openSkillEdit = openSkillModalForEdit;
    window.deleteSkill = (index) => {
        if (!confirm('Delete this skill?')) return;
        const job = getJobById(state.selectedJobId);
        if (job) {
            job.skills.splice(index, 1);
            renderSkillList(job.skills);
            saveToLocalStorage();
            showToast('Skill deleted', 'success');
        }
    };

    // =============================================
    // INITIALIZE
    // =============================================
    document.addEventListener('DOMContentLoaded', init);
})();
