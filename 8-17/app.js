document.addEventListener('DOMContentLoaded', () => {
    // Data for our products
    const products = [
        { id: 1, name: 'Laptop', category: 'electronics', price: 999.99, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTefBIW9ToaHvUTORiAGEQXS2wIbObR5cmVqA&s' },
        { id: 2, name: 'T-shirt', category: 'apparel', price: 19.99, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR99yzcIde6c7gkrXL2n2WyY69mZ11CanVfSmFYyIjivLPmbl_NUFwLoK6YstaXr9r7scQ&usqp=CAU' },
        { id: 3, name: 'Novel', category: 'books', price: 15.50, imageUrl: 'https://booksvilla.com.pk/cdn/shop/files/1de969cf-996c-4935-9095-ed2abf49b3f4_1200x.jpg?v=1709984022' },
        { id: 4, name: 'Smartphone', category: 'electronics', price: 699.00, imageUrl: 'https://www.mega.pk/items_images/ts_26596.webp' },
        { id: 5, name: 'Jacket', category: 'apparel', price: 75.00, imageUrl: 'https://image.made-in-china.com/318f0j00jTIGcEldgVgS/%E4%B8%BB%E5%9B%BE%E8%A7%86%E9%A2%91.mp4.webp' },
        { id: 6, name: 'Cookbook', category: 'books', price: 25.00, imageUrl: 'https://m.media-amazon.com/images/I/91lfvJo8foL._UF1000,1000_QL80_.jpg' },
        { id: 7, name: 'Headphones', category: 'electronics', price: 149.99, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmkqZPDyyE9_l4FzijQ7FYbESoUc87gzFC5g&s' },
        { id: 8, name: 'Jeans', category: 'apparel', price: 45.00, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRk6HrkF8KMS9gqOZ7KxSLL9Jz4R1wXgZkMw&s' },
        { id: 9, name: 'Textbook', category: 'books', price: 89.95, imageUrl: 'https://www.malikbooksellers.com/wp-content/uploads/2022/11/ncert-set-class-1-1.webp' },
        { id: 10, name: 'Smartwatch', category: 'electronics', price: 249.50, imageUrl: 'https://static-01.daraz.pk/p/d4d98b376ed3b2f2abcc14406d0e5643.jpg' }
    ];

    const productsGrid = document.getElementById('products-grid');
    const searchInput = document.getElementById('search-input');
    const filterButtonsContainer = document.getElementById('filter-buttons');

    /**
     * Renders product cards into the product grid.
     * @param {Array<Object>} productsToRender - The array of product objects to display.
     */
    function renderProducts(productsToRender) {
        productsGrid.innerHTML = ''; // Clear the grid first

        if (productsToRender.length === 0) {
            productsGrid.innerHTML = '<p class="no-products-found">No products found.</p>';
            return;
        }

        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}">
                <div class="card-content">
                    <h3>${product.name}</h3>
                    <span class="category-badge">${product.category}</span>
                </div>
                <p>$${product.price.toFixed(2)}</p>
                <button>Add to Cart</button>
            `;
            productsGrid.appendChild(productCard);
        });
    }

    // Filter products based on search input
    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
        
        // Reset active filter button state
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    });

    // Filter products based on category button click
    filterButtonsContainer.addEventListener('click', (event) => {
        const clickedBtn = event.target.closest('.filter-btn');
        if (!clickedBtn) return;

        const category = clickedBtn.dataset.category;
        
        // Update active button styles
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        clickedBtn.classList.add('active');
        
        let filteredProducts = [];
        if (category === 'all') {
            filteredProducts = products;
        } else {
            filteredProducts = products.filter(product => product.category === category);
        }
        
        renderProducts(filteredProducts);
    });

    // Initial render of all products on page load
    renderProducts(products);
});
