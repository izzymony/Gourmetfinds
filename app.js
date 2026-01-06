// Mock Data for Initial UI
const mockRecipes = [
    {
        id: 1,
        title: "Avocado & Cucumber Salad",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        calories: 350,
        time: "20 min",
        category: "vegan",
        badge: "Healthy",
        description: "A refreshing and healthy salad perfect for summer days."
    },
    {
        id: 2,
        title: "Classic Spaghetti Bolognese",
        image: "https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        calories: 600,
        time: "45 min",
        category: "dinner",
        badge: "Popular",
        description: "Rich tomato sauce with flavorful ground beef served over pasta."
    },
    {
        id: 3,
        title: "Blueberry Pancakes",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        calories: 450,
        time: "25 min",
        category: "breakfast",
        badge: "Sweet",
        description: "Fluffy pancakes filled with fresh organic blueberries."
    },
    {
        id: 4,
        title: "Grilled Salmon with Asparagus",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        calories: 420,
        time: "30 min",
        category: "dinner",
        badge: "High Protein",
        description: "Perfectly grilled salmon fillet with seasoned asparagus spears."
    },
    {
        id: 5,
        title: "Chocolate Lava Cake",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        calories: 550,
        time: "35 min",
        category: "dessert",
        badge: "Indulgent",
        description: "Decadent chocolate cake with a molten chocolate center."
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        calories: 280,
        time: "20 min",
        category: "vegan",
        badge: "Light",
        description: "Crispy vegetables tossed in a savory ginger soy sauce."
    }
];

const recipeGrid = document.getElementById('recipeGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-pill');

// Tailwind classes for active/inactive states
const activeClasses = ['bg-primary', 'text-white', 'border-primary'];
const inactiveClasses = ['bg-white', 'text-gray-600', 'border-gray-200', 'hover:border-primary', 'hover:text-primary'];

let currentRecipes = [];
// Function to create recipe card HTML with Tailwind Classes
function createRecipeCard(recipe) {
    return `
        <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group" data-category="${recipe.category}">
            <div class="relative h-48 overflow-hidden">
                <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                <button class="absolute top-3 right-3 bg-white p-2 rounded-full text-primary shadow-sm hover:bg-gray-50 transition-colors">
                    <i data-lucide="heart" class="w-5 h-5"></i>
                </button>
                <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold text-gray-800 shadow-sm">
                    ${recipe.badge}
                </span>
            </div>
            <div class="p-5">
                <div class="flex gap-4 text-xs font-medium text-gray-500 mb-3">
                    <span class="flex items-center gap-1">
                        <i data-lucide="clock" class="w-3.5 h-3.5"></i> ${recipe.time}
                    </span>
                    <span class="flex items-center gap-1">
                        <i data-lucide="flame" class="w-3.5 h-3.5"></i> ${recipe.calories} kcal
                    </span>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2 leading-tight">${recipe.title}</h3>
                <p class="text-gray-500 text-sm line-clamp-2 mb-4">${recipe.description}</p>
                <button onclick="viewRecipe(${recipe.id})" class="w-full py-2.5 rounded-xl border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all duration-200">
                    View Recipe
                </button>
            </div>
        </div>
    `;
}


//render id

async function viewRecipe(id) {
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        const data = await response.json()
        const meal = data.meals[0]
        let ingredients = []

        for (let i = 1; i <= 20; i++) {
            if (meal[`strIngredient${i}`]) {
                ingredients += `<li>
                ${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}
                </li>`
            }
        }

        const modal = document.getElementById('modal')
        const closeModal = document.getElementById('closeModal')
        const modalContent = document.getElementById('modalContent')

        modalContent.innerHTML = `<div class="relative">
                <img src="${meal.strMealThumb}" class="w-full h-64 object-cover">
                <button onclick="closeModal()" class="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100">
                    <i data-lucide="x" class="w-6 h-6 text-gray-800"></i>
                </button>
            </div>
            <div class="p-8">
                <h2 class="text-3xl font-serif font-bold text-gray-900 mb-4">${meal.strMeal}</h2>
                <div class="flex gap-4 mb-6">
                    <span class="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">${meal.strCategory}</span>
                    <span class="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">${meal.strArea}</span>
                </div>
                
                <h3 class="text-xl font-bold mb-3">Ingredients</h3>
                <ul class="text-gray-600 mb-6 grid grid-cols-1 md:grid-cols-2 gap-x-4">
                    ${ingredients}
                </ul>
                <h3 class="text-xl font-bold mb-3">Instructions</h3>
                <p class="text-gray-600 leading-relaxed whitespace-pre-line">${meal.strInstructions}</p>
                
                <a href="${meal.strYoutube}" target="_blank" class="block mt-8 text-center bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition">
                    Watch on YouTube
                </a>
            </div>`
        modal.classList.remove('hidden')
        modal.classList.add('block')
        lucide.createIcons()
    } catch (error) {
        console.log(error)
    }
}

function closeModal() {
    const modal = document.getElementById('modal')
    modal.classList.remove('block')
    modal.classList.add('hidden')
}


// recipe modal

// Render Recipes
function renderRecipes(recipes) {
    recipeGrid.innerHTML = recipes.map(createRecipeCard).join('');
    // Re-initialize icons
    if (window.lucide) {
        lucide.createIcons();
    }
}

async function fetchRandomRecipes() {
    recipeGrid.innerHTML = '<p class="text-center text-gray-500 animate-pulse col-span-full">Loading...</p>';
    try {

        const promises = Array(20).fill().map(() =>
            fetch('https://www.themealdb.com/api/json/v1/1/random.php').then(res => res.json())
        )
        const responses = await Promise.all(promises)
        const meals = responses.map(r => r.meals[0])
        renderRandomRecipes(meals)
    } catch (error) {
        console.log(error)
    }
}

function renderRandomRecipes(meals) {

    if (!meals) return;


    // Assign to GLOBAL variable (remove 'const' or 'let')
    currentRecipes = meals.map(meal => ({
        id: meal.idMeal,
        title: meal.strMeal,
        image: meal.strMealThumb,
        calories: meal.strCategory ? meal.strCategory : 'N/A',
        time: meal.strCategory,
        category: Math.floor(Math.random() * 500 + 200),
        badge: meal.strTags,
        description: meal.strInstructions ? meal.strInstructions.substring(0, 200) + '...' : "Tasty details inside"

    }))

    renderRecipes(currentRecipes)
}



// Initial Render


fetchRandomRecipes()


searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredRecipes = currentRecipes.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm)
    );
    renderRecipes(filteredRecipes);
})

// Search Functionality
/* searchInput.addEventListener('input', (e) => {
              const searchTerm = e.target.value.toLowerCase();
              const filteredRecipes = mockRecipes.filter(recipe =>
                            recipe.title.toLowerCase().includes(searchTerm) ||
                            recipe.description.toLowerCase().includes(searchTerm)
              );
              renderRecipes(filteredRecipes);
});
 */

//category

const categoryFilter = document.getElementById('categoryFilters')

async function fetchCategories() {

    try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
        const data = await response.json()
        const categories = data.categories

        if (data.categories) {
            renderCategoriesBtn(categories)
        }
    } catch (error) {
        console.log(error)
    }
}

function renderCategoriesBtn(categories) {
    let buttonsHTML = `
        <button class="filter-pill active group bg-primary text-white border-primary px-6 py-2 rounded-full border text-sm font-medium transition-all duration-200" data-filter="all">
            All
        </button>
    `;

    categories.forEach(category => {
        buttonsHTML += `
                            <button class="filter-pill group bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary px-6 py-2 rounded-full border text-sm font-medium transition-all duration-200" data-filter="${category.strCategory}">
                ${category.strCategory}
            </button>
        `;

    });

    categoryFilter.innerHTML = buttonsHTML;

    attachEventListeners()
}

function attachEventListeners() {
    const filterBtns = document.querySelectorAll('.filter-pill')
    const activeClasses = ['bg-primary', 'text-white', 'border-primary']
    const inactiveClasses = ['bg-primary', 'text-white', 'border-primary']


    // Filter Functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            // Reset all buttons to inactive
            filterBtns.forEach(b => {
                b.classList.remove(...activeClasses);
                b.classList.add('bg-white', 'text-gray-600', 'border-gray-200', 'hover:border-primary', 'hover:text-primary');
                b.classList.remove('bg-primary', 'text-white', 'border-primary'); // Ensure active classes are removed
            });

            // Set clicked button to active
            btn.classList.remove('bg-white', 'text-gray-600', 'border-gray-200', 'hover:border-primary', 'hover:text-primary');
            btn.classList.add(...activeClasses);

            // Filter Logic
            const filter = btn.dataset.filter;
            if (filter === 'all') {
                fetchRandomRecipes()
            } else {
                try {
                    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${filter}`)
                    const data = await response.json()
                    const meals = data.meals
                    if (data.meals) {
                        // We need to map these to the format expected by renderRecipes (or update renderRecipes to handle this format)
                        // The filter endpoint returns partial meal data (idMeal, strMeal, strMealThumb)
                        // createRecipeCard uses: recipe.category, recipe.title, recipe.image, recipe.badge, recipe.time, recipe.calories, recipe.description
                        // The API response for filter doesn't include all of these.
                        // However, fixing the async error is the priority. 

                        // Let's simply call renderRecipes. The user might have issues with missing data fields later, 
                        // but that is a separate issue. For now, we fix the crash.
                        // Actually, wait. renderRecipes expects objects with specific properties.
                        // The filter API returns {strMeal, strMealThumb, idMeal}.
                        // If we pass this to createRecipeCard, it will have undefined fields.

                        // For now, I will just pass the meals as is, as I should focus on the reported error.
                        // But strictly speaking, the user's code expects specific fields. 

                        // Let's just fix the syntax error first.
                        renderRecipes(meals.map(m => ({
                            id: m.idMeal,
                            title: m.strMeal,
                            image: m.strMealThumb,
                            // Add placeholders for missing data since filter endpoint is limited
                            category: filter,
                            badge: 'Filter',
                            time: 'N/A',
                            calories: 'N/A',
                            description: 'Description not available in preview'
                        })))
                    }
                } catch (error) {
                    console.log(error)
                }
            }
        });
    });

}

fetchCategories()
