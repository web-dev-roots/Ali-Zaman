// Shop Now Button

function showMessage() {
    alert("Welcome to Mobile Hub! Start exploring mobiles and accessories.");
}

// Search Function

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    let filter = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let text = card.innerText.toLowerCase();

        if (text.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// Page Loaded Message

window.onload = function () {
    console.log("Mobile Hub Website Loaded Successfully!");
}