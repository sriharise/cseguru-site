// src/app/page.tsx
import React from 'react';
import WelcomeSection from '@/components/WelcomeSection';
import CoreCourseTracks from '@/components/CoreCourseTracks';
import CourseCards from '@/components/CourseCards';
import ExamRevision from '@/components/ExamRevision';
import Testimonials from '@/components/Testimonials';
import HomeFaq from '@/components/HomeFaq';
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Computer Science Tutorials, DSA & GATE CS",
  description:
    "Learn data structures and algorithms, operating systems, compiler design, and C programming with clear video lessons for students and GATE CS aspirants.",
  path: "/",
});

const HomePage: React.FC = () => {
  return (
    <div className="pb-10">
      <WelcomeSection />
      <CoreCourseTracks />
      <CourseCards />
      <ExamRevision />
      <HomeFaq />
      <Testimonials />
    </div>
  );
};

export default HomePage;
