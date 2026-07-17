// ======================================
// Favorites & Search History
// ======================================

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let searchHistory = JSON.parse(localStorage.getItem("searchHistory")) || [];

// ======================================
// Fetch Word Data
// ======================================

async function fetchWordData(word) {
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Word not found.");
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
}
// ======================================
// Render Favorites
// ======================================

function renderFavorites() {

    const list = document.getElementById("favorites-list");

    if (!list) return;

    list.innerHTML = "";

    favorites.forEach(word => {

        const li = document.createElement("li");

        li.textContent = "❤️ " + word;

        li.style.cursor = "pointer";

        li.addEventListener("click", () => {

            document.getElementById("search-input").value = word;

            document
                .getElementById("search-form")
                .dispatchEvent(new Event("submit"));

        });

        list.appendChild(li);

    });

}

// ======================================
// Render Search History
// ======================================

function renderHistory() {

    const list = document.getElementById("history-list");

    if (!list) return;

    list.innerHTML = "";

    searchHistory.forEach(word => {

        const li = document.createElement("li");

        li.textContent = word;

        li.style.cursor = "pointer";

        li.addEventListener("click", () => {

            document.getElementById("search-input").value = word;

            document
                .getElementById("search-form")
                .dispatchEvent(new Event("submit"));

        });

        list.appendChild(li);

    });

}

// ======================================
// Display Results
// ======================================

function displayResults(data) {

    const wordDisplay = document.getElementById("word-display");
    const phoneticDisplay = document.getElementById("phonetic-display");
    const audioDisplay = document.getElementById("audio-display");
    const audioPlayer = document.getElementById("audio-player");
    const definitionsDisplay = document.getElementById("definitions-display");
    const synonymsDisplay = document.getElementById("synonyms-display");
    const synonymsList = document.getElementById("synonyms-list");
    const errorDisplay = document.getElementById("error-display");
    const loadingDisplay = document.getElementById("loading-display");

    const sourceDisplay = document.getElementById("source-display");
    const saveButton = document.getElementById("save-favorite");
    const welcome = document.getElementById("welcome-message");

    loadingDisplay.style.display = "none";
    errorDisplay.style.display = "none";

    if (welcome) {
        welcome.style.display = "none";
    }

    const entry = data[0];

    // Word
    wordDisplay.textContent = entry.word;
    wordDisplay.style.display = "block";

    // Phonetic
    if (entry.phonetic) {
        phoneticDisplay.textContent = entry.phonetic;
        phoneticDisplay.style.display = "block";
    } else {
        phoneticDisplay.style.display = "none";
    }

    // Audio
    let audioSrc = "";

    entry.phonetics.forEach(item => {

        if (!audioSrc && item.audio) {

            audioSrc = item.audio;

        }

    });

    if (audioSrc) {

        audioPlayer.src = audioSrc;

        audioDisplay.style.display = "block";

    } else {

        audioDisplay.style.display = "none";

    }

    // Clear old definitions
    definitionsDisplay.innerHTML = "";

    entry.meanings.forEach(meaning => {

        const heading = document.createElement("h3");

        heading.textContent = meaning.partOfSpeech;

        definitionsDisplay.appendChild(heading);

        meaning.definitions.forEach(def => {

            const definition = document.createElement("p");

            definition.textContent = def.definition;

            definitionsDisplay.appendChild(definition);

            if (def.example) {

                const example = document.createElement("em");

                example.textContent = `Example: ${def.example}`;

                definitionsDisplay.appendChild(example);

                definitionsDisplay.appendChild(document.createElement("br"));

            }

        });

    });

    definitionsDisplay.style.display = "block";
        // ======================================
    // Synonyms
    // ======================================

    synonymsList.innerHTML = "";

    let hasSynonyms = false;

    const uniqueSynonyms = new Set();

    entry.meanings.forEach(meaning => {

        // Meaning synonyms
        if (meaning.synonyms && meaning.synonyms.length > 0) {

            meaning.synonyms.forEach(synonym => uniqueSynonyms.add(synonym));

        }

        // Definition synonyms
        meaning.definitions.forEach(def => {

            if (def.synonyms && def.synonyms.length > 0) {

                def.synonyms.forEach(synonym => uniqueSynonyms.add(synonym));

            }

        });

    });

    uniqueSynonyms.forEach(synonym => {

        const li = document.createElement("li");

        li.textContent = synonym;

        synonymsList.appendChild(li);

        hasSynonyms = true;

    });

    synonymsDisplay.style.display = hasSynonyms ? "block" : "none";

    // ======================================
    // Source URL
    // ======================================

    if (sourceDisplay) {

        if (entry.sourceUrls && entry.sourceUrls.length > 0) {

            sourceDisplay.innerHTML = `
                <p><strong>📖 Source:</strong>
                <a href="${entry.sourceUrls[0]}" target="_blank">
                    View Source
                </a></p>
            `;

            sourceDisplay.style.display = "block";

        } else {

            sourceDisplay.style.display = "none";

        }

    }

    // ======================================
    // Save Favorite Button
    // ======================================

    if (saveButton) {

        saveButton.style.display = "inline-block";

        saveButton.onclick = () => {

            if (!favorites.includes(entry.word)) {

                favorites.push(entry.word);

                localStorage.setItem(
                    "favorites",
                    JSON.stringify(favorites)
                );

                renderFavorites();

                saveButton.textContent = "❤️ Saved";

                setTimeout(() => {

                    saveButton.textContent = "❤️ Save Favorite";

                }, 1500);

            }

        };

    }

    // ======================================
    // Save Search History
    // ======================================

    searchHistory = searchHistory.filter(item => item !== entry.word);

    searchHistory.unshift(entry.word);

    searchHistory = searchHistory.slice(0, 5);

    localStorage.setItem(
        "searchHistory",
        JSON.stringify(searchHistory)
    );

    renderHistory();

}

// ======================================
// Error Handling
// ======================================

function displayError(message) {

    document.getElementById("loading-display").style.display = "none";

    const errorDisplay = document.getElementById("error-display");

    errorDisplay.textContent = message;

    errorDisplay.style.display = "block";

    document.getElementById("word-display").style.display = "none";
    document.getElementById("phonetic-display").style.display = "none";
    document.getElementById("audio-display").style.display = "none";
    document.getElementById("definitions-display").style.display = "none";
    document.getElementById("synonyms-display").style.display = "none";

    const source = document.getElementById("source-display");

    if (source) {

        source.style.display = "none";

    }

    const saveButton = document.getElementById("save-favorite");

    if (saveButton) {

        saveButton.style.display = "none";

    }

}

// ======================================
// Search Form
// ======================================

document.getElementById("search-form").addEventListener("submit", async function (event) {

    event.preventDefault();

    const button = document.getElementById("search-button");
    button.disabled = true;

    const word = document.getElementById("search-input").value.trim();

    if (!word) {

        displayError("Please enter a word to search.");

        button.disabled = false;

        return;

    }

    document.getElementById("loading-display").style.display = "block";

    document.getElementById("error-display").style.display = "none";

    try {

        const data = await fetchWordData(word);

        displayResults(data);

    } catch (error) {

        if (error instanceof TypeError) {

            displayError("No internet connection. Please check your network.");

        } else {

            displayError(error.message);

        }

    } finally {

        button.disabled = false;

    }

});

// ======================================
// Clear Results
// ======================================

document.getElementById("search-input").addEventListener("input", function () {

    if (this.value.trim() === "") {

        document.getElementById("word-display").style.display = "none";
        document.getElementById("phonetic-display").style.display = "none";
        document.getElementById("audio-display").style.display = "none";
        document.getElementById("definitions-display").style.display = "none";
        document.getElementById("synonyms-display").style.display = "none";
        document.getElementById("error-display").style.display = "none";
        document.getElementById("loading-display").style.display = "none";

        const source = document.getElementById("source-display");
        if (source) source.style.display = "none";

        const saveButton = document.getElementById("save-favorite");
        if (saveButton) saveButton.style.display = "none";

        const welcome = document.getElementById("welcome-message");
        if (welcome) welcome.style.display = "block";

    }

});

// ======================================
// Theme Toggle
// ======================================

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️ Light Mode";

} else {

    themeToggle.textContent = "🌙 Dark Mode";

}

// Toggle Theme
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.textContent = "🌙 Dark Mode";

    }

});

// ======================================
// Initialize App
// ======================================

renderFavorites();
renderHistory();