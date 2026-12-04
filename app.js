

const categories = [
    {
        id: 1,
        title: "በማለዳ የሚዘመር የመዝሙር አልበም",
        count: 11,
        image: "assets/book-emblem.jpg"
    },
    {
        id: 2,
        title: "የቅድስት ሥላሴ መዝሙራት",
        count: 33,
        image: "assets/holy-trinity.jpg"
    },
    {
        id: 3,
        title: "የመድኃኒታችን መዝሙራት",
        count: 28,
        image: "assets/christ-icon.jpg"
    },
    {
        id: 4,
        title: "የእመቤታችን መዝሙራት",
        count: 100,
        image: "assets/book-emblem.jpg"
    },
    {
        id: 5,
        title: "የአዲስ ወር መዝሙራት",
        count: 9,
        image: "assets/book-emblem.jpg"
    },
    {
        id: 6,
        title: "የመስቀል መዝሙራት",
        count: 32,
        image: "assets/cross-icon.jpg"
    },
    {
        id: 7,
        title: "የወረብ መዝሙራት",
        count: 7,
        image: "assets/book-emblem.jpg"
    },
    {
        id: 8,
        title: "አርያም አንቀጽ",
        count: 9,
        image: "assets/book-emblem.jpg"
    }
];


/* 2. SAMPLE SONG DATA */

const songs = [
    {
        id: 1,
        title: "የማለዳ መዝሙር",
        category: 1,
        image: "assets/book-emblem.jpg",
        audio: "assets/audio/a.mp3"
    },
    {
        id: 2,
        title: "ቅድስት ሥላሴ",
        category: 2,
        image: "assets/holy-trinity.jpg",
        audio: "assets/audio/b.mp3"
    },
    {
        id: 3,
        title: "የመድኃኒታችን ዝማሬ",
        category: 3,
        image: "assets/christ-icon.jpg",
        audio: "assets/audio/c.mp3"
    }
];


/* 3. APP STATE */

let favorites = JSON.parse(
    localStorage.getItem("orthodoxFavorites") || "[]"
);

let downloads = JSON.parse(
    localStorage.getItem("orthodoxDownloads") || "[]"
);

let currentAudio = null;
let currentSong = null;


/* 4. HELPER FUNCTIONS */

const $ = (selector) => document.querySelector(selector);

const toast = (message) => {
    const element = $("#toast");

    if (!element) return;

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        element.classList.remove("show");
    }, 2500);
};


/* 5. RENDER CATEGORY CARD */

function createCategoryCard(category) {
    return `
        <article class="media-card"
            onclick="openCategory(${category.id})">

            <img
                src="${category.image}"
                alt="${category.title}"
                onerror="this.src='assets/logo.png'"
            >

            <div class="media-info">

                <span class="count">
                    ${category.count} መዝሙሮች
                </span>

                <h3>${category.title}</h3>

            </div>

        </article>
    `;
}


/* 6. DISPLAY CATEGORIES */

function renderCategories() {
    const featured = $("#featuredCards");
    const recent = $("#recentCards");
    const all = $("#allCategories");

    if (featured) {
        featured.innerHTML = categories
            .slice(0, 3)
            .map(createCategoryCard)
            .join("");
    }

    if (recent) {
        recent.innerHTML = categories
            .slice(0, 4)
            .map(createCategoryCard)
            .join("");
    }

    if (all) {
        all.innerHTML = categories.map(category => `
            <article class="category-card"
                onclick="openCategory(${category.id})">

                <img
                    src="${category.image}"
                    alt="${category.title}"
                    onerror="this.src='assets/logo.png'"
                >

                <div class="cat-text">
                    <h3>${category.title}</h3>
                    <span>${category.count} መዝሙሮች</span>
                </div>

            </article>
        `).join("");
    }
}


/* 7. PAGE NAVIGATION */

function navigate(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const target = $("#" + pageName + "Page");

    if (target) {
        target.classList.add("active");
    }

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Navigation buttons */

document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", () => {
        navigate(button.dataset.page);
    });

});


/* 8. OPEN CATEGORY */

function openCategory(categoryId) {

    const category = categories.find(
        item => item.id === categoryId
    );

    if (!category) return;

    const categorySongs = songs.filter(
        song => song.category === categoryId
    );

    const detail = $("#detailContent");

    detail.innerHTML = `

        <div class="detail-hero">

            <img src="${category.image}"
                alt="${category.title}">

            <div>
                <h2>${category.title}</h2>
                <p>${category.count} መዝሙሮች</p>
            </div>

        </div>

        <h2>የመዝሙር ዝርዝር</h2>

        <div class="song-list">

            ${
                categorySongs.length
                ? categorySongs.map(createSongRow).join("")
                : `<div class="empty-state">
                    በዚህ ምድብ ውስጥ መዝሙር የለም።
                   </div>`
            }

        </div>
    `;

    navigate("detail");
}


/* 9. SONG CARD */

function createSongRow(song) {

    return `
        <div class="song-row">

            <img src="${song.image}" alt="">

            <div>
                <h3>${song.title}</h3>
                <p>የኦርቶዶክስ መዝሙር</p>
            </div>

            <div class="song-actions">

                <button
                    onclick="playSong(${song.id})"
                    aria-label="Play">
                    ▶
                </button>

                <button
                    onclick="toggleFavorite(${song.id})"
                    aria-label="Favorite">
                    ${favorites.includes(song.id) ? "♥" : "♡"}
                </button>

                <button
                    onclick="downloadSong(${song.id})"
                    aria-label="Download">
                    ↓
                </button>

            </div>

        </div>
    `;
}


/* 10. FAVORITES */

function toggleFavorite(songId) {

    if (favorites.includes(songId)) {

        favorites = favorites.filter(
            id => id !== songId
        );

        toast("ከተወደዱት ተወግዷል");

    } else {

        favorites.push(songId);

        toast("ወደ ተወደዱት ተጨምሯል");

    }

    localStorage.setItem(
        "orthodoxFavorites",
        JSON.stringify(favorites)
    );

    renderFavorites();
}


function renderFavorites() {

    const list = $("#favoriteList");

    if (!list) return;

    const favoriteSongs = songs.filter(
        song => favorites.includes(song.id)
    );

    list.innerHTML = favoriteSongs.length
        ? favoriteSongs.map(createSongRow).join("")
        : `<div class="empty-state">
            ገና የተወደደ መዝሙር የለም ♡
           </div>`;
}


/* 11. DOWNLOADS */

function downloadSong(songId) {

    const song = songs.find(
        item => item.id === songId
    );

    if (!song) return;

    if (downloads.includes(songId)) {
        toast("መዝሙሩ ቀድሞ ተመዝግቧል");
        return;
    }

    if (!song.audio) {
        toast("የድምጽ ፋይሉ አልተገኘም");
        return;
    }

    const link = document.createElement("a");

    link.href = song.audio;
    link.download = song.audio.split("/").pop();

    document.body.appendChild(link);
    link.click();
    link.remove();

    downloads.push(songId);

    localStorage.setItem(
        "orthodoxDownloads",
        JSON.stringify(downloads)
    );

    renderDownloads();

    toast("ማውረድ ተጀምሯል");
}


function renderDownloads() {

    const list = $("#downloadList");

    if (!list) return;

    const downloadedSongs = songs.filter(
        song => downloads.includes(song.id)
    );

    list.innerHTML = downloadedSongs.length
        ? downloadedSongs.map(createSongRow).join("")
        : `<div class="empty-state">
            የወረደ መዝሙር የለም ↓
           </div>`;
}


/* 12. MUSIC PLAYER */

function playSong(songId) {

    const song = songs.find(
        item => item.id === songId
    );

    if (!song) return;

    if (currentAudio) {
        currentAudio.pause();
    }

    currentSong = song;

    currentAudio = new Audio(song.audio);

    currentAudio.play()
        .then(() => {
            toast("በማዳመጥ ላይ: " + song.title);
        })
        .catch(() => {
            toast("የድምጽ ፋይሉን ማጫወት አልተቻለም");
        });
}


/* 13. DARK AND LIGHT THEME */

function toggleTheme() {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem(
        "orthodoxTheme",
        isLight ? "light" : "dark"
    );

    updateThemeButton();
}


function updateThemeButton() {

    const isLight = document.body.classList.contains("light");

    const button = $("#themeToggle");
    const switchElement = $("#themeSwitch");

    if (button) {
        button.textContent = isLight ? "☾" : "☼";
    }

    if (switchElement) {
        switchElement.classList.toggle("on", isLight);
    }
}


function loadTheme() {

    const savedTheme = localStorage.getItem("orthodoxTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light");
    }

    updateThemeButton();
}


$("#themeToggle")?.addEventListener("click", toggleTheme);
$("#themeRow")?.addEventListener("click", toggleTheme);


/* 14. SEARCH */

$("#searchInput")?.addEventListener("input", function() {

    const query = this.value.toLowerCase().trim();

    const results = categories.filter(category =>
        category.title.toLowerCase().includes(query)
    );

    if (query.length === 0) {
        renderCategories();
        return;
    }

    navigate("categories");

    $("#allCategories").innerHTML = results.length
        ? results.map(category => `
            <article class="category-card"
                onclick="openCategory(${category.id})">

                <img src="${category.image}" alt="">

                <div class="cat-text">
                    <h3>${category.title}</h3>
                    <span>${category.count} መዝሙሮች</span>
                </div>

            </article>
        `).join("")
        : `<div class="empty-state">
            ምንም ውጤት አልተገኘም
           </div>`;
});


/* 15. SHARE APP */

$("#shareBtn")?.addEventListener("click", async () => {

    if (navigator.share) {

        try {
            await navigator.share({
                title: "Orthodox Media App",
                text: "የኦርቶዶክስ መዝሙር መተግበሪያ"
            });
        } catch (error) {
            console.log("Share cancelled");
        }

    } else {

        toast("የማጋራት ባህሪ በዚህ መሣሪያ አይደገፍም");

    }

});


/* 16. ABOUT APP */

$("#aboutBtn")?.addEventListener("click", () => {

    alert(
        "የኦርቶዶክስ መዝሙር መተግበሪያ\n\n" +
        "Version 1.0\n" +
        "ለቅዱሳን ክብር"
    );

});


/* 17. HERO BUTTON */

$("#heroExplore")?.addEventListener("click", () => {
    navigate("categories");
});


/* 18. BACK BUTTON */

$("#backBtn")?.addEventListener("click", () => {
    navigate("categories");
});


/* 19. FILTER BUTTON */

$("#filterBtn")?.addEventListener("click", () => {
    navigate("categories");
});


$("#categorySearch")?.addEventListener("click", () => {

    navigate("home");

    setTimeout(() => {
        $("#searchInput")?.focus();
    }, 100);

});


/* 20. INITIALIZE APP */
if (window.setPlayerPlaylist) {
    window.setPlayerPlaylist(songs);
}
function initializeApp() {

    loadTheme();

    renderCategories();

    renderFavorites();

    renderDownloads();

    navigate("home");

    console.log("Orthodox Media App loaded successfully");
}


document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);
