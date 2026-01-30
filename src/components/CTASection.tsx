import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import EnrollmentDialog from "./EnrollmentDialog";

const CTASection = () => {
  return (
    <section className="relative py-20 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-8 md:p-16"
        >
          {/* Glow effects */}
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-[100px]" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-5xl">
              Ready to Start Your{" "}
              <span className="gradient-text">Tech Journey?</span>
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join our next cohort and transform your career. Limited seats available for the 2025 intake.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <EnrollmentDialog>
                <Button variant="hero" size="xl">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </EnrollmentDialog>
              <Button variant="heroOutline" size="xl">
                Schedule a Call
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
