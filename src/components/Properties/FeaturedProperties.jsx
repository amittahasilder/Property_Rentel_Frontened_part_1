// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import {
// //   Heart,
// //   Star,
// //   MapPin,
// //   BedDouble,
// //   Bath,
// //   ArrowUpRight,
// //   Sparkles,
// // } from "lucide-react";

// // /* =========================================================
// //    PROPERTY DATA
// // ========================================================= */

// // const properties = [
// //   {
// //     id: 1,
// //     title: "The Maroon Residence",
// //     location: "Dhaka, Bangladesh",
// //     type: "Luxury",
// //     price: 180,
// //     rating: 4.9,
// //     reviews: 124,
// //     beds: 3,
// //     baths: 2,
// //     image:
// //       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90",
// //   },

// //   {
// //     id: 2,
// //     title: "Modern Glass Villa",
// //     location: "Cox's Bazar, Bangladesh",
// //     type: "Villas",
// //     price: 240,
// //     rating: 4.8,
// //     reviews: 98,
// //     beds: 4,
// //     baths: 3,
// //     image:
// //       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=90",
// //   },

// //   {
// //     id: 3,
// //     title: "Urban Luxury Apartment",
// //     location: "London, United Kingdom",
// //     type: "Apartments",
// //     price: 320,
// //     rating: 4.9,
// //     reviews: 186,
// //     beds: 2,
// //     baths: 2,
// //     image:
// //       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=90",
// //   },

// //   {
// //     id: 4,
// //     title: "Ocean View Escape",
// //     location: "Phuket, Thailand",
// //     type: "Beach",
// //     price: 290,
// //     rating: 4.9,
// //     reviews: 143,
// //     beds: 3,
// //     baths: 2,
// //     image:
// //       "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=90",
// //   },

// //   {
// //     id: 5,
// //     title: "Contemporary Garden House",
// //     location: "Sylhet, Bangladesh",
// //     type: "Houses",
// //     price: 150,
// //     rating: 4.7,
// //     reviews: 87,
// //     beds: 3,
// //     baths: 2,
// //     image:
// //       "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=90",
// //   },

// //   {
// //     id: 6,
// //     title: "Royal Hills Villa",
// //     location: "Dubai, UAE",
// //     type: "Villas",
// //     price: 450,
// //     rating: 5.0,
// //     reviews: 215,
// //     beds: 5,
// //     baths: 4,
// //     image:
// //       "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=90",
// //   },
// // ];

// // /* =========================================================
// //    FILTERS
// // ========================================================= */

// // const filters = [
// //   "All",
// //   "Apartments",
// //   "Villas",
// //   "Houses",
// //   "Beach",
// //   "Luxury",
// // ];

// // /* =========================================================
// //    MAIN COMPONENT
// // ========================================================= */

// // function FeaturedProperties() {
// //   const [activeFilter, setActiveFilter] =
// //     useState("All");

// //   const [favorites, setFavorites] = useState([]);

// //   /* =======================================================
// //      FILTER PROPERTIES
// //   ======================================================= */

// //   const filteredProperties =
// //     activeFilter === "All"
// //       ? properties
// //       : properties.filter(
// //           (property) =>
// //             property.type === activeFilter
// //         );

// //   /* =======================================================
// //      FAVORITE
// //   ======================================================= */

// //   const toggleFavorite = (id) => {
// //     setFavorites((prev) =>
// //       prev.includes(id)
// //         ? prev.filter((item) => item !== id)
// //         : [...prev, id]
// //     );
// //   };

// //   return (
// //     <section
// //       id="properties"
// //       className="relative overflow-hidden bg-[#070506] px-5 py-28 text-white sm:px-8 lg:py-36"
// //     >
// //       {/* =====================================================
// //           BACKGROUND LIGHTING
// //       ===================================================== */}

// //       <div className="pointer-events-none absolute inset-0">

// //         <motion.div
// //           animate={{
// //             opacity: [0.08, 0.16, 0.08],
// //             scale: [1, 1.1, 1],
// //           }}
// //           transition={{
// //             duration: 9,
// //             repeat: Infinity,
// //             ease: "easeInOut",
// //           }}
// //           className="absolute left-[-15%] top-[10%] h-[500px] w-[500px] rounded-full bg-[#7B1730]/25 blur-[150px]"
// //         />

// //         <motion.div
// //           animate={{
// //             opacity: [0.05, 0.12, 0.05],
// //           }}
// //           transition={{
// //             duration: 7,
// //             repeat: Infinity,
// //           }}
// //           className="absolute right-[-15%] top-[35%] h-[500px] w-[500px] rounded-full bg-[#A72A47]/15 blur-[150px]"
// //         />

// //       </div>

// //       {/* =====================================================
// //           CONTAINER
// //       ===================================================== */}

// //       <div className="relative mx-auto max-w-7xl">

// //         {/* ===================================================
// //             SECTION HEADER
// //         =================================================== */}

// //         <motion.div
// //           initial={{
// //             opacity: 0,
// //             y: 30,
// //           }}
// //           whileInView={{
// //             opacity: 1,
// //             y: 0,
// //           }}
// //           viewport={{
// //             once: true,
// //             amount: 0.2,
// //           }}
// //           transition={{
// //             duration: 0.7,
// //           }}
// //           className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
// //         >

// //           {/* Left */}

// //           <div>

// //             {/* Small Label */}

// //             <div className="mb-5 flex items-center gap-2">

// //               <Sparkles
// //                 size={14}
// //                 className="text-[#C34A68]"
// //               />

// //               <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
// //                 Curated Collection
// //               </span>

// //             </div>

// //             {/* Heading */}

// //             <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">

// //               Explore our

// //               <span className="bg-gradient-to-r from-white via-[#E6AAB7] to-[#A72A47] bg-clip-text text-transparent">
// //                 {" "}
// //                 finest stays.
// //               </span>

// //             </h2>

// //             {/* Description */}

// //             <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
// //               Discover handpicked homes and unforgettable
// //               spaces designed for comfort, style and the
// //               way you love to travel.
// //             </p>

// //           </div>

// //           {/* Right */}

// //           <motion.button
// //             whileHover={{
// //               x: 4,
// //             }}
// //             className="group flex w-fit items-center gap-3 text-sm font-medium text-white/60 transition hover:text-white"
// //           >

// //             View all properties

// //             <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition group-hover:border-[#A72A47]/40 group-hover:bg-[#7B1730]/15">

// //               <ArrowUpRight
// //                 size={15}
// //                 className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //               />

// //             </span>

// //           </motion.button>

// //         </motion.div>

// //         {/* ===================================================
// //             FILTER BAR
// //         =================================================== */}

// //         <motion.div
// //           initial={{
// //             opacity: 0,
// //             y: 20,
// //           }}
// //           whileInView={{
// //             opacity: 1,
// //             y: 0,
// //           }}
// //           viewport={{
// //             once: true,
// //           }}
// //           transition={{
// //             delay: 0.15,
// //           }}
// //           className="mt-12 overflow-x-auto pb-2"
// //         >

// //           <div className="flex min-w-max items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1.5 backdrop-blur-xl">

// //             {filters.map((filter) => {
// //               const active =
// //                 activeFilter === filter;

// //               return (
// //                 <motion.button
// //                   key={filter}
// //                   type="button"
// //                   whileTap={{
// //                     scale: 0.95,
// //                   }}
// //                   onClick={() =>
// //                     setActiveFilter(filter)
// //                   }
// //                   className="relative rounded-xl px-5 py-2.5 text-xs font-medium transition-all"
// //                 >

// //                   {active && (
// //                     <motion.div
// //                       layoutId="property-filter"
// //                       className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#8E203D] to-[#5B1225] shadow-[0_8px_25px_rgba(143,32,61,.25)]"
// //                     />
// //                   )}

// //                   <span
// //                     className={`relative z-10 ${
// //                       active
// //                         ? "text-white"
// //                         : "text-white/35 hover:text-white/70"
// //                     }`}
// //                   >
// //                     {filter}
// //                   </span>

// //                 </motion.button>
// //               );
// //             })}

// //           </div>

// //         </motion.div>

// //         {/* ===================================================
// //             PROPERTY GRID
// //         =================================================== */}

// //         <motion.div
// //           layout
// //           className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
// //         >

// //           <AnimatePresence mode="popLayout">

// //             {filteredProperties.map(
// //               (property, index) => (
// //                 <PropertyCard
// //                   key={property.id}
// //                   property={property}
// //                   index={index}
// //                   favorite={favorites.includes(
// //                     property.id
// //                   )}
// //                   onFavorite={() =>
// //                     toggleFavorite(property.id)
// //                   }
// //                 />
// //               )
// //             )}

// //           </AnimatePresence>

// //         </motion.div>

// //         {/* ===================================================
// //             BOTTOM CTA
// //         =================================================== */}

// //         <motion.div
// //           initial={{
// //             opacity: 0,
// //             y: 30,
// //           }}
// //           whileInView={{
// //             opacity: 1,
// //             y: 0,
// //           }}
// //           viewport={{
// //             once: true,
// //           }}
// //           className="mt-16 flex justify-center"
// //         >

// //           <motion.button
// //             whileHover={{
// //               y: -3,
// //             }}
// //             whileTap={{
// //               scale: 0.97,
// //             }}
// //             className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-7 py-3.5 text-sm text-white/60 backdrop-blur-xl transition hover:border-[#A72A47]/40 hover:bg-[#7B1730]/10 hover:text-white"
// //           >

// //             Explore more properties

// //             <ArrowUpRight
// //               size={16}
// //               className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //             />

// //           </motion.button>

// //         </motion.div>

// //       </div>
// //     </section>
// //   );
// // }

// // /* =========================================================
// //    PROPERTY CARD
// // ========================================================= */

// // function PropertyCard({
// //   property,
// //   index,
// //   favorite,
// //   onFavorite,
// // }) {
// //   return (
// //     <motion.article
// //       layout
// //       initial={{
// //         opacity: 0,
// //         y: 40,
// //       }}
// //       whileInView={{
// //         opacity: 1,
// //         y: 0,
// //       }}
// //       exit={{
// //         opacity: 0,
// //         scale: 0.95,
// //       }}
// //       viewport={{
// //         once: true,
// //         amount: 0.15,
// //       }}
// //       transition={{
// //         duration: 0.65,
// //         delay: index * 0.08,
// //         ease: [0.16, 1, 0.3, 1],
// //       }}
// //       whileHover={{
// //         y: -8,
// //       }}
// //       className="group relative"
// //     >

// //       {/* ===================================================
// //           CARD GLOW
// //       =================================================== */}

// //       <div className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[#8F2039]/0 blur-2xl transition duration-700 group-hover:bg-[#8F2039]/10" />

// //       {/* ===================================================
// //           CARD
// //       =================================================== */}

// //       <div className="relative overflow-hidden rounded-[27px] border border-white/[0.08] bg-[#0D090B]/80 shadow-[0_20px_70px_rgba(0,0,0,.4)] backdrop-blur-xl transition duration-500 group-hover:border-[#A72A47]/25">

// //         {/* =================================================
// //             IMAGE
// //         ================================================= */}

// //         <div className="relative h-[280px] overflow-hidden">

// //           <img
// //             src={property.image}
// //             alt={property.title}
// //             className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-[1.08]"
// //           />

// //           {/* Image Overlay */}

// //           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

// //           {/* Maroon tint */}

// //           <div className="absolute inset-0 bg-gradient-to-br from-[#73152E]/15 via-transparent to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

// //           {/* =================================================
// //               TOP BADGE
// //           ================================================= */}

// //           <div className="absolute left-4 top-4">

// //             <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/75 backdrop-blur-xl">
// //               {property.type}
// //             </span>

// //           </div>

// //           {/* =================================================
// //               FAVORITE
// //           ================================================= */}

// //           <motion.button
// //             type="button"
// //             onClick={onFavorite}
// //             whileHover={{
// //               scale: 1.1,
// //             }}
// //             whileTap={{
// //               scale: 0.85,
// //             }}
// //             className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition ${
// //               favorite
// //                 ? "border-[#C54A68]/40 bg-[#75152E]/60 text-[#E06A83]"
// //                 : "border-white/15 bg-black/35 text-white/80 hover:border-white/30"
// //             }`}
// //           >

// //             <motion.div
// //               animate={
// //                 favorite
// //                   ? {
// //                       scale: [1, 1.35, 1],
// //                     }
// //                   : {}
// //               }
// //               transition={{
// //                 duration: 0.3,
// //               }}
// //             >
// //               <Heart
// //                 size={16}
// //                 fill={
// //                   favorite
// //                     ? "currentColor"
// //                     : "none"
// //                 }
// //               />
// //             </motion.div>

// //           </motion.button>

// //           {/* =================================================
// //               RATING
// //           ================================================= */}

// //           <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-xl">

// //             <Star
// //               size={11}
// //               fill="currentColor"
// //               className="text-[#E2A4B1]"
// //             />

// //             <span className="text-[10px] font-medium">
// //               {property.rating}
// //             </span>

// //             <span className="text-[9px] text-white/30">
// //               ({property.reviews})
// //             </span>

// //           </div>

// //         </div>

// //         {/* =================================================
// //             CARD CONTENT
// //         ================================================= */}

// //         <div className="p-5">

// //           {/* Location */}

// //           <div className="flex items-center gap-1.5 text-white/35">

// //             <MapPin size={12} />

// //             <span className="text-[10px]">
// //               {property.location}
// //             </span>

// //           </div>

// //           {/* Title */}

// //           <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-white/90 transition group-hover:text-white">
// //             {property.title}
// //           </h3>

// //           {/* Features */}

// //           <div className="mt-4 flex items-center gap-4 text-white/35">

// //             <div className="flex items-center gap-1.5">

// //               <BedDouble size={14} />

// //               <span className="text-[10px]">
// //                 {property.beds} Beds
// //               </span>

// //             </div>

// //             <div className="h-3 w-px bg-white/10" />

// //             <div className="flex items-center gap-1.5">

// //               <Bath size={14} />

// //               <span className="text-[10px]">
// //                 {property.baths} Baths
// //               </span>

// //             </div>

// //           </div>

// //           {/* Divider */}

// //           <div className="my-5 h-px bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent" />

// //           {/* Bottom */}

// //           <div className="flex items-center justify-between">

// //             {/* Price */}

// //             <div>

// //               <div className="flex items-end gap-1">

// //                 <span className="text-xl font-semibold tracking-tight">
// //                   ${property.price}
// //                 </span>

// //                 <span className="mb-0.5 text-[10px] text-white/30">
// //                   / night
// //                 </span>

// //               </div>

// //             </div>

// //             {/* View Button */}

// //             <motion.button
// //               type="button"
// //               whileHover={{
// //                 scale: 1.04,
// //               }}
// //               whileTap={{
// //                 scale: 0.94,
// //               }}
// //               className="group/button flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5 text-[10px] font-medium text-white/55 transition hover:border-[#A72A47]/40 hover:bg-[#7B1730]/15 hover:text-white"
// //             >

// //               View

// //               <ArrowUpRight
// //                 size={13}
// //                 className="transition group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
// //               />

// //             </motion.button>

// //           </div>

// //         </div>

// //       </div>
// //     </motion.article>
// //   );
// // }

// // /* =========================================================
// //    EXPORT
// // ========================================================= */

// // export default FeaturedProperties;


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   Heart,
//   Star,
//   MapPin,
//   BedDouble,
//   Bath,
//   ArrowUpRight,
//   Sparkles,
// } from "lucide-react";

// import properties from "../../data/properties";

// /* =========================================================
//    FILTERS
// ========================================================= */

// const filters = [
//   "All",
//   "Apartments",
//   "Villas",
//   "Houses",
//   "Beach",
//   "Luxury",
// ];

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// function FeaturedProperties() {
//   const [activeFilter, setActiveFilter] = useState("All");
//   const [favorites, setFavorites] = useState([]);

//   /* =======================================================
//      FILTER PROPERTIES
//   ======================================================= */

//   const filteredProperties =
//     activeFilter === "All"
//       ? properties
//       : properties.filter(
//           (property) => property.type === activeFilter
//         );

//   /* =======================================================
//      FAVORITE
//   ======================================================= */

//   const toggleFavorite = (id) => {
//     setFavorites((prev) =>
//       prev.includes(id)
//         ? prev.filter((item) => item !== id)
//         : [...prev, id]
//     );
//   };

//   return (
//     <section
//       id="properties"
//       className="relative overflow-hidden bg-[#070506] px-5 py-28 text-white sm:px-8 lg:py-36"
//     >
//       {/* =====================================================
//           BACKGROUND LIGHTING
//       ===================================================== */}

//       <div className="pointer-events-none absolute inset-0">
//         <motion.div
//           animate={{
//             opacity: [0.08, 0.16, 0.08],
//             scale: [1, 1.1, 1],
//           }}
//           transition={{
//             duration: 9,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute left-[-15%] top-[10%] h-[500px] w-[500px] rounded-full bg-[#7B1730]/25 blur-[150px]"
//         />

//         <motion.div
//           animate={{
//             opacity: [0.05, 0.12, 0.05],
//           }}
//           transition={{
//             duration: 7,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute right-[-15%] top-[35%] h-[500px] w-[500px] rounded-full bg-[#A72A47]/15 blur-[150px]"
//         />
//       </div>

//       {/* =====================================================
//           CONTAINER
//       ===================================================== */}

//       <div className="relative mx-auto max-w-7xl">
//         {/* ===================================================
//             SECTION HEADER
//         =================================================== */}

//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 30,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{
//             once: true,
//             amount: 0.2,
//           }}
//           transition={{
//             duration: 0.7,
//           }}
//           className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
//         >
//           {/* LEFT */}

//           <div>
//             {/* Label */}

//             <div className="mb-5 flex items-center gap-2">
//               <Sparkles
//                 size={14}
//                 className="text-[#C34A68]"
//               />

//               <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
//                 Curated Collection
//               </span>
//             </div>

//             {/* Heading */}

//             <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
//               Explore our{" "}
//               <span className="bg-gradient-to-r from-white via-[#E6AAB7] to-[#A72A47] bg-clip-text text-transparent">
//                 finest stays.
//               </span>
//             </h2>

//             {/* Description */}

//             <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
//               Discover handpicked homes and unforgettable
//               spaces designed for comfort, style and the
//               way you love to travel.
//             </p>
//           </div>

//           {/* RIGHT */}

//           <Link
//             to="/"
//             className="group flex w-fit items-center gap-3 text-sm font-medium text-white/60 transition hover:text-white"
//           >
//             View all properties

//             <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition duration-300 group-hover:border-[#A72A47]/40 group-hover:bg-[#7B1730]/15">
//               <ArrowUpRight
//                 size={15}
//                 className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//               />
//             </span>
//           </Link>
//         </motion.div>

//         {/* ===================================================
//             FILTER BAR
//         =================================================== */}

//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 20,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{
//             once: true,
//           }}
//           transition={{
//             delay: 0.15,
//           }}
//           className="mt-12 overflow-x-auto pb-2"
//         >
//           <div className="flex min-w-max items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1.5 backdrop-blur-xl">
//             {filters.map((filter) => {
//               const active = activeFilter === filter;

//               return (
//                 <motion.button
//                   key={filter}
//                   type="button"
//                   whileTap={{
//                     scale: 0.95,
//                   }}
//                   onClick={() => setActiveFilter(filter)}
//                   className="relative rounded-xl px-5 py-2.5 text-xs font-medium transition-all"
//                 >
//                   {active && (
//                     <motion.div
//                       layoutId="property-filter"
//                       className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#8E203D] to-[#5B1225] shadow-[0_8px_25px_rgba(143,32,61,.25)]"
//                     />
//                   )}

//                   <span
//                     className={`relative z-10 ${
//                       active
//                         ? "text-white"
//                         : "text-white/35 hover:text-white/70"
//                     }`}
//                   >
//                     {filter}
//                   </span>
//                 </motion.button>
//               );
//             })}
//           </div>
//         </motion.div>

//         {/* ===================================================
//             PROPERTY GRID
//         =================================================== */}

//         <motion.div
//           layout
//           className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
//         >
//           <AnimatePresence mode="popLayout">
//             {filteredProperties.map((property, index) => (
//               <PropertyCard
//                 key={property.id}
//                 property={property}
//                 index={index}
//                 favorite={favorites.includes(property.id)}
//                 onFavorite={() =>
//                   toggleFavorite(property.id)
//                 }
//               />
//             ))}
//           </AnimatePresence>
//         </motion.div>

//         {/* ===================================================
//             BOTTOM CTA
//         =================================================== */}

//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 30,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{
//             once: true,
//           }}
//           className="mt-16 flex justify-center"
//         >
//           <Link
//             to="/"
//             className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-7 py-3.5 text-sm text-white/60 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#A72A47]/40 hover:bg-[#7B1730]/10 hover:text-white"
//           >
//             Explore more properties

//             <ArrowUpRight
//               size={16}
//               className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//             />
//           </Link>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// /* =========================================================
//    PROPERTY CARD
// ========================================================= */

// function PropertyCard({
//   property,
//   index,
//   favorite,
//   onFavorite,
// }) {
//   return (
//     <motion.article
//       layout
//       initial={{
//         opacity: 0,
//         y: 40,
//       }}
//       whileInView={{
//         opacity: 1,
//         y: 0,
//       }}
//       exit={{
//         opacity: 0,
//         scale: 0.95,
//       }}
//       viewport={{
//         once: true,
//         amount: 0.15,
//       }}
//       transition={{
//         duration: 0.65,
//         delay: index * 0.08,
//         ease: [0.16, 1, 0.3, 1],
//       }}
//       whileHover={{
//         y: -8,
//       }}
//       className="group relative"
//     >
//       {/* CARD GLOW */}

//       <div className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[#8F2039]/0 blur-2xl transition duration-700 group-hover:bg-[#8F2039]/10" />

//       {/* CARD */}

//       <div className="relative overflow-hidden rounded-[27px] border border-white/[0.08] bg-[#0D090B]/80 shadow-[0_20px_70px_rgba(0,0,0,.4)] backdrop-blur-xl transition duration-500 group-hover:border-[#A72A47]/25">
//         {/* IMAGE */}

//         <div className="relative h-[280px] overflow-hidden">
//           <img
//             src={property.image}
//             alt={property.title}
//             className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-[1.08]"
//           />

//           {/* IMAGE OVERLAY */}

//           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

//           {/* MAROON HOVER */}

//           <div className="absolute inset-0 bg-gradient-to-br from-[#73152E]/20 via-transparent to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

//           {/* TYPE */}

//           <div className="absolute left-4 top-4">
//             <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/75 backdrop-blur-xl">
//               {property.type}
//             </span>
//           </div>

//           {/* FAVORITE */}

//           <motion.button
//             type="button"
//             onClick={onFavorite}
//             whileHover={{
//               scale: 1.1,
//             }}
//             whileTap={{
//               scale: 0.85,
//             }}
//             className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition ${
//               favorite
//                 ? "border-[#C54A68]/40 bg-[#75152E]/60 text-[#E06A83]"
//                 : "border-white/15 bg-black/35 text-white/80 hover:border-white/30"
//             }`}
//           >
//             <motion.div
//               animate={
//                 favorite
//                   ? {
//                       scale: [1, 1.35, 1],
//                     }
//                   : {}
//               }
//               transition={{
//                 duration: 0.3,
//               }}
//             >
//               <Heart
//                 size={16}
//                 fill={
//                   favorite ? "currentColor" : "none"
//                 }
//               />
//             </motion.div>
//           </motion.button>

//           {/* RATING */}

//           <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-xl">
//             <Star
//               size={11}
//               fill="currentColor"
//               className="text-[#E2A4B1]"
//             />

//             <span className="text-[10px] font-medium">
//               {property.rating}
//             </span>

//             <span className="text-[9px] text-white/30">
//               ({property.reviews})
//             </span>
//           </div>
//         </div>

//         {/* CARD CONTENT */}

//         <div className="p-5">
//           {/* LOCATION */}

//           <div className="flex items-center gap-1.5 text-white/35">
//             <MapPin size={12} />

//             <span className="text-[10px]">
//               {property.location}
//             </span>
//           </div>

//           {/* TITLE */}

//           <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-white/90 transition group-hover:text-white">
//             {property.title}
//           </h3>

//           {/* FEATURES */}

//           <div className="mt-4 flex items-center gap-4 text-white/35">
//             <div className="flex items-center gap-1.5">
//               <BedDouble size={14} />

//               <span className="text-[10px]">
//                 {property.beds} Beds
//               </span>
//             </div>

//             <div className="h-3 w-px bg-white/10" />

//             <div className="flex items-center gap-1.5">
//               <Bath size={14} />

//               <span className="text-[10px]">
//                 {property.baths} Baths
//               </span>
//             </div>
//           </div>

//           {/* DIVIDER */}

//           <div className="my-5 h-px bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent" />

//           {/* BOTTOM */}

//           <div className="flex items-center justify-between">
//             {/* PRICE */}

//             <div>
//               <div className="flex items-end gap-1">
//                 <span className="text-xl font-semibold tracking-tight">
//                   ${property.price}
//                 </span>

//                 <span className="mb-0.5 text-[10px] text-white/30">
//                   / night
//                 </span>
//               </div>
//             </div>

//             {/* VIEW */}

//             <Link
//               to={`/property/${property.id}`}
//               className="group/button flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5 text-[10px] font-medium text-white/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A72A47]/40 hover:bg-[#7B1730]/15 hover:text-white"
//             >
//               View

//               <ArrowUpRight
//                 size={13}
//                 className="transition duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
//               />
//             </Link>
//           </div>
//         </div>
//       </div>
//     </motion.article>
//   );
// }

// /* =========================================================
//    EXPORT
// ========================================================= */

// export default FeaturedProperties;
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Heart,
  Star,
  MapPin,
  BedDouble,
  Bath,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import properties from "../../data/properties";

/* =========================================================
   FILTERS
========================================================= */

const filters = [
  "All",
  "Apartments",
  "Villas",
  "Houses",
  "Beach",
  "Luxury",
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

function FeaturedProperties() {
  const [activeFilter, setActiveFilter] = useState("All");

  /* =======================================================
     LOAD FAVORITES FROM LOCAL STORAGE
  ======================================================= */

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("rentoraFavorites");

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error(
        "Failed to load favorites:",
        error
      );

      return [];
    }
  });

  /* =======================================================
     FILTER PROPERTIES
  ======================================================= */

  const filteredProperties =
    activeFilter === "All"
      ? properties
      : properties.filter(
          (property) => property.type === activeFilter
        );

  /* =======================================================
     TOGGLE FAVORITE
  ======================================================= */

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const updatedFavorites = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];

      /* SAVE TO LOCAL STORAGE */

      localStorage.setItem(
        "rentoraFavorites",
        JSON.stringify(updatedFavorites)
      );

      return updatedFavorites;
    });
  };

  return (
    <section
      id="properties"
      className="relative overflow-hidden bg-[#070506] px-5 py-28 text-white sm:px-8 lg:py-36"
    >
      {/* =====================================================
          BACKGROUND LIGHTING
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{
            opacity: [0.08, 0.16, 0.08],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-15%] top-[10%] h-[500px] w-[500px] rounded-full bg-[#7B1730]/25 blur-[150px]"
        />

        <motion.div
          animate={{
            opacity: [0.05, 0.12, 0.05],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-15%] top-[35%] h-[500px] w-[500px] rounded-full bg-[#A72A47]/15 blur-[150px]"
        />
      </div>

      {/* =====================================================
          CONTAINER
      ===================================================== */}

      <div className="relative mx-auto max-w-7xl">

        {/* ===================================================
            SECTION HEADER
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
          }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          {/* LEFT */}

          <div>

            {/* LABEL */}

            <div className="mb-5 flex items-center gap-2">
              <Sparkles
                size={14}
                className="text-[#C34A68]"
              />

              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
                Curated Collection
              </span>
            </div>

            {/* HEADING */}

            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Explore our{" "}
              <span className="bg-gradient-to-r from-white via-[#E6AAB7] to-[#A72A47] bg-clip-text text-transparent">
                finest stays.
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
              Discover handpicked homes and unforgettable
              spaces designed for comfort, style and the
              way you love to travel.
            </p>
          </div>

          {/* RIGHT */}

          <Link
            to="/"
            className="group flex w-fit items-center gap-3 text-sm font-medium text-white/60 transition hover:text-white"
          >
            View all properties

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition duration-300 group-hover:border-[#A72A47]/40 group-hover:bg-[#7B1730]/15">
              <ArrowUpRight
                size={15}
                className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </motion.div>

        {/* ===================================================
            FILTER BAR
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.15,
          }}
          className="mt-12 overflow-x-auto pb-2"
        >
          <div className="flex min-w-max items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1.5 backdrop-blur-xl">

            {filters.map((filter) => {
              const active =
                activeFilter === filter;

              return (
                <motion.button
                  key={filter}
                  type="button"
                  whileTap={{
                    scale: 0.95,
                  }}
                  onClick={() =>
                    setActiveFilter(filter)
                  }
                  className="relative rounded-xl px-5 py-2.5 text-xs font-medium transition-all"
                >
                  {active && (
                    <motion.div
                      layoutId="property-filter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#8E203D] to-[#5B1225] shadow-[0_8px_25px_rgba(143,32,61,.25)]"
                    />
                  )}

                  <span
                    className={`relative z-10 ${
                      active
                        ? "text-white"
                        : "text-white/35 hover:text-white/70"
                    }`}
                  >
                    {filter}
                  </span>
                </motion.button>
              );
            })}

          </div>
        </motion.div>

        {/* ===================================================
            PROPERTY GRID
        =================================================== */}

        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">

            {filteredProperties.map(
              (property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                  favorite={favorites.includes(
                    property.id
                  )}
                  onFavorite={() =>
                    toggleFavorite(property.id)
                  }
                />
              )
            )}

          </AnimatePresence>
        </motion.div>

        {/* ===================================================
            BOTTOM CTA
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mt-16 flex justify-center"
        >
          <Link
            to="/"
            className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-7 py-3.5 text-sm text-white/60 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#A72A47]/40 hover:bg-[#7B1730]/10 hover:text-white"
          >
            Explore more properties

            <ArrowUpRight
              size={16}
              className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

/* =========================================================
   PROPERTY CARD
========================================================= */

function PropertyCard({
  property,
  index,
  favorite,
  onFavorite,
}) {
  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.95,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative"
    >

      {/* CARD GLOW */}

      <div className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[#8F2039]/0 blur-2xl transition duration-700 group-hover:bg-[#8F2039]/10" />

      {/* CARD */}

      <div className="relative overflow-hidden rounded-[27px] border border-white/[0.08] bg-[#0D090B]/80 shadow-[0_20px_70px_rgba(0,0,0,.4)] backdrop-blur-xl transition duration-500 group-hover:border-[#A72A47]/25">

        {/* IMAGE */}

        <div className="relative h-[280px] overflow-hidden">

          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-[1.08]"
          />

          {/* IMAGE OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

          {/* MAROON HOVER */}

          <div className="absolute inset-0 bg-gradient-to-br from-[#73152E]/20 via-transparent to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

          {/* TYPE */}

          <div className="absolute left-4 top-4">

            <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/75 backdrop-blur-xl">
              {property.type}
            </span>

          </div>

          {/* FAVORITE */}

          <motion.button
            type="button"
            onClick={onFavorite}
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.85,
            }}
            className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition ${
              favorite
                ? "border-[#C54A68]/40 bg-[#75152E]/60 text-[#E06A83]"
                : "border-white/15 bg-black/35 text-white/80 hover:border-white/30"
            }`}
            aria-label={
              favorite
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >

            <motion.div
              animate={
                favorite
                  ? {
                      scale: [1, 1.35, 1],
                    }
                  : {
                      scale: 1,
                    }
              }
              transition={{
                duration: 0.3,
              }}
            >
              <Heart
                size={16}
                fill={
                  favorite
                    ? "currentColor"
                    : "none"
                }
              />
            </motion.div>

          </motion.button>

          {/* RATING */}

          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-xl">

            <Star
              size={11}
              fill="currentColor"
              className="text-[#E2A4B1]"
            />

            <span className="text-[10px] font-medium">
              {property.rating}
            </span>

            <span className="text-[9px] text-white/30">
              ({property.reviews})
            </span>

          </div>

        </div>

        {/* CARD CONTENT */}

        <div className="p-5">

          {/* LOCATION */}

          <div className="flex items-center gap-1.5 text-white/35">

            <MapPin size={12} />

            <span className="text-[10px]">
              {property.location}
            </span>

          </div>

          {/* TITLE */}

          <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-white/90 transition group-hover:text-white">
            {property.title}
          </h3>

          {/* FEATURES */}

          <div className="mt-4 flex items-center gap-4 text-white/35">

            <div className="flex items-center gap-1.5">

              <BedDouble size={14} />

              <span className="text-[10px]">
                {property.beds} Beds
              </span>

            </div>

            <div className="h-3 w-px bg-white/10" />

            <div className="flex items-center gap-1.5">

              <Bath size={14} />

              <span className="text-[10px]">
                {property.baths} Baths
              </span>

            </div>

          </div>

          {/* DIVIDER */}

          <div className="my-5 h-px bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent" />

          {/* BOTTOM */}

          <div className="flex items-center justify-between">

            {/* PRICE */}

            <div>

              <div className="flex items-end gap-1">

                <span className="text-xl font-semibold tracking-tight">
                  ${property.price}
                </span>

                <span className="mb-0.5 text-[10px] text-white/30">
                  / night
                </span>

              </div>

            </div>

            {/* VIEW */}

            <Link
              to={`/property/${property.id}`}
              className="group/button flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5 text-[10px] font-medium text-white/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A72A47]/40 hover:bg-[#7B1730]/15 hover:text-white"
            >
              View

              <ArrowUpRight
                size={13}
                className="transition duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />
            </Link>

          </div>

        </div>

      </div>

    </motion.article>
  );
}

/* =========================================================
   EXPORT
========================================================= */

export default FeaturedProperties;