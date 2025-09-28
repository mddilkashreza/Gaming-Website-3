import React from 'react'
import 'boxicons/css/boxicons.min.css'

const Header = () => {

    // simple function to toggle the mobile menu
    const toggleMobileMenu = () => {
        // get the mobile menu element
        const mobileMenu = document.getElementById("mobileMenu");

        // if it has the "hidden" class, remove it, otherwise add it
        if(mobileMenu.classList.contains('hidden')){
            mobileMenu.classList.remove('hidden');
        }else {
            mobileMenu.classList.add('hidden');
        }
    }

  return (
    <header className='py-1 px-7 flex justify-between items-center sticky top-0 z-50 w-full border-b-[0.3px]
    border-[#babaff] bg-black'>
        {/* left section*/}
        <div className='flex lg:gap-14 gap-4 items-center'>
            <img
             className='md:w-16 w-12'
             src="/image/logo.png" alt="" />

             <div className='hidden md:flex gap-5 items-center'>
                <button className='h-8 px-6 bg-gradient-to-r
                from-purple-500 to-indigo-600 rounded-lg font-medium text-nowrap hover:opacity-70
                transition -all duration-300'>
                    PLAY NOW
                </button>
                  <button className='h-8 px-6 bg-gradient-to-r
                from-gray-600 to-gray-400 rounded-lg font-medium text-nowrap hover:opacity-70
                transition -all duration-300'>
                    PLAY NOW
                </button>
             </div>
        </div>
        {/*right section desktop */}
        <nav className='hidden md:flex lg:gap-8 gap-4'>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bxs-user-circle'></i>Avatar</a>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bx-diamond'></i>Arena</a>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bx-chevrons-up'></i>Beyond</a>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bx-store'></i>Store</a>
        </nav>

        {/* moble menu botton  navigation */}
        <button
        onClick={toggleMobileMenu}
        className='text-3xl p-2 md:hidden'>
            <i class='bx bx-menu'></i>
        </button>
        {/* mobile menu */}
        <div id="mobileMenu" className=' hidden fixed top-14 right-0 left-0 bg-black p-5 md:hidden'>
            <nav className='flex flex-col gap-4 items-center'>
                <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bxs-user-circle'></i>Avatar</a>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bx-diamond'></i>Arena</a>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bx-chevrons-up'></i>Beyond</a>
            <a 
            className="relative py-1 text-lg hover:text-purple-300
            transition-colors duration-300 after:content-['']
            after:absolute after:w-0 after:h-0.5 after:bg-purple-400 after:left-0
            after:bottom-0 after:transition-all hover:after:w-full text-nowrap"
            href=""><i class='bx bx-store'></i>Store</a>
            </nav>
            <div className='flex flex-col gap-3 w-full mt-4'>
                <button className='bg-purple-700 py-2 rounded'>
                    Play Now
                </button>
                <button className='bg-gray-500 py-2 rounded'>
                    NFT Store
                </button>
            </div>
        </div>
    </header>
  )
}

export default Header