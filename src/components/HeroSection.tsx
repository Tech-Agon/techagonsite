import { motion } from "framer-motion";
import { Play, ArrowRight, Users, BookOpen } from "lucide-react";
import { Button } from "./ui/button";
import EnrollmentDialog from "./EnrollmentDialog";
import ImageShowcase from "./ImageShowcase";

const HeroSection = () => {
  const stats = [
    { icon: <Users className="h-5 w-5" />, value: "5,000+", label: "Students" },
    { icon: <BookOpen className="h-5 w-5" />, value: "10+", label: "Courses" },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden pt-20 md:pt-28">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
      
      {/* Animated background elements */}
      <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute right-1/4 top-1/2 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="container relative z-10 mx-auto px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </span>
              Enrollment for new cohort ongoing
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl"
            >
              Master The Skills{" "}
              <span className="gradient-text">That Matter</span>{" "}
              In Tech
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground lg:mx-0"
            >
              From coding to forex trading, we offer industry-leading courses designed 
              to transform beginners into professionals. Join thousands of successful graduates.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-12 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
            >
              <EnrollmentDialog>
                <Button variant="hero" size="xl">
                  Enroll Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </EnrollmentDialog>
              <Button variant="heroOutline" size="xl">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-8 lg:justify-start"
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-display text-2xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <ImageShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
