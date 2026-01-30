import { motion } from "framer-motion";
import { GraduationCap, Clock, Users, Award, Headphones } from "lucide-react";
import codingCloseup from "@/assets/coding-closeup.jpg";

const FeaturesSection = () => {
  const features = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of real-world experience.",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Flexible Schedule",
      description: "Weekend, evening, and online classes available to fit your busy lifestyle.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Small Class Sizes",
      description: "Maximum 15 students per class for personalized attention and support.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Certificate Upon Completion",
      description: "Receive industry-recognized certificates upon successful completion.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "24/7 Support",
      description: "Access to mentors and learning resources anytime, anywhere.",
    },
  ];

  return (
    <section id="features" className="relative py-20 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            Why Choose Us
          </span>
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-5xl">
            The TechSchool{" "}
            <span className="gradient-text">Advantage</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            We don't just teach skills—we build careers. Here's what sets us apart from other training providers.
          </p>
        </motion.div>

        {/* Two column layout with image */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img
              src={codingCloseup}
              alt="Coding on laptop"
              className="h-[400px] w-full object-cover transition-transform duration-500 hover:scale-105 lg:h-[500px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
          </motion.div>

          {/* Features Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group flex gap-4"
              >
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
