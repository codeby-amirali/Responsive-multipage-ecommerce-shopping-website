
/*-----------Back to Top-------------*/


const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


/*----------show Menu----------*/

const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close');

/*----------Menu show----------*/

/*-----Validate if constant exist------*/

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/*----------hide show----------*/

/*-----Validate if constant exist-----*/

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}
/*----------Image gallery----------*/

function imgGallery() {
    const mainImg = document.querySelector('.details__img'),
        smallImg = document.querySelectorAll('.details__small-img');

        smallImg.forEach((img) => {
            img.addEventListener('click', function(){
                mainImg.src = this.src;
            });
        });
}

imgGallery();

/*----------swiper categories----------*/

var swiperCategories = new Swiper('.categories__container', {
    spaceBetween: 24,
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        350: {
            slidesPerView: 2,
            spaceBetween: 24,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 24,
        },
        992: {
            slidesPerView: 4,
            spaceBetween: 24,
        },
        1200: {
            slidesPerView: 5,
            spaceBetween: 24,
        },
        1400: {
            slidesPerView: 6,
            spaceBetween: 24,
        },
    },

});

/*----------swiper products----------*/

var swiperProducts = new Swiper('.new__container', {
    spaceBetween: 24,
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        768: {
            slidesPerView: 2,
            spaceBetween: 24,
        },
        992: {
            slidesPerView: 3,
            spaceBetween: 24,
        },
        1400: {
            slidesPerView: 4,
            spaceBetween: 24,
        },
    },

});

/*----------products tabs----------*/

const tabs = document.querySelectorAll('[data-target]'),
tabContents = document.querySelectorAll('[content]');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.target);
        tabContents.forEach((tabContent) => {
        tabContent.classList.remove('active-tab');
        });

        target.classList.add('active-tab');

        tabs.forEach((tab) => {
        tab.classList.remove('active-tab');
        });

        tab.classList.add('active-tab');
    });

});





//Dynamic wishlist and cart--adding and removing




// ========== Helper Functions ==========
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function updateBadges() {
  const wishlistCount = document.querySelector('.header__user-actions a[href="e_wishlist.html"] .count');
  const cartCount = document.querySelector('.header__user-actions a[href="e_cart.html"] .count');

  if (wishlistCount) wishlistCount.textContent = getData('wishlist').length;
  if (cartCount) cartCount.textContent = getData('cart').length;
}

document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  setupProductActions();
});

// ========== Product Setup ==========
function setupProductActions() {
  const products = document.querySelectorAll('.product__item');

  const wishlist = getData('wishlist');
  const cart = getData('cart');

  products.forEach((product, index) => {
    const id = product.dataset.id || index.toString();
    const title = product.querySelector('.product__title')?.textContent.trim();
    const price = product.querySelector('.new__price')?.textContent.replace('$', '').trim();
    const img = product.querySelector('.product__img.default')?.getAttribute('src');

    const wishlistBtn = product.querySelector('.product__actions [aria-label="Add to Wishlist"]');
    const cartBtn = product.querySelector('.cart__btn');

    // Restore previous active states (when page reloads)
    if (wishlist.find(p => p.id === id)) {
      wishlistBtn.classList.add('wishlist-active');
    }
    if (cart.find(p => p.id === id)) {
      cartBtn.classList.add('cart-active');
    }

    // Wishlist click
    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', e => {
        e.preventDefault();
        toggleWishlistItem({ id, title, price, img }, wishlistBtn);
      });
    }

    // Cart click
    if (cartBtn) {
      cartBtn.addEventListener('click', e => {
        e.preventDefault();
        toggleCartItem({ id, title, price, img }, cartBtn);
      });
    }
  });
}

// ========== Wishlist Toggle ==========
function toggleWishlistItem(item, btn) {
  let wishlist = getData('wishlist');
  const exists = wishlist.find(p => p.id === item.id);

  if (exists) {
    wishlist = wishlist.filter(p => p.id !== item.id);
    btn.classList.remove('wishlist-active');
  } else {
    wishlist.push(item);
    btn.classList.add('wishlist-active');
    showToast('Added to Wishlist ❤️');
  }

  saveData('wishlist', wishlist);
  updateBadges();
}

// ========== Cart Toggle ==========
function toggleCartItem(item, btn) {
  let cart = getData('cart');
  const exists = cart.find(p => p.id === item.id);

  if (exists) {
    cart = cart.filter(p => p.id !== item.id);
    btn.classList.remove('cart-active');
  } else {
    cart.push(item);
    btn.classList.add('cart-active');
    showToast('Added to Cart 🛒');
  }

  saveData('cart', cart);
  updateBadges();
}

// ========== Toast Message ==========
function showToast(message) {
  let toast = document.createElement('div');
  toast.textContent = message;
  toast.className = 'toast-message';
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}
