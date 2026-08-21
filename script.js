function showResult() {

    const name = document.getElementById("nameInput").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("userName").textContent =
        name + "!";

    document.getElementById("nameSection").classList.add("hidden");

    document.getElementById("resultSection").classList.remove("hidden");
}


function goBack() {

    document.getElementById("nameInput").value = "";

    document.getElementById("resultSection").classList.add("hidden");

    document.getElementById("nameSection").classList.remove("hidden");
}
