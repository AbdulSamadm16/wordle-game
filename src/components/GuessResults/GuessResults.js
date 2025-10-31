import React from 'react'
import { range } from '../../utils'
import { NUM_OF_GUESSES_ALLOWED } from '../../constants'
import Guess from '../Guess/Guess'


const GuessResults = ({guesses,answer}) => {
   console.log(answer);
  return (
    <div>
      {range(NUM_OF_GUESSES_ALLOWED).map((numb)=>(
        <Guess
        key ={numb}
        guess= {guesses[numb] ? guesses[numb].value : undefined}
        answer = {answer}
        
        />
      ))}
    </div>
  )
}

export default GuessResults
