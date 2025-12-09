import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/cartContext';

const Navbar = () => {
    const { cart } = useCart();
    const totalItems = Object.values(cart || {}).reduce((total, item) => total + item.quantity, 0);

    const baseClass ="text-black hover:text-blue-900 cursor-pointer m-2 "
    const activeClass = "text-black font-bold m-2"
    
    return (
        <div>
            <div className="sticky top-0 flex flex-row items-center w-full pl-4 pr-4 pt-2 pb-2 z-[10000] bg-white/70">
                <div className="flex items-center flex-grow justify-start">
                    <NavLink to="/" className={({isActive})=>(isActive ? activeClass : baseClass)}>
                        <div className="flex items-center">
                            <img src="/images/logo_MM.jpg" alt="Muzigae Maison logo" className="inline-block h-10 w-20 mr-2"/>
                        </div>
                    </NavLink>  
                    <NavLink to="/shop" className={({isActive})=>(isActive ? activeClass : baseClass)}>
                        Shop
                    </NavLink>
                </div>
                <div className="flex items-center justify-end">
                    <NavLink to="/cart" className={({isActive})=>(isActive ? activeClass : baseClass)}>
                        Cart
                        {totalItems > 0 && (
                            <span className="ml-2 bg-blue-900 text-white rounded-full px-2 py-1 text-xs font-bold">
                                {totalItems}
                            </span>
                        )}
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default Navbar
