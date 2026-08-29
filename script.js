/* =========================================================
   INTRO → SECTION 01
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const startButton = document.getElementById("startButton");
    const beginningSection = document.getElementById("section-01");

    if (!startButton || !beginningSection) {
        return;
    }

    startButton.addEventListener("click", () => {

        beginningSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

/* =========================================
   IMAGE LIGHTBOX
========================================= */

const zoomableImages = document.querySelectorAll(".zoomable-image");

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");


/* Open image */

zoomableImages.forEach((image) => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        imageLightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* Close button */

lightboxClose.addEventListener("click", () => {

    imageLightbox.classList.remove("active");

    document.body.style.overflow = "";

});


/* Close by clicking outside the image */

imageLightbox.addEventListener("click", (event) => {

    if (event.target === imageLightbox) {

        imageLightbox.classList.remove("active");

        document.body.style.overflow = "";

    }

});


/* Close with ESC key */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        imageLightbox.classList.remove("active");

        document.body.style.overflow = "";

    }

});


/* =========================================================
   VIDEO SOUND — ONLY ONE VIDEO CAN HAVE SOUND AT A TIME
========================================================= */

const videos = document.querySelectorAll(".gallery-video");
const soundButtons = document.querySelectorAll(".video-sound-button");

soundButtons.forEach((button, index) => {

    const video = videos[index];

    if (!video) return;

    button.addEventListener("click", (event) => {

        event.stopPropagation();

        // If this video is currently muted,
        // unmute it and mute every other video.
        if (video.muted) {

            videos.forEach((otherVideo, otherIndex) => {

                if (otherVideo !== video) {

                    otherVideo.muted = true;

                    if (soundButtons[otherIndex]) {
                        soundButtons[otherIndex].textContent = "🔇";
                        soundButtons[otherIndex].setAttribute(
                            "aria-label",
                            "Unmute video"
                        );
                    }
                }

            });

            video.muted = false;

            button.textContent = "🔊";
            button.setAttribute(
                "aria-label",
                "Mute video"
            );

        }

        // If this video is already unmuted,
        // mute it again.
        else {

            video.muted = true;

            button.textContent = "🔇";
            button.setAttribute(
                "aria-label",
                "Unmute video"
            );

        }

    });

});

/* =========================================================
   HAPPY BIRTHDAY NOTE
========================================================= */

const openBirthdayNote =
    document.getElementById("openBirthdayNote");

const closeBirthdayNote =
    document.getElementById("closeBirthdayNote");

const birthdayNoteOverlay =
    document.getElementById("birthdayNoteOverlay");


/* OPEN NOTE */

if (openBirthdayNote && birthdayNoteOverlay) {

    openBirthdayNote.addEventListener("click", () => {

        birthdayNoteOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    });

}


/* CLOSE NOTE */

if (closeBirthdayNote && birthdayNoteOverlay) {

    closeBirthdayNote.addEventListener("click", () => {

        birthdayNoteOverlay.classList.remove("active");

        document.body.style.overflow = "";

    });

}


/* CLICK OUTSIDE NOTE TO CLOSE */

if (birthdayNoteOverlay) {

    birthdayNoteOverlay.addEventListener("click", (event) => {

        if (event.target === birthdayNoteOverlay) {

            birthdayNoteOverlay.classList.remove("active");

            document.body.style.overflow = "";

        }

    });

}


/* ESCAPE KEY TO CLOSE */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        birthdayNoteOverlay &&
        birthdayNoteOverlay.classList.contains("active")
    ) {

        birthdayNoteOverlay.classList.remove("active");

        document.body.style.overflow = "";

    }

});