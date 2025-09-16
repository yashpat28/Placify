document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");
    const experienceList = document.querySelector("#experienceList");
    const searchBox = document.querySelector("#search-box");
    const filterStatus = document.querySelector("#filter-status");
    const filterDifficulty = document.querySelector("#filter-difficulty");

    let allExperiences = []; // store all experiences from DB

    // ✅ Function to show experiences on page
    function displayExperiences(list) {
        experienceList.innerHTML = "";
        list.forEach(item => {
            const newCard = document.createElement("div");
            newCard.classList.add("card");
            newCard.innerHTML = `
                <h3>${item.name}</h3>
                <p><strong>Company:</strong> ${item.company}</p>
                <p><strong>Type:</strong> ${item.type}</p>
                <p><strong>Difficulty:</strong> ${item.difficulty}</p>
                <p><strong>Experience:</strong> ${item.experience}</p>
            `;
            experienceList.appendChild(newCard);
        });
    }

    // ✅ Apply all filters together
    function applyFilters() {
        let filtered = allExperiences;

        // Search filter
        const searchTerm = searchBox.value.toLowerCase();
        if (searchTerm) {
            filtered = filtered.filter(exp =>
                exp.name.toLowerCase().includes(searchTerm) ||
                exp.company.toLowerCase().includes(searchTerm)
            );
        }

        
// Status filter (fix normalization)
if (filterStatus.value) {
    filtered = filtered.filter(exp =>
        (exp.type || "")
          .toString()
          .trim()
          .toLowerCase()
          .replace(/\s+/g, "-") === filterStatus.value.trim().toLowerCase()
    );
}

        // Difficulty filter
        if (filterDifficulty.value) {
            filtered = filtered.filter(exp =>
                exp.difficulty.toLowerCase() === filterDifficulty.value.toLowerCase()
            );
        }

        displayExperiences(filtered);
    }

    // ✅ Load experiences from DB
    // function loadExperiences() {
    //     fetch("http://localhost:5000/experiences")
    //         .then(res => res.json())
    //         .then(data => {
    //             allExperiences = data; // store full list
    //             displayExperiences(allExperiences);
    //         })
    //         .catch(err => console.error("❌ Error loading experiences:", err));
    // }


function loadTop3Experiences() {
    fetch("http://localhost:5000/experiences/top3")
        .then(res => res.json())
        .then(data => {
            experienceList.innerHTML = "";
            data.forEach(item => {
                const newCard = document.createElement("div");
                newCard.classList.add("card");
                newCard.innerHTML = `
                    <h3>${item.name}</h3>
                    <p><strong>Company:</strong> ${item.company}</p>
                    <p><strong>Type:</strong> ${item.type}</p>
                    <p><strong>Difficulty:</strong> ${item.difficulty}</p>
                    <p><strong>Experience:</strong> ${item.experience}</p>
                `;
                experienceList.appendChild(newCard);
            });
        })
        .catch(err => console.error("❌ Error loading top 3 experiences:", err));
}



    // Load on page open
    loadTop3Experiences();

    // Search & filter event listeners
    searchBox.addEventListener("input", applyFilters);
    filterStatus.addEventListener("change", applyFilters);
    filterDifficulty.addEventListener("change", applyFilters);

    // Form submit event
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = {
            name: document.querySelector("#name").value,
            company: document.querySelector("#company").value,
            experience: document.querySelector("#experience").value,
            type: document.querySelector("input[name='type']:checked").value,
            difficulty: document.querySelector("#difficulty").value
        };

        fetch("http://localhost:5000/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        })
        .then(res => res.json())
        .then(data => {
            console.log("✅ Backend responded:", data.message);
            form.reset();
            loadExperiences(); // refresh after save
        })
        .catch(error => {
            console.error("❌ Failed to send to backend:", error);
        });
    });
});
