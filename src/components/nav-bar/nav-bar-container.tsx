import { useState, useEffect } from 'react';
import { IconClose } from '../icons/icon-close';
import { IconMenu } from '../icons/icon-menu';
import { NavBarTabletDesktop } from './nav-bar-tablet-desktop';
import { NavBarMobile } from './nav-bar-mobile';

export const NavBarContainer = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    const preventDefault = (event: WheelEvent | TouchEvent) => {
      event.preventDefault();
    };

    window.addEventListener('wheel', preventDefault, { passive: false });
    window.addEventListener('touchmove', preventDefault, { passive: false });

    return () => {
      window.removeEventListener('wheel', preventDefault);
      window.removeEventListener('touchmove', preventDefault);
    };
  }, [isOpen])

  return (
    <>
      {/* overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`${isOpen ? 'bg-Black/50' : 'pointer-events-none'} w-full min-h-screen absolute z-20 top-0 bottom-0  md:hidden`}
      ></div>

      <div className='p-4 flex items-center justify-between'>
        <div className='flex items-center gap-8'>
          <img className='ml-8 md:ml-0' src='/src/assets/images/logo.svg' alt='Logo' />
          <div>
            <NavBarTabletDesktop />
            {isOpen ? (
              <nav className='bg-White p-4 min-h-screen absolute inset-0 w-60 md:hidden z-20'>
                {/* boton cerrar */}
                <div className='mb-10'>
                  <IconClose handleClic={() => setIsOpen(false)} />
                </div>
                <NavBarMobile />
              </nav>
            ) : (
              // boton abrir (menu hamburgesa)
              <div className='md:hidden'>
                <IconMenu handleClic={() => setIsOpen(true)} />
              </div>
            )}
          </div>
        </div>
        <div className='flex items-center justify-between w-18 md:w-26'>
          <img src="/src/assets/images/icon-cart.svg" alt="icon cart" />
          <img className='size-6 md:size-12' src="/src/assets/images/image-avatar.png" alt="user image" />
        </div>
      </div>
    </>
  );
};
