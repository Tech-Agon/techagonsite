import { motion } from "framer-motion";
import heroStudents from "@/assets/hero-students.jpg";
import studentsCollaboration from "@/assets/students-collaboration.jpg";
import codingCloseup from "@/assets/coding-closeup.jpg";
import classroomLecture from "@/assets/classroom-lecture.jpg";
import graduateSuccess from "@/assets/graduate-success.jpg";
import { useEffect, useState } from "react";

const images = [
  { src: heroStudents, alt: "Students learning in a modern tech classroom" },
  { src: studentsCollaboration, alt: "Students collaborating on a project" },
  { src: codingCloseup, alt: "Close-up of coding on laptop" },
  { src: classroomLecture, alt: "Instructor teaching in classroom" },
];

const ImageShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-2xl md:h-[500px]">
      {images.map((image, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 100 }}
          animate={{
            opacity: currentIndex === index ? 1 : 0,
            x: currentIndex === index ? 0 : -100,
            scale: currentIndex === index ? 1 : 0.95,
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </motion.div>
      ))}
      
      {/* Navigation dots */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-6 bg-primary"
                : "bg-foreground/30 hover:bg-foreground/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export const GraduateImage = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="relative overflow-hidden rounded-2xl"
  >
    <img
      src={graduateSuccess}
      alt="Successful graduate holding certificate"
      className="h-auto w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
  </motion.div>
);

export default ImageShowcase;
