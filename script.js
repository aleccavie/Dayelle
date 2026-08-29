/* =========================
   NAVBAR
========================= */

const navLinks = document.querySelectorAll(".nav-link");


navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* =========================
   ACTIVE NAVBAR SAAT SCROLL
========================= */

const sections = document.querySelectorAll("section");


window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });


    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================
   DARK MODE
========================= */

const themeButton =
    document.getElementById("themeButton");


themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☾";

    } else {

        themeButton.textContent = "☼";

    }

});


/* =========================
   CART
========================= */

let cart = [];


const addButtons =
    document.querySelectorAll(".add-button");

const cartCount =
    document.getElementById("cartCount");

const cartButton =
    document.getElementById("cartButton");

const cartPopup =
    document.getElementById("cartPopup");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartTotal =
    document.getElementById("cartTotal");

const toast =
    document.getElementById("toast");


/* =========================
   TAMBAH PRODUK
========================= */

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name =
            this.getAttribute("data-name");

        const price =
            Number(this.getAttribute("data-price"));


        cart.push({
            name: name,
            price: price
        });


        updateCart();

        showToast(name + " ditambahkan!");

    });

});


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Keranjang masih kosong.
            </p>
        `;

        cartTotal.textContent = "Rp0";

        return;
    }


    let total = 0;


    cart.forEach(function(item, index) {

        total += item.price;


        const cartItem =
            document.createElement("div");

        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <div class="cart-item-info">

                <strong>
                    ${item.name}
                </strong>

                <span>
                    Rp${item.price.toLocaleString("id-ID")}
                </span>

            </div>

            <button
                class="remove-item"
                onclick="removeItem(${index})"
            >
                Hapus
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    cartTotal.textContent =
        "Rp" + total.toLocaleString("id-ID");

}


/* =========================
   HAPUS PRODUK
========================= */

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


/* =========================
   BUKA CART
========================= */

cartButton.addEventListener("click", function() {

    cartPopup.classList.toggle("show");

});


/* =========================
   TUTUP CART
========================= */

closeCart.addEventListener("click", function() {

    cartPopup.classList.remove("show");

});


/* =========================
   KLIK DI LUAR CART
========================= */

document.addEventListener("click", function(event) {

    if (
        !cartPopup.contains(event.target) &&
        !cartButton.contains(event.target)
    ) {

        cartPopup.classList.remove("show");

    }

});


/* =========================
   TOAST
========================= */

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(function() {

        toast.classList.remove("show");

    }, 2000);

}


/* =========================
   CHECKOUT
========================= */

const checkoutButton =
    document.getElementById("checkoutButton");


checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        showToast("Keranjang masih kosong!");

        return;

    }


    showToast(
        "Pesananmu berhasil diproses ♥"
    );

});


/* =========================
   BOTOL HERO INTERAKTIF
========================= */

const heroBottle =
    document.querySelector(".hero-bottle");


heroBottle.addEventListener("click", function() {

    this.classList.add("bottle-click");


    setTimeout(function() {

        heroBottle.classList.remove("bottle-click");

    }, 500);

});