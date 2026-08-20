// import Navbar from "./components/Navbar/Navbar";
// import Hero from "./components/Hero/Hero";
// import FeaturedProperties from "./components/Properties/FeaturedProperties";

// function App() {
//   return (
//     <div className="min-h-screen bg-[#070506] text-white">
//       <Navbar />

//       <main>
//         <Hero />

//         <FeaturedProperties />
//       </main>
//     </div>
//   );
// }

// export default App;


// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar/Navbar";

// import Home from "./pages/Home/Home";
// import Login from "./pages/Login/Login";
// import Signup from "./pages/Signup/Signup";
// import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";

// function App() {
//   return (
//     <div className="min-h-screen bg-[#070506] text-white">
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route
//           path="/property/:id"
//           element={<PropertyDetails />}
//         />

//         <Route path="/login" element={<Login />} />

//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;



// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar/Navbar";

// import Home from "./pages/Home/Home";
// import Login from "./pages/Login/Login";
// import Signup from "./pages/Signup/Signup";
// import Profile from "./pages/Profile/Profile";
// import Saved from "./pages/Saved/Saved";
// import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";

// function App() {
//   return (
//     <div className="min-h-screen bg-[#070506] text-white">

//       <Navbar />

//       <Routes>

//         {/* HOME */}
//         <Route path="/" element={<Home />} />

//         {/* PROPERTY DETAILS */}
//         <Route
//           path="/property/:id"
//           element={<PropertyDetails />}
//         />

//         {/* AUTH */}
//         <Route
//           path="/login"
//           element={<Login />}
//         />

//         <Route
//           path="/signup"
//           element={<Signup />}
//         />

//         {/* PROFILE */}
//         <Route
//           path="/profile"
//           element={<Profile />}
//         />

//         {/* SAVED PROPERTIES */}
//         <Route
//           path="/saved"
//           element={<Saved />}
//         />

//       </Routes>

//     </div>
//   );
// }

// export default App;




import { Routes, Route } from "react-router-dom";

// =========================
// COMPONENTS
// =========================
import Navbar from "./components/Navbar/Navbar";

// =========================
// PAGES
// =========================
import Home from "./pages/Home/Home";
import Properties from "./pages/Properties/Properties";
import About from "./pages/About/About";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Profile from "./pages/Profile/Profile";
import Saved from "./pages/Saved/Saved";
import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";

function App() {
  return (
    <div className="min-h-screen bg-[#070506] text-white">

      {/* =========================
          NAVBAR
      ========================= */}
      <Navbar />

      {/* =========================
          ROUTES
      ========================= */}
      <Routes>

        {/* =========================
            HOME
        ========================= */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* =========================
            ALL PROPERTIES
        ========================= */}
        <Route
          path="/properties"
          element={<Properties />}
        />

        {/* =========================
            ABOUT
        ========================= */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* =========================
            PROPERTY DETAILS
        ========================= */}
        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />

        {/* =========================
            LOGIN
        ========================= */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* =========================
            SIGNUP
        ========================= */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* =========================
            PROFILE
        ========================= */}
        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* =========================
            SAVED PROPERTIES
        ========================= */}
        <Route
          path="/saved"
          element={<Saved />}
        />

        {/* =========================
            404
        ========================= */}
        <Route
          path="*"
          element={
            <div className="flex min-h-screen items-center justify-center bg-[#070506]">
              <div className="text-center">

                <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D65370]">
                  Error
                </p>

                <h1 className="text-7xl font-bold text-white">
                  404
                </h1>

                <p className="mt-4 text-white/40">
                  Page not found
                </p>

              </div>
            </div>
          }
        />

      </Routes>

    </div>
  );
}

export default App;