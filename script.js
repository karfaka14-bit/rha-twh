// بيانات المنتجات مع صور مؤقتة
const products = [
    { id: 1, name: "مجموعة شموع عطرية", price: 150, image_url: "https://via.placeholder.com/100/F1C40F/FFFFFF?text=Candle" },
    { id: 2, name: "كوب حراري ذكي", price: 250, image_url: "https://via.placeholder.com/100/3498DB/FFFFFF?text=Mug" },
    { id: 3, name: "بطاقة تهنئة فاخرة", price: 50, image_url: "https://via.placeholder.com/100/2ECC71/FFFFFF?text=Card" }
];

let cart = []; // سلة المشتريات

// عناصر DOM
const productsContainer = document.getElementById('products-container');
const cartCountElement = document.getElementById('cart-count');
const cartItemsElement = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const emptyMessage = document.getElementById('empty-cart-message');
const loginModal = document.getElementById('login-modal');
const loginButton = document.getElementById('login-button');
const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const closeButtons = document.querySelectorAll('.close-button');

// 1. توليد المنتجات
function renderProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image_url}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>السعر: ${product.price} ريال</p>
                <button onclick="addToCart(${product.id})">🛒 إضافة للسلة</button>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

// 2. تحديث عرض السلة
function updateCartDisplay() {
    cartItemsElement.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            const li = document.createElement('li');
            li.innerHTML = `<span>${item.name}</span><span>(${item.quantity} × ${item.price} ر.س) = ${itemTotal} ر.س</span>`;
            cartItemsElement.appendChild(li);
        });
    }

    cartCountElement.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotalElement.textContent = total;
}

// 3. إضافة المنتج والتوجيه
window.addToCart = function(productId) {
    const productToAdd = products.find(p => p.id === productId);
    if (!productToAdd) return; 

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...productToAdd, quantity: 1 }); 
    }

    updateCartDisplay();
    
    // التوجيه/الانتقال إلى قسم السلة
    window.location.hash = 'cart-section';
    
    console.log(`تم إضافة ${productToAdd.name} إلى السلة!`);
}

// 4. منطق فتح وإغلاق الـ Modal
loginButton.onclick = () => { loginModal.style.display = 'block'; };

closeButtons.forEach(button => {
    button.onclick = () => { loginModal.style.display = 'none'; };
});

window.onclick = (event) => {
    if (event.target == loginModal) { loginModal.style.display = 'none'; }
};

// 5. التعامل مع تسجيل الدخول (AJAX -> PHP)
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(loginForm);
    
    try {
        const response = await fetch('login.php', {
            method: 'POST',
            body: formData 
        });
        
        const result = await response.json();
        
        if (result.success) {
            loginMessage.style.color = 'green';
            loginMessage.textContent = result.message;
            // تحديث واجهة المستخدم
            setTimeout(() => {
                loginModal.style.display = 'none';
                loginButton.textContent = `مرحباً, ${formData.get('username')}`;
                loginButton.disabled = true;
            }, 1500);
            
        } else {
            loginMessage.style.color = 'red';
            loginMessage.textContent = result.message;
        }
        
    } catch (error) {
        loginMessage.style.color = 'red';
        loginMessage.textContent = 'حدث خطأ في الاتصال بالخادم (تأكد من تشغيل XAMPP).';
    }
});

// تشغيل عند تحميل الصفحة
window.onload = () => {
    renderProducts();
    updateCartDisplay();
};
