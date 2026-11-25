import abatrainingImage from "../assets/img/abatrainingindonesia.webp";
import foodWebsite from "../assets/img/food-website.webp";

export const projects = [
  {
    id: "1",
    image: abatrainingImage,
    imageSize: [1229, 721],
    // Backdrop behind the screenshot, taken from the site's own palette
    backdrop: "#cfe6fb",
    title: "ABATI E-Learning Platform",
    description:
      "ABATI (ABA Training Indonesia) is a comprehensive digital learning platform tailored for therapists working with children with special needs. Built with a focus on accessibility and intuitive user experience.",
    tech: ["Tailwind CSS", "JavaScript"],
    role: "Front-end Developer",
    live: "https://abatrainingindonesia.com/",
    github: "https://github.com/roammm/elearning.git",
  },
  {
    id: "2",
    image: foodWebsite,
    imageSize: [1488, 949],
    backdrop: "#ffd32f",
    title: "Warung Para Kabita",
    description:
      "A functional restaurant website developed as a practical assignment for the Web Development course, featuring a clean menu display and responsive layout.",
    tech: ["CSS", "PHP"],
    role: "Front-end Developer",
    github: "https://github.com/widhyasee/food-website.git",
  },
];
