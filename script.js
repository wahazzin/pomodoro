/* =========================================================
   script.js - runs on every page
   1. The loading screen that counts 0 - 100 %
   2. Starts the video in the middle of the home page
      when you scroll down to it
   ========================================================= */

/* ===== 1. LOADING SCREEN ===== */

const loader = document.querySelector(".loader");

if (loader) {
    const count = loader.querySelector(".loader-count");
    const line = loader.querySelector(".loader-line");

    // If the visitor asked for less motion, make it almost instant.
    const calmMode = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const time = calmMode ? 200 : 2600;      // how long the counting takes (ms)
    const start = performance.now();         // the moment counting began

    // This function runs about 60 times per second.
    function count_up(now) {
        // How far we have come, from 0 to 1.
        let part = Math.min((now - start) / time, 1);

        // "Ease out": fast at the start, slow at the end. Feels nicer.
        part = 1 - Math.pow(1 - part, 3);

        // Write the number, for example "73%"
        count.innerHTML = Math.round(part * 100) + "<small>%</small>";

        // Give CSS the same number so the red line grows with it
        line.style.setProperty("--p", part);

        if (part < 1) {
            requestAnimationFrame(count_up);   // not done: run again next frame
        } else {
            setTimeout(openSite, 250);         // done: wait a moment, then open
        }
    }

    // Removes the loading screen.
    function openSite() {
        loader.classList.add("done");             // CSS cuts the screen away upwards
        document.body.classList.add("loaded");
        setTimeout(() => loader.remove(), 1100);  // delete it once it is gone
    }

    requestAnimationFrame(count_up);              // start counting
}


/* ===== 2. START THE VIDEO WHEN YOU SCROLL TO IT ===== */

const storyVideo = document.querySelector(".animative-video video");

if (storyVideo) {
    // IntersectionObserver tells us when an element comes into view.
    const watcher = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                storyVideo.play();
                watcher.unobserve(storyVideo);   // only once
            }
        });
    }, { threshold: 0.4 });                      // when 40 % of it is visible

    watcher.observe(storyVideo);
}
