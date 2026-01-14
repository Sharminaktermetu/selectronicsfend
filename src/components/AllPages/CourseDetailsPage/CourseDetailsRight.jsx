'use client'

import { MdOutlineDoubleArrow } from 'react-icons/md';

import { Button } from '@/components/UI/button';
import Image from 'next/image';
import Link from 'next/link';


const CourseDetailsRight = ({ data, trailClass, HandleEnrollNow }) => {


  return (
    <div className="w-full space-y-4 sticky top-30">
      <div className=" border-2 border-green-400 rounded-md shadow p-4 bg-white">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-green-600">৳{data?.banSalePrice || data?.price}</div>
          <div className="text-lg line-through text-gray-500">৳{data?.banPrice || data?.salePrice}</div>
          {data?.singleHighlighter && (
            <div className="flex items-center text-red-600 bg-red-100 px-3 py-1 rounded text-sm font-bold">
              <Image src='https://qawamiuniversity.nyc3.digitaloceanspaces.com/courseIcons/clock%20(2).svg' alt="clock" className="w-4 h-4 mr-2" width={16} height={16} />
              {data?.singleHighlighter}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 mt-4">
         
           
             <Button
            onClick={HandleEnrollNow}
            className='banner-button-1'
          >
             ক্যাশ অন ডেলিভারিতে অর্ডার করুন
             
          </Button>
            
        

          <Button
            onClick={HandleEnrollNow}
            className="banner-button-2"
          >
            কার্টে যোগ করুন <MdOutlineDoubleArrow className="text-xl" />
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex justify-between text-gray-700">
            <span className='font-bold'>মোট বিক্রি</span>
            <span className="bg-gray-100 px-3 py-1 rounded">{data?.coursedetails?.totalLiveClass || 0}</span>
          </div>
          
          
          <div className="flex justify-between text-gray-700">
            <span className='font-bold'>স্টকে আছে</span>
            <span className="bg-gray-100 px-3 py-1 rounded">{data?.coursedetails?.courseFee || 0}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span className='font-bold'>সার্টিফিকেট </span>
            <span className="bg-gray-100 px-3 py-1 rounded">{data?.certificate ? 'হ্যা' : 'না'}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span className='font-bold'>পন্যের বিবরণ </span>
            <span className="bg-gray-100 px-3 py-1 rounded">{data?.coursedetails?.courseDescription || 'না'}</span>
          </div>
         
        </div>
        <div className="bg-white shadow rounded p-4 text-center mt-4">
        <div className="flex items-center justify-center gap-2 text-orange-500 text-lg font-bold">
          <Image
            src="https://qawamiuniversity.nyc3.digitaloceanspaces.com/courseIcons/contacting%20(1).svg"
            alt="call"
            className="w-5 h-5"
            width={20}
            height={20}
          />
          
          <span>কল করুন</span>
          <a href="tel:+8801947200111" className="underline">+8801947200111</a>
        </div>
        <div className="text-sm text-gray-500 mt-1 font-bold">(সকাল ৯টা থেকে রাত ১০টা)</div>
      </div>

      </div>


      
    </div>
  );
};

export default CourseDetailsRight;