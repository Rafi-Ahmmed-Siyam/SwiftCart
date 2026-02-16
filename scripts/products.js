console.log('Hello world from SwiftCart');

// Load Product Categories
const loadCategories = async () => {
   const response = await fetch('https://fakestoreapi.com/products/categories');
   const data = await response.json();
   showCategories(data);
};

// Load Single Product by id
const loadProductDetails = async (id) => {
   // console.log(id);
   const response = await fetch(`https://fakestoreapi.com/products/${id}`);
   const sinPro = await response.json();
   showDetails(sinPro);
};

// Load products
const loadProducts = async (category = 'all') => {
   manageLoading(true);
   let url = `https://fakestoreapi.com/products`;

   if (category !== 'all') {
      url = `https://fakestoreapi.com/products/category/${category}`;
   }
   const res = await fetch(url);
   const products = await res.json();
   showProducts(products);
};

// Show modals
const showDetails = (product) => {
   const modalBox = document.getElementById('modal-content-box');
   modalBox.innerHTML = '';
   const div = document.createElement('div');
   div.innerHTML = `
      <div class="flex justify-center items-center mb-4 ">
         <img class="max-w-[100px]" src="${product.image}" alt="${product.title}">
      </div>
      <h3 class="text-lg font-bold text-center capitalize">jallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</h3>
      <p class="py-4 text-center text-sm text-[#62676d] capitalize">Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday</p>
      <div class="flex justify-between items-center mt-4">
            <div class="badge text-sm py-3 px-3 bg-[#E0E7FF] capitalize">${product.category}</div>
            <div>
               <i class="fa-solid fa-star text-amber-400"></i>
               <span class="text-[#949AA4]">3.5 (500)</span>
            </div>
      </div>
      <div class="modal-action flex gap-3 mt-6">
         <button class="btn bg-[#4F39F6] hover:bg-[#3d2dbd] text-white flex-1">
            <i class="fa-solid fa-cart-shopping"></i> Add to Cart
         </button>
         
         <form method="dialog" class="flex-1">
            <button class="btn btn-outline w-full">Close</button>
         </form>
      </div>
   `;
   modalBox.append(div);
   my_modal_1.showModal();
};

// Show Products
const showProducts = (products) => {
   manageLoading(false);
   const productsContainer = document.getElementById('cards-container');
   productsContainer.innerHTML = '';
   products.forEach((product) => {
      const card = document.createElement('div');
      card.classList =
         'card rounded-lg card-compact bg-base-100 shadow-xl h-full';
      card.innerHTML = `
         <figure class="bg-gray-400 h-[250px] flex justify-center items-center overflow-hidden">
            <img
               class="w-full h-full object-contain p-4" 
               src="${product.image}"
               alt="Shoes" />
         </figure>
         <div class="card-body">
            <div class="flex justify-between items-center">
               <div class="badge text-sm py-3 px-3 bg-[#E0E7FF] capitalize">${product.category}</div>
               <div>
                  <i class="fa-solid fa-star text-amber-400"></i>
                  <span class="text-[#949AA4]">${product?.rating.rate} (${product.rating.count})</span>
               </div>
            </div>
            <h2 class="card-title mt-2">${product.title.slice(0, 25)}...</h2>
            <p class="text-[#161E2D] text-xl font-bold">$ 109.95</p>
            <div class=" flex gap-3 mt-3">
               <button onclick="loadProductDetails(${product.id})" class="btn btn-sm btn-outline text-[#161E2D] border-gray-300 shadow-sm flex-1"><i class="fa-regular fa-eye"></i>Details</button>
               <button onclick="handleAddtoCart(${product.id})" class="btn btn-primary btn-sm bg-[#4F39F6] text-white border-none flex-1"> <i class="fa-solid fa-cart-shopping"> </i>Add</button>
            </div>
         </div>
      `;
      productsContainer.append(card);
   });
};

// Show categories
const showCategories = (categories) => {
   const btnContainer = document.getElementById('category-Container');
   const allCategories = ['all', ...categories];
   allCategories.forEach((category) => {
      // console.log(category);
      const btn = document.createElement('button');
      btn.classList =
         'btn btn-sm btn-outline rounded-full border-gray-500 capitalize category-btn';
      btn.innerText = category;

      // Default all btn active
      if (category === 'all') {
         btn.classList.add('bg-[#4F39F6]', 'text-white');
      }
      // Onclick
      btn.addEventListener('click', () => {
         manageBtnActive(btn);
         loadProducts(category);
      });
      btnContainer.append(btn);
   });
};

// Remove btn bg and add clicked but bg-color
const manageBtnActive = async (clickedBtn) => {
   const allCatBtn = document.querySelectorAll('.category-btn');
   allCatBtn.forEach((btn) => {
      btn.classList.remove('bg-[#4F39F6]', 'text-white');
   });
   clickedBtn.classList.add('bg-[#4F39F6]', 'text-white');
};

// Manage loading spinner
const manageLoading = (loading) => {
   const spinnerDiv = document.getElementById('spinnerDiv');
   const cardsDiv = document.getElementById('cards-container');

   if (loading === true) {
      spinnerDiv.classList.remove('hidden');
      cardsDiv.classList.add('hidden');
   } else {
      spinnerDiv.classList.add('hidden');
      cardsDiv.classList.remove('hidden');
   }
};

// Set cart id in localstorage
const handleAddtoCart = (id) => {
   console.log(id);
   const storedCart = localStorage.getItem('cart');

   let cart = [];
   if (storedCart) {
      cart = JSON.parse(storedCart);
   }

   if (!cart.includes(id)) {
      cart.push(id);
      localStorage.setItem('cart', JSON.stringify(cart));
      showCartCount();
   }
};

// load cart data and count total price
const showCartData = async () => {
   const cartID = localStorage.getItem('cart');
   const cartArr = JSON.parse(cartID);
   const res = await fetch('https://fakestoreapi.com/products');
   const allProducts = await res.json();

   const userCart = allProducts.filter((product) =>
      cartArr.includes(product.id)
   );

   const totalPrice = userCart.reduce((acc, currentValue) => {
      return acc + currentValue.price;
   }, 0);

   showCartModal(userCart, totalPrice);
};

// Show modal
const showCartModal = (cartData, total) => {
   const modalBox = document.getElementById('cartModalBox');
   modalBox.innerHTML = '';
   cartData.forEach((cart) => {
      const div = document.createElement('div');
      div.innerHTML = `
      <div class="border border-white p-3 flex items-center justify-center gap-4 bg-white rounded-lg">
         <div>
            <img class="max-w-10" src="${cart.image}" alt="${cart.title}">
         </div>
         <div>
            <h2 class="text-sm font-medium capitalize">Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</h2>
            <p class="font-bold mt-2">$${cart.price}</p>
         </div>
      </div>
   `;
      modalBox.append(div);
   });

   const totalPrice = document.getElementById('totalPrice');
   totalPrice.innerText = total.toFixed(2)
   my_modal_2.showModal();
};

// For navbar cart count
const showCartCount = () => {
   const cartID = localStorage.getItem('cart');
   const cartArr = JSON.parse(cartID);
   const countSpan = document.getElementById('countSpan');
   countSpan.innerText = cartArr?.length || 0;
};

loadCategories();
loadProducts();
showCartCount();
