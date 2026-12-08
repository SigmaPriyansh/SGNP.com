/* --- 1. TRAIL NOTES DROP-DOWN FUNCTION --- */
// This must sit outside to work with the HTML 'onclick' buttons
function toggleNotes(noteId) {
    const noteBox = document.getElementById(noteId);
    if (noteBox.style.display === "block") {
        noteBox.style.display = "none";
    } else {
        noteBox.style.display = "block";
    }
}

/* --- 2. WILDLIFE DIRECTORY FILTER SCRIPT --- */
// Keep your existing filter script exactly as it is below
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const filterTags = document.querySelectorAll('.filter-tag');
    // ... the rest of your filter code stays here ...
});



document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const filterTags = document.querySelectorAll('.filter-tag');
    const speciesCards = document.querySelectorAll('.species-card');

    // The main filtering engine
    const filterSpecies = () => {
        const searchQuery = searchInput.value.toLowerCase();
        const activeCategory = document.querySelector('.filter-tag.active-tag').getAttribute('data-filter');

        speciesCards.forEach(card => {
            const cardName = card.getAttribute('data-name').toLowerCase();
            const cardCategory = card.getAttribute('data-category');

            // Check if card matches the search text AND the selected category
            const matchesSearch = cardName.includes(searchQuery);
            const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;

            // Instantly show or hide the card
            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    // 1. Listen for typing in the search bar
    searchInput.addEventListener('input', filterSpecies);

    // 2. Listen for clicks on the filter tags
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            // Remove 'active-tag' highlight from all buttons
            filterTags.forEach(t => t.classList.remove('active-tag'));

            // Add 'active-tag' highlight to the clicked button
            tag.classList.add('active-tag');

            // Run the filter engine again
            filterSpecies();
        });
    });
});

// --- LIVE PREDICTIVE TELEMETRY SCRIPT ---
async function runTelemetry() {
    const timeDisplay = document.getElementById('liveTime');
    const tempDisplay = document.getElementById('liveTemp');
    const aiReadout = document.getElementById('aiReadout');

    // Zones
    const zoneLeopard = document.getElementById('zoneLeopard');
    const zoneMacaque = document.getElementById('zoneMacaque');
    const zoneCroc = document.getElementById('zoneCroc');

    try {
        // 1. Get Live Local Time
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        timeDisplay.innerText = `${hours}:${minutes}`;

        // 2. Fetch Live Weather for Borivali/SGNP from Open-Meteo (Free API)
        const weatherResponse = await fetch('https://api.open-meteo.com/v1/forecast?latitude=19.22&longitude=72.91&current_weather=true');
        const weatherData = await weatherResponse.json();
        const currentTemp = weatherData.current_weather.temperature;
        tempDisplay.innerText = `${currentTemp}°C`;

        // 3. The Predictive Algorithm
        let report = "";

        // Reset all zones
        zoneLeopard.style.display = 'none';
        zoneMacaque.style.display = 'none';
        zoneCroc.style.display = 'none';

        // LOGIC A: NOCTURNAL (After 6 PM or before 6 AM)
        if (hours >= 18 || hours < 6) {
            report += "> SYSTEM STATUS: NOCTURNAL MODE ENGAGED.<br><br>";
            report += "> High probability of Indian Leopard movement near scrubland perimeters.<br>";
            report += "> Diurnal species (Macaques/Deer) are dormant.<br>";

            zoneLeopard.style.display = 'flex'; // Turn on Leopard Radar
        }
        // LOGIC B: HOT DAYTIME (Between 11 AM and 4 PM, over 30°C)
        else if (hours >= 11 && hours <= 16 && currentTemp >= 30) {
            report += "> SYSTEM STATUS: HIGH HEAT DETECTED.<br><br>";
            report += "> Predators seeking deep shade. Macaques likely clustering near Kanheri cave catchments.<br>";
            report += "> Mugger Crocodiles basking along Vihar Lake banks.<br>";

            zoneMacaque.style.display = 'flex'; // Turn on Macaque Radar
            zoneCroc.style.display = 'flex';    // Turn on Croc Radar
        }
        // LOGIC C: STANDARD DAYTIME (Morning/Late Afternoon)
        else {
            report += "> SYSTEM STATUS: OPTIMAL DIURNAL CONDITIONS.<br><br>";
            report += "> High bird activity in upper canopy. Spotted deer grazing in open scrublands.<br>";

            zoneMacaque.style.display = 'flex';
        }

        // Print to screen
        aiReadout.innerHTML = report;

    } catch (error) {
        aiReadout.innerHTML = "> ERROR: SATELLITE LINK LOST. UNABLE TO FETCH TELEMETRY.";
    }
}

// Run the script when the page loads
document.addEventListener('DOMContentLoaded', () => {
    runTelemetry();
    // Update time and data every minute
    setInterval(runTelemetry, 60000);
});