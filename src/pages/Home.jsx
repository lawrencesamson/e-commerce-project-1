import React, { useState } from 'react';
import mainImage from "../assets/public/image-product-1.jpg";
import smallImage2 from "../assets/public/image-product-2.jpg";
import smallImage3 from "../assets/public/image-product-3.jpg";
import smallImag4 from "../assets/public/image-product-4.jpg";
import { IoCartOutline } from "react-icons/io5";
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";

const Home = ({ onAddToCart }) => {
   const [quantity, setQuantity] = useState(0);
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [modalImageIndex, setModalImageIndex] = useState(0);

   const handleIncrement = () => {
      setQuantity(prevQuantity => prevQuantity + 1);
   };

   const handleDecrement = () => {
      if (quantity > 0) {
         setQuantity(prevQuantity => prevQuantity - 1);
      }
   };

   const smallData = [mainImage, smallImage2, smallImage3, smallImag4];
   const [desktopMainImage, setDesktopMainImage] = useState(smallData[0]);

   const handleAddClick = () => {
      if (quantity > 0) {
         onAddToCart({
            id: 1,
            name: "Fall Limited Edition Sneakers",
            price: 125.00,
            quantity: quantity
         });
         setQuantity(0);
      }
   };

   const openModal = (imageIndex) => {
      setModalImageIndex(imageIndex);
      setIsModalOpen(true);
   };

   const closeModal = () => {
      setIsModalOpen(false);
   };

   const handleNextImage = () => {
      const nextIndex = (smallData.indexOf(desktopMainImage) + 1) % smallData.length;
      setDesktopMainImage(smallData[nextIndex]);
   };

   const handlePrevImage = () => {
      const prevIndex = (smallData.indexOf(desktopMainImage) - 1 + smallData.length) % smallData.length;
      setDesktopMainImage(smallData[prevIndex]);
   };

   return (
      <div className='w-full h-full flex flex-col md:flex-row justify-center items-center'>
         {isModalOpen && (
            <div className="hidden w-full  fixed inset-0 bg-[rgba(0,0,0,0.7)] md:flex items-center justify-center z-50 p-4">
               <div className="relative w-[95%] md:w-[35%] h-[50%] md:h-[75%] flex flex-col items-center justify-center">
                  <button onClick={closeModal} className="absolute -top-20 right-0 text-white text-3xl font-bold hover:text-orange-500 transition-colors z-50">
                     &times;
                  </button>
                  <img src={smallData[modalImageIndex]} alt="Product" className="w-[95%] h-[90%] rounded-3xl object-cover" />
                  <button onClick={handlePrevImage} className="absolute -left-2 top-[35%] transform  bg-white rounded-full w-10 h-10 z-50 flex items-center cursor-pointer">
                     <IoMdArrowDropleft className='text-4xl' />
                  </button>
                  <button onClick={handleNextImage} className="absolute -right-2 top-[35%] transform  bg-white rounded-full w-10 h-10 z-50 flex items-center justify-center cursor-pointer">
                     <IoMdArrowDropright className='text-4xl' />
                  </button>
                  <div className=" hidden md:flex mt-4 justify-center gap-4 w-[90%] h-[20%]">
                     {smallData.map((thumb, index) => (
                        <div
                           key={index}
                           className={`w-[20%] h-[85%] rounded-md overflow-hidden cursor-pointer border-2 ${index === modalImageIndex ? 'border-orange-500' : 'border-transparent'} hover:border-orange-300 transition-all`}
                           onClick={() => setModalImageIndex(index)}
                        >
                           <img src={thumb} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         )}
         <div className='bg-white w-[95%] md:w-[80%] h-full md:h-[85%] flex flex-col  md:flex-row gap-8 py-0 md:py-0'>
            <div className='relative w-full md:w-1/2 h-[35%] md:h-full flex flex-col items-center '>
               <div className='w-full md:w-[70%] h-[80%] md:h-full flex flex-col justify-between'>
                  <div className='w-full h-full md:h-auto rounded-none md:rounded-3xl overflow-hidden cursor-pointer' onClick={() => openModal(smallData.indexOf(desktopMainImage))}>
                     <img src={desktopMainImage} alt="Main product" className='w-full h-full object-cover' />
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 md:hidden">
                     <button onClick={handlePrevImage} className="bg-white rounded-full p-2 shadow-lg">
                        <IoMdArrowDropleft className="text-2xl text-gray-700" />
                     </button>
                     <button onClick={handleNextImage} className="bg-white rounded-full p-2 shadow-lg">
                        <IoMdArrowDropright className="text-2xl text-gray-700" />
                     </button>
                  </div>
                  <div className='hidden md:flex w-full h-[18%] justify-between items-center gap-2 mt-4'>
                     {smallData.map((item, index) => (
                        <div
                           key={index}
                           className='w-[24%] h-full rounded-2xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all'
                           onClick={() => setDesktopMainImage(item)}
                        >
                           <img src={item} alt={`Product thumbnail ${index + 1}`} className='w-full h-full object-cover' />
                        </div>
                     ))}
                  </div>
               </div>
            </div>
            <div className='w-full md:w-1/2 h-full flex flex-col justify-start md:justify-center px-5'>
               <p className='text-orange-500 font-bold text-xs uppercase'>SNEAKER COMPANY</p>
               <h1 className='text-3xl lg:text-5xl font-bold mt-2'>Fall Limited Edition Sneakers</h1>
               <p className='text-gray-600 mt-4 leading-relaxed'>
                  These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.
               </p>
               <div className='flex items-center justify-between md:justify-start gap-4 mt-6'>
                  <div className='flex items-center gap-4'>
                     <span className='text-2xl font-bold'>$125.00</span>
                     <span className='bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md'>50%</span>
                  </div>
                  <p className='text-gray-400 line-through md:hidden'>$250.00</p>
               </div>
               <p className='hidden md:block text-gray-400 line-through mt-1'>$250.00</p>
               <div className='flex flex-col sm:flex-row gap-4 mt-8 items-center w-full'>
                  <div className='flex items-center bg-gray-200 rounded-md h-[50px] px-5 w-full sm:w-32 justify-between'>
                     <button onClick={handleDecrement} className='text-orange-500 text-xl font-bold'>-</button>
                     <span className='font-bold text-lg'>{quantity}</span>
                     <button onClick={handleIncrement} className='text-orange-500 text-xl font-bold'>+</button>
                  </div>
                  <button
                     onClick={handleAddClick}
                     className='w-full md:w-[300px] h-[50px] flex items-center justify-center gap-2 bg-orange-500 text-white font-bold rounded-md shadow-lg hover:bg-orange-600 transition-colors'
                  >
                     <IoCartOutline className='text-xl font-extrabold' />
                     Add to cart
                  </button>
               </div>
            </div>
         </div>
      </div>
   );
};

export default Home;
