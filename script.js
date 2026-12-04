var visitors = localStorage.getItem("albertoVisitors");

if (visitors == null) {

    visitors = 1;

} else {

    visitors = parseInt(visitors) + 1;

}

localStorage.setItem("albertoVisitors", visitors);

document.getElementById("visitorCount").innerHTML = visitors;


function filterProducts(category, button) {

    var products = document.getElementsByClassName("product");

    var buttons = document.getElementsByClassName("category-btn");

    for (var i = 0; i < products.length; i++) {

        if (category == "All" ||
            products[i].getAttribute("data-category") == category) {

            products[i].style.display = "block";

        } else {

            products[i].style.display = "none";

        }

    }

    for (var j = 0; j < buttons.length; j++) {

        buttons[j].classList.remove("active");

    }

    button.classList.add("active");

}

function showDetails(name, category, feature, price) {

    document.getElementById("watchName").innerHTML = name;

    document.getElementById("watchCategory").innerHTML = category;

    document.getElementById("watchFeature").innerHTML = feature;

    document.getElementById("watchPrice").innerHTML = price;

    // Open Bootstrap popup

    $("#productModal").modal("show");

}

var currentLocation = "Shop 1, Main Street, Karachi, Pakistan";

function updateTicker() {

    var now = new Date();

    var date = now.toLocaleDateString();

    var time = now.toLocaleTimeString();

    document.getElementById("tickerText").innerHTML =

        "ALBERTO WATCH COMPANY | Date: " + date +

        " | Time: " + time +

        " | Location: " + currentLocation +

        " | Welcome to our Store!";

}

updateTicker();

setInterval(updateTicker, 1000);

var navLinks = document.getElementsByClassName("nav-link");

for (var i = 0; i < navLinks.length; i++) {

    navLinks[i].addEventListener("click", function() {

        for (var j = 0; j < navLinks.length; j++) {

            navLinks[j].classList.remove("active");

        }

        this.classList.add("active");

    });

}

$(document).ready(function() {

    $(".nav-link").click(function() {

        if ($(window).width() < 992) {

            $(".navbar-collapse").collapse("hide");

        }

    });

});
