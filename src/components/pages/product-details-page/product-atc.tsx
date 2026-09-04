import { useState, type ChangeEvent } from 'react'
import { IconCart } from '../../icons/icon-cart'

import { IconPlus } from '../../icons/icon-plus'
import { IconMinus } from '../../icons/icon-minus'

export const ProductATC = () => {
  const [quantity, setQuantity] = useState<number>(0)

  const handleIncrease = () => {
    // logica para determinar el máximo en stock
    setQuantity((prev)=> prev + 1)
  }

  const handleDecrease = ()=> {
    if (quantity == 0) return
    setQuantity((prev)=> prev - 1)
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuantity(Number(event.target.value))
  }

  return (
    <div>
      <div className='bg-Light-grayish-blue flex justify-between py-4 px-6 rounded-md mb-4'>

        <button onClick={handleDecrease} className='text-Orange hover:opacity-70 cursor-pointer'>
          <IconMinus />
        </button>
        
        <input 
        type="number" 
        onChange={(event)=>handleChange(event)} 
        value={quantity}
        className='w-full text-center focus:outline focus:outline-transparent font-bold text-2xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none' 
        />
        
        <button onClick={handleIncrease} className=' text-Orange hover:opacity-70 cursor-pointer'>
          <IconPlus />
        </button>

      </div>

      <button className='bg-Orange w-full py-4 px-6 font-bold rounded-md cursor-pointer hover:opacity-70 shadow-2xl shadow-Orange/50 flex justify-center gap-4'>
        <IconCart />
        Add to cart
      </button>
    </div>
  )
}
