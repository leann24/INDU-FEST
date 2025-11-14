import React from "react" ;


const QuestionCard = ({ data, onAnswer, showFeedback, selected, current, total }) => {
  const { question, options , answer } = data;

  const getButtonStyle = (option) =>{
      if (! showFeedback ) {
        return "bg-gradient-to-r from-red-800 to-red-400 hover:bg-red-600 hover:scale-[1.01]"
      }

      if (option === answer) return "bg-emerald-800";
      if (option === selected) return "bg-rose-600";
  };

  return (
    <div className="bg-black p-6  shadow-lg w-full max-w-xl border border-[#978b71]">
        <div className="flex justify-between">
          <h2 className="text-lg font-medium text-gray-300 mb-6"> Pregunta {current + 1} de {total} </h2>
          <span className="text-sm bg-[#978b71] px-1 py-1 ">
            {selected 
            ? Math.round(((current + 1) / total) * 100) + "% Hecho"
            : Math.round((current / total) * 100) + "% Hecho"}
          </span>
      </div>
      <p className="text-xl font-medium mb-6">{question}</p>
      <div className="grid gap-3">
        {options.map((option, index) => (
        <button 
          className={`${getButtonStyle(option)}
          text-left px-4 py-3 cursor-pointer bg-[#978b71] rounded-lg text-white`}
          key={index}
          onClick={() => onAnswer (option)}
          disabled={showFeedback}
          >
            {option}
          
        </button>  
        
        ))}
      </div>
    </div>

  );
};

export default QuestionCard