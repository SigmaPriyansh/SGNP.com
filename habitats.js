// The Database of Habitat Information
const habitatDatabase = {
    forest: {
        title: "Deciduous Forest",
        content: `
            <p>The Mixed Deciduous Forest makes up the majority of Sanjay Gandhi National Park. During the monsoon, it is incredibly dense and vibrant, but in the summer, trees shed their leaves to conserve water.</p>
            <h4>Key Flora:</h4>
            <ul>
                <li><strong>Teak (Sagwan):</strong> Dominant tree species valued for its timber.</li>
                <li><strong>Bamboo:</strong> Dense thickets that provide crucial cover for predators.</li>
                <li><strong>Red Silk Cotton:</strong> Blooms with massive red flowers in spring.</li>
            </ul>
            <h4>Notable Fauna:</h4>
            <ul>
                <li><strong>Indian Leopard:</strong> The apex predator of this zone.</li>
                <li><strong>Spotted Deer (Chital):</strong> Primary prey base, commonly seen grazing.</li>
            </ul>
        `
    },
    caves: {
        title: "Rocky Cliffs & Caves",
        content: `
            <p>The volcanic basalt rock formations house the 2,000-year-old Kanheri Caves. This unique geological zone creates micro-habitats in the crevices and monsoon waterfalls.</p>
            <h4>Key Flora:</h4>
            <ul>
                <li><strong>Karvi Shrub:</strong> Famous for blooming violently purple only once every eight years.</li>
                <li><strong>Rock-clinging Orchids:</strong> Found during the wet season.</li>
            </ul>
            <h4>Notable Fauna:</h4>
            <ul>
                <li><strong>Rhesus Macaques:</strong> Highly adaptable monkeys dominating the cave entrances.</li>
                <li><strong>Insectivorous Bats:</strong> Roosting deep within the unlit cave chambers.</li>
            </ul>
        `
    },
    wetlands: {
        title: "Wetlands & Streams",
        content: `
            <p>Centered around the Tulsi and Vihar lakes, and the Dahisar river catchment, this zone acts as the park's primary water source and supports specialized aquatic food webs.</p>
            <h4>Key Flora:</h4>
            <ul>
                <li><strong>Water Lilies:</strong> Found in the quieter edges of the lakes.</li>
                <li><strong>Riparian Grasses:</strong> Stabilizing the muddy banks of the streams.</li>
            </ul>
            <h4>Notable Fauna:</h4>
            <ul>
                <li><strong>Mugger Crocodile:</strong> Ambush predators thriving in both lakes.</li>
                <li><strong>Oriental Dwarf Kingfisher:</strong> A brilliantly colored bird hunting near shallow streams.</li>
            </ul>
        `
    },
    scrublands: {
        title: "Scrublands",
        content: `
            <p>The dry, thorny peripheries of the park act as a vital buffer zone between the deep forest and the encroaching city of Mumbai.</p>
            <h4>Key Flora:</h4>
            <ul>
                <li><strong>Ziziphus (Ber):</strong> Thorny shrubs providing fruit for birds and deer.</li>
                <li><strong>Acacia:</strong> Hardy trees adapted to dry soil.</li>
            </ul>
            <h4>Notable Fauna:</h4>
            <ul>
                <li><strong>Indian Rock Python:</strong> Frequently relies on the warm, open rocks for basking.</li>
                <li><strong>Indian Peafowl:</strong> Forages in the open clearings during early mornings.</li>
            </ul>
        `
    }
};

// JavaScript to Handle Opening and Closing
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('habitatModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const exploreButtons = document.querySelectorAll('.explore-btn');

    // Open Modal when a button is clicked
    exploreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const habitatKey = e.target.getAttribute('data-habitat');
            const data = habitatDatabase[habitatKey];

            // Inject the data
            modalTitle.innerText = data.title;
            modalBody.innerHTML = data.content;

            // Show the modal
            modal.style.display = 'flex';
            
            // Stop background scrolling
            document.body.style.overflow = 'hidden'; 
        });
    });
});

// Close Modal Function (Called by the 'X' button)
function closeModal() {
    const modal = document.getElementById('habitatModal');
    modal.style.display = 'none';
    
    // Restore background scrolling
    document.body.style.overflow = 'auto'; 
}