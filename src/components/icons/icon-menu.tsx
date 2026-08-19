interface Props {
  handleClic: () => void
}

export const IconMenu = ({handleClic}:Props) => {
  return (
    <svg 
      onClick={handleClic}
      width="14" 
      height="15" 
      className='text-Dark-grayish-blue hover:text-Orange cursor-pointer absolute top-6 left-4'
      xmlns="http://www.w3.org/2000/svg">
        <path d="M16 12v3H0v-3h16Zm0-6v3H0V6h16Zm0-6v3H0V0h16Z" fill="currentColor" fill-rule="evenodd"/>
      </svg>
  )
}