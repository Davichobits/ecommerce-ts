import { NavBarContainer } from './components/nav-bar/nav-bar-container'
import { ProductDetailsPage }  from './components/pages/product-details-page/product-detail-page'

function App() {
  
  return (
    <main className='min-h-screen relative max-w-7xl m-auto'>

      <NavBarContainer />

      <hr className='hidden md:block text-Grayish-blue mt-6 mx-4' />

      <ProductDetailsPage />

    </main>
  )
}

export default App
