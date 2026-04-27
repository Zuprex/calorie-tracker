// Get elements from the page
const foodNameInput = document.getElementById('foodName');
const caloriesInput = document.getElementById('calories');
const proteinInput = document.getElementById('protein');
const addBtn = document.getElementById('addBtn');
const foodList = document.getElementById('foodList');
const totalCaloriesSpan = document.getElementById('totalCalories');
const totalProteinSpan = document.getElementById('totalProtein');

// Load existing foods from Local Storage when page opens
let foods = [];

function loadFromStorage() {
    const stored = localStorage.getItem('foods');
    if (stored) {
        foods = JSON.parse(stored);
    }
}

function saveToStorage() {
    localStorage.setItem('foods', JSON.stringify(foods));
}

function displayFoods() {
    foodList.innerHTML = '';
    let totalCalories = 0;
    let totalProtein = 0;

    foods.forEach((food, index) => {
        totalCalories += food.calories;
        totalProtein += food.protein;

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${food.name} | ${food.calories} cal | ${food.protein}g protein</span>
            <button class="delete-btn" data-index="${index}">Delete</button>
        `;
        foodList.appendChild(li);
    });

    totalCaloriesSpan.textContent = totalCalories;
    totalProteinSpan.textContent = totalProtein;

    // Add delete event listeners to all delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = btn.getAttribute('data-index');
            foods.splice(index, 1);
            saveToStorage();
            displayFoods();
        });
    });
}

function addFood() {
    const name = foodNameInput.value.trim();
    const calories = parseInt(caloriesInput.value);
    const protein = parseInt(proteinInput.value);

    if (name === '' || isNaN(calories) || isNaN(protein)) {
        alert('Please fill in all fields correctly');
        return;
    }

    foods.push({ name, calories, protein });
    saveToStorage();
    displayFoods();

    // Clear inputs
    foodNameInput.value = '';
    caloriesInput.value = '';
    proteinInput.value = '';
    foodNameInput.focus();
}

// Event listener for add button
addBtn.addEventListener('click', addFood);

// Optional: press Enter to add food
const inputs = [foodNameInput, caloriesInput, proteinInput];
inputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addFood();
    });
});

// Initialize
loadFromStorage();
displayFoods();