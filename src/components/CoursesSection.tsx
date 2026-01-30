import { motion } from "framer-motion";
import CourseCard from "./CourseCard";
import { courses } from "@/data/courses";

const CoursesSection = () => {
  return (
    <section id="courses" className="relative py-20 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Our Programs
          </span>
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-5xl">
            Courses Designed for{" "}
            <span className="gradient-text">Success</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Industry-relevant curriculum taught by experienced professionals. 
            Choose your path and start your transformation today.
          </p>
        </motion.div>

        {/* Course Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course, index) => {
            const IconComponent = course.icon;
            return (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.title}
                duration={course.duration}
                description={course.description}
                icon={<IconComponent className="h-6 w-6" />}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
