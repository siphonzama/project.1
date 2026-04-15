# Guess the Number Game

A fun web-based number guessing game where you try to guess the secret number I'm thinking of!

## Features

- **Random Number Generation**: Each game starts with a new random number between 1 and 100
- **Smart Feedback**: 
  - Too low guesses show red background for 2 seconds
  - Too high guesses show red background for 2 seconds  
  - Correct guesses show green background permanently
- **Visual Effects**: Background color changes provide immediate feedback
- **Reset Functionality**: Start a new game with a fresh random number
- **Input Validation**: Handles user input and provides appropriate responses

## How to Play

1. Open `index.html` in your web browser
2. Enter a number between 1 and 100 in the input field
3. Click "Submit" to make your guess
4. Watch the background color change for feedback:
   - **Red flash (2 seconds)**: Too high or too low
   - **Green**: Correct guess!
5. Click "Reset" to start a new game with a different number

## Technologies Used

- **HTML**: Structure and elements
- **CSS**: Styling (linked via `styles.css`)
- **JavaScript**: Game logic, event handling, and visual effects using `setTimeout`

## Recent Updates

- Added `setTimeout` for temporary red background flashes (2 seconds)
- Fixed reset button to generate new random numbers
- Resolved `const` variable reassignment error by using `let`
- Improved user experience with consistent visual feedback

Enjoy playing! 🎮