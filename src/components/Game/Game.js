import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput/GuessInput";
import GuessResults from "../GuessResults/GuessResults";
import GameOverBanner from "../GameOverBanner/GameOverBanner";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
// console.info({ answer });

function Game() {
  const [gameStatus,setGameStatus] = React.useState("running")
  const [guesses,setGuesses] = React.useState([
    // {
    //   id : "123",
    //   value : "apple"
    // },
    // {
    //   id : "1234",
    //   value : "water"
    // },
    // {
    //   id : "12345",
    //   value : "cakes"
    // }
  ])

  function handleSubmitGuess(tentativeGuess){
    const nextGuess = {
      id : `${tentativeGuess}-${Math.random()}`,
      value : tentativeGuess,
    };

    let nextGuessArray = [...guesses,nextGuess];
    setGuesses(nextGuessArray)

    if(tentativeGuess === answer){
      setGameStatus("won")     
    }else if(nextGuessArray.length >= 6){
      setGameStatus("lost")
    }
  }
 
return (
  <>
    <GuessResults guesses={guesses} answer={answer} />
    <GuessInput handleSubmitGuess={handleSubmitGuess} gameStatus={gameStatus} />
    {gameStatus !== "running" && (
      <GameOverBanner
        gameStatus={gameStatus}
        answer={answer}
        guessesLength={guesses.length}
      />
    )}
  </>
);
}

export default Game;
