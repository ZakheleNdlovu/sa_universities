document.addEventListener('DOMContentLoaded', function () {
    const universityGrid = document.getElementById('university-grid');
    const loading = document.getElementById('loading');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const countElement = document.getElementById('count');
    const toTopBtn = document.getElementById('to-top');

    let universities = [];
    let filteredUniversities = [];

    // Fetch data from API
    async function fetchData() {
        try {
            const response = await fetch('http://universities.hipolabs.com/search?country=South+Africa');
            universities = await response.json();

            // Remove duplicates (some universities appear multiple times)
            universities = removeDuplicates(universities);

            displayUniversities(universities);
            loading.style.display = 'none';
        } catch (error) {
            console.error('Error fetching data:', error);
            loading.innerHTML = 'Error loading universities. Please try again later.';
        }
    }

    // Remove duplicate universities
    function removeDuplicates(universities) {
        const seen = new Set();
        return universities.filter(university => {
            const duplicate = seen.has(university.name);
            seen.add(university.name);
            return !duplicate;
        });
    }

    // Display universities in the grid
    function displayUniversities(universitiesToDisplay) {
        universityGrid.innerHTML = '';

        if (universitiesToDisplay.length === 0) {
            universityGrid.innerHTML = '<p class="loading">No universities found matching your criteria</p>';
            countElement.textContent = '0';
            return;
        }

        countElement.textContent = universitiesToDisplay.length;

        universitiesToDisplay.forEach((university, index) => {
            const card = document.createElement('div');
            card.className = 'university-card fade-in';
            card.style.animationDelay = `${index * 0.05}s`;

            // Extract province from state-province if available
            const province = university['state-province'] || 'South Africa';

            const domains = university.domains && university.domains.length > 0
                ? university.domains[0]
                : '#';

            const webPages = university.web_pages && university.web_pages.length > 0
                ? university.web_pages[0]
                : '#';

            const cardContent = `
                        <div class="card-header">
                            <h3 class="university-name">${university.name}</h3>
                        </div>
                        <div class="card-body">
                            <div class="university-details">
                                <div class="detail-item">
                                    <i class="fas fa-map-marker-alt"></i>
                                    <span>${province}</span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-globe"></i>
                                    <span>${domains}</span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-graduation-cap"></i>
                                    <span>Public University</span>
                                </div>
                            </div>
                            <a href="${webPages}" target="_blank" class="website-link">Visit Website</a>
                        </div>
                    `;

            card.innerHTML = cardContent;
            universityGrid.appendChild(card);
        });
    }

    // Filter universities based on search input
    function filterUniversities() {
        const searchTerm = searchInput.value.toLowerCase();

        if (searchTerm === '') {
            filteredUniversities = universities;
        } else {
            filteredUniversities = universities.filter(university =>
                university.name.toLowerCase().includes(searchTerm) ||
                (university['state-province'] && university['state-province'].toLowerCase().includes(searchTerm)) ||
                (university.domains && university.domains.some(domain => domain.toLowerCase().includes(searchTerm)))
            );
        }

        displayUniversities(filteredUniversities);
    }

    // Filter by category
    function filterByCategory(category) {
        if (category === 'all') {
            filteredUniversities = universities;
        } else if (category === 'public') {
            filteredUniversities = universities; // Most are public in the dataset
        } else if (category === 'private') {
            filteredUniversities = universities.filter(u => u.name.toLowerCase().includes('college') || u.name.toLowerCase().includes('africa'));
        } else {
            filteredUniversities = universities.filter(u =>
                u['state-province'] && u['state-province'].toLowerCase().includes(category)
            );
        }

        displayUniversities(filteredUniversities);
    }

    // Event listeners
    searchInput.addEventListener('input', filterUniversities);
    searchBtn.addEventListener('click', filterUniversities);

    filterBtns.forEach(button => {
        button.addEventListener('click', function () {
            filterBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            filterByCategory(filter);
        });
    });

    // Scroll to top functionality
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            toTopBtn.classList.add('visible');
        } else {
            toTopBtn.classList.remove('visible');
        }
    });

    toTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initial data fetch
    fetchData();
});