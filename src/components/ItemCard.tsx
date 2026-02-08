import { AdvancedImage } from "@cloudinary/react";
import { cld } from "../lib/cloudinary";
import { format, quality } from "@cloudinary/url-gen/actions/delivery";
import { auto } from "@cloudinary/url-gen/qualifiers/quality";

const ItemCard = () => {
  const myImage = cld
    .image("falooda_fit_ffktul")
    .delivery(quality(auto()))
    .delivery(format(auto()));

  // fef8fb
  return (
    <div className="border border-[#e3b884]  rounded-3xl bg-linear-to-b from-background2 to-[#f9eeee] m-3 w-[90vw] p-[4px]  shrink-0 pb-6 ">
      <div className="border border-[#e3b884] w-full h-full flex flex-col gap-1  rounded-3xl shadow-[0_8px_12px_0px_rgba(0,0,0,0.15)]  border-b-6 border-b-[#c4a591] relative mb-3">
        {/* Image div */}
        <div className=" aspect-square  rounded-3xl m-3">
          <AdvancedImage
            cldImg={myImage}
            className="w-full h-full object-cover overflow-hidden rounded-3xl"
          />
        </div>
        {/* Name */}
        <p className="font-family-playfair text-center text-primary text-4xl font-semibold sssssssssssss">
          Falooda
        </p>
        {/* Starts */}
        <div className="flex gap-2 justify-center">
          <div className="w-6 aspect-square">
            <img src="/images/gold-star-golden-star.png" />
          </div>
          <div className="w-6 aspect-square">
            <img src="/images/gold-star-golden-star.png" />
          </div>
          <div className="w-6 aspect-square">
            <img src="/images/gold-star-golden-star.png" />
          </div>
          <div className="w-6 aspect-square">
            <img src="/images/gold-star-golden-star.png" />
          </div>
          <div className="w-6 aspect-square">
            <img src="/images/gold-star-golden-star.png" />
          </div>
        </div>
        {/* Price */}
        <p className="text-center text-primary font-family-playfair text-4xl font-semibold ">
         199 ₹
        </p>
        <p className="w-[60%] mx-auto my-2 border-b-[0.01px] border-[#e3b884]"></p>
        {/* Description */}
        <p className="font-family-playfair text-center text-lg font-semibold px-2">
          Rich, Creamy Falooda in assorted flavours.
        </p>
        {/* Order Button */}
        <div className="text-center">
          <button className="bg-secondary border-l-2 border-l-white box-border text-white rounded-full px-10 py-2 font-normal text-xl font-family-poppins">
            Order Now
          </button>
        </div>
        {/* Line Star Line icon */}
        <div className="my-2"> 
          <img className="w-[90%] mx-auto" src="/images/line_star_line.png"/>
        </div>
        {/* Flower Card */}
        <div className="absolute bottom-6 right-0"> 
          <img className="w-[100px] mx-auto" src="/images/card_flower.png"/>
        </div>
        {/* Flower Card 2 */}
        <div className="absolute bottom-9 -left-2 rotate-90"> 
          <img className="w-[90px] mx-auto" src="/images/card_flower.png"/>
        </div>
        {/* Popular image */}
        <div className="absolute top-12 -left-2 "> 
          <img className="w-[100px] mx-auto" src="/images/popular.png"/>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
