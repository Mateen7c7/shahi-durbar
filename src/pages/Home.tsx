import ItemCard from "../components/ItemCard";

const Home = () => {
  return (
    <div className="bg-background w-full h-screen">
      {/* First Half Part */}
      <div className="w-full relative  border-[0.01px] border-background">
        <div className=" w-[80%] mx-auto pt-5">
          <img src="/images/logo-nobg.png" alt="logo" />
        </div>
        <div className="text-center font-family-playfair my-4 flex flex-col gap-3">
          <p className="font-normal text-2xl ">Welcome to Shahi Durbar</p>
          <h1 className="text-primary text-4xl font-semibold ">
            Treat Yourself <br /> Like Royalty
          </h1>
          <p className="text-md font-normal ">
            Indulge in our rich and creamy Kulfis, <br /> delicious faloodas,
            and premium ice creams.
          </p>
        </div>
        <div className="text-center mb-13">
          <button className="bg-secondary text-white rounded-full px-10 py-2 font-normal text-xl font-family-poppins">
            View Menu
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full ">
          <img
            className="w-full"
            src="/images/home_mobile_graphic.png"
            alt="logo"
          />
        </div>
      </div>
      {/* Second Half Part */}
      <div>
        {/* Our Specilaties Heading */}
        <div className="my-2">
          <div className="w-[110px] mx-auto ">
            <img src="/images/curl_icon_nobg.png" />
          </div>
          <p className="font-family-playfair text-primary text-center text-3xl font-semibold">
            Our Specialties
          </p>
          <div className="w-[110px] mx-auto ">
            <img src="/images/line_icon.png" />
          </div>
        </div>
        {/* Item Cards */}
        <div className="borderr w-full flex overflow-scroll ">
          <ItemCard/>
          <ItemCard/>
          <ItemCard/>
          <ItemCard/>
        </div>
      </div>
    </div>
  );
};

export default Home;

// const Home = () => {
//   return (
//     <div className="w-full h-screen ">
//       <div className="w-full h-[60%]  relative bg-background">
//         <div className=" w-[80%] mx-auto pt-5">
//           <img src="/images/logo-nobg.png" alt="logo" />
//         </div>
//         <div className="text-center font-family-playfair my-5 flex flex-col gap-3">
//           <p className="font-normal text-2xl ">Welcome to Shahi Durbar</p>
//           <h1 className="text-primary text-4xl font-semibold ">
//             Treat Yourself <br /> Like Royalty
//           </h1>
//           <p className="text-md font-normal">
//             Indulge in our rich and creamy Kulfis, <br /> delicious faloodas,
//             and premium ice creams.
//           </p>
//         </div>
//         <div className="text-center">
//           <button className="bg-[#2a77c9] text-white rounded-full px-10 py-2 font-normal text-xl">View Menu</button>
//         </div>
//         <div className="absolute bottom-0 left-0">
//           <img src="/images/home_mobile_graphic.png" alt="logo" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
