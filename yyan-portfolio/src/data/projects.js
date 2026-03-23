import galleryImg from "../assets/project-gallery.png";
import dashboardImg from "../assets/project-dashboard.png";


const projects = [
  {
    id: "gingy-yarn",
    title: "Gingy yarn",
    description: "gingy",
    image: galleryImg,
    devLogs: [
      "Started concept inspired by game UI",
      "Built hover animations",
      "Improved responsiveness"
    ],
  },
  {
    id: "meow",
    title: "Meow",
    description: "meow",
    image: dashboardImg,
    devLogs: ["Created dashboard layout", "Connected data"],
  },
];

export default projects;