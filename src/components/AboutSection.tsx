import { motion } from "framer-motion";
import { Target, Users, Award, Lightbulb } from "lucide-react";
import studentsCollaboration from "@/assets/students-collaboration.jpg";
import classroomLecture from "@/assets/classroom-lecture.jpg";

const AboutSection = () => {
  const values = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Our Mission",
      description:
        "To bridge the digital skills gap by providing accessible, high-quality tech education that empowers individuals to thrive in the modern economy.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Our Community",
      description:
        "We've trained over 500+ students who are now working in top tech companies, freelancing globally, or building their own startups.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Our Standards",
      description:
        "Industry-relevant curriculum designed by experienced professionals, ensuring our graduates are job-ready from day one.",
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Our Approach",
      description:
        "Hands-on, project-based learning that emphasizes real-world applications and problem-solving skills.",
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-card py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Hero Images Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 grid gap-6 md:grid-cols-2"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={studentsCollaboration}
              alt="Students collaborating on projects"
              className="h-[300px] w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={classroomLecture}
              alt="Classroom lecture in progress"
              className="h-[300px] w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            About Us
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Shaping the Future of Tech Education
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tech-Agon is a leading technology training institute dedicated to transforming lives 
            through practical, industry-focused education. Founded with a vision to democratize 
            tech education, we've become a trusted partner for individuals seeking to launch or 
            advance their careers in technology.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {value.icon}
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-foreground">
                {value.title}
              </h3>
              <p className="text-muted-foreground">{value.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-8 text-center md:p-12"
        >
          <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Why Choose Tech-Agon?
          </h3>
          <div className="mt-8 grid gap-6 text-left md:grid-cols-3">
            <div className="rounded-xl bg-background/50 p-4">
              <p className="font-semibold text-foreground">Flexible Learning</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose between online and onsite classes that fit your schedule
              </p>
            </div>
            <div className="rounded-xl bg-background/50 p-4">
              <p className="font-semibold text-foreground">Expert Instructors</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Learn from industry professionals with real-world experience
              </p>
            </div>
            <div className="rounded-xl bg-background/50 p-4">
              <p className="font-semibold text-foreground">Career Support</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Get guidance on job applications, portfolios, and interviews
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
