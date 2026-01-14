import Image from "next/image";
import aboutIcon from "@/assets/images/aboutpagesicon.png";
import aboutImg from "@/assets/Logo/Green and Orange Illustrated Agriculture Presentation.png";
const AboutAndDetails = () => {
  return (
    <div className="about px-4  py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Image Section */}
        <div className="flex justify-center items-center">
          <Image
            src={aboutImg}
            alt="The house from the offer."
            className="min-h-[200px] object-cover rounded-md"
            width={500}
            height={500}
          />
        </div>

        {/* Right Text Section */}
        <div className="flex flex-col justify-center">
        
          <h2 className="font-extrabold text-black tracking-wide mt-2 text-xl sm:text-2xl md:text-3xl py-5 leading-none">
            Sharmin Electronics -এ আপনাকে স্বাগতম।
          </h2>

          <p className="text-gray-600 leading-[29px] font-medium text-base py-3">
           আমরা জানি একজন খামারি বা উদ্যোক্তার পথ সহজ নয়। উৎপাদন বাড়ানো, খরচ কমানো আর সময় বাঁচানো—এই প্রতিটি চ্যালেঞ্জেই আমরা আপনার পাশে থাকতে চাই। এখানে আপনি শুধু যন্ত্রপাতি নয়, পাবেন বাস্তব সমস্যা বোঝার মানসিকতা ও নির্ভরযোগ্য সমাধান।
          </p>

          {/* Icon with Text */}
          <div className="useful abouticon_cont">
            <ul>
              <li className="flex items-start gap-4 py-2">
                <Image
                  src={aboutIcon}
                  alt="Icon"
                  className="max-w-[40px] flex-shrink-0"
                  width={40}
                  height={40} 
                />
                <span className="text-justify text-gray-700 text-base">
                আমাদের লক্ষ্য আধুনিক ও কার্যকর ইলেকট্রিক যন্ত্রপাতির মাধ্যমে আপনার খামারকে আরও লাভজনক ও টেকসই করা। আমরা বিশ্বাস করি, সঠিক যন্ত্র আর সঠিক দিকনির্দেশনা পেলে খামারের কাজ কঠিন থাকে না—সহজ হয়ে যায়।
                </span>
              </li>
            </ul>
          </div>

          <p className="text-gray-600 leading-[29px] font-medium text-base py-3">
            আপনার পরিশ্রমই আপনার শক্তি, আর প্রযুক্তি হতে পারে সেই পরিশ্রমের সহায়ক।
আপনি চেষ্টা করুন—সঠিক সিদ্ধান্তে সফলতা আসবেই, ইনশাআল্লাহ।
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutAndDetails;
    