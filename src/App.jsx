import { useState } from "react";
import { flashcards } from "./data/flashcards";
import CardSetInfo from "./components/CardSetInfo";
import Flashcard from "./components/Flashcard";
import "./App.css";

function App() {
  // Main state
  const [cards, setCards] = useState(flashcards); // use copy for shuffle/mastered
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userGuess, setUserGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [masteredCards, setMasteredCards] = useState([]);

  const currentCard = cards[currentCardIndex];

  // Flip card
  const handleFlip = () => setIsFlipped(!isFlipped);

  // Handle input
  const handleChange = (e) => setUserGuess(e.target.value);

  // Partial/fuzzy matching
  const isCorrect = (guess, answer) => {
    const clean = (str) => str.toLowerCase().replace(/[^\w\s]/gi, "");
    return clean(answer).includes(clean(guess));
  };

  // Submit guess
  const handleSubmit = () => {
    if (isCorrect(userGuess, currentCard.answer)) {
      setFeedback("✅ Correct!");
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > longestStreak) setLongestStreak(newStreak);
    } else {
      setFeedback("❌ Incorrect!");
      setCurrentStreak(0);
    }
    setIsFlipped(true);
  };

  // Next card
  const handleNext = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      resetCard();
    }
  };

  // Previous card
  const handlePrev = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      resetCard();
    }
  };

  // Shuffle cards
  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentCardIndex(0);
    resetCard();
  };

  // Mark card as mastered
  const handleMastered = () => {
    setMasteredCards([...masteredCards, currentCard]);
    const remaining = cards.filter((_, i) => i !== currentCardIndex);
    setCards(remaining);
    setCurrentCardIndex(0);
    resetCard();
  };

  // Reset input/flip/feedback
  const resetCard = () => {
    setIsFlipped(false);
    setUserGuess("");
    setFeedback("");
  };

  return (
    <div className="App">
      <CardSetInfo
        title="Networking Fundamentals Flashcards"
        description="Test yourself on networking concepts and terminology."
        total={cards.length}
      />

      <Flashcard
        card={currentCard}
        isFlipped={isFlipped}
        onFlip={handleFlip}
      />

      <div className="input-section">
        <input
          type="text"
          value={userGuess}
          onChange={handleChange}
          placeholder="Enter your guess"
        />
        <button className="tech-btn" onClick={handleSubmit}>Submit</button>
        <button className="tech-btn" onClick={handleMastered}>Mastered</button>
      </div>

      {feedback && <p className="feedback">{feedback}</p>}

      <div className="nav-buttons">
        <button onClick={handlePrev} disabled={currentCardIndex === 0}>Previous</button>
        <button onClick={handleNext} disabled={currentCardIndex === cards.length - 1}>Next</button>
        <button className="tech-btn" onClick={handleShuffle}>Shuffle</button>
      </div>

      <div className="streaks">
        <p>Current Streak: {currentStreak}</p>
        <p>Longest Streak: {longestStreak}</p>
        <p>Mastered Cards: {masteredCards.length}</p>
      </div>
    </div>
  );
}

export default App;