const toggleButton = document.getElementById("menuToggle");

toggleButton.addEventListener("click", function () {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("show");
});
