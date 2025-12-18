// Application State
const AppState = {
    currentUser: null,
    ethnicGroups: [],
    currentView: 'home',
    isAdmin: false,
    nextId: 1
};

// Sample Data
const sampleEthnicGroups = [
    {
        id: 1,
        name: "Tagalog",
        description: "The Tagalog people are the largest ethnic group in the Philippines, primarily residing in the regions of Central Luzon, Calabarzon, and Metro Manila. They have played a significant role in Philippine history and culture.",
        population: "30 million",
        region: "Luzon",
        language: "Tagalog, Filipino",
        culture: "Tagalog culture is a blend of indigenous Austronesian traditions with Spanish, American, and Chinese influences.",
        traditions: "Traditional celebrations include festivals like Pahiyas in Quezon, Flores de Mayo, and Santacruzan.",
        image: "https://www.shutterstock.com/shutterstock/photos/2065784621/display_1500/stock-photo-a-group-of-six-young-and-dynamic-friends-from-late-teens-to-early-s-in-a-single-file-giving-a-2065784621.jpg",
        featured: true
    },
    {
        id: 2,
        name: "Cebuano",
        description: "The Cebuano people are the second largest ethnic group in the Philippines, primarily inhabiting the Central Visayas, parts of Eastern Visayas, and most of Mindanao.",
        population: "20 million",
        region: "Visayas",
        language: "Cebuano, Filipino",
        culture: "Cebuano culture places high value on family, religion, and business.",
        traditions: "Famous for the Sinulog Festival in honor of Santo Niño.",
        image: "https://www.shutterstock.com/shutterstock/photos/1788396182/display_1500/stock-photo-participants-in-the-grandest-sinulog-festival-in-cebu-philippines-on-january-contingent-1788396182.jpg",
        featured: true
    },
    {
        id: 3,
        name: "Ilocano",
        description: "The Ilocano people are the third largest ethnic group, primarily from the Ilocos Region in northwestern Luzon.",
        population: "8 million",
        region: "Luzon",
        language: "Ilocano, Filipino",
        culture: "Ilocano culture emphasizes frugality, hard work, and resilience.",
        traditions: "Known for the Kannawidan Festival and the celebration of Pamulinawen Festival.",
        image: "https://www.shutterstock.com/shutterstock/photos/1749651887/display_1500/stock-photo-vigan-ilocos-sur-philippines-september-calle-crisologo-at-day-a-horse-calesa-1749651887.jpg",
        featured: true
    },
    {
        id: 4,
        name: "Hiligaynon/Ilonggo",
        description: "The Hiligaynon people, also known as Ilonggos, primarily inhabit Western Visayas.",
        population: "7 million",
        region: "Visayas",
        language: "Hiligaynon, Filipino",
        culture: "Hiligaynon culture is characterized by its laid-back atmosphere, strong family values, and love for music and arts.",
        traditions: "Famous for the Dinagyang Festival in Iloilo and the MassKara Festival in Bacolod.",
        image: "",
        featured: false
    },
    {
        id: 5,
        name: "Bicolano",
        description: "The Bicolano people inhabit the Bicol Region in southeastern Luzon.",
        population: "6 million",
        region: "Luzon",
        language: "Bikol languages, Filipino",
        culture: "Bicolano culture is heavily influenced by Spanish Catholicism and is known for its spicy cuisine.",
        traditions: "Famous for the Peñafrancia Festival in Naga City and the Magayon Festival in Albay.",
        image: "",
        featured: false
    },
    {
        id: 6,
        name: "Waray",
        description: "The Waray people inhabit the Eastern Visayas region, particularly Samar and Leyte islands.",
        population: "3.5 million",
        region: "Visayas",
        language: "Waray, Filipino",
        culture: "Waray culture is characterized by its strong sense of community, bravery in the face of adversity.",
        traditions: "Known for the Sangyaw Festival and the celebration of Pintados-Kasadyaan Festival.",
        image: "",
        featured: false
    },
    {
        id: 7,
        name: "Moro",
        description: "The Moro people comprise various Islamized ethnolinguistic groups in Mindanao including Tausug, Maranao, and Maguindanao.",
        population: "5 million",
        region: "Mindanao",
        language: "Various (Tausug, Maranao, Maguindanao, etc.), Filipino",
        culture: "Moro culture is characterized by its Islamic traditions, intricate art forms, and strong martial traditions.",
        traditions: "Traditional practices include the 'kanduli' (thanksgiving feast), 'pagkawin' (wedding ceremonies), and various Islamic festivals.",
        image: "https://www.shutterstock.com/shutterstock/photos/9001648/display_1500/stock-photo-traditional-folk-dancers-in-the-saulug-de-tanjay-parade-in-negros-oriental-vasayas-philippines-9001648.jpg",
        featured: true
    },
    {
        id: 8,
        name: "Kapampangan",
        description: "The Kapampangan people are from the Central Luzon region, particularly Pampanga province, known as the culinary capital of the Philippines.",
        population: "2.5 million",
        region: "Luzon",
        language: "Kapampangan, Filipino",
        culture: "Kapampangan culture is rich in culinary arts, crafts, and religious festivals.",
        traditions: "Famous for the Giant Lantern Festival (Ligligan Parul) and various Lenten rituals.",
        image: "",
        featured: false
    }
];

// Admin Credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// DOM Elements
const DOM = {
    // Sections
    sections: document.querySelectorAll('.section'),
    
    // Navigation
    navLinks: document.querySelectorAll('.nav-link'),
    menuToggle: document.querySelector('.menu-toggle'),
    nav: document.querySelector('.nav'),
    
    // Auth Elements
    authButtons: document.getElementById('auth-buttons'),
    adminSection: document.getElementById('admin-section'),
    adminName: document.getElementById('admin-name'),
    currentAdmin: document.getElementById('current-admin'),
    
    // Buttons
    loginBtn: document.getElementById('login-btn'),
    logoutBtn: document.getElementById('logout-btn'),
    adminPanelBtn: document.getElementById('admin-panel-btn'),
    addGroupBtn: document.getElementById('add-group-btn'),
    manageGroupsBtn: document.getElementById('manage-groups-btn'),
    
    // Content Areas
    adminContent: document.getElementById('admin-content'),
    featuredGroups: document.getElementById('featured-groups'),
    allGroups: document.getElementById('all-groups'),
    
    // Search and Filter
    searchInput: document.getElementById('search-input'),
    regionFilter: document.getElementById('region-filter'),
    sortFilter: document.getElementById('sort-filter'),
    
    // Modals
    modals: document.querySelectorAll('.modal'),
    groupModal: document.getElementById('group-modal'),
    loginModal: document.getElementById('login-modal'),
    groupFormModal: document.getElementById('group-form-modal'),
    
    // Forms
    loginForm: document.getElementById('login-form'),
    ethnicGroupForm: document.getElementById('ethnic-group-form'),
    
    // Form Elements
    formTitle: document.getElementById('form-title'),
    formSubmitBtn: document.getElementById('form-submit-btn'),
    formCancelBtn: document.getElementById('form-cancel-btn')
};

// LocalStorage util
const Storage = {
    getEthnicGroups() {
        const groups = localStorage.getItem('ethnic_groups');
        if (groups) {
            const parsed = JSON.parse(groups);
 
            if (parsed.length > 0) {
                AppState.nextId = Math.max(...parsed.map(g => g.id)) + 1;
            }
            return parsed;
        }
        return [];
    },

    saveEthnicGroups(groups) {
        localStorage.setItem('ethnic_groups', JSON.stringify(groups));
    },

    getCurrentUser() {
        return localStorage.getItem('current_user');
    },

    setCurrentUser(username) {
        localStorage.setItem('current_user', username);
    },

    clearCurrentUser() {
        localStorage.removeItem('current_user');
    },


    getNextId() {
        return parseInt(localStorage.getItem('next_id')) || AppState.nextId;
    },

    saveNextId(id) {
        localStorage.setItem('next_id', id.toString());
    }
};


function initApp() {
    console.log('Initializing application...');
    
   
    AppState.ethnicGroups = Storage.getEthnicGroups();
    if (AppState.ethnicGroups.length === 0) {
        console.log('Loading sample data...');
        AppState.ethnicGroups = [...sampleEthnicGroups];
        Storage.saveEthnicGroups(AppState.ethnicGroups);
        AppState.nextId = Math.max(...sampleEthnicGroups.map(g => g.id)) + 1;
    } else {
        AppState.nextId = Storage.getNextId();
    }

    // Check if user is logged in
    const savedUser = Storage.getCurrentUser();
    if (savedUser === ADMIN_CREDENTIALS.username) {
        AppState.currentUser = savedUser;
        AppState.isAdmin = true;
        updateAuthUI();
    }


    renderFeaturedGroups();
    renderAllGroups();


    setupEventListeners();
    
    // Show home section
    switchView('home');
    
    console.log('Application initialized successfully');
}

// Render Featured Groups
function renderFeaturedGroups() {
    if (!DOM.featuredGroups) return;
    
    const featured = AppState.ethnicGroups.filter(group => group.featured);
    
    if (featured.length === 0) {
        DOM.featuredGroups.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-star"></i>
                <h3>No Featured Groups</h3>
                <p>Mark some ethnic groups as featured to display them here</p>
            </div>
        `;
    } else {
        DOM.featuredGroups.innerHTML = featured.map(group => createGroupCard(group)).join('');
    }
}

// Render All Groups
function renderAllGroups() {
    if (!DOM.allGroups) return;
    
    const groups = filterAndSortGroups();
    
    if (groups.length === 0) {
        DOM.allGroups.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No ethnic groups found</h3>
                <p>Try changing your search or filter criteria</p>
            </div>
        `;
    } else {
        DOM.allGroups.innerHTML = groups.map(group => createGroupCard(group)).join('');
    }
}

// Create Group Card HTML
function createGroupCard(group) {
    const defaultImage = 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60';
    const imageUrl = group.image && isValidUrl(group.image) ? group.image : defaultImage;
    
    return `
        <div class="ethnic-card" data-id="${group.id}">
            <div class="ethnic-image" style="background-image: url('${imageUrl}')" 
                 onerror="this.style.backgroundImage = 'url(${defaultImage})'">
                ${group.featured ? '<span class="featured-badge"><i class="fas fa-star"></i> Featured</span>' : ''}
            </div>
            <div class="ethnic-content">
                <h3>${group.name}</h3>
                <div class="ethnic-meta">
                    <span><i class="fas fa-users"></i> ${group.population || 'Unknown'}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${group.region}</span>
                    <span><i class="fas fa-comments"></i> ${group.language}</span>
                </div>
                <p class="ethnic-description">${group.description.substring(0, 150)}...</p>
                <div class="ethnic-actions">
                    <button class="btn btn-primary btn-sm view-detail" data-id="${group.id}">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    ${AppState.isAdmin ? `
                        <button class="btn btn-secondary btn-sm edit-group" data-id="${group.id}">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-danger btn-sm delete-group" data-id="${group.id}">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Filter and Sort Groups
function filterAndSortGroups() {
    const searchTerm = DOM.searchInput ? DOM.searchInput.value.toLowerCase() : '';
    const region = DOM.regionFilter ? DOM.regionFilter.value : '';
    const sortBy = DOM.sortFilter ? DOM.sortFilter.value : 'name';

    let filtered = [...AppState.ethnicGroups];

    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(group => 
            group.name.toLowerCase().includes(searchTerm) ||
            group.description.toLowerCase().includes(searchTerm) ||
            group.region.toLowerCase().includes(searchTerm) ||
            group.language.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by region
    if (region) {
        filtered = filtered.filter(group => group.region === region);
    }

    // Sort groups
    filtered.sort((a, b) => {
        if (sortBy === 'name') {
            return a.name.localeCompare(b.name);
        } else if (sortBy === 'population') {
            const popA = parsePopulation(a.population);
            const popB = parsePopulation(b.population);
            return popB - popA;
        }
        return 0;
    });

    return filtered;
}

// Parse population strings
function parsePopulation(popStr) {
    if (!popStr) return 0;
    

    const numStr = popStr.replace(/[^\d.]/g, '');
    const number = parseFloat(numStr);
    

    if (popStr.toLowerCase().includes('million')) {
        return number * 1000000;
    } else if (popStr.toLowerCase().includes('billion')) {
        return number * 1000000000;
    }
    
    return number || 0;
}

// Show Group Detail
function showGroupDetail(id) {
    const group = AppState.ethnicGroups.find(g => g.id === id);
    if (!group) {
        showNotification('Group not found!', 'error');
        return;
    }

    const modalBody = document.getElementById('modal-body');
    const defaultImage = 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60';
    const imageUrl = group.image && isValidUrl(group.image) ? group.image : defaultImage;
    
    modalBody.innerHTML = `
        <div class="group-detail">
            <div class="group-image" style="background-image: url('${imageUrl}')"
                 onerror="this.style.backgroundImage = 'url(${defaultImage})'">
                ${group.featured ? '<span class="featured-badge"><i class="fas fa-star"></i> Featured Group</span>' : ''}
            </div>
            <div class="group-info">
                <h2>${group.name}</h2>
                <div class="group-meta">
                    <p><strong>Population:</strong> ${group.population || 'Unknown'}</p>
                    <p><strong>Region:</strong> ${group.region}</p>
                    <p><strong>Language:</strong> ${group.language}</p>
                </div>
                <div class="group-description">
                    <h3>Overview</h3>
                    <p>${group.description}</p>
                </div>
                ${group.culture ? `
                    <div class="group-culture">
                        <h3>Culture</h3>
                        <p>${group.culture}</p>
                    </div>
                ` : ''}
                ${group.traditions ? `
                    <div class="group-traditions">
                        <h3>Traditions</h3>
                        <p>${group.traditions}</p>
                    </div>
                ` : ''}
                <div class="group-actions">
                    <button class="btn btn-primary" id="close-detail">
                        <i class="fas fa-times"></i> Close
                    </button>
                    ${AppState.isAdmin ? `
                        <button class="btn btn-secondary edit-group" data-id="${group.id}">
                            <i class="fas fa-edit"></i> Edit Group
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    showModal(DOM.groupModal);
    
    // Add event listeners for buttons in the modal
    document.getElementById('close-detail').addEventListener('click', () => {
        hideModal(DOM.groupModal);
    });
    
    const editBtn = modalBody.querySelector('.edit-group');
    if (editBtn) {
        editBtn.addEventListener('click', () => {
            hideModal(DOM.groupModal);
            showGroupForm(id);
        });
    }
}

// Show Add/Edit Form
function showGroupForm(id = null) {
    const group = id ? AppState.ethnicGroups.find(g => g.id === id) : null;
    
    if (group) {
        // Edit mode
        document.getElementById('edit-id').value = group.id;
        document.getElementById('group-name').value = group.name;
        document.getElementById('group-description').value = group.description;
        document.getElementById('group-population').value = group.population || '';
        document.getElementById('group-region').value = group.region;
        document.getElementById('group-language').value = group.language;
        document.getElementById('group-culture').value = group.culture || '';
        document.getElementById('group-traditions').value = group.traditions || '';
        document.getElementById('group-image').value = group.image || '';
        document.getElementById('group-featured').checked = group.featured || false;
        
        DOM.formTitle.textContent = 'Edit Ethnic Group';
        DOM.formSubmitBtn.textContent = 'Update Group';
        DOM.formSubmitBtn.innerHTML = '<i class="fas fa-save"></i> Update Group';
    } else {
        // Add mode
        document.getElementById('ethnic-group-form').reset();
        document.getElementById('edit-id').value = '';
        document.getElementById('group-region').value = '';
        document.getElementById('group-featured').checked = false;
        
        DOM.formTitle.textContent = 'Add New Ethnic Group';
        DOM.formSubmitBtn.textContent = 'Add Group';
        DOM.formSubmitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Group';
    }
    
    showModal(DOM.groupFormModal);
}

// Handle Form Submission
function handleGroupFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('edit-id').value;
    const name = document.getElementById('group-name').value.trim();
    const description = document.getElementById('group-description').value.trim();
    const population = document.getElementById('group-population').value.trim();
    const region = document.getElementById('group-region').value;
    const language = document.getElementById('group-language').value.trim();
    const culture = document.getElementById('group-culture').value.trim();
    const traditions = document.getElementById('group-traditions').value.trim();
    const image = document.getElementById('group-image').value.trim();
    const featured = document.getElementById('group-featured').checked;

    // Validation
    if (!name || !description || !region || !language) {
        showNotification('Please fill in all required fields (Name, Description, Region, Language).', 'error');
        return;
    }

    if (image && !isValidUrl(image)) {
        showNotification('Please enter a valid image URL or leave it empty for default image.', 'error');
        return;
    }

    if (id) {
        // Update existing group
        const index = AppState.ethnicGroups.findIndex(g => g.id === parseInt(id));
        if (index !== -1) {
            AppState.ethnicGroups[index] = {
                ...AppState.ethnicGroups[index],
                name,
                description,
                population: population || 'Unknown',
                region,
                language,
                culture: culture || '',
                traditions: traditions || '',
                image: image || '',
                featured
            };
            showNotification('Ethnic group updated successfully!', 'success');
        }
    } else {
        // Add new group
        const newId = AppState.nextId++;
        AppState.ethnicGroups.push({
            id: newId,
            name,
            description,
            population: population || 'Unknown',
            region,
            language,
            culture: culture || '',
            traditions: traditions || '',
            image: image || '',
            featured
        });
        Storage.saveNextId(AppState.nextId);
        showNotification('Ethnic group added successfully!', 'success');
    }

    // Save to localStorage
    Storage.saveEthnicGroups(AppState.ethnicGroups);
    
    // Update UI
    renderFeaturedGroups();
    renderAllGroups();
    
    // Close modal and update admin panel if needed
    hideModal(DOM.groupFormModal);
    
    if (AppState.currentView === 'admin-panel') {
        renderManageGroups();
    }
}

// Delete Group
function deleteGroup(id) {
    if (!confirm('Are you sure you want to delete this ethnic group? This action cannot be undone.')) {
        return;
    }
    
    const initialLength = AppState.ethnicGroups.length;
    AppState.ethnicGroups = AppState.ethnicGroups.filter(group => group.id !== id);
    
    if (AppState.ethnicGroups.length < initialLength) {
        Storage.saveEthnicGroups(AppState.ethnicGroups);
        showNotification('Ethnic group deleted successfully!', 'success');
        
        renderFeaturedGroups();
        renderAllGroups();
        
        if (AppState.currentView === 'admin-panel') {
            renderManageGroups();
        }
    } else {
        showNotification('Failed to delete ethnic group.', 'error');
    }
}

// Render Manage Groups Table
function renderManageGroups() {
    if (!DOM.adminContent) return;
    
    if (AppState.ethnicGroups.length === 0) {
        DOM.adminContent.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No Ethnic Groups</h3>
                <p>Add your first ethnic group to get started</p>
                <button class="btn btn-primary mt-2" id="add-first-group">
                    <i class="fas fa-plus"></i> Add First Group
                </button>
            </div>
        `;
        
        document.getElementById('add-first-group')?.addEventListener('click', () => {
            showGroupForm();
        });
    } else {
        DOM.adminContent.innerHTML = `
            <div class="admin-table">
                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Region</th>
                                <th>Population</th>
                                <th>Featured</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${AppState.ethnicGroups.map(group => `
                                <tr>
                                    <td><strong>${group.name}</strong></td>
                                    <td>${group.region}</td>
                                    <td>${group.population || 'Unknown'}</td>
                                    <td>
                                        ${group.featured ? 
                                            '<span class="featured-badge"><i class="fas fa-star"></i> Featured</span>' : 
                                            '<span class="text-muted">No</span>'}
                                    </td>
                                    <td>
                                        <div class="btn-group">
                                            <button class="btn btn-primary btn-sm view-detail" data-id="${group.id}">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button class="btn btn-secondary btn-sm edit-group" data-id="${group.id}">
                                                <i class="fas fa-edit"></i>
                                            </button>
                                            <button class="btn btn-danger btn-sm delete-group" data-id="${group.id}">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }
}

// Handle Login
function handleLogin(username, password) {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        AppState.currentUser = username;
        AppState.isAdmin = true;
        Storage.setCurrentUser(username);
        updateAuthUI();
        showNotification('Login successful! Welcome back, Admin.', 'success');
        hideModal(DOM.loginModal);
        
        // Switch to admin panel if requested
        if (AppState.currentView === 'admin-panel') {
            renderManageGroups();
        }
        
        return true;
    } else {
        showNotification('Invalid username or password', 'error');
        return false;
    }
}

// Handle Logout
function handleLogout() {
    if (confirm('Are you sure you want to log out?')) {
        AppState.currentUser = null;
        AppState.isAdmin = false;
        Storage.clearCurrentUser();
        updateAuthUI();
        showNotification('Logged out successfully', 'info');
        switchView('home');
    }
}

// Update Authentication UI
function updateAuthUI() {
    if (AppState.isAdmin) {
        if (DOM.authButtons) DOM.authButtons.style.display = 'none';
        if (DOM.adminSection) {
            DOM.adminSection.style.display = 'flex';
            DOM.adminSection.style.alignItems = 'center';
            DOM.adminSection.style.gap = '1rem';
        }
        if (DOM.adminName) DOM.adminName.textContent = AppState.currentUser;
        if (DOM.currentAdmin) DOM.currentAdmin.textContent = AppState.currentUser;
    } else {
        if (DOM.authButtons) DOM.authButtons.style.display = 'block';
        if (DOM.adminSection) DOM.adminSection.style.display = 'none';
    }
}

// Switch View
function switchView(viewId) {
    // Don't switch to admin panel if not logged in
    if (viewId === 'admin-panel' && !AppState.isAdmin) {
        showNotification('Please login as admin to access the admin panel.', 'warning');
        showModal(DOM.loginModal);
        return;
    }

    // Update active section
    DOM.sections.forEach(section => {
        section.classList.toggle('active', section.id === viewId);
    });

    // Update active nav link
    DOM.navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            const target = href.substring(1);
            link.classList.toggle('active', target === viewId);
        }
    });

    // Update current view
    AppState.currentView = viewId;

    // Handle specific view actions
    if (viewId === 'browse') {
        renderAllGroups();
    } else if (viewId === 'admin-panel' && AppState.isAdmin) {
        renderManageGroups();
    }
    
    // Close mobile menu if open
    if (DOM.nav && DOM.nav.classList.contains('active')) {
        DOM.nav.classList.remove('active');
        DOM.menuToggle.classList.remove('active');
    }
    
    // Scroll to top when switching views
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show Modal
function showModal(modal) {
    if (!modal) return;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = getScrollbarWidth() + 'px';
}

// Hide Modal
function hideModal(modal) {
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
}

// Get scrollbar 
function getScrollbarWidth() {
    return window.innerWidth - document.documentElement.clientWidth;
}

// Show Notification
function showNotification(message, type = 'info') {

    const existing = document.querySelectorAll('.notification');
    existing.forEach(notification => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-${icons[type] || 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Navigation
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            switchView(target);
        });
    });

    // Mobile menu toggle
    if (DOM.menuToggle) {
        DOM.menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            DOM.nav.classList.toggle('active');
            DOM.menuToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (DOM.nav && DOM.nav.classList.contains('active') && 
            !DOM.nav.contains(e.target) && 
            DOM.menuToggle && !DOM.menuToggle.contains(e.target)) {
            DOM.nav.classList.remove('active');
            DOM.menuToggle.classList.remove('active');
        }
    });

    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.nav && DOM.nav.classList.contains('active')) {
            DOM.nav.classList.remove('active');
            if (DOM.menuToggle) DOM.menuToggle.classList.remove('active');
        }
    });

    // Auth buttons
    if (DOM.loginBtn) {
        DOM.loginBtn.addEventListener('click', () => showModal(DOM.loginModal));
    }
    
    if (DOM.logoutBtn) {
        DOM.logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (DOM.adminPanelBtn) {
        DOM.adminPanelBtn.addEventListener('click', () => switchView('admin-panel'));
    }

    // Admin buttons
    if (DOM.addGroupBtn) {
        DOM.addGroupBtn.addEventListener('click', () => showGroupForm());
    }
    
    if (DOM.manageGroupsBtn) {
        DOM.manageGroupsBtn.addEventListener('click', () => {
            if (AppState.isAdmin) {
                renderManageGroups();
            } else {
                showModal(DOM.loginModal);
            }
        });
    }

    // Search and filter
    if (DOM.searchInput) {
        DOM.searchInput.addEventListener('input', debounce(renderAllGroups, 300));
    }
    
    if (DOM.regionFilter) {
        DOM.regionFilter.addEventListener('change', renderAllGroups);
    }
    
    if (DOM.sortFilter) {
        DOM.sortFilter.addEventListener('change', renderAllGroups);
    }

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            hideModal(modal);
        });
    });

    // Close modal when clicking outside
    DOM.modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                hideModal(modal);
            }
        });
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            DOM.modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    hideModal(modal);
                }
            });
        }
    });

    // Form submissions
    if (DOM.loginForm) {
        DOM.loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            handleLogin(username, password);
        });
    }
    
    if (DOM.ethnicGroupForm) {
        DOM.ethnicGroupForm.addEventListener('submit', handleGroupFormSubmit);
    }
    
    if (DOM.formCancelBtn) {
        DOM.formCancelBtn.addEventListener('click', () => hideModal(DOM.groupFormModal));
    }

    document.addEventListener('click', (e) => {
        // View detail button
        if (e.target.closest('.view-detail')) {
            const button = e.target.closest('.view-detail');
            const id = parseInt(button.dataset.id);
            showGroupDetail(id);
        }
        
        // Edit group button
        if (e.target.closest('.edit-group')) {
            const button = e.target.closest('.edit-group');
            const id = parseInt(button.dataset.id);
            showGroupForm(id);
        }
        
        // Delete group button
        if (e.target.closest('.delete-group')) {
            const button = e.target.closest('.delete-group');
            const id = parseInt(button.dataset.id);
            deleteGroup(id);
        }
    });

    // Hero buttons
    document.querySelectorAll('.hero-buttons a').forEach(button => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                switchView(href.substring(1));
            }
        });
    });

    console.log('Event listeners set up successfully');
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AppState,
        Storage,
        initApp,
        renderFeaturedGroups,
        renderAllGroups,
        showGroupDetail,
        handleLogin,
        handleLogout
    };
}