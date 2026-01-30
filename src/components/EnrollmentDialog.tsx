import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useToast } from "@/hooks/use-toast";

// EmailJS Configuration - You need to set these up at https://www.emailjs.com/
const EMAILJS_SERVICE_ID = "service_techagon";
const EMAILJS_TEMPLATE_ID = "template_enrollment";
const EMAILJS_PUBLIC_KEY = "PikeoDAhHasJNf8sq";

interface EnrollmentDialogProps {
  children: React.ReactNode;
}

const courses = [
  "Frontend Engineering",
  "Backend Engineering",
  "Full Stack Engineering",
  "Web Designing",
  "Coding",
  "Forex Trading Academy",
  "Mobile Phone Repairs Training",
  "Data Science",
  "Data Analysis",
  "Data Engineering",
];

const qualifications = [
  "School Certificate (SSCE/WAEC/NECO)",
  "ND (National Diploma)",
  "HND (Higher National Diploma)",
  "BSc (Bachelor's Degree)",
  "MSc (Master's Degree)",
  "PhD (Doctorate)",
  "Others",
];

const EnrollmentDialog = ({ children }: EnrollmentDialogProps) => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    address: "",
    email: "",
    phone: "",
    course: "",
    learningMode: "",
    qualification: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    if (!formData.fullName || !formData.age || !formData.address || 
        !formData.email || !formData.phone || !formData.course || 
        !formData.learningMode || !formData.qualification) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: "techagondevs@gmail.com",
          from_name: formData.fullName,
          from_email: formData.email,
          phone: formData.phone,
          age: formData.age,
          address: formData.address,
          course: formData.course,
          learning_mode: formData.learningMode,
          qualification: formData.qualification,
          message: `
New Enrollment Application

Full Name: ${formData.fullName}
Age: ${formData.age}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}
Course: ${formData.course}
Learning Mode: ${formData.learningMode}
Qualification: ${formData.qualification}
          `.trim(),
        },
        EMAILJS_PUBLIC_KEY
      );

      toast({
        title: "Application Submitted!",
        description: "Thank you for your application. We will contact you shortly.",
      });

      setFormData({
        fullName: "",
        age: "",
        address: "",
        email: "",
        phone: "",
        course: "",
        learningMode: "",
        qualification: "",
      });
      setOpen(false);
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Enroll Now</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                placeholder="Your age"
                min="16"
                max="100"
                value={formData.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+234..."
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">House Address *</Label>
            <Input
              id="address"
              placeholder="Enter your full address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="course">Select Course *</Label>
            <Select
              value={formData.course}
              onValueChange={(value) => handleInputChange("course", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a course" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                {courses.map((course) => (
                  <SelectItem key={course} value={course}>
                    {course}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="learningMode">Learning Mode *</Label>
            <Select
              value={formData.learningMode}
              onValueChange={(value) => handleInputChange("learningMode", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Online or Onsite?" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="onsite">Onsite</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="qualification">Highest Qualification *</Label>
            <Select
              value={formData.qualification}
              onValueChange={(value) => handleInputChange("qualification", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select qualification" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                {qualifications.map((qual) => (
                  <SelectItem key={qual} value={qual}>
                    {qual}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentDialog;
