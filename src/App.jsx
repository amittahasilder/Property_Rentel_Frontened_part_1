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



import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";
import Profile from "./pages/Profile/Profile";

function App() {
  return (
    <div className="min-h-screen bg-[#070506] text-white">
      {/* Navbar */}
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Property Details */}
        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* User Profile */}
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;