import { useState } from "react";
import Flashcard from "./Flashcard";
import { flashcards } from "../data/flashcards";

function FlashcardsList() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userGuess, setUserGuess] = useState("");
  const [feedback, setFeedback] = useState("");

  const currentCard = flashcards[currentIndex];

  // Flip card
  const handleFlip = () => setIsFlipped(!isFlipped);

  // Handle input change
  const handleChange = (e) => setUserGuess(e.target.value);

  // Submit guess
  const handleSubmit = () => {
    if (userGuess.trim().toLowerCase() === currentCard.answer.toLowerCase()) {
      setFeedback("✅ Correct!");
    } else {
      setFeedback("❌ Incorrect!");
    }
    setIsFlipped(true); // show answer after submit
  };

  // Navigate next
  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      resetCard();
    }
  };

  // Navigate previous
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      resetCard();
    }
  };

  // Reset for new card
  const resetCard = () => {
    setIsFlipped(false);
    setUserGuess("");
    setFeedback("");
  };

  return (
    <div>
      <h2>Networking Fundamentals Flashcards</h2>
      <p>Total Cards: {flashcards.length}</p>

      <Flashcard card={currentCard} isFlipped={isFlipped} onFlip={handleFlip} />

      <div style={{ marginTop: "1rem" }}>
        <input
          type="text"
          value={userGuess}
          onChange={handleChange}
          placeholder="Enter your guess"
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>

      {feedback && <p>{feedback}</p>}

      <div style={{ marginTop: "1rem" }}>
        <button onClick={handlePrev} disabled={currentIndex === 0}>
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === flashcards.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default FlashcardsList;