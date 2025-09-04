import React, { useState } from 'react';
import logo from "../assets/public/logo.svg";
import avatar from "../assets/public/image-avatar.png";
import { FiShoppingCart } from 'react-icons/fi';
import { IoMenuOutline, IoCloseOutline } from 'react-icons/io5';
import thumb from "../assets/public/image-product-1-thumbnail.jpg"

const Header = ({ cartItems, onRemoveFromCart }) => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [isCartOpen, setIsCartOpen] = useState(false);

   const categories = ["Collections", "Men", "Women", "About", "Contact"];

   const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

   const handleMenuToggle = () => {
      setIsMenuOpen(!isMenuOpen);
      if (isCartOpen) {
         setIsCartOpen(false); 
      }
   };

   const handleCartToggle = () => {
      setIsCartOpen(!isCartOpen);
      if (isMenuOpen) {
         setIsMenuOpen(false); 
      }
   };

   return (
      <div className="sticky top-0 z-10 w-full  flex justify-center items-center font-sans bg-white">
         <header className="w-full md:w-[85%] h-full border-b border-gray-200">
            <div className="max-w-6xl mx-auto flex justify-between items-center py-6 px-4 md:px-0">
               <div className="flex items-center gap-4 md:hidden">
                  <button onClick={handleMenuToggle}>
                     <IoMenuOutline className="text-3xl text-gray-700 hover:text-black" />
                  </button>
                  <img src={logo} alt="Sneakers logo" className="w-[120px] h-auto" />
               </div>

               <div className="hidden md:flex items-center gap-16">
                  <img src={logo} alt="Sneakers logo" className="w-[120px] h-auto" />
                  <nav className="flex gap-6">
                     {categories.map((item, index) => (
                        <button
                           key={index}
                           className="text-gray-600 font-[500] hover:text-black relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
                        >
                           {item}
                        </button>
                     ))}
                  </nav>
               </div>

               <div className="flex items-center gap-6 md:gap-10">
                  <div className="relative">
                     <button onClick={handleCartToggle} className="relative">
                        <FiShoppingCart className="text-[26px] md:text-[30px] cursor-pointer text-gray-700 hover:text-black" />
                        {totalItems > 0 && (
                           <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full px-2 py-1 leading-none font-bold">
                              {totalItems}
                           </span>
                        )}
                     </button>

                     {isCartOpen && (
                        <div className="absolute top-18 md:top-12 right-0 w-[90vw] md:w-80 bg-white rounded-lg shadow-xl z-50 p-4 transform translate-x-15 md:translate-x-0 transition-transform duration-300">
                           <h3 className="font-bold border-b pb-2 mb-2">Cart</h3>
                           {cartItems.length > 0 ? (
                              <div>
                                 {cartItems.map(item => (
                                    <div key={item.id} className="flex items-center justify-between py-2">
                                       <div className="flex items-center">
                                          <img src={thumb} alt={item.name} className="w-12 h-12 rounded-lg mr-2" />
                                          <div>
                                             <p className="text-sm text-gray-600">{item.name}</p>
                                             <p className="text-sm text-gray-600">${item.price.toFixed(2)} x {item.quantity} <span className="font-bold text-black">${(item.price * item.quantity).toFixed(2)}</span></p>
                                          </div>
                                       </div>
                                       <button onClick={() => onRemoveFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                             <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                                          </svg>
                                       </button>
                                    </div>
                                 ))}
                                 <button className="w-full mt-4 bg-orange-500 text-white font-bold rounded-lg py-3 hover:bg-orange-600 transition-colors">Checkout</button>
                              </div>
                           ) : (
                              <p className="text-center text-gray-500 py-8">Your cart is empty.</p>
                           )}
                        </div>
                     )}
                  </div>
                  <img
                     src={avatar}
                     alt="User avatar"
                     className="w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer border-2 border-transparent hover:border-orange-500 transition"
                  />
               </div>
            </div>
         </header>

         {isMenuOpen && (
            <div className="fixed inset-0 z-50">
               <div className="absolute inset-0 bg-black opacity-75" onClick={handleMenuToggle}></div>
               <div className="relative w-2/3 h-full bg-white p-6 shadow-xl transition-transform duration-300 transform translate-x-0">
                  <div className="flex justify-end mb-8">
                     <button onClick={handleMenuToggle}>
                        <IoCloseOutline className="text-3xl text-gray-700 hover:text-black" />
                     </button>
                  </div>
                  <nav className="flex flex-col gap-4">
                     {categories.map((item, index) => (
                        <button
                           key={index}
                           className="text-lg font-bold text-gray-900 text-left hover:text-orange-500 transition-colors"
                        >
                           {item}
                        </button>
                     ))}
                  </nav>
               </div>
            </div>
         )}
      </div>
   );
};

export default Header;
