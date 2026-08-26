import { NavBarContainer } from './components/nav-bar/nav-bar-container'
import { ProductGallery } from './components/product-gallery/product-gallery'
import { ProductDescription } from './components/product-description/product-description'

function App() {
  
  return (
    <main className='min-h-screen relative max-w-7xl m-auto'>

      <NavBarContainer />

      <hr className='hidden md:block text-Grayish-blue mt-6 mx-4' />

      <ProductGallery />
      <ProductDescription />

    </main>
  )
}

export default App
