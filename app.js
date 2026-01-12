/* SPLASH 5 SEGUNDOS */
window.addEventListener("load", () => {
    setTimeout(() => {
        const splash = document.getElementById("splash");
        if (splash) splash.style.display = "none";
    }, 5000);
});

let allProducts = [];

/* CARGAR PRODUCTOS */
fetch("./productos.json")
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        renderProducts(allProducts);
    })
    .catch(err => {
        console.error("Error cargando productos", err);
    });

/* MOSTRAR PRODUCTOS */
function renderProducts(list) {
    const products = document.getElementById("products");
    products.innerHTML = "";

    list.forEach(p => {
        products.innerHTML += `
            <article class="card">
                <img src="${p.img}" alt="Tenis">
            </article>
        `;
    });
}
