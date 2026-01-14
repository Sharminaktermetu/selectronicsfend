import { getCourses } from "../MostPopularCourses/CommonCourse";
import CourseSlider from "../MostPopularCourses/CourseSlider";



const FreeHomeDelivery = async() => {
 const courses = await getCourses();
 console.log(courses)
// filter courses with free home delivery
 const freeDeliveryCourses = courses.filter(course => course.category === "free home delivery");
  return (
    <div className="bg-white py-8 w-full">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6 flex flex-col items-center">
          
          <h2 className="text-[26px] md:text-3xl font-bold lg:font-extrabold base1 my-4">
            ফ্রি হোম<br className='block lg:hidden'/> ডেলিভারি প্রোডাক্টসমূহ 
          </h2>
         
        </div>
  
<div>
         {freeDeliveryCourses && freeDeliveryCourses.length > 0 ? (
          <CourseSlider courses={freeDeliveryCourses} />
        ) : (
          <div className="text-center text-gray-500">কোনো কোর্স পাওয়া যায়নি</div>
        )}
    </div>
      </div>
    </div>
  );
}
export default FreeHomeDelivery;