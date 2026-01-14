
import engImg from "@/assets/Logo/Bannar/Bannar.jpg";
import Image from "next/image";
import { Button } from "@/components/UI/button";

import { BsWhatsapp } from "react-icons/bs";
import { PhoneCall } from "lucide-react";


const HeroSection = () => {
  return (
    <>
      <div className="mb-6">
        <div className="max-w-7xl mx-auto bg-[#faf9f7] p-12 rounded-lg">
          {/* for mobile devide image on the top and text on ther bottom */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 items-center">
            {/* For mobile, show image first */}
            <div className="block md:hidden mb-6">
              <Image
              width={100}
              height={100}
                src={engImg}
                alt="Banner"
                className="w-full h-auto max-h-[450px] object-contain pt-4"
              />
            </div>
            {/* For desktop, show text first */}
            <div className="md:order-1 text-center lg:text-start">
              <p className="text-primary lg:text-xl font-bold  mb-2 text-[16px]">
               খামারের উন্নতিতে আধুনিক যন্ত্রপাতি
               </p>
              <h2 className="base1 lg:text-[36px] text-[24px] font-bold lg:font-extrabold leading-tight">
                 আমরাই দিচ্ছি সেরার
                <br />
                গ্যারান্টি !!
              </h2>
              <p className="base2 font-semibold lg:text-[20px] mb-8 text-[16px]">
                আধুনিক পণ্যের নির্ভরযোগ্য ঠিকানা—
                <br />
                লাভবান হোন আমাদের সাথে।
              </p>
              <div className="flex gap-4 sm:flex-wrap mx-auto justify-center lg:justify-start">
               
                  <Button className="banner-button-1 font-bold">
                    
                    <BsWhatsapp className="text-xl" />
                    01338-251232
                  </Button>
              
                
                  <Button className="banner-button-2">
                   

                    <PhoneCall className="text-xl" />
                    01832840145
                  </Button>
               
              </div>
            </div>
            {/* For desktop, show image second */}
            <div className="hidden md:block md:order-2">
              <Image
              width={500}
              height={100}
                src={engImg}
                alt="Banner"
                className="w-full h-auto max-h-[450px] object-contain pt-4"
              />
            </div>
          </div>
          </div>
         
        </div>
   
    </>
  );
};

export default HeroSection;
