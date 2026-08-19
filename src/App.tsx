import { NavBarContainer } from './components/nav-bar/nav-bar-container'

function App() {
  
  return (
    <main className='min-h-screen relative max-w-7xl m-auto'>

      <NavBarContainer />

      <hr className='hidden md:block text-Grayish-blue mt-6 mx-4' />

      <div className='my-4'>
        <img src="/src/assets/images/image-product-1.jpg" alt="product-1" />
      </div>
    </main>
  )
}

export default App
