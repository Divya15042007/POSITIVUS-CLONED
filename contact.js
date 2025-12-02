document.addEventListener('DOMContentLoaded', function() {
    const radios = document.querySelectorAll("input[name='contactType']");
    const messageBox = document.getElementById("messageBox");

    if (!messageBox) {
        console.warn("Message box not found!");
        return;
    }

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            if (radio.value === "hi") {
                messageBox.value = "";
            } else {
                messageBox.value = "We're interested in your services! Please contact us";
            }
        });
    });

    console.log("Contact form initialized");
});
