import { ProductGallery } from './product-gallery'
import { ProductDescription } from './product-description'
import { ProductATC } from './product-atc'

export const ProductDetailsPage = () => {
  return (
    <section className='md:flex md:gap-10 lg:gap-30 md:px-6 md:pt-10 lg:pt-20'>
      <ProductGallery />
      <div className='px-4 mb-20 md:flex-1'>
        <ProductDescription />
        <ProductATC />
      </div>
    </section>
  )
}
