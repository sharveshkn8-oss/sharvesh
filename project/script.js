const RECIPE_DATA = [
    {
        id: 'r1',
        category: 'Biryani & Rice',
        name: 'Chicken Biryani',
        description: 'Aromatic basmati rice slow-cooked with tender chicken and whole spices.',
        icon: '🍛',
        price: '₹250',
        tags: ['non-veg', 'spicy', 'popular'],
        author: 'Chef Sanjeev',
        longDescription: 'A classic Indian dish, full of flavor and tradition. Guaranteed to be a crowd pleaser. This recipe is passed down through generations!',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        prepTime: '60mins',
        serves: '4',
        ingredients: [
            { qty: '2', name: 'cups Basmati Rice' },
            { qty: '500', name: 'g Chicken' },
            { qty: '1', name: 'cup Yogurt' },
            { qty: '2', name: 'tbsp Biryani Masala' },
            { qty: '1', name: 'large Onion, sliced' }
        ],
        directions: [
            'Marinate chicken in yogurt, biryani masala, and salt for at least 30 mins.',
            'Wash and soak basmati rice for 20 mins. Boil water, add whole spices and cook rice until 70% done.',
            'In a heavy-bottomed pan, fry onions until golden brown. Add marinated chicken and cook until tender.',
            'Layer the cooked chicken and partially cooked rice.',
            'Cover tightly and cook on very low heat (dum) for 15-20 minutes.',
            'Serve hot with raita.'
        ]
    },
    {
        id: 'r2',
        category: 'Biryani & Rice',
        name: 'Veg Biryani',
        description: 'Fragrant long-grain rice layered with seasonal vegetables and saffron.',
        icon: '🌾',
        price: '₹180',
        tags: ['veg'],
        author: 'Chef Meghna',
        longDescription: 'A lighter vegetarian take on the classic biryani without compromising on the depth of the spices.',
        image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        prepTime: '45mins',
        serves: '3',
        ingredients: [
            { qty: '2', name: 'cups Basmati Rice' },
            { qty: '2', name: 'cups Mixed Veggies (carrots, beans, peas)' },
            { qty: '1/2', name: 'cup Yogurt' },
            { qty: '1', name: 'tbsp Garam Masala' }
        ],
        directions: [
            'Soak rice and chop all vegetables.',
            'Boil rice with whole spices until 80% done.',
            'Sauté vegetables with spices and yogurt until slightly tender.',
            'Layer vegetables and rice, cover and cook on lowest heat for 10 minutes.'
        ]
    },
    {
        id: 'r3',
        category: 'Biryani & Rice',
        name: 'Mutton Biryani',
        description: 'Rich, slow-cooked mutton in a dum biryani style with caramelized onions.',
        icon: '🥘',
        price: '₹350',
        tags: ['non-veg', 'spicy', 'popular'],
        author: 'Chef Ranveer',
        longDescription: 'The ultimate royal feast. Slow cooking is the key to melt-in-the-mouth mutton pieces.',
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        prepTime: '90mins',
        serves: '6',
        ingredients: [
            { qty: '3', name: 'cups Basmati rice' },
            { qty: '1', name: 'kg Mutton pieces' },
            { qty: '3', name: 'Onions, thinly sliced' },
            { qty: '2', name: 'tbsp Ginger-garlic paste' }
        ],
        directions: [
            'Pressure cook mutton with basic spices until 80% tender.',
            'Fry onions until golden brown.',
            'Mix cooked mutton with yogurt, more spices, and fried onions.',
            'Layer with 70% cooked parboiled rice.',
            'Seal pot and dum cook for 25 minutes.'
        ]
    },
    {
        id: 'r4',
        category: 'Desserts',
        name: 'Gulab Jamun',
        description: 'Soft, melt-in-the-mouth milk dumplings soaked in rose-flavored syrup.',
        icon: '🍮',
        price: '₹90',
        tags: ['veg', 'popular'],
        author: 'Grandma',
        longDescription: 'The most beloved Indian sweet, perfectly warm and syrupy.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        prepTime: '40mins',
        serves: '4',
        ingredients: [
            { qty: '1', name: 'cup Khoya / Milk solids' },
            { qty: '2', name: 'tbsp All-purpose flour' },
            { qty: '1', name: 'cup Sugar' },
            { qty: '1', name: 'tsp Rose water' }
        ],
        directions: [
            'Create a sugar syrup by boiling sugar and water until sticky. Add rose water.',
            'Knead khoya and flour into a smooth dough. Form small rounds without cracks.',
            'Deep fry on low heat until golden brown.',
            'Soak immediately in the warm syrup for 2 hours.'
        ]
    },
    {
        id: 'r5',
        category: 'Desserts',
        name: 'Rasmalai',
        description: 'Delicate cottage cheese discs in chilled saffron and cardamom milk.',
        icon: '🍨',
        price: '₹110',
        tags: ['veg'],
        author: 'Chef Sanjeev',
        longDescription: 'A delicate and spongy dessert that is refreshing and rich at the same time.',
        image: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        prepTime: '60mins',
        serves: '5',
        ingredients: [
            { qty: '1', name: 'liter Full cream milk' },
            { qty: '2', name: 'tbsp Lemon juice' },
            { qty: '1/2', name: 'cup Sugar' },
            { qty: 'Saffron', name: 'strands' }
        ],
        directions: [
            'Boil milk, add lemon juice to curdle it. Drain to get chenna (paneer).',
            'Knead chenna into a smooth dough, make small flat discs.',
            'Boil discs in light sugar syrup until they double in size.',
            'Thicken another batch of milk, add saffron, and soak the discs in it. Chill before serving.'
        ]
    },
    {
        id: 'r6',
        category: 'Desserts',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten centre, served with vanilla ice cream.',
        icon: '🎂',
        price: '₹180',
        tags: ['veg', 'popular'],
        author: 'Chef Gordon',
        longDescription: 'Decadent, rich chocolate cake with a river of warm chocolate inside.',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        prepTime: '30mins',
        serves: '2',
        ingredients: [
            { qty: '100', name: 'g Dark Chocolate' },
            { qty: '100', name: 'g Butter' },
            { qty: '2', name: 'Eggs' },
            { qty: '50', name: 'g Sugar' },
            { qty: '2', name: 'tbsp Flour' }
        ],
        directions: [
            'Melt chocolate and butter together until smooth. Let cool slightly.',
            'Whisk eggs and sugar until pale and fluffy.',
            'Fold the chocolate mixture into the eggs, then fold in the flour.',
            'Pour into buttered ramekins and bake at 200°C for 10-12 minutes. Center should be wobbly.',
            'Invert onto a plate immediately and serve with ice cream.'
        ]
    }
];

const CATEGORIES = [
    'All Items',
    'Starters',
    'Biryani & Rice',
    'Main Course',
    'Breads',
    'Continental',
    'Desserts',
    'Beverages'
];

document.addEventListener('DOMContentLoaded', () => {
    let currentCategory = 'Biryani & Rice';

    // Elements
    const categoryNav = document.getElementById('category-nav');
    const recipeGrid = document.getElementById('recipe-grid');
    const categoryTitle = document.getElementById('current-category-title');
    
    const homeView = document.getElementById('home-view');
    const recipeView = document.getElementById('recipe-view');
    const backBtn = document.getElementById('back-btn');

    // Detail Elements
    const dTitle = document.getElementById('detail-title');
    const dAuthor = document.getElementById('detail-author');
    const dDesc = document.getElementById('detail-description');
    const dImage = document.getElementById('detail-image');
    const dTime = document.getElementById('detail-time');
    const dServes = document.getElementById('detail-serves');
    const dIngCount = document.getElementById('detail-ing-count');
    const dDirections = document.getElementById('detail-directions');
    const dIngredients = document.getElementById('detail-ingredients');

    // Initialize Categories
    function renderCategories() {
        categoryNav.innerHTML = '';
        CATEGORIES.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `cat-btn ${cat === currentCategory ? 'active' : ''}`;
            btn.textContent = cat;
            btn.addEventListener('click', () => {
                currentCategory = cat;
                renderCategories();
                renderRecipes();
            });
            categoryNav.appendChild(btn);
        });
    }

    // Initialize Recipes
    function renderRecipes() {
        recipeGrid.innerHTML = '';
        
        let filteredRecipes = RECIPE_DATA.filter(r => currentCategory === 'All Items' || r.category === currentCategory);
        
        if (filteredRecipes.length === 0) {
            recipeGrid.innerHTML = '<p style="color:var(--color-text-gray); grid-column:1/-1;">No recipes available in this category yet. Please check "Biryani & Rice" or "Desserts".</p>';
            categoryTitle.textContent = currentCategory;
            return;
        }

        categoryTitle.textContent = currentCategory;

        filteredRecipes.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            
            const tagsHtml = recipe.tags.map(tag => `<span class="tag ${tag}">${tag.toUpperCase()}</span>`).join('');

            card.innerHTML = `
                <div class="card-icon-area">
                    ${recipe.icon}
                </div>
                <div class="card-content">
                    <div class="card-tags">
                        ${tagsHtml}
                    </div>
                    <h4>${recipe.name}</h4>
                    <p>${recipe.description}</p>
                    <div class="card-footer">
                        <div class="price">${recipe.price} <span>/ serving</span></div>
                        <button class="add-btn">+ ADD</button>
                    </div>
                </div>
            `;

            // Open Detail View on Click anywhere on card except ADD button
            card.addEventListener('click', (e) => {
                if(e.target.classList.contains('add-btn')) {
                    e.stopPropagation();
                    const orderCount = document.querySelector('.order-count');
                    orderCount.textContent = parseInt(orderCount.textContent) + 1;
                    return;
                }
                openRecipeDetail(recipe);
            });

            recipeGrid.appendChild(card);
        });
    }

    function openRecipeDetail(recipe) {
        // Populate view
        dTitle.textContent = recipe.name;
        dAuthor.textContent = `Submitted by ${recipe.author}`;
        dDesc.textContent = recipe.longDescription;
        dImage.src = recipe.image;
        dTime.textContent = recipe.prepTime;
        dServes.textContent = recipe.serves;
        dIngCount.textContent = recipe.ingredients.length;

        // Populate Directions
        dDirections.innerHTML = recipe.directions.map(dir => `<li>${dir}</li>`).join('');
        
        // Populate Ingredients
        dIngredients.innerHTML = recipe.ingredients.map(ing => `
            <li>
                <span class="ing-qty">${ing.qty}</span>
                <span class="ing-name">${ing.name}</span>
            </li>
        `).join('');

        // Switch Views
        homeView.classList.remove('active');
        window.scrollTo(0,0);
        setTimeout(() => {
            homeView.style.display = 'none';
            recipeView.style.display = 'block';
            setTimeout(() => recipeView.classList.add('active'), 50);
        }, 400);
    }

    backBtn.addEventListener('click', () => {
        recipeView.classList.remove('active');
        setTimeout(() => {
            recipeView.style.display = 'none';
            homeView.style.display = 'block';
            setTimeout(() => homeView.classList.add('active'), 50);
        }, 400);
    });

    renderCategories();
    renderRecipes();
});
