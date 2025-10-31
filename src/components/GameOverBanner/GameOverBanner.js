import React from 'react'

const GameOverBanner = ({gameStatus,answer,guessesLength}) => {
 
  
  if(gameStatus === "won"){
    return (
        <div className="happy banner">
          {guessesLength === 1 ?  (<p>
            <strong>Congratulations!</strong> Got it in
            <strong> {guessesLength} guess🎉</strong>.
           </p>):(   <p>
            <strong>Congratulations!</strong> Got it in
            <strong> {guessesLength} guesses</strong>.
           </p>)}
        </div>
    )
  } else if (gameStatus === "lost"){
    return (
        <div className="sad banner">
            <p>Sorry, the correct answer is <strong>{answer}</strong>.</p>
        </div>
    )
  }
}

export default GameOverBanner
