const parksData = [
    {
        name: "Nyandungu Eco-Park",
        type: "park",
        city: "Kigali",
        image: "https://images.unsplash.com/photo-1549400875-680c10724813?auto=format&fit=crop&w=800&q=80",
        short: "A lush wetland sanctuary.",
        expect: "Expect peaceful trails and amazing birdwatching.",
    },
    {
        name: "Kimisagara One Park",
        type: "playground",
        city: "Kigali",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
        short: "Kigali's biggest sports hub.",
        expect: "Expect a massive skate park, basketball courts, and kids playing football. It is very energetic!",
    },
    {
        name: "Fazenda Sengha",
        type: "park",
        city: "Mount Kigali",
        image: "https://images.unsplash.com/photo-1553333152-0941865f17e7?auto=format&fit=crop&w=800&q=80",
        short: "Outdoor adventure hub.",
        expect: "Expect horse riding and zip-lining with a city view.",
    },
    {
        name: "Club Rafiki Playground",
        type: "playground",
        city: "Nyamirambo",
        image: "https://images.unsplash.com/photo-1597047084897-51e81819a499?auto=format&fit=crop&w=800&q=80",
        short: "Urban youth center.",
        expect: "Expect urban dance battles, basketball, and a great community vibe.",
    }
];

const container = document.getElementById('parks-container');
const modal = document.getElementById('park-modal');
const modalContent = document.getElementById('modal-content');

// 1. RENDER FUNCTION
function render(filter = 'all') {
    container.innerHTML = '';
    const filtered = filter === 'all' ? parksData : parksData.filter(p => p.type === filter);

    filtered.forEach((park, index) => {
        const card = document.createElement('div');
        card.className = 'park-card';
        card.innerHTML = `
            <div class="park-img-container">
                <img src="${park.image}" alt="${park.name}">
            </div>
            <div class="park-info">
                <span class="location-badge">📍 ${park.city}</span>
                <h3>${park.name}</h3>
                <p>${park.short}</p>
                <button class="btn-visit" onclick="openDetails('${park.name}')">Explore Park</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// 2. FILTER LOGIC
function filterData(type) {
    // Update button colors
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    render(type);
}

// 3. MODAL LOGIC (FIXED)
function openDetails(parkName) {
    const park = parksData.find(p => p.name === parkName);
    modalContent.innerHTML = `
        <h2 style="color:var(--orange);">${park.name}</h2>
        <p><strong>Location:</strong> ${park.city}</p>
        <div style="background:#fdf5e6; padding:20px; border-radius:15px; margin-top:15px;">
            <strong>What to expect:</strong>
            <p>${park.expect}</p>
        </div>
        <button onclick="closeModal()" class="btn-visit" style="background:var(--brown)">Close</button>
    `;
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal if clicking outside the white box
window.onclick = (event) => {
    if (event.target == modal) closeModal();
}

window.onload = () => render('all');