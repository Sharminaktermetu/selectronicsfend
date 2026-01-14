'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/UI/tabs';

const Abouttopbar = () => {
  return (
    <div className="w-full mt-8 mb-28">
      <Tabs defaultValue="solution">
        {/* Tabs Header */}
        <TabsList className="flex gap-2 bg-gray-100 p-4 rounded-md overflow-x-auto h-16">
          <TabsTrigger
            value="solution"
            className="text-black whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-3 rounded-md data-[state=active]:font-semibold"
          >
            সমাধান ও সেবা
          </TabsTrigger>
          <TabsTrigger
            value="products"
            className="text-black whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-3 rounded-md"
          >
            যন্ত্রপাতি ও মান
          </TabsTrigger>
          <TabsTrigger
            value="achievements"
            className="text-black whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-white px-4 py-3 rounded-md"
          >
            আমাদের অর্জন
          </TabsTrigger>
        </TabsList>

        {/* Tabs Content */}
        <TabsContent value="solution" className="mt-4 bg-white p-4 rounded-md shadow-md">
          <ul className="list-disc pl-5 space-y-2 text-gray-700 text-[16px] leading-[29px] font-medium">
            <li>খামারের দৈনন্দিন সমস্যা আমরা আগে বুঝি, তারপর সমাধান দিই।</li>
            <li>বিদ্যুৎ ও আধুনিক যন্ত্রপাতির মাধ্যমে উৎপাদন বাড়ানো এবং খরচ কমানো সম্ভব করি।</li>
            <li>নতুন ও পুরনো খামারের জন্য আলাদা সমাধান এবং টেইলারড সেবা।</li>
            <li>শুধু যন্ত্র বিক্রি নয়, ব্যবহারের নির্দেশনা ও রক্ষণাবেক্ষণেও সহায়তা।</li>
            <li>যেকোনো সমস্যা দ্রুত সমাধানের জন্য আমাদের টিম সর্বদা পাশে।</li>
          </ul>
        </TabsContent>

        <TabsContent value="products" className="mt-4 bg-white p-4 rounded-md shadow-md">
          <ul className="list-disc pl-5 space-y-2 text-gray-700 text-[16px] leading-[29px] font-medium">
            <li>প্রতিটি যন্ত্রপাতি পরীক্ষা ও যাচাই করার পর সরবরাহ করা হয়।</li>
            <li>খামারের জন্য আধুনিক, শক্তিশালী এবং বিদ্যুৎ সাশ্রয়ী যন্ত্রপাতি সরবরাহ।</li>
            <li>পণ্যের মান ও স্থায়িত্বে আমরা আপস করি না।</li>
            <li>প্রয়োজন অনুযায়ী সঠিক যন্ত্র নির্বাচন করতে সাহায্য।</li>
            <li>পাইকারি ও খুচরা—দুইভাবেই সাশ্রয়ী দামে পাওয়া যায়।</li>
          </ul>
        </TabsContent>

        <TabsContent value="achievements" className="mt-4 bg-white p-4 rounded-md shadow-md">
          <ul className="list-disc pl-5 space-y-2 text-gray-700 text-[16px] leading-[29px] font-medium">
            <li>বহু খামারের উৎপাদন বৃদ্ধি এবং খরচ কমাতে আমরা সফল হয়েছি।</li>
            <li>শতাধিক খামার উদ্যোক্তা আমাদের সেবায় সন্তুষ্ট, আলহামদুলিল্লাহ।</li>
            <li>দীর্ঘদিন ধরে বিশ্বস্ত খামার ইলেকট্রনিক্স সল্যুশন প্রদান করছি।</li>
            <li>আমাদের সাথে যুক্ত খামারগুলো এখন আরও লাভজনক ও আধুনিক।</li>
            <li>আমরা শুরু করেছি—লক্ষ্যে পৌঁছাবো ইনশাআল্লাহ।</li>
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Abouttopbar;
