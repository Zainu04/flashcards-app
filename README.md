# Web Development Project 3 - Networking Fundamentals Flashcards

Submitted by: **Zainab Akhtar**

This web app: **A study tool for networking fundamentals, helping users learn key networking concepts and protocols through interactive flashcards. Users can guess answers, get instant feedback, track their streaks, shuffle cards, and mark cards as mastered.**

Time spent: **15 hours spent in total**

## Required Features

The following **required** functionality is completed:

- [x] **The user can enter their guess into an input box *before* seeing the flipside of the card**
  - Application features a clearly labeled input box with a submit button where users can type in a guess
  - Clicking on the submit button with an **incorrect** answer shows visual feedback that it is wrong 
  - Clicking on the submit button with a **correct** answer shows visual feedback that it is correct
- [x] **The user can navigate through an ordered list of cards**
  - A forward/next button displayed on the card navigates to the next card in a set sequence when clicked
  - A previous/back button displayed on the card returns to the previous card in the set sequence when clicked
  - Both the next and back buttons have visual indication when the user is at the beginning or end of the list (grayed out, disabled), preventing wrap-around navigation

## Optional Features Implemented

- [x] Users can use a shuffle button to randomize the order of the cards
  - Cards remain in the same sequence unless the shuffle button is clicked 
  - Cards change to a random sequence once the shuffle button is clicked
- [x] A user’s answer may be counted as correct even when it is slightly different from the target answer
  - Case-insensitive, ignores extra whitespace and minor punctuation differences
  - Partial matches are allowed for longer answers
- [x] A counter displays the user’s current and longest streak of correct responses
  - The current counter increments when a user guesses an answer correctly
  - The current counter resets to 0 when a user guesses an answer incorrectly
  - A separate counter tracks the longest streak
- [x] A user can mark a card as mastered
  - Mastered cards are removed from the pool of displayed cards and added to a mastered list

## Additional Features

- [x] Tech-inspired dark theme with neon glow on buttons and cards
- [x] Animated card flipping with 3D perspective
- [x] Responsive layout for mobile and desktop
- [x] Shuffle, next, previous, and mastered buttons are styled and color-coded for clarity

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='src/assets/flashcard.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with Kap (macOS)

## Notes

Challenges encountered while building the app:
- Ensuring correct and partial matching for user input without being too strict
- Managing state for multiple features (flip, streak, mastered, shuffle)
- Styling buttons and flashcards to look techy and modern while keeping usability
- Making the card flip animation smooth and readable for both front and back

## License

    Copyright 2026 Zainab Akhtar

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
