window.errorControls.onErrorDisplay(({ title, message }) => {
    document.getElementById("error-title").textContent = title;
    document.getElementById("error-message").textContent = message;
});

document.getElementById("close-button").addEventListener("click", () => {
    window.windowControls.close();
})

document.getElementById("okay-button").addEventListener("click", () => {
    window.windowControls.close();
})