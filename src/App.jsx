import { use, useState } from "react";
import QuestionCard from "./components/QuestionCard";
import { questions } from "./data/questions";

function App () {
  const [currentQuestion, setCurrentQuestion] = useState (0);
  const [selectedAnswer, setSelectedAnswer] = useState (null);
  const [score, setScore] = useState (0);
  const [isFinished, setIsFinished] = useState (false);
  const [showFeedback, setShowFeedback] = useState (false);

  const handleAnswer = (option) => {
    if  (showFeedback) return;
    
    setSelectedAnswer(option);
    setShowFeedback(true);

    if (option === questions[currentQuestion].answer) {
        setScore(score + 1 );
      }
  };

  const goToNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
    }
  };
  const restartQuiz = () => {
    setCurrentQuestion (0);
    setScore (0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setIsFinished(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-black to-red-500  text-white flex flex-col items-center justify-center">
      <div className="text-center">
       <h1 className="text-4xl font-bold text-white-600 font-[Stack Sans Text] text-4xl">» INDUFEST «</h1>
       <img src="img/logo.png" alt=""  className="mb-10 mt-3 h-30 drop-shadow-lg"></img>
      </div>
      {!isFinished ? (
        <>
      <QuestionCard 
      showFeedback={showFeedback}
      onAnswer={handleAnswer} 
      data ={questions[currentQuestion]}
      current={currentQuestion}
      total={questions.length}
      selected={selectedAnswer}
      />
      <div className="mt-6">
        {showFeedback && (
          <button className="bg-gradient-to-r from-[#bdb093] to-[#978b71] py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer "onClick={goToNext}>
            {currentQuestion + 1 < questions.length  ? "Seguir" : "ver resultados "}
          </button>
        )} 
      </div>
        </>

      ) : (
        
        <div className="text-center"> 
          <div className="bg-black p-6  shadow-lg w-full max-w-xl border border-[#978b71] "> 
          <h1 className="text-3x-l font-bold mb-2"> » GRUPO [5] «  </h1>
          <h2 className="text-3xl font-bold mb-6"> Trivia HECHA!</h2>
          <p className="text-md mb-4">
            {score <= 3 && "Se puede mejorar. Gracias por jugar!"}
            {score > 3 && score < 7 && "Bien hecho. Gracias por jugar"}
            {score >= 7 && "Sensacional! Gracias por jugar"}
          </p>
          <p className="text-xl mb-6">
             Haz acertado <span>{score}</span> de {""} <span> {questions.length}</span>
          </p>
          <button className="bg-gradient-to-r from-[#bdb093] to-[#978b71] py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer"
            onClick={restartQuiz}> Reiniciar Trivia? </button>
          </div>
          </div>
        )}
    </div>

  );
}

export default App;