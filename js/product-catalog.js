document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const productItems = document.querySelectorAll('.product-item');
    const noResultsMessage = document.getElementById('noResultsMessage');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    let cartCount = 0;
    let cartTotal = 0;

    // Filter Products
    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;
        let visibleCount = 0;

        productItems.forEach((item) => {
            const productName = item.querySelector('h4').textContent.toLowerCase();
            const productDescription = item.querySelector('p').textContent.toLowerCase();
            const productCategory = item.dataset.category;

            // Un-displays products that dont match category
            const matchesSearch = productName.includes(searchTerm) || productDescription.includes(searchTerm);
            const matchesCategory = selectedCategory === 'all' || productCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {
                item.classList.remove('d-none');
                visibleCount++;
            } else {
                item.classList.add('d-none');
            }
        });

        // Show hidden div if no products match
        if (visibleCount === 0) {
            noResultsMessage.classList.remove('d-none');
        } else {
            noResultsMessage.classList.add('d-none');
        }
    }

    // Listen on the search bar and dropdown
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);

    // Light add to cart that counts times pressed + cost
    addToCartButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const name = button.dataset.name;
            const price = parseFloat(button.dataset.price);

            cartCount++;
            cartTotal += price;

            Swal.fire({
                icon: 'success',
                title: 'Added to Cart!',
                html: `<strong>${name}</strong> (₱${price.toFixed(2)}) has been added.<br><br>
                       <strong>Cart Summary:</strong> ${cartCount} item(s) — <strong>₱${cartTotal.toFixed(2)}</strong><br>
                       <small class="text-muted">(Front-End Prototype Simulation)</small>`,
                confirmButtonText: 'Continue Browsing',
                confirmButtonColor: '#FB6C00'
            });
        });
    });
});