export const NavBarTabletDesktop = () => {
  return (
    <div className='hidden md:flex'>
      <div className='flex items-center gap-8'>
        
        <ul className='flex gap-8 text-lg text-Dark-grayish-blue '>
          <li>
            <a className='hover:text-Orange' href=''>
              Collections
            </a>
          </li>
          <li>
            <a className='hover:text-Orange' href=''>
              Men
            </a>
          </li>
          <li>
            <a className='hover:text-Orange' href=''>
              Women
            </a>
          </li>
          <li>
            <a className='hover:text-Orange' href=''>
              About
            </a>
          </li>
          <li>
            <a className='hover:text-Orange' href=''>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
