// "use client"
// import { SlideshowLightbox } from 'lightbox.js-react'
// import React, { useState } from 'react';
// import gal1 from "/images/gal1.jpeg"

// function HomeGallery() {
//   const [showAll, setShowAll] = useState(false);
//   const images = [gal1, gal2, gal3, gal4, gal5, gal6, gal7, gal8, gal9, gal10];
//   const visibleImages = showAll ? images : images.slice(0, 4);

//   return (
//     <div className="py-10">
//       <SlideshowLightbox
//         key={showAll ? "all" : "partial"}
//         className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mx-auto"
//       >
//         {visibleImages.map((img, index) => (
//           <img
//             key={index}
//             className="w-full h-48 object-cover rounded transform transition-transform duration-300 hover:scale-110 border-2"
//             src={img.src}  
//             alt={`Gallery ${index + 1}`}
//           />
//         ))}
//       </SlideshowLightbox>

//       <div className="text-center">
//         <button
//           onClick={() => setShowAll(!showAll)}
//           className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           {showAll ? "Show Less" : "Show More"}
//         </button>
//       </div>
//     </div>
//   );
// }

// export default HomeGallery;
