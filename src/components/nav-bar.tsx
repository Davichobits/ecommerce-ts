import { useState } from 'react';
import { IconClose } from './icons/icon-close';
import { IconMenu } from './icons/icon-menu';

export const NavBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      {/* overlay */}
      <div onClick={()=>setIsOpen(false)} className={`${isOpen ? 'bg-Black/30' : 'pointer-events-none'} w-full h-screen absolute top-0  `}>
      </div>


      <div className='p-4'>
        {isOpen ? (
          <nav className='bg-White p-4 h-screen absolute inset-0 w-75'>
            {/* boton cerrar */}
            <div className='mb-10'>
              <IconClose handleClic={()=>setIsOpen(false)} />
            </div>
            <ul className='flex flex-col gap-4 font-bold text-lg text-Very-dark-blue'>
              <li>
                <a className='hover:text-Orange' href=''>Collections</a>
              </li>
              <li>
                <a className='hover:text-Orange' href=''>Men</a>
              </li>
              <li>
                <a className='hover:text-Orange' href=''>Women</a>
              </li>
              <li>
                <a className='hover:text-Orange' href=''>About</a>
              </li>
              <li>
                <a className='hover:text-Orange' href=''>Contact</a>
              </li>
            </ul>
          </nav>
        ) : (
          // boton abrir
          <IconMenu handleClic={()=>setIsOpen(true)} />
        )}
      </div>
    </>
  );
};
