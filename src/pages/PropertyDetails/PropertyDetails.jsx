// import { useParams, Link } from "react-router-dom";
// import { ArrowLeft, MapPin, Star, BedDouble, Bath, Users } from "lucide-react";
// import properties from "../../data/properties";

// function PropertyDetails() {
//   const { id } = useParams();

//   const property = properties.find(
//     (item) => item.id === Number(id)
//   );

//   if (!property) {
//     return (
//       <main className="min-h-screen bg-[#070506] px-6 pt-32 text-white">
//         <div className="mx-auto max-w-5xl text-center">
//           <h1 className="text-4xl font-semibold">
//             Property Not Found
//           </h1>

//           <Link
//             to="/"
//             className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8B2945] px-6 py-3 text-sm font-medium transition hover:bg-[#A83252]"
//           >
//             <ArrowLeft size={16} />
//             Back Home
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[#070506] px-5 pb-20 pt-28 text-white md:px-8">

//       <div className="mx-auto max-w-7xl">

//         {/* Back */}
//         <Link
//           to="/"
//           className="group mb-6 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
//         >
//           <ArrowLeft
//             size={17}
//             className="transition-transform duration-300 group-hover:-translate-x-1"
//           />

//           Back to properties
//         </Link>

//         {/* Image */}
//         <div className="relative overflow-hidden rounded-[32px] border border-white/10">

//           <img
//             src={property.image}
//             alt={property.title}
//             className="h-[420px] w-full object-cover md:h-[560px]"
//           />

//           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

//           <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">

//             <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#E5A4B4]">
//               {property.type}
//             </p>

//             <h1 className="text-3xl font-semibold md:text-5xl">
//               {property.title}
//             </h1>

//             <div className="mt-3 flex items-center gap-2 text-sm text-white/70">
//               <MapPin size={16} />
//               {property.location}
//             </div>

//           </div>

//         </div>

//         {/* Content */}
//         <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">

//           {/* Left */}
//           <section>

//             <div className="flex flex-wrap items-center gap-5 border-b border-white/10 pb-7">

//               <div className="flex items-center gap-2">
//                 <BedDouble size={19} className="text-[#C34A68]" />
//                 <span>{property.beds} Beds</span>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Bath size={19} className="text-[#C34A68]" />
//                 <span>{property.baths} Baths</span>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Users size={19} className="text-[#C34A68]" />
//                 <span>{property.guests} Guests</span>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Star
//                   size={18}
//                   className="fill-[#D98A9E] text-[#D98A9E]"
//                 />

//                 <span>{property.rating}</span>

//                 <span className="text-white/40">
//                   ({property.reviews} reviews)
//                 </span>
//               </div>

//             </div>

//             <div className="mt-8">

//               <h2 className="text-2xl font-semibold">
//                 About this place
//               </h2>

//               <p className="mt-4 max-w-2xl text-sm leading-8 text-white/50 md:text-base">
//                 {property.description}
//               </p>

//             </div>

//           </section>

//           {/* Booking Card */}
//           <aside>

//             <div className="sticky top-28 rounded-[30px] border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl">

//               <div className="flex items-end justify-between">

//                 <div>
//                   <span className="text-3xl font-semibold">
//                     ${property.price}
//                   </span>

//                   <span className="ml-2 text-sm text-white/40">
//                     / night
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-1 text-sm">
//                   <Star
//                     size={15}
//                     className="fill-[#D98A9E] text-[#D98A9E]"
//                   />

//                   {property.rating}
//                 </div>

//               </div>

//               <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10">

//                 <div className="border-r border-white/10 p-4">
//                   <p className="text-[10px] uppercase tracking-widest text-white/30">
//                     Check in
//                   </p>

//                   <p className="mt-2 text-sm">
//                     Add date
//                   </p>
//                 </div>

//                 <div className="p-4">
//                   <p className="text-[10px] uppercase tracking-widest text-white/30">
//                     Check out
//                   </p>

//                   <p className="mt-2 text-sm">
//                     Add date
//                   </p>
//                 </div>

//               </div>

//               <button
//                 type="button"
//                 className="mt-4 w-full rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] py-4 text-sm font-semibold shadow-lg shadow-[#7A1E3B]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-[#A83252]/30"
//               >
//                 Reserve this place
//               </button>

//               <p className="mt-4 text-center text-xs text-white/30">
//                 You won't be charged yet
//               </p>

//             </div>

//           </aside>

//         </div>

//       </div>

//     </main>
//   );
// }

// export default PropertyDetails;
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  BedDouble,
  Bath,
  Users,
  CalendarDays,
  Minus,
  Plus,
  ShieldCheck,
  Check,
} from "lucide-react";
import properties from "../../data/properties";

function PropertyDetails() {
  const { id } = useParams();

  // =========================================================
  // BOOKING STATE
  // =========================================================

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [reserved, setReserved] = useState(false);

  // =========================================================
  // FIND PROPERTY
  // =========================================================

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  // =========================================================
  // PROPERTY NOT FOUND
  // =========================================================

  if (!property) {
    return (
      <main className="min-h-screen bg-[#070506] px-6 pt-32 text-white">
        <div className="mx-auto max-w-5xl text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#A83252]/30 bg-[#7B1730]/10">
            <MapPin
              size={30}
              className="text-[#C34A68]"
            />
          </div>

          <h1 className="mt-6 text-4xl font-semibold">
            Property Not Found
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/40">
            The property you are looking for doesn't exist
            or may have been removed.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A83252] to-[#64182E] px-6 py-3 text-sm font-medium shadow-lg shadow-[#7A1E3B]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-[#A83252]/30"
          >
            <ArrowLeft size={16} />
            Back Home
          </Link>

        </div>
      </main>
    );
  }

  // =========================================================
  // DATE CALCULATION
  // =========================================================

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const difference =
      end.getTime() - start.getTime();

    const nights = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    return nights > 0 ? nights : 0;
  };

  const nights = calculateNights();

  const subtotal = nights * property.price;

  const serviceFee = Math.round(subtotal * 0.1);

  const totalPrice =
    subtotal > 0
      ? subtotal + serviceFee
      : property.price;

  // =========================================================
  // RESERVE
  // =========================================================

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates.");
      return;
    }

    if (nights <= 0) {
      alert("Please select valid dates.");
      return;
    }

    setReserved(true);
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070506] px-5 pb-24 pt-28 text-white md:px-8">

      {/* =====================================================
          BACKGROUND LIGHTING
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-[-15%] top-[5%] h-[500px] w-[500px] rounded-full bg-[#7B1730]/10 blur-[150px]" />

        <div className="absolute right-[-15%] top-[30%] h-[500px] w-[500px] rounded-full bg-[#A83252]/10 blur-[160px]" />

        <div className="absolute bottom-[-20%] left-[35%] h-[450px] w-[450px] rounded-full bg-[#64182E]/10 blur-[150px]" />

      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* ===================================================
            BACK BUTTON
        =================================================== */}

        <Link
          to="/"
          className="group mb-7 inline-flex items-center gap-2 text-sm text-white/45 transition duration-300 hover:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] transition duration-300 group-hover:border-[#A83252]/40 group-hover:bg-[#7B1730]/10">
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </span>

          Back to properties
        </Link>

        {/* ===================================================
            HERO IMAGE
        =================================================== */}

        <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0D090B] shadow-2xl shadow-black/40">

          <img
            src={property.image}
            alt={property.title}
            className="h-[430px] w-full object-cover transition duration-[1200ms] group-hover:scale-[1.025] md:h-[570px]"
          />

          {/* Image overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/5" />

          <div className="absolute inset-0 bg-gradient-to-br from-[#73152E]/15 via-transparent to-transparent" />

          {/* Property Type */}

          <div className="absolute left-5 top-5 md:left-8 md:top-8">

            <span className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/80 backdrop-blur-xl">
              {property.type}
            </span>

          </div>

          {/* Hero Content */}

          <div className="absolute bottom-7 left-5 right-5 md:bottom-10 md:left-10">

            <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E5A4B4]">
              <MapPin size={14} />
              {property.location}
            </p>

            <h1 className="max-w-4xl text-3xl font-semibold tracking-[-0.04em] md:text-5xl lg:text-6xl">
              {property.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-4">

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-xl">

                <Star
                  size={14}
                  className="fill-[#D98A9E] text-[#D98A9E]"
                />

                <span className="text-sm font-medium">
                  {property.rating}
                </span>

                <span className="text-xs text-white/40">
                  ({property.reviews} reviews)
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* ===================================================
            MAIN CONTENT
        =================================================== */}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_390px]">

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <section>

            {/* Property Stats */}

            <div className="grid grid-cols-2 gap-3 border-b border-white/10 pb-8 sm:grid-cols-4">

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-xl">

                <BedDouble
                  size={19}
                  className="text-[#C34A68]"
                />

                <p className="mt-3 text-lg font-medium">
                  {property.beds}
                </p>

                <p className="text-xs text-white/35">
                  Bedrooms
                </p>

              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-xl">

                <Bath
                  size={19}
                  className="text-[#C34A68]"
                />

                <p className="mt-3 text-lg font-medium">
                  {property.baths}
                </p>

                <p className="text-xs text-white/35">
                  Bathrooms
                </p>

              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-xl">

                <Users
                  size={19}
                  className="text-[#C34A68]"
                />

                <p className="mt-3 text-lg font-medium">
                  {property.guests}
                </p>

                <p className="text-xs text-white/35">
                  Guests
                </p>

              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-xl">

                <Star
                  size={19}
                  className="fill-[#D98A9E] text-[#D98A9E]"
                />

                <p className="mt-3 text-lg font-medium">
                  {property.rating}
                </p>

                <p className="text-xs text-white/35">
                  Rating
                </p>

              </div>

            </div>

            {/* About */}

            <div className="mt-10">

              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
                About the property
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                A space made for
                <span className="bg-gradient-to-r from-white to-[#B84A67] bg-clip-text text-transparent">
                  {" "}beautiful stays.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/45 md:text-base">
                {property.description}
              </p>

            </div>

            {/* Location */}

            <div className="mt-12 border-t border-white/10 pt-10">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A83252]/20 bg-[#7B1730]/10">
                  <MapPin
                    size={18}
                    className="text-[#C34A68]"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-white/30">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-white/80">
                    {property.location}
                  </p>
                </div>

              </div>

            </div>

            {/* Amenities */}

            <div className="mt-12 border-t border-white/10 pt-10">

              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
                Amenities
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">

                {[
                  "High-speed WiFi",
                  "Private parking",
                  "Air conditioning",
                  "Fully equipped kitchen",
                  "Premium bedding",
                  "24/7 support",
                ].map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm text-white/60"
                  >
                    <Check
                      size={15}
                      className="text-[#C34A68]"
                    />

                    {amenity}
                  </div>
                ))}

              </div>

            </div>

          </section>

          {/* =================================================
              BOOKING CARD
          ================================================= */}

          <aside>

            <div className="sticky top-28 rounded-[30px] border border-white/10 bg-[#0D090B]/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-2xl">

              {/* Price */}

              <div className="flex items-end justify-between">

                <div>

                  <div className="flex items-end gap-2">

                    <span className="text-3xl font-semibold tracking-tight">
                      ${property.price}
                    </span>

                    <span className="mb-1 text-xs text-white/35">
                      / night
                    </span>

                  </div>

                  {nights > 0 && (
                    <p className="mt-1 text-xs text-white/35">
                      ${property.price} × {nights} nights
                    </p>
                  )}

                </div>

                <div className="flex items-center gap-1 text-sm">

                  <Star
                    size={14}
                    className="fill-[#D98A9E] text-[#D98A9E]"
                  />

                  {property.rating}

                </div>

              </div>

              {/* =================================================
                  DATE + GUEST BOX
              ================================================= */}

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20">

                <div className="grid grid-cols-2">

                  {/* CHECK IN */}

                  <label className="border-r border-white/10 p-4">

                    <div className="flex items-center gap-2">

                      <CalendarDays
                        size={13}
                        className="text-[#C34A68]"
                      />

                      <p className="text-[9px] font-semibold uppercase tracking-widest text-white/35">
                        Check in
                      </p>

                    </div>

                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) =>
                        setCheckIn(e.target.value)
                      }
                      className="mt-3 w-full bg-transparent text-xs text-white outline-none [color-scheme:dark]"
                    />

                  </label>

                  {/* CHECK OUT */}

                  <label className="p-4">

                    <div className="flex items-center gap-2">

                      <CalendarDays
                        size={13}
                        className="text-[#C34A68]"
                      />

                      <p className="text-[9px] font-semibold uppercase tracking-widest text-white/35">
                        Check out
                      </p>

                    </div>

                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn || undefined}
                      onChange={(e) =>
                        setCheckOut(e.target.value)
                      }
                      className="mt-3 w-full bg-transparent text-xs text-white outline-none [color-scheme:dark]"
                    />

                  </label>

                </div>

                {/* GUESTS */}

                <div className="border-t border-white/10 p-4">

                  <div className="flex items-center justify-between">

                    <div>

                      <div className="flex items-center gap-2">

                        <Users
                          size={14}
                          className="text-[#C34A68]"
                        />

                        <p className="text-[9px] font-semibold uppercase tracking-widest text-white/35">
                          Guests
                        </p>

                      </div>

                      <p className="mt-2 text-sm text-white/80">
                        {guests}{" "}
                        {guests === 1
                          ? "Guest"
                          : "Guests"}
                      </p>

                    </div>

                    <div className="flex items-center gap-3">

                      {/* Minus */}

                      <button
                        type="button"
                        onClick={() =>
                          setGuests((prev) =>
                            Math.max(1, prev - 1)
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition duration-300 hover:border-[#A83252]/40 hover:bg-[#7B1730]/20 hover:text-white"
                      >
                        <Minus size={13} />
                      </button>

                      <span className="w-5 text-center text-sm">
                        {guests}
                      </span>

                      {/* Plus */}

                      <button
                        type="button"
                        onClick={() =>
                          setGuests((prev) =>
                            Math.min(
                              property.guests,
                              prev + 1
                            )
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 transition duration-300 hover:border-[#A83252]/40 hover:bg-[#7B1730]/20 hover:text-white"
                      >
                        <Plus size={13} />
                      </button>

                    </div>

                  </div>

                  <p className="mt-2 text-[10px] text-white/25">
                    Maximum {property.guests} guests
                  </p>

                </div>

              </div>

              {/* =================================================
                  PRICE SUMMARY
              ================================================= */}

              {nights > 0 && (
                <div className="mt-5 space-y-3 border-b border-white/10 pb-5 text-xs">

                  <div className="flex justify-between text-white/45">
                    <span>
                      ${property.price} × {nights} nights
                    </span>

                    <span>
                      ${subtotal}
                    </span>
                  </div>

                  <div className="flex justify-between text-white/45">
                    <span>
                      Service fee
                    </span>

                    <span>
                      ${serviceFee}
                    </span>
                  </div>

                  <div className="flex justify-between pt-2 text-sm font-semibold text-white">
                    <span>
                      Total
                    </span>

                    <span>
                      ${totalPrice}
                    </span>
                  </div>

                </div>
              )}

              {/* =================================================
                  RESERVE BUTTON
              ================================================= */}

              {!reserved ? (
                <button
                  type="button"
                  onClick={handleReserve}
                  className="group mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] py-4 text-sm font-semibold shadow-lg shadow-[#7A1E3B]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#A83252]/20"
                >
                  Reserve this place

                  <ArrowLeft
                    size={15}
                    className="rotate-180 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              ) : (
                <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15">
                      <Check
                        size={17}
                        className="text-emerald-400"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-white">
                        Reservation selected
                      </p>

                      <p className="mt-1 text-[10px] text-white/40">
                        Your booking details are ready.
                      </p>
                    </div>

                  </div>

                </div>
              )}

              {/* Security */}

              <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-white/25">

                <ShieldCheck size={13} />

                Secure booking • You won't be charged yet

              </div>

            </div>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default PropertyDetails;