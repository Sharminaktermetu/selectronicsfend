"use client";


import {
  BarChart,
  Book,
  Bot,
  Library,
  LogOut,
  SearchCode,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/UI/sidebar";
import { getUserInfo } from "@/services/auth.services";
import { PiStudent } from "react-icons/pi";
import { MdClass, MdLeaderboard, MdPayment } from "react-icons/md";
import { BiCategory, BiComment, BiLogIn } from "react-icons/bi";
import { FaQuestion } from "react-icons/fa";
import {  useMemo, } from "react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/features/slice/authSlice";

import logo from "@/assets/Logo/Home electronic device logo (6).png";
import Image from "next/image";

// adjust path as needed

const baseData = {
  user: {
    name: "Name",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard/admin/adminDashboard",
      icon: SquareTerminal,
      isActive: true,
      roles: ["admin"], // only shown to these roles
    },
    {
      title: "Course",
      url: "/dashboard/admin/course",
      icon: Bot,
      roles: ["admin"],
      items: [
        { title: "Create New", url: "/dashboard/admin/course/add-course" },
        { title: "Draft Course", url: "/dashboard/admin/course/draft-course" },
      ],
    },
  
  

    {
      title: "Student Admition",
      url: "#",
      icon: PiStudent,
      roles: ["admin"],
      items: [
        { title: "Student Create", url: "/dashboard/admin/student-create" },
       
        { title: "Current  Registration", url: "/dashboard/admin/current-student" },
        { title: "Current Student Delete", url: "/dashboard/admin/current-student-delete" },
      ],
    },

    {
      title: "Payment",
      url: "#",
      icon: MdPayment,
      roles: ["admin"],
      items: [
        
        { title: "All Payment ", url: "/dashboard/admin/all-payment" },
      
      ],
    },
  


    {
      title: "All Reviews",
      url: "/dashboard/admin/add-review",
      icon: BiComment,
      roles: ["admin"],
      items: [{ title: "Create Review", url: "/dashboard/admin/add-review/create" }],
    },
    {
      title: "F.A Question",
      url: "/dashboard/admin/faqs",
      icon: FaQuestion,
      roles: ["admin"],
      items: [{ title: "Create FAQ", url: "/dashboard/admin/faqs/create-faq" }],
    },
    {
      title: "Category",
      url: "/dashboard/admin/category",
      icon: BiCategory,
      roles: ["admin"],
     
    },
  
  
    
    {
      title: "My Courses",
      url: "/dashboard/my-courses",
      icon: Bot,
      roles: ["teacher","student"],
    },
    
    {
      title: "Class Room",
      url: "/dashboard/class-room",
      icon: MdClass,
      roles: ["teacher", "student"],
    },
    {
      title: "Annalytics",
      url: "/dashboard/analytics",
      icon: BarChart,
      roles: ["teacher", "student"],
    },
    {
      title: "Payment",
      url: "/dashboard/teacher/payment",
      icon: MdPayment,
      roles: ["teacher"],
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: SearchCode,
      roles: ["teacher", "student"],
    },
    {
      title: "Sent Feedback",
      url: "/dashboard/sent-feedback",
      icon: BiComment,
      roles: ["teacher", "student"],
    },


  ],
};

export   function AppSidebar() {

  const userInfo = getUserInfo();

  const role = userInfo?.role;

  const filteredNav = useMemo(() => {
    return baseData.navMain.filter((item) => item.roles.includes(role));
  }, [role]);
const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    // Implement logout functionality
    dispatch(logout());
     router.push('/');
  };

  return (
  <div className="bg-red-400">
      <Sidebar collapsible="icon">
      <SidebarHeader className="flex ">
        <Link href="/" className="text-2xl font-bold"><Image src={logo} width={80} height={100} alt="logo" /></Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={filteredNav}/>
      </SidebarContent>
      <SidebarFooter>
        <LogOut onClick={handleLogout} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  </div>
  );
}