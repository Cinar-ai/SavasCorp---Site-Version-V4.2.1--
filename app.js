document.addEventListener('DOMContentLoaded', () => {
    console.log('SavasCorp Engineering System Initialized.');

    // Reveal Animations using Intersection Observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Close menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // Internal Data (Inlined to allow local file:// execution without CORS issues)
    const missionData = {
        "missions": [
            {
                "id": "M01",
                "name": "NEURAL LINK ALPHA",
                "desc": "Integration of biometric neural interfaces with autonomous robotic systems.",
                "status": "OPERATIONAL",
                "efficiency": "98.4%"
            },
            {
                "id": "M02",
                "name": "QUANTUM RELAY",
                "desc": "Developing sub-atomic communication protocols for interstellar data transfer.",
                "status": "DEVELOPMENT",
                "efficiency": "TBD"
            },
            {
                "id": "M03",
                "name": "AETHER ENGINE",
                "desc": "The next generation of high-thrust plasma propulsion for deep space exploration.",
                "status": "TESTING",
                "efficiency": "104.2%"
            }
        ],
        "global_stats": {
            "active_nodes": 14209,
            "processing_power": "14.2 EXAFLOPS",
            "system_status": "NOMINAL"
        }
    };

    // Initialize Dashboard with Inlined Data
    setTimeout(() => {
        renderSpecs(missionData.missions);
        updateSystemStatus(missionData.global_stats);
    }, 500); // Slight delay for professional "loading" feel

    function renderSpecs(missions) {
        const specsContainer = document.getElementById('specsGrid');
        if (!specsContainer) return;

        specsContainer.innerHTML = missions.map(m => `
            <div class="spec-item reveal">
                <div class="spec-id">${m.id}</div>
                <h3>${m.name}</h3>
                <p>${m.desc}</p>
                <div class="spec-meta">
                    <span class="status-badge ${m.status.toLowerCase()}">${m.status}</span>
                    <span class="efficiency">EFF: ${m.efficiency}</span>
                </div>
            </div>
        `).join('');
        
        // Obvserve newly created elements
        document.querySelectorAll('.spec-item').forEach(el => revealObserver.observe(el));
    }

    function updateSystemStatus(stats) {
        const statusEl = document.getElementById('systemPulse');
        if (statusEl) {
            statusEl.innerHTML = `SYSTEM: ${stats.system_status} | PROCESSING: ${stats.processing_power}`;
        }
    }
});
