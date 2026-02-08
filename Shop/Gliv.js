document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.querySelector('.products');

    const sampleProducts = [
        { name: "HERO", price: "39 руб." },
        { name: "BIRD", price: "89 руб." },
        { name: "LORDE", price: "129 руб." },
        { name: "WINDY_31", price: "331 руб." },
        { name: "MAGISTER", price: "568 руб." },
        { name: "IMPERATOR", price: "989 руб." },
        { name: "VISER", price: "1869 руб." },
        { name: "PREMIUM", price: "2999 руб." },
        { name: "HELPER", price: "6666 руб." },
    ];

    sampleProducts.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            
            <button class="add-to-cart">Добавить в корзину</button>
        `;
        productsContainer.appendChild(productElement);
    });

    // Здесь можно добавить логику для корзины
});
