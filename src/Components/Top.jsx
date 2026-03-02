import React from 'react';
// import myPic from "../assets/item.jpg"; // Commented out unused asset for now
// import "./Top.css"; // We are using Tailwind now, so we might not need this unless there are other styles.

function Top() {
  return (
    <div className="w-full bg-orange-400 p-2 flex justify-center items-center font-sans">
      <div className="w-full max-w-6xl bg-white rounded-full flex justify-between items-center px-4 py-2 shadow-md">
        
        {/* Left: Logo Area */}
        <div className="flex items-center space-x-2">
           {/* Placeholder for Cellcard logo - using text/colors for now */}
           <div className="text-orange-500 font-bold text-2xl tracking-tighter">
             <span className="text-orange-400">cell</span><span className="text-orange-500">card</span>
           </div>
           {/* <img src={logo} alt="Cellcard" className="h-8" /> */}
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center space-x-6 text-gray-800 font-medium text-sm">
          <div className="cursor-pointer hover:text-orange-500">5G</div>
          <div className="cursor-pointer hover:text-orange-500 flex items-center gap-1">
            ទូរស័ព្ទចល័ត 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
          <div className="cursor-pointer hover:text-orange-500 flex items-center gap-1">
            ហូមវ៉ាយហ្វាយ
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
          <div className="cursor-pointer hover:text-orange-500 flex items-center gap-1">
            សេវាកម្មឌីជីថល
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
          <div className="cursor-pointer hover:text-orange-500 flex items-center gap-1">
            ឧបករណ៍
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>

        {/* Right: Button */}
        <div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full transition duration-300">
            Get SIM
          </button>
        </div>

      </div>
    </div>
  )
}

export default Top