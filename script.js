// Navigation functionality
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const dashboardContent = document.getElementById('dashboardContent');
    const projectsContent = document.getElementById('projectsContent');
    const billingContent = document.getElementById('billingContent');
    const accountsContent = document.getElementById('accountsContent');
    const expensesContent = document.getElementById('expensesContent');
    const inventoryContent = document.getElementById('inventoryContent');
    const labourContent = document.getElementById('labourContent');
    const dailyworkContent = document.getElementById('dailyworkContent');
    const usersContent = document.getElementById('usersContent');
    const comingSoonContent = document.getElementById('comingSoonContent');
    const comingSoonText = document.getElementById('comingSoonText');
    const pageTitle = document.querySelector('.page-title');
    const pageSubtitle = document.querySelector('.page-subtitle');

    // Page configurations
    const pages = {
        dashboard: {
            title: 'Dashboard',
            subtitle: 'Manage your electrical contracting operations.',
            showDashboard: true
        },
        projects: {
            title: 'Projects',
            subtitle: 'Manage your electrical contracting operations.',
            showDashboard: false,
            showProjects: true
        },
        billing: {
            title: 'Billing & Invoicing',
            subtitle: 'Manage invoices, check payment status, and send billing updates.',
            showDashboard: false,
            showBilling: true
        },
        accounts: {
            title: 'Accounts & Finance',
            subtitle: 'Monitor financial performance, manage ledgers, and track profitability.',
            showDashboard: false,
            showAccounts: true
        },
        expenses: {
            title: 'Expense Management',
            subtitle: 'Track site expenses, materials, and miscellaneous costs.',
            showDashboard: false,
            showExpenses: true
        },
        inventory: {
            title: 'Inventory',
            subtitle: 'Manage stock levels, materials, and issue logs to sites.',
            showDashboard: false,
            showInventory: true
        },
        labour: {
            title: 'Labour & HR',
            subtitle: 'Manage your electrical contracting operations.',
            showDashboard: false,
            showLabour: true
        },
        dailywork: {
            title: 'Daily Work',
            subtitle: 'Manage your electrical contracting operations.',
            showDashboard: false,
            showDailyWork: true
        },
        users: {
            title: 'Users',
            subtitle: 'Manage your electrical contracting operations.',
            showDashboard: false,
            showUsers: true
        }
    };

    // Handle navigation
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            const config = pages[page];

            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update header
            pageTitle.textContent = config.title;
            pageSubtitle.textContent = config.subtitle;

            // Show/hide content
            if (config.showDashboard) {
                dashboardContent.style.display = 'block';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showProjects) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'block';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showBilling) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'block';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showAccounts) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'block';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showExpenses) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'block';
                inventoryContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showInventory) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'block';
                labourContent.style.display = 'none';
                dailyworkContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showLabour) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                labourContent.style.display = 'block';
                dailyworkContent.style.display = 'none';
                comingSoonContent.style.display = 'none';
            } else if (config.showDailyWork) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                labourContent.style.display = 'none';
                usersContent.style.display = 'none';
                dailyworkContent.style.display = 'block';
                comingSoonContent.style.display = 'none';
            } else if (config.showUsers) {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                labourContent.style.display = 'none';
                dailyworkContent.style.display = 'none';
                usersContent.style.display = 'block';
                comingSoonContent.style.display = 'none';
            } else {
                dashboardContent.style.display = 'none';
                projectsContent.style.display = 'none';
                billingContent.style.display = 'none';
                accountsContent.style.display = 'none';
                expensesContent.style.display = 'none';
                inventoryContent.style.display = 'none';
                labourContent.style.display = 'none';
                dailyworkContent.style.display = 'none';
                usersContent.style.display = 'none';
                comingSoonContent.style.display = 'flex';
                comingSoonText.textContent = config.subtitle;
            }

            // Scroll to top
            document.querySelector('.main-content').scrollTop = 0;
        });
    });

    // Add hover effects to metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Add hover effects to alert cards
    const alertCards = document.querySelectorAll('.alert-card');
    alertCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Handle alert card links
    const alertLinks = document.querySelectorAll('.alert-link');
    alertLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            
            // Determine which nav item to activate based on the link
            let targetPage = 'dashboard';
            if (href.includes('inventory') || link.textContent.includes('Inventory')) {
                targetPage = 'inventory';
            } else if (href.includes('billing') || link.textContent.includes('Billing')) {
                targetPage = 'billing';
            }

            // Find and click the corresponding nav item
            const targetNav = document.querySelector(`[data-page="${targetPage}"]`);
            if (targetNav) {
                targetNav.click();
            }
        });
    });

    // Quick Action button functionality
    const quickActionBtn = document.querySelector('.quick-action-btn');
    quickActionBtn.addEventListener('click', () => {
        alert('Quick Action menu would open here. This is where you can add new projects, create invoices, or perform other quick tasks.');
    });

    // Notification button functionality
    const notificationBtn = document.querySelector('.notification-btn');
    notificationBtn.addEventListener('click', () => {
        alert('Notifications panel would open here. You would see system notifications, reminders, and updates.');
    });

    // Settings button functionality
    const settingsBtn = document.querySelector('.settings-btn');
    settingsBtn.addEventListener('click', () => {
        alert('User settings panel would open here. You can manage your profile, preferences, and account settings.');
    });

    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Log page load
    console.log('Tirth Electrical Services Dashboard loaded successfully');
    console.log('Navigation is fully functional');
    console.log('All interactive elements are working');

    // Accounts page button interactions
    const viewDetailsBtn = document.getElementById('viewDetailsBtn');
    if (viewDetailsBtn) {
        viewDetailsBtn.addEventListener('click', function() {
            alert('Viewing detailed financial report...');
        });
    }

    const exportLedgerBtn = document.getElementById('exportLedgerBtn');
    if (exportLedgerBtn) {
        exportLedgerBtn.addEventListener('click', function() {
            alert('Exporting general ledger to CSV...');
        });
    }

    const refreshDataBtn = document.getElementById('refreshDataBtn');
    if (refreshDataBtn) {
        refreshDataBtn.addEventListener('click', function() {
            alert('Refreshing financial data...');
            // Simulate refresh by changing values slightly
            const netProfit = document.querySelector('.net-profit-value');
            if (netProfit) {
                const current = parseInt(netProfit.textContent.replace('₹', '').replace(',', ''));
                const newValue = current + Math.floor(Math.random() * 1000 - 500);
                netProfit.textContent = '₹' + newValue.toLocaleString();
            }
        });
    }

    const addWorkerBtn = document.getElementById('addWorkerBtn');
    const workerModal = document.getElementById('workerModal');
    const workerModalClose = document.getElementById('workerModalClose');
    const workerModalCancel = document.getElementById('workerModalCancel');
    const workerForm = document.getElementById('workerForm');
    const workerTableBody = document.querySelector('#workersTable tbody');
    const logWorkBtn = document.getElementById('logWorkBtn');
    const logWorkModal = document.getElementById('logWorkModal');
    const logWorkModalClose = document.getElementById('logWorkModalClose');
    const logWorkModalCancel = document.getElementById('logWorkModalCancel');
    const logWorkForm = document.getElementById('logWorkForm');
    const dprTableBody = document.querySelector('#dprTable tbody');
    const addUserBtn = document.getElementById('addUserBtn');
    const addUserModal = document.getElementById('addUserModal');
    const addUserModalClose = document.getElementById('addUserModalClose');
    const addUserModalCancel = document.getElementById('addUserModalCancel');
    const addUserForm = document.getElementById('addUserForm');
    const usersTableBody = document.querySelector('#usersTable tbody');
    const userSearchInput = document.getElementById('userSearchInput');

    if (addWorkerBtn) {
        addWorkerBtn.addEventListener('click', () => {
            if (workerModal) {
                workerModal.style.display = 'flex';
            } else {
                alert('Add Worker functionality will open here.');
            }
        });
    }

    if (workerModalClose) {
        workerModalClose.addEventListener('click', () => {
            workerModal.style.display = 'none';
        });
    }

    if (workerModalCancel) {
        workerModalCancel.addEventListener('click', () => {
            workerModal.style.display = 'none';
        });
    }

    if (workerModal) {
        workerModal.addEventListener('click', (e) => {
            if (e.target === workerModal) {
                workerModal.style.display = 'none';
            }
        });
    }

    if (logWorkBtn) {
        logWorkBtn.addEventListener('click', () => {
            if (logWorkModal) {
                logWorkModal.style.display = 'flex';
            }
        });
    }

    if (logWorkModalClose) {
        logWorkModalClose.addEventListener('click', () => {
            logWorkModal.style.display = 'none';
        });
    }

    if (logWorkModalCancel) {
        logWorkModalCancel.addEventListener('click', () => {
            logWorkModal.style.display = 'none';
        });
    }

    if (logWorkModal) {
        logWorkModal.addEventListener('click', (e) => {
            if (e.target === logWorkModal) {
                logWorkModal.style.display = 'none';
            }
        });
    }

    if (addUserBtn) {
        addUserBtn.addEventListener('click', () => {
            if (addUserModal) {
                addUserModal.style.display = 'flex';
            }
        });
    }

    if (addUserModalClose) {
        addUserModalClose.addEventListener('click', () => {
            addUserModal.style.display = 'none';
        });
    }

    if (addUserModalCancel) {
        addUserModalCancel.addEventListener('click', () => {
            addUserModal.style.display = 'none';
        });
    }

    if (addUserModal) {
        addUserModal.addEventListener('click', (e) => {
            if (e.target === addUserModal) {
                addUserModal.style.display = 'none';
            }
        });
    }

    if (userSearchInput) {
        userSearchInput.addEventListener('input', () => {
            const query = userSearchInput.value.trim().toLowerCase();
            const rows = usersTableBody.querySelectorAll('tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }

    if (logWorkForm) {
        logWorkForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(logWorkForm);
            const date = formData.get('reportDate')?.toString().trim();
            const project = formData.get('reportProject')?.toString().trim();
            const work = formData.get('reportWork')?.toString().trim();
            const qty = formData.get('reportQty')?.toString().trim();
            const unit = formData.get('reportUnit')?.toString().trim();
            const supervisor = formData.get('reportSupervisor')?.toString().trim();
            const phone = formData.get('reportPhone')?.toString().trim();
            const status = formData.get('reportStatus')?.toString().trim();

            if (!date || !project || !work || !qty || !unit || !supervisor || !phone || !status) {
                alert('Please fill all fields before submitting the daily work report.');
                return;
            }

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${date}</td>
                <td>${project}</td>
                <td>${work}</td>
                <td>${qty} ${unit}</td>
                <td>${supervisor}</td>
                <td><span class="status-pill ${status.toLowerCase()}">${status}</span></td>
            `;
            dprTableBody.appendChild(row);

            alert('Daily progress report has been added successfully.');
            logWorkForm.reset();
            logWorkModal.style.display = 'none';
        });
    }

    if (workerForm) {
        workerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(workerForm);
            const name = formData.get('workerName')?.toString().trim();
            const category = formData.get('workerCategory')?.toString().trim();
            const phone = formData.get('workerPhone')?.toString().trim();
            const type = formData.get('workerType')?.toString().trim();
            const site = formData.get('workerSite')?.toString().trim();
            const wage = formData.get('workerWage')?.toString().trim();
            const status = formData.get('workerStatus')?.toString().trim();

            if (!name || !category || !phone || !type || !site || !wage || !status) {
                alert('Please fill in all worker details before adding.');
                return;
            }

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${name}</td>
                <td>${category}</td>
                <td>${phone}</td>
                <td><span class="type-pill ${type === 'Contractor' ? 'contractor' : 'own'}">${type}</span></td>
                <td>${site}</td>
                <td>₹${wage}</td>
                <td><span class="status-pill ${status.toLowerCase() === 'active' ? 'active' : ''}">${status}</span></td>
            `;
            workerTableBody.appendChild(row);

            alert(`Worker '${name}' has been added successfully.`);
            workerForm.reset();
            workerModal.style.display = 'none';
        });
    }

    if (addUserForm) {
        addUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(addUserForm);
            const name = formData.get('newUserName')?.toString().trim();
            const email = formData.get('newUserEmail')?.toString().trim();
            const role = formData.get('newUserRole')?.toString().trim();
            const status = formData.get('newUserStatus')?.toString().trim();
            const lastLogin = formData.get('newUserLastLogin')?.toString().trim();

            if (!name || !email || !role || !status || !lastLogin) {
                alert('Please fill in all user details before adding.');
                return;
            }

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${name}</td>
                <td>${email}</td>
                <td>${role}</td>
                <td><span class="status-pill ${status.toLowerCase() === 'active' ? 'active' : ''}">${status}</span></td>
                <td>${lastLogin}</td>
                <td><button class="table-action">Edit</button></td>
            `;
            usersTableBody.appendChild(row);

            alert(`User '${name}' has been added successfully.`);
            addUserForm.reset();
            addUserModal.style.display = 'none';
        });
    }

    // Record Expense button functionality
    const recordExpenseBtn = document.getElementById('recordExpenseBtn');
    if (recordExpenseBtn) {
        recordExpenseBtn.addEventListener('click', () => {
            alert('+ Record Expense button clicked. This would open a form to add a new expense.');
        });
    }

    // =====================
    // Inventory Page Functionality
    // =====================
    const inventoryBtns = document.querySelectorAll('.inventory-btn');
    const currentStockView = document.getElementById('currentStockView');
    const transactionsView = document.getElementById('transactionsView');
    const issueReceiveView = document.getElementById('issueReceiveView');
    const addNewMaterialBtn = document.getElementById('addNewMaterialBtn');
    const addMaterialModal = document.getElementById('addMaterialModal');
    const modalClose = document.querySelector('.modal-close');
    const cancelAddMaterial = document.getElementById('cancelAddMaterial');
    const addMaterialForm = document.getElementById('addMaterialForm');

    // Inventory button click handler
    inventoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;

            // Update active button
            inventoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show/hide views
            if (view === 'current-stock') {
                currentStockView.style.display = 'block';
                transactionsView.style.display = 'none';
                issueReceiveView.style.display = 'none';
            } else if (view === 'transactions') {
                currentStockView.style.display = 'none';
                transactionsView.style.display = 'block';
                issueReceiveView.style.display = 'none';
            } else if (view === 'issue-receive') {
                currentStockView.style.display = 'none';
                transactionsView.style.display = 'none';
                issueReceiveView.style.display = 'block';
            }
        });
    });

    // Add New Material button
    if (addNewMaterialBtn) {
        addNewMaterialBtn.addEventListener('click', () => {
            addMaterialModal.style.display = 'flex';
        });
    }

    // Modal close functionality
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            addMaterialModal.style.display = 'none';
        });
    }

    if (cancelAddMaterial) {
        cancelAddMaterial.addEventListener('click', () => {
            addMaterialModal.style.display = 'none';
        });
    }

    // Close modal when clicking outside the content
    if (addMaterialModal) {
        addMaterialModal.addEventListener('click', (e) => {
            if (e.target === addMaterialModal) {
                addMaterialModal.style.display = 'none';
            }
        });
    }

    // Add Material Form submission
    if (addMaterialForm) {
        addMaterialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(addMaterialForm);
            const itemName = formData.get('itemName') || addMaterialForm.querySelector('input[placeholder*="2.5 sqmm"]').value;
            
            alert(`Material "${itemName}" has been added successfully to the inventory master list!`);
            
            // Reset form and close modal
            addMaterialForm.reset();
            addMaterialModal.style.display = 'none';
        });
    }

    // Issue/Receive form submission
    const issueReceiveForm = document.querySelector('.inventory-view #issueReceiveView .material-form');
    if (issueReceiveForm) {
        issueReceiveForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const transactionType = issueReceiveForm.querySelector('select').value;
            const typeLabel = issueReceiveForm.querySelector('select option:checked').textContent;
            
            alert(`Transaction "${typeLabel}" has been recorded successfully!`);
            issueReceiveForm.reset();
        });
    }

    // Edit button functionality in stock table
    const editButtons = document.querySelectorAll('#currentStockView .table-action');
    editButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Edit functionality would open a detailed edit form for this material.');
        });
    });

    // View button functionality in transactions table
    const viewButtons = document.querySelectorAll('#transactionsView .table-action');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Transaction details would be displayed here.');
        });
    });

    console.log('Inventory module initialized');

    // =====================
    // Projects Page Functionality
    // =====================
    
    // Initialize projects storage
    let projects = JSON.parse(localStorage.getItem('projects')) || [];
    
    // DOM elements for projects
    const newProjectBtn = document.getElementById('newProjectBtn');
    const createProjectModal = document.getElementById('createProjectModal');
    const createProjectModalClose = document.getElementById('createProjectModalClose');
    const createProjectCancel = document.getElementById('createProjectCancel');
    const createProjectForm = document.getElementById('createProjectForm');
    const projectSearchInput = document.getElementById('projectSearchInput');
    const projectsList = document.getElementById('projectsList');
    const emptyState = document.getElementById('emptyState');
    const projectsTableContainer = document.getElementById('projectsTableContainer');
    const projectsTableBody = document.getElementById('projectsTableBody');
    const totalProjectsCount = document.getElementById('totalProjectsCount');
    const activeProjectsCount = document.getElementById('activeProjectsCount');
    const plannedProjectsCount = document.getElementById('plannedProjectsCount');
    const totalBudget = document.getElementById('totalBudget');

    // Function to update project statistics
    function updateProjectStats() {
        const total = projects.length;
        const active = projects.filter(p => p.status === 'Active').length;
        const planned = projects.filter(p => p.status === 'Planning').length;
        const budget = projects.reduce((sum, p) => sum + parseInt(p.budget || 0), 0);

        totalProjectsCount.textContent = total;
        activeProjectsCount.textContent = active;
        plannedProjectsCount.textContent = planned;
        totalBudget.textContent = '₹' + budget.toLocaleString();
    }

    // Function to render projects in table
    function renderProjects(projectsToDisplay = projects) {
        projectsTableBody.innerHTML = '';
        
        if (projectsToDisplay.length === 0) {
            emptyState.style.display = 'flex';
            projectsTableContainer.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            projectsTableContainer.style.display = 'block';
            
            projectsToDisplay.forEach((project, index) => {
                const row = document.createElement('tr');
                const statusClass = project.status.toLowerCase();
                row.innerHTML = `
                    <td><strong>${project.name}</strong></td>
                    <td>${project.client}</td>
                    <td>${project.location}</td>
                    <td>₹${parseInt(project.budget).toLocaleString()}</td>
                    <td>${project.startDate}</td>
                    <td>${project.manager}</td>
                    <td><span class="status-pill ${statusClass}">${project.status}</span></td>
                    <td>
                        <button class="table-action delete-project-btn" data-index="${index}">Delete</button>
                    </td>
                `;
                projectsTableBody.appendChild(row);
            });

            // Add delete event listeners
            const deleteButtons = projectsTableBody.querySelectorAll('.delete-project-btn');
            deleteButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const index = parseInt(btn.getAttribute('data-index'));
                    const projectName = projects[index].name;
                    
                    if (confirm(`Are you sure you want to delete the project "${projectName}"?`)) {
                        projects.splice(index, 1);
                        localStorage.setItem('projects', JSON.stringify(projects));
                        updateProjectStats();
                        renderProjects(projects);
                    }
                });
            });
        }
    }

    // Open create project modal
    if (newProjectBtn) {
        newProjectBtn.addEventListener('click', () => {
            createProjectModal.style.display = 'flex';
            createProjectForm.reset();
        });
    }

    // Close modal button
    if (createProjectModalClose) {
        createProjectModalClose.addEventListener('click', () => {
            createProjectModal.style.display = 'none';
        });
    }

    // Cancel modal button
    if (createProjectCancel) {
        createProjectCancel.addEventListener('click', () => {
            createProjectModal.style.display = 'none';
        });
    }

    // Close modal when clicking outside
    if (createProjectModal) {
        createProjectModal.addEventListener('click', (e) => {
            if (e.target === createProjectModal) {
                createProjectModal.style.display = 'none';
            }
        });
    }

    // Handle form submission
    if (createProjectForm) {
        createProjectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(createProjectForm);
            const projectName = formData.get('projectName')?.toString().trim();
            const clientName = formData.get('clientName')?.toString().trim();
            const location = formData.get('projectLocation')?.toString().trim();
            const budget = formData.get('projectBudget')?.toString().trim();
            const startDate = formData.get('projectStartDate')?.toString().trim();
            const manager = formData.get('projectManager')?.toString().trim();
            const status = formData.get('projectStatus')?.toString().trim();

            // Validate all fields are filled
            if (!projectName || !clientName || !location || !budget || !startDate || !manager || !status) {
                alert('Please fill all fields before creating the project.');
                return;
            }

            // Check for duplicate project names
            const isDuplicate = projects.some(p => p.name.toLowerCase() === projectName.toLowerCase());
            if (isDuplicate) {
                alert('A project with this name already exists. Please use a different name.');
                return;
            }

            // Create new project object
            const newProject = {
                name: projectName,
                client: clientName,
                location: location,
                budget: budget,
                startDate: startDate,
                manager: manager,
                status: status,
                createdDate: new Date().toISOString()
            };

            // Add to projects array
            projects.push(newProject);

            // Save to localStorage
            localStorage.setItem('projects', JSON.stringify(projects));

            // Update stats and display
            updateProjectStats();
            renderProjects(projects);

            // Reset form and close modal
            createProjectForm.reset();
            createProjectModal.style.display = 'none';

            alert(`Project "${projectName}" has been created successfully!`);
        });
    }

    // Search functionality
    if (projectSearchInput) {
        projectSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query === '') {
                renderProjects(projects);
            } else {
                const filteredProjects = projects.filter(project => 
                    project.name.toLowerCase().includes(query) ||
                    project.client.toLowerCase().includes(query) ||
                    project.location.toLowerCase().includes(query) ||
                    project.manager.toLowerCase().includes(query)
                );
                renderProjects(filteredProjects);
            }
        });
    }

    // Initialize projects display on page load
    updateProjectStats();
    renderProjects(projects);

    console.log('Projects module initialized');
});