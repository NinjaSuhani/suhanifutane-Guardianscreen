// Modal functionality
const addChildBtn = document.getElementById('addChildBtn');
const addChildModal = document.getElementById('addChildModal');
const closeModal = document.querySelector('.close-modal');

addChildBtn.addEventListener('click', () => {
    addChildModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    addChildModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === addChildModal) {
        addChildModal.style.display = 'none';
    }
});

// Tab functionality
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const nextTabBtn = document.getElementById('nextTab');
const prevTabBtn = document.getElementById('prevTab');

let currentTab = 0;

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs and contents
        tabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to current tab and content
        tab.classList.add('active');
        document.getElementById(`${tab.dataset.tab}-tab`).classList.add('active');
        currentTab = index;
        updateNavButtons();
    });
});

nextTabBtn.addEventListener('click', () => {
    if (currentTab < tabs.length - 1) {
        tabs[currentTab].classList.remove('active');
        tabContents[currentTab].classList.remove('active');
        
        currentTab++;
        
        tabs[currentTab].classList.add('active');
        tabContents[currentTab].classList.add('active');
        updateNavButtons();
    } else {
        // Submit form on last tab
        document.getElementById('addChildForm').dispatchEvent(new Event('submit'));
        addChildModal.style.display = 'none';
        alert('Child profile added successfully!');
    }
});

prevTabBtn.addEventListener('click', () => {
    if (currentTab > 0) {
        tabs[currentTab].classList.remove('active');
        tabContents[currentTab].classList.remove('active');
        
        currentTab--;
        
        tabs[currentTab].classList.add('active');
        tabContents[currentTab].classList.add('active');
        updateNavButtons();
    }
});

function updateNavButtons() {
    if (currentTab === 0) {
        prevTabBtn.style.visibility = 'hidden';
    } else {
        prevTabBtn.style.visibility = 'visible';
    }
    
    if (currentTab === tabs.length - 1) {
        nextTabBtn.textContent = 'Finish';
    } else {
        nextTabBtn.textContent = 'Next';
    }
}

// Initialize
updateNavButtons();

// Toggle switch functionality
const toggleSwitches = document.querySelectorAll('.toggle-switch input');
toggleSwitches.forEach(toggle => {
    toggle.addEventListener('change', function() {
        const appItem = this.closest('.app-item');
        const appName = appItem.querySelector('.app-name').textContent;
        
        if (this.checked) {
            console.log(`${appName} is now blocked`);
        } else {
            console.log(`${appName} is now allowed`);
        }
    });
});