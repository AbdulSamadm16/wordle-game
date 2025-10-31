import React from 'react'

import { range } from '../../utils'
import Cell from '../Cell/Cell'
import {checkGuess } from '../../game-helpers'

const Guess = ({guess,answer}) => {
  const result = checkGuess(guess,answer)
  return  (<div>
   <p className='guess'>
    {range(5).map((num)=>(
      <Cell
       key ={num} 
      letters = {result ? result[num].letter : undefined}
      status = {result ? result[num].status : undefined}
      />

    ))}
   </p>
    </div>)
  
}

export default Guess
