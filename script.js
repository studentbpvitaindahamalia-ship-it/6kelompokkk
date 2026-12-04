document.addEventListener("DOMContentLoaded", () => {
    const mediaContainer = document.getElementById("mediaContainer");

    function displayMedia(data) {
        if (!mediaContainer) return;
        mediaContainer.innerHTML = "";

        data.forEach(media => {
            const card = document.createElement("div");
            card.className = "media-card";
            let mediaElement = "";

            if (media.type === "image") {
                mediaElement = `<img src="${media.src}" alt="${media.title}" loading="lazy">`;
            } else if (media.type === "video") {
                mediaElement = `
                    <video controls preload="metadata">
                        <source src="${media.src}" type="video/mp4">
                        Browser tidak mendukung video.
                    </video>
                `;
            } else if (media.type === "audio") {
                mediaElement = `
                    <div class="audio-box">
                        <div class="audio-icon">🎧</div>
                        <audio controls preload="none">
                            <source src="${media.src}" type="audio/mpeg">
                            Browser tidak mendukung audio.
                        </audio>
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="media-preview">${mediaElement}</div>
                <div class="media-info">
                    <h3>${media.title}</h3>
                    <span class="badge">${media.category.toUpperCase()}</span>
                </div>
            `;

            mediaContainer.appendChild(card);
        });
    }

    window.filterMedia = function(category, button) {
        const buttons = document.querySelectorAll(".filter-buttons button");
        buttons.forEach(btn => btn.classList.remove("active"));
        if (button) button.classList.add("active");

        if (typeof MEDIA_CONFIG !== "undefined") {
            if (category === "all") {
                displayMedia(MEDIA_CONFIG);
            } else {
                const filteredMedia = MEDIA_CONFIG.filter(media => media.category === category);
                displayMedia(filteredMedia);
            }
        }
    };

    if (typeof MEDIA_CONFIG !== "undefined") {
        displayMedia(MEDIA_CONFIG);
    }
});