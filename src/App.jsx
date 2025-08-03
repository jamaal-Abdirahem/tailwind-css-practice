import { useState } from "react";

const questions = [
  {
    id: 3457,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1297,
    question: "How to pass data from parent to child components?",
    answer: "Props",
  },
  {
    id: 9103,
    question: "How to give components memory?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completely synchronised with state?",
    answer: "Controlled element",
  },
];
export default function App() {
  return <FlashCards />;
}

function FlashCards() {
  const [selectedId, setSelectedId] = useState(null);
  function handleClick(id) {
    setSelectedId(id !== selectedId ? id : null);
  }
  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {questions.map((question) => (
        <div
          className={`bg-blue-400 p-10 rounded-md shadow-lg ${
            question.id === selectedId ? "bg-red-800" : "bg-blue-400"
          }`}
          key={question.id}
          onClick={() => handleClick(question.id)}
        >
          <p className="text-white text-[20px] flex align-middle justify-center">
            {question.id === selectedId ? question.answer : question.question}
          </p>
        </div>
      ))}
    </div>
  );
}
