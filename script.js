
function calculateBill() {

    let milk = Number(document.getElementById("milk").value);
    let bread = Number(document.getElementById("bread").value);
    let rice = Number(document.getElementById("rice").value);
    let sugar = Number(document.getElementById("sugar").value);
    let eggs = Number(document.getElementById("eggs").value);

    let total =
        (milk * 30) +
        (bread * 40) +
        (rice * 60) +
        (sugar * 45) +
        (eggs * 70);

    document.getElementById("bill").innerHTML =
        "Milk: ₹" + milk * 30 + "<br>" +
        "Bread: ₹" + bread * 40 + "<br>" +
        "Rice: ₹" + rice * 60 + "<br>" +
        "Sugar: ₹" + sugar * 45 + "<br>" +
        "Eggs: ₹" + eggs * 70 + "<br><hr>" +
        "<b>Grand Total: ₹" + total + "</b>";
}

document.getElementById("cartForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;

    alert("Thank you " + name + "! Your order has been placed.");

});
