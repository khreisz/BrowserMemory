const creatureInput = document.getElementById("creatureInput");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");

// Function to restore data automatically on page load
function restoreState() {
    const savedData = localStorage.getItem("myCreature");
    if (savedData !== null) {
        const parsedData = JSON.parse(savedData);
        creatureInput.value = parsedData.name;
        message.textContent = "Saved data restored automatically.";
    }
}

// Save button
saveBtn.addEventListener("click", function() {
    const creatureName = creatureInput.value.trim();
    if (creatureName === "") {
        message.textContent = "Please enter a creature name.";
        return;
    }

    // Create the object
    const creatureObject = {
        name: creatureName,
        powerLevel: 9000
    };

    // Convert to JSON string and save
    localStorage.setItem("myCreature", JSON.stringify(creatureObject));
    message.textContent = "Creature saved!";
});

// Load button
loadBtn.addEventListener("click", function() {
    const savedData = localStorage.getItem("myCreature");
    
    if (savedData === null) {
        message.textContent = "No creature found in storage.";
        creatureInput.value = "";
    } else {
        const parsedData = JSON.parse(savedData);
        creatureInput.value = parsedData.name;
        message.textContent = "Creature loaded!";
    }
});

// Clear button
clearBtn.addEventListener("click", function() {
    localStorage.removeItem("myCreature");
    creatureInput.value = "";
    message.textContent = "Storage cleared.";
});

// Run the automatic restoration when the page loads
restoreState();