let cart = [];


// ================= ADD TO CART =================

function addToCart(name, price) {

    const existing = cart.find(
        item => item.name === name
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(
        `🔥 เพิ่ม ${name} ลงตะกร้าแล้ว`
    );
}


// ================= UPDATE CART =================

function updateCart() {

    const cartCount =
        document.getElementById("cartCount");

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");


    let totalItems = 0;

    let totalPrice = 0;


    cart.forEach(item => {

        totalItems += item.quantity;

        totalPrice +=
            item.price *
            item.quantity;

    });


    cartCount.textContent =
        totalItems;


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML =
            `<p style="color:#777">
                ยังไม่มีสินค้าในตะกร้า
            </p>`;

    }


    cart.forEach((item, index) => {

        const div =
            document.createElement("div");

        div.className =
            "cart-item";


        div.innerHTML = `

            <div>

                <strong>
                    ${item.name}
                </strong>

                <br>

                <small>
                    ฿${item.price.toLocaleString()}
                    × ${item.quantity}
                </small>

            </div>

            <button
                class="remove"
                onclick="removeItem(${index})"
            >
                ลบ
            </button>

        `;


        cartItems.appendChild(div);

    });


    cartTotal.textContent =
        "฿" +
        totalPrice.toLocaleString();
}


// ================= REMOVE =================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}


// ================= OPEN CART =================

function openCart() {

    document
        .getElementById("cartOverlay")
        .classList.add("show");
}


// ================= CLOSE CART =================

function closeCart() {

    document
        .getElementById("cartOverlay")
        .classList.remove("show");
}


// ================= SEARCH =================

function searchProduct() {

    const keyword =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase();


    const products =
        document.querySelectorAll(".product");


    products.forEach(product => {

        const name =
            product
            .dataset
            .name
            .toLowerCase();


        if (
            name.includes(keyword)
        ) {

            product.style.display =
                "block";

        } else {

            product.style.display =
                "none";

        }

    });

}


// ================= CATEGORY =================

function filterCategory(category) {

    const products =
        document.querySelectorAll(".product");


    products.forEach(product => {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {

            product.style.display =
                "block";

        } else {

            product.style.display =
                "none";

        }

    });

}


// ================= SCROLL =================

function scrollToProducts() {

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ================= CHECKOUT =================

function checkout() {

    if (cart.length === 0) {

        alert(
            "⚠️ กรุณาเลือกสินค้าก่อนสั่งซื้อ"
        );

        return;
    }


    alert(
        "🔥 รับออเดอร์แล้ว! ระบบชำระเงินสามารถเชื่อมต่อเพิ่มเติมได้"
    );

}