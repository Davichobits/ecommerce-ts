import { useState } from 'react'
import { IconNext } from '../../icons/icon-next'
import { IconPrevious } from '../../icons/icon-previous'
import { products } from '../../../mock/products';

export const ProductGallery = () => {
  const [imageIndex, setImageIndex] = useState<number>(0)
  const maxIndex = products[0].images.length - 1

  const handleNext = () => {
    setImageIndex(prev => prev === maxIndex ? 0 : prev + 1)
  }

  const handlePrevious = () => {
    setImageIndex(prev => prev === 0 ? maxIndex : prev - 1)
  }


  return (
    <div className='overflow-hidden md:flex-1'>
      <div className='relative max-w-250 md:mb-6'>
        {/* Imagen */}
        <img className='md:rounded-3xl' src={products[0].images[imageIndex]} alt="image product" />

        {/* Botones */}
        <div className='flex justify-between absolute px-4 right-0 left-0 top-1/2 -translate-y-1/2 z-10'>
          <button 
            onClick={handlePrevious}
            className='cursor-pointer size-10 rounded-full flex items-center justify-center bg-White text-Very-dark-blue hover:text-Orange'>
              <IconPrevious />
            </button>
          <button
            onClick={handleNext}
            className='cursor-pointer size-10 rounded-full flex items-center justify-center bg-White text-Very-dark-blue hover:text-Orange'>
              <IconNext />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      <div className='hidden gap-4 overflow-x-auto md:flex md:flex-nowrap md:justify-start scrollbar-none'>
        {
          products[0].thumbnails.map((thumbnailUrl:string)=>{
            // escribir más código
            // const altText = url.slice(18,33)
            const altText = thumbnailUrl.split(".")[0].split("images/")[1]
            return (
              <img className='shrink-0 md:size-20 md:rounded-2xl lg:size-30' key={thumbnailUrl} src={thumbnailUrl} alt={altText} />
            )
          })
        }
      </div>
    </div>
  );
};
