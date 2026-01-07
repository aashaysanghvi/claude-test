# Calorie Counter App

A simple, elegant web application for tracking your daily calorie intake across three meals: breakfast, lunch, and dinner.

## Features

- **Daily Meal Logging**: Track calories for breakfast, lunch, and dinner
- **Date Navigation**: Navigate between different days to view and edit past entries
- **Real-time Totals**: See calorie totals for each meal and the entire day
- **Timeline View**: Browse your calorie history in a timeline format
- **Local Storage**: All data is saved in your browser's local storage
- **Responsive Design**: Works on desktop and mobile devices

## How to Use

1. **Open the App**: Simply open `index.html` in your web browser

2. **Select a Date**: Use the date picker or arrow buttons to select the day you want to log

3. **Add Meals**:
   - Enter the food name and calorie count
   - Click "Add" to add the item to the meal
   - Repeat for breakfast, lunch, and dinner

4. **View Totals**: The app automatically calculates:
   - Total calories for each meal
   - Total calories for the day

5. **View History**: The timeline on the right shows all your logged days with summaries

6. **Remove Items**: Click "Remove" next to any food item to delete it

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `script.js` - Application logic and data management

## Data Storage

All data is stored locally in your browser using localStorage. Your data persists between sessions but is specific to the browser you're using.

## Browser Compatibility

Works with all modern browsers that support:
- ES6 JavaScript
- CSS Grid
- localStorage API
