import Sidebar from "@/components/sidebar/sidebar";
import MobileNav from "@/components/sidebar/mobile-nav";

import HeroCard from "@/components/cards/hero-card";
import ActivityCard from "@/components/cards/activity-card";
import CourseCard from "@/components/cards/course-card";

import StaggerWrapper from "@/components/ui/stagger-wrapper";

import { supabase } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    console.log(error);

    return (
      <main
        className="
        min-h-screen
        flex
        items-center
        justify-center
        text-red-400
        text-xl
      "
      >
        Failed to load courses
      </main>
    );
  }

  return (
    <main className="flex min-h-screen bg-[#050816] text-white">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <section className="flex-1 p-6 md:p-8 pb-28 md:pb-8">
        <StaggerWrapper>
          {/* Hero Card */}
          <HeroCard />

          {/* Activity Card */}
          <ActivityCard />

          {/* Dynamic Course Cards */}
          {courses?.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              icon_name={course.icon_name}
            />
          ))}
        </StaggerWrapper>
      </section>

      {/* Mobile Navigation */}
      <MobileNav />
    </main>
  );
}