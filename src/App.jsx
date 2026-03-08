import { useState } from "react";
import { flashcards } from "./data/flashcards";
import CardSetInfo from "./components/CardSetInfo";
import Flashcard from "./components/Flashcard";
import "./App.css";

function App() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    const randomIndex = Math.floor(Math.random() * flashcards.length);
    setCurrentCardIndex(randomIndex);
    setIsFlipped(false);
  };

  return (
    <div className="App">
      <CardSetInfo
        title="My Flashcards"
        description="Practice random trivia questions with this set of flashcards."
        total={flashcards.length}
      />
      <Flashcard
        card={flashcards[currentCardIndex]}
        isFlipped={isFlipped}
        onFlip={() => setIsFlipped(!isFlipped)}
      />
      <button onClick={nextCard}>Next Card</button>
    </div>
  );
}

export default App;