$(document).ready(function() {

    // Highlight current navigation page

    let currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    $("nav a").each(function() {

        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active");
        }

    });

    // Fade in page sections

    $("section, .profile-card").hide().fadeIn(800);

});

// Display current date on Bio-Data page

document.addEventListener("DOMContentLoaded", function() {

    let dateElement = document.getElementById("currentDate");

    if (dateElement) {

        dateElement.textContent =
            new Date().toLocaleDateString("en-IN");

    }

});