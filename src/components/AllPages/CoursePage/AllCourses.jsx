'use client'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CourseCard from '@/components/Shared/CourseCard/CourseCard';
import { Button } from '@/components/UI/button';
import Link from 'next/link';
import { BiSearch } from 'react-icons/bi';





export default function AllCourses() {
  const [search, setSearch] = useState('');
  const [activeChip, setActiveChip] = useState('');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all courses from API
  useEffect(() => {
    setLoading(true);
    axios
      .get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/course`)
      .then((res) => {
       
        setCourses(res?.data.data);
        
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);



  return (
    <>
   
      <section className="px-4 py-8 max-w-6xl mx-auto">
        {/* Featured Courses */}
      

        {/* Search + Filter */}
        <h2 className="text-3xl font-semibold text-center mb-2">Join Thousands of Enterpreneurs</h2>
        <p className="text-center text-gray-600 mb-4">Browse by topic or search</p>

        

        {/* Search Bar */}
        {/* <div className="mb-6">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div> */}
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-md shadow max-w-4xl mx-auto mb-6">
                  <BiSearch className="text-xl text-gray-500" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="প্রোডাক্ট সমূহ..."
                    className="w-full h-[45px] outline-none text-sm"
                  />
                </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <h2 key={idx} className="animate-pulse bg-gray-100 rounded-xl h-48 w-full mb-4"></h2>
              ))
            : courses.length > 0
            ? courses.map((course, _id) => (
                <Link key={_id} href={`/courses/${course.engTitle}`}>
                  <CourseCard course={course} loading={false} />
                </Link>
              ))
            : (
              <p className="text-center text-gray-500 col-span-full">
              <>
                {[...Array(6)].map((_, idx) => (
                  <div
                    key={idx}
                    className="animate-pulse bg-gray-100 rounded-xl h-48 w-full mb-4"
                  />
                ))}
              </>
              </p>
            )}
        </div>
      </section>
      
    </>
  );
}
