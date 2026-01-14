
import BestReviews from "@/components/AllPages/Homepage/BestReviews/BestReviews";
import FAQ from "@/components/AllPages/Homepage/Faq/Faq";
import HeroSection from "@/components/AllPages/Homepage/HeroSection/HeroSection";
import MostPopularCourses from "@/components/AllPages/Homepage/MostPopularCourses/MostPopularCourses";
import FreeHomeDelivery from "@/components/AllPages/Homepage/FreeHomeDelivery/FreeHomeDelivery";
import OurAchivements from "@/components/AllPages/Homepage/OurAchivements/OurAchivements";
import RecentAdmitStudent from "@/components/AllPages/Homepage/RecentAdmitStudent/RecentAdmitStudent";


const HomePage = () => {
  return (
    <>
      <HeroSection />
    
      <MostPopularCourses /> 
     <FreeHomeDelivery/>
      <RecentAdmitStudent />
      <OurAchivements />
       <BestReviews />
    
      <FAQ />
    
    </>
  );
};

export default HomePage;
