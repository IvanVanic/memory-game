import { useState } from "react";
import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";

const cardValues = [
  "🐶",
  "🐱",
  "🦊",
  "🐵",
  "🦄",
  "🐸",
  "🐙",
  "🐧",
  "🐶",
  "🐱",
  "🦊",
  "🐵",
  "🦄",
  "🐸",
  "🐙",
  "🐧",
];

function App() {
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [cards, setCards] = useState(() =>
    [...cardValues]
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }))
  );
  const [flippedCards, setFlippedCards] = useState([]);

  const resetGame = () => {
    const shuffledCards = [...cardValues].sort(() => Math.random() - 0.5);
    const finalCards = shuffledCards.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setScore(0);
    setMoves(0);
    setFlippedCards([]);
    setCards(finalCards);
  };

  const handleCardClick = (card) => {
    // don't allow clicking if card is flipped/matched
    if (card.isFlipped || card.isMatched) {
      return;
    }

    const newCards = cards.map((c) =>
      c.id === card.id ? { ...c, isFlipped: true } : c
    );

    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    // check for match if two cards are flipped
    if (flippedCards.length === 1) {
      const firstCard = cards[flippedCards[0]];
      // if matched, increase score
      if (firstCard.value === card.value) {
        setScore((previous) => previous + 1);

        setCards(
          newCards.map((c) =>
            newFlippedCards.includes(c.id) ? { ...c, isMatched: true } : c
          )
        );
      } else {
        setTimeout(() => {
          const flippedBackCards = newCards.map((c) =>
            newFlippedCards.includes(c.id) ? { ...c, isFlipped: false } : c
          );
          setCards(flippedBackCards);
        }, 500);
      }
      setFlippedCards([]);
      setMoves((previous) => previous + 1);
    }
  };

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={resetGame} />

      <div className="cards-grid">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}
export default App;
