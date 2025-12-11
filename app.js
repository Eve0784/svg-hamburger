
let active = false;

function switchButton() {
    const btn = document.getElementById("btn-hamb");
    const icon = document.getElementById("icon");
    const lines = icon.querySelectorAll(".line");

     // Hover: cambia colore senza clic
    btn.onmouseenter = function () {
        if (!active) {
            for (let line of lines) {
                line.setAttribute("fill", "green");
            }
        }
    };
    btn.onmouseleave = function () {
        if (!active) {
            for (let line of lines) {
                line.setAttribute("fill", "black");
            }
        }
    };

    // Imposto le transizioni (solo la prima volta)
    if (icon.style.transition === "") {
        for (const line of lines) {
            line.style.transition = "fill 0.3s ease";
        }
        icon.style.transition = "transform 0.3s ease";;
    }
   
    // Toggle click
    active = !active;
    if (active) {
        icon.style.transform = "rotate(90deg)";
        for (const line of lines) {
            line.setAttribute("fill", "red");
        }
    } else {
        icon.style.transform = "rotate(0deg)";
        for (const line of lines) {
            line.setAttribute("fill", "black");
        }
    }
}