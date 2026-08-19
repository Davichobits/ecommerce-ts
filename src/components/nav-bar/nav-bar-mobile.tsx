export const NavBarMobile = () => {
  return (
    <ul className='flex flex-col gap-4 font-bold text-lg text-Very-dark-blue'>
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
  );
};
