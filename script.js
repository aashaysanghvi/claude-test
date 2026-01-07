// Initialize the app
let currentDate = new Date();
let mealData = {};

// Load data from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    loadMealData();
    initializeDatePicker();
    loadDayData();
    renderTimeline();
});

// Initialize date picker with today's date
function initializeDatePicker() {
    const dateInput = document.getElementById('currentDate');
    dateInput.value = formatDateForInput(currentDate);

    dateInput.addEventListener('change', function() {
        currentDate = new Date(this.value + 'T00:00:00');
        loadDayData();
    });

    document.getElementById('prevDay').addEventListener('click', function() {
        currentDate.setDate(currentDate.getDate() - 1);
        dateInput.value = formatDateForInput(currentDate);
        loadDayData();
    });

    document.getElementById('nextDay').addEventListener('click', function() {
        currentDate.setDate(currentDate.getDate() + 1);
        dateInput.value = formatDateForInput(currentDate);
        loadDayData();
    });
}

// Format date for input field (YYYY-MM-DD)
function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Get date key for storage
function getDateKey(date) {
    return formatDateForInput(date);
}

// Load all meal data from localStorage
function loadMealData() {
    const stored = localStorage.getItem('calorieCounterData');
    if (stored) {
        mealData = JSON.parse(stored);
    }
}

// Save meal data to localStorage
function saveMealData() {
    localStorage.setItem('calorieCounterData', JSON.stringify(mealData));
}

// Load data for the current day
function loadDayData() {
    const dateKey = getDateKey(currentDate);
    const dayData = mealData[dateKey] || {
        breakfast: [],
        lunch: [],
        dinner: []
    };

    // Clear all meal lists
    ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
        const list = document.getElementById(`${mealType}-list`);
        list.innerHTML = '';

        // Add items from storage
        if (dayData[mealType]) {
            dayData[mealType].forEach((item, index) => {
                addMealToList(mealType, item.food, item.calories, index);
            });
        }
    });

    updateTotals();
    renderTimeline();
}

// Add a meal
function addMeal(mealType) {
    const foodInput = document.getElementById(`${mealType}-food`);
    const caloriesInput = document.getElementById(`${mealType}-calories`);

    const food = foodInput.value.trim();
    const calories = parseInt(caloriesInput.value);

    if (!food || !calories || calories <= 0) {
        alert('Please enter both food name and valid calories');
        return;
    }

    const dateKey = getDateKey(currentDate);

    // Initialize day data if it doesn't exist
    if (!mealData[dateKey]) {
        mealData[dateKey] = {
            breakfast: [],
            lunch: [],
            dinner: []
        };
    }

    // Add to data
    mealData[dateKey][mealType].push({ food, calories });

    // Add to UI
    const index = mealData[dateKey][mealType].length - 1;
    addMealToList(mealType, food, calories, index);

    // Clear inputs
    foodInput.value = '';
    caloriesInput.value = '';

    // Save and update
    saveMealData();
    updateTotals();
    renderTimeline();
}

// Add meal to list in UI
function addMealToList(mealType, food, calories, index) {
    const list = document.getElementById(`${mealType}-list`);
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="food-name">${food}</span>
        <span class="calories">${calories} cal</span>
        <button onclick="removeMeal('${mealType}', ${index})">Remove</button>
    `;
    list.appendChild(li);
}

// Remove a meal
function removeMeal(mealType, index) {
    const dateKey = getDateKey(currentDate);

    if (mealData[dateKey] && mealData[dateKey][mealType]) {
        mealData[dateKey][mealType].splice(index, 1);
        saveMealData();
        loadDayData();
    }
}

// Update all totals
function updateTotals() {
    const dateKey = getDateKey(currentDate);
    const dayData = mealData[dateKey] || {
        breakfast: [],
        lunch: [],
        dinner: []
    };

    let dailyTotal = 0;

    ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
        let mealTotal = 0;
        if (dayData[mealType]) {
            dayData[mealType].forEach(item => {
                mealTotal += item.calories;
            });
        }
        document.getElementById(`${mealType}-total`).textContent = mealTotal;
        dailyTotal += mealTotal;
    });

    document.getElementById('daily-total').textContent = dailyTotal;
}

// Render timeline
function renderTimeline() {
    const timelineList = document.getElementById('timeline-list');
    timelineList.innerHTML = '';

    // Get all dates and sort them (newest first)
    const dates = Object.keys(mealData).sort().reverse();

    if (dates.length === 0) {
        timelineList.innerHTML = '<p style="text-align: center; color: #999;">No entries yet</p>';
        return;
    }

    dates.forEach(dateKey => {
        const dayData = mealData[dateKey];
        const item = document.createElement('div');
        item.className = 'timeline-item';

        // Format date for display
        const date = new Date(dateKey + 'T00:00:00');
        const dateStr = date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        // Calculate totals
        let breakfastTotal = 0;
        let lunchTotal = 0;
        let dinnerTotal = 0;

        if (dayData.breakfast) {
            dayData.breakfast.forEach(item => breakfastTotal += item.calories);
        }
        if (dayData.lunch) {
            dayData.lunch.forEach(item => lunchTotal += item.calories);
        }
        if (dayData.dinner) {
            dayData.dinner.forEach(item => dinnerTotal += item.calories);
        }

        const dailyTotal = breakfastTotal + lunchTotal + dinnerTotal;

        item.innerHTML = `
            <div class="date">${dateStr}</div>
            <div class="meals">
                <div>Breakfast: ${breakfastTotal} cal (${dayData.breakfast?.length || 0} items)</div>
                <div>Lunch: ${lunchTotal} cal (${dayData.lunch?.length || 0} items)</div>
                <div>Dinner: ${dinnerTotal} cal (${dayData.dinner?.length || 0} items)</div>
            </div>
            <div class="total">Total: ${dailyTotal} calories</div>
        `;

        timelineList.appendChild(item);
    });
}
