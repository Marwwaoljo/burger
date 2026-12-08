let qty = 1;
let basePrice = 32;

const selectedName = document.getElementById('selectedName');
const selectedPrice = document.getElementById('selectedPrice');
const selectedImg = document.getElementById('selectedImg');

const total = document.getElementById('total');
const qtyEl = document.getElementById('qty');
const cartBadge = document.getElementById('cartBadge');


// ========================================
// الانتقال إلى قائمة المنتجات
// ========================================

function scrollToMenu() {
    document
        .getElementById('menu')
        .scrollIntoView({
            behavior: 'smooth'
        });
}


// ========================================
// اختيار البرجر
// ========================================

function selectProduct(el) {

    document
        .querySelectorAll('.product')
        .forEach(p => {
            p.classList.remove('selected');
        });

    el.classList.add('selected');

    basePrice = Number(el.dataset.price);

    selectedName.textContent = el.dataset.name;
    selectedImg.textContent = el.dataset.img;

    selectedPrice.textContent =
        basePrice + ' ريال';


    // إزالة الإضافات السابقة
    document
        .querySelectorAll('.addon.active')
        .forEach(a => {
            a.classList.remove('active');
        });


    recalc();


    document
        .getElementById('builder')
        .scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
}


// ========================================
// اختيار / إلغاء الإضافة
// ========================================

function toggleAddon(button) {

    const isSelected =
        button.classList.contains('active');


    if (!isSelected) {

        button.classList.add('active');

        // تشغيل حركة الإضافة إلى البرجر
        flyAddonToBurger(button);

    } else {

        button.classList.remove('active');

    }


    // تحديث السعر
    recalc();
}


// ========================================
// حركة الإضافة إلى البرجر
// تعمل مع جميع الصور
// ========================================

function flyAddonToBurger(button) {

    const addonImage =
        button.querySelector('img');

    const burger =
        document.querySelector('.detail-burger');


    // إذا لم توجد صورة أو برجر
    // لا نشغل الحركة
    if (!addonImage || !burger) return;


    // ====================================
    // مكان صورة الإضافة
    // ====================================

    const imageRect =
        addonImage.getBoundingClientRect();


    // ====================================
    // مكان البرجر
    // ====================================

    const burgerRect =
        burger.getBoundingClientRect();


    // ====================================
    // نسخ صورة الإضافة
    // ====================================

    const flyingAddon =
        addonImage.cloneNode(true);


    flyingAddon.classList.add('addon-fly');


    // ====================================
    // حجم الصورة المتحركة
    // ====================================

    const size = Math.max(
        imageRect.width,
        imageRect.height,
        55
    );


    flyingAddon.style.width =
        `${size}px`;

    flyingAddon.style.height =
        `${size}px`;


    // ====================================
    // نقطة البداية
    // ====================================

    const startX =
        imageRect.left +
        imageRect.width / 2 -
        size / 2;


    const startY =
        imageRect.top +
        imageRect.height / 2 -
        size / 2;


    // ====================================
    // نقطة النهاية
    // ====================================

    const endX =
        burgerRect.left +
        burgerRect.width / 2 -
        size / 2;


    const endY =
        burgerRect.top +
        burgerRect.height * 0.42 -
        size / 2;


    // ====================================
    // حساب المسافة
    // ====================================

    const moveX =
        endX - startX;

    const moveY =
        endY - startY;


    // ====================================
    // وضع الصورة في البداية
    // ====================================

    flyingAddon.style.left =
        `${startX}px`;

    flyingAddon.style.top =
        `${startY}px`;


    // ====================================
    // متغيرات CSS للحركة
    // ====================================

    flyingAddon.style.setProperty(
        '--move-x',
        `${moveX}px`
    );

    flyingAddon.style.setProperty(
        '--move-y',
        `${moveY}px`
    );


    // ====================================
    // إضافة الصورة للصفحة
    // ====================================

    document.body.appendChild(
        flyingAddon
    );


    // ====================================
    // تأثير وصول الإضافة
    // ====================================

    setTimeout(() => {

        burger.classList.remove(
            'burger-impact'
        );

        // إعادة تشغيل الأنيميشن
        void burger.offsetWidth;

        burger.classList.add(
            'burger-impact'
        );

    }, 650);


    // ====================================
    // حذف الصورة بعد الحركة
    // ====================================

    setTimeout(() => {

        flyingAddon.remove();

    }, 900);
}


// ========================================
// إعادة حساب السعر
// ========================================

function recalc() {

    const extras = [
        ...document.querySelectorAll(
            '.addon.active'
        )
    ].reduce(
        (sum, addon) =>
            sum + Number(addon.dataset.price),
        0
    );


    const singlePrice =
        basePrice + extras;


    const finalPrice =
        singlePrice * qty;


    // السعر الإجمالي
    total.textContent =
        finalPrice + ' ريال';


    // سعر المنتج + الإضافات
    selectedPrice.textContent =
        singlePrice + ' ريال';
}


// ========================================
// الكمية
// ========================================

function changeQty(delta) {

    qty = Math.max(
        1,
        qty + delta
    );


    qtyEl.textContent =
        qty;


    recalc();
}


// ========================================
// إضافة إلى السلة
// ========================================

function addToCart() {

    const extras = [
        ...document.querySelectorAll(
            '.addon.active'
        )
    ];


    cartBadge.textContent =
        Number(cartBadge.textContent) + qty;


    showToast(
        `تمت إضافة ${qty} ${selectedName.textContent} إلى السلة`
    );
}


// ========================================
// Toast
// ========================================

function showToast(msg) {

    const toast =
        document.getElementById('toast');


    toast.textContent = msg;

    toast.classList.add('show');


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                'show'
            );

        }, 2200);
}


// ========================================
// سلايدر المنتجات
// ========================================

function slide(dir) {

    document
        .getElementById('products')
        .scrollBy({

            left: dir * 300,

            behavior: 'smooth'

        });
}


// ========================================
// Enter لاختيار المنتج
// ========================================

document
    .querySelectorAll('.product')
    .forEach(product => {

        product.addEventListener(
            'keydown',
            event => {

                if (event.key === 'Enter') {

                    selectProduct(product);

                }

            }
        );

    });