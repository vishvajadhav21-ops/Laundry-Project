let cart = [];
let totalAmount = 0;

function toggleItem(button, name, price) {
    const index = cart.findIndex(item => item.name === name);

    if (index === -1) {
        cart.push({ name, price });
        totalAmount += price;
        button.innerText = "Remove Item -";
        button.className = "remove";
    } else {
        cart.splice(index, 1);
        totalAmount -= price;
        button.innerText = "Add Item +";
        button.className = "add";
    }
    updateCart();
}

function updateCart() {
    const cartBody = document.getElementById("cartBody");
    const cartTable = document.getElementById("cartTable");
    const emptyMsg = document.getElementById("emptyMsg");

    cartBody.innerHTML = "";

    if (cart.length === 0) {
        cartTable.style.display = "none";
        emptyMsg.style.display = "block";
    } else {
        cartTable.style.display = "table";
        emptyMsg.style.display = "none";

        cart.forEach((item, i) => {
            cartBody.innerHTML += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${item.name}</td>
                    <td>$${item.price}</td>
                </tr>
            `;
        });
    }
    document.getElementById("total").innerText = totalAmount;
}

// submit form

document.querySelector("#service form").addEventListener("submit", function (e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Please add at least one service");
        return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("number").value.trim();

    if (!name || !email || !phone) return;

    const services = cart
        .map(item => `${item.name} ($${item.price})`)
        .join(", ");

    const templateParams = {
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        booked_services: services,
        total_amount: totalAmount
    };

    emailjs.send(
        "service_d7jh1d8",
        "template_ag479bg",
        templateParams
    ).then(() => {

        
        document.getElementById("successMsg").style.display = "block";

      
        this.reset();

     
        cart = [];
        totalAmount = 0;
        updateCart();

      
        document.querySelectorAll(".service button").forEach(btn => {
            btn.innerText = "Add Item +";
            btn.className = "add";
        });

        setTimeout(() => {
            document.getElementById("successMsg").style.display = "none";
        }, 3000);

    }).catch(error => {
        console.error("EmailJS Error:", error);
        alert("Email failed to send");
    });
});
