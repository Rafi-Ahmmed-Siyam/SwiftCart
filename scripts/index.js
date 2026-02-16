// Load products
const load3Products = async () => {
   manageLoadingHome(true);
   let url = `https://fakestoreapi.com/products`;
   const res = await fetch(url);
   const products = await res.json();
   showProductForHome(products);
};

const showProductForHome = (products) => {
   manageLoadingHome(false);
   const limited3Pro = products.slice(1, 5);
   const trendingContainer = document.getElementById('trending-container');
   trendingContainer.innerHTML = '';
   limited3Pro.forEach((product) => {
      // console.log(product);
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
               <a href="../products.html" class="btn btn-primary btn-sm bg-[#4F39F6] text-white shadow-sm flex-1">View All</a>
            </div>
         </div>
      `;
      trendingContainer.append(card);
   });
};

// Manage loading spinner
const manageLoadingHome = (loading) => {
   const spinnerDiv = document.getElementById('spinnerDiv');
   const trendingDiv = document.getElementById('trending-container');

   if (loading === true) {
      spinnerDiv.classList.remove('hidden');
      trendingDiv.classList.add('hidden');
   } else {
      spinnerDiv.classList.add('hidden');
      trendingDiv.classList.remove('hidden');
   }
};

// For navbar cart count
const showCartCount = () => {
   const cartID = localStorage.getItem('cart');
   const cartArr = JSON.parse(cartID);
   const countSpan = document.getElementById('countSpan');
   countSpan.innerText = cartArr?.length || 0;
};

// load cart data and count total price
const showCartData = async () => {
   console.log('click');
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
   totalPrice.innerText = total.toFixed(2);
   my_modal_3.showModal();
};

load3Products();
showCartCount();
