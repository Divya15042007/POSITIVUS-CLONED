// Wait for DOM to be fully loaded before running
document.addEventListener('DOMContentLoaded', function() {
    const boxes = document.querySelectorAll(".process-box");

    if (!boxes.length) {
        console.warn("No process boxes found!");
        return;
    }

    boxes.forEach(box => {
        const btn = box.querySelector(".toggle-btn");

        if (!btn) {
            console.warn("Toggle button not found in box:", box);
            return;
        }

        btn.addEventListener("click", () => {
            // CLOSE all boxes except the clicked one
            boxes.forEach(b => {
                if (b !== box) {
                    b.classList.remove("active");
                }
            });

            // TOGGLE the clicked one
            box.classList.toggle("active");
        });
    });

    console.log(`Process accordion initialized with ${boxes.length} boxes`);
});
