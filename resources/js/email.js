// for button 
document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    // optional: simple validation check
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("number").value.trim();

    if (name && email && phone) {
        document.getElementById("successMsg").style.display = "block";
    }
});