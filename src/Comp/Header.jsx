import React from 'react'
import Logo from './Logo';
import CartBox from './CartBox';
import CartButton from './CartButton';
import { NavLink } from 'react-router-dom';
import { BsFilterCircleFill } from 'react-icons/bs';

function Header({ontoggle, btnText, searching, searchItems, currentItems, setCateButton}) {
    //   const [cartOpen, setCartOpen] = useState(true);
    const onChange = (a)=>{
      searchItems(a.target.value)
      console.log(searchItems);
      
    }
  return (
    
      <header className="fixed top-0 w-full bg-zinc-900 shadow-md rounded-md py-2 px-4 flex items-center justify-between z-20">
        <Logo />
        <div className="flex flex-col gap-y-4">
        <div className="flex gap-12  rounded-lg  px-4 text-white">
          <NavLink to={'/'} className="font-bold cursor-pointer bg-transparent">Home</NavLink >
          <NavLink to={'/about'} className="cursor-pointer bg-transparent">About</NavLink >
          <NavLink to={'/shop'} className="cursor-pointer bg-transparent">Shop</NavLink >
          <NavLink to={'/profilepage'} value={"Setting"} className="cursor-pointer bg-transparent">Account</NavLink>
        </div>

        <div className='flex justify-center mx-auto gap-2'>

          <button title='Apply filter'
          onClick={setCateButton}
          className='bg-zinc-200 px-2 py-[2px] rounded-md cursor-pointer' >
            <BsFilterCircleFill className='text-[#fd366e] text-3xl' />
          </button>

          <input
        value={searching}
        onChange={onChange}

        type="text" className='rounded-md flex-1 bg-zinc-200 px-2 py-[2px] w-1/2 mx-auto outline-0' placeholder='Search items' />
        </div>

        </div>
        
        <CartButton currentItems={currentItems} btnText={btnText} onToggle={ontoggle} />
      </header>
   
  )
}

export default Header
