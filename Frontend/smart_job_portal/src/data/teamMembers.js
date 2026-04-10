import { API_PATHS } from "../utils/apiPath";

const uploadedImage = (filename) =>
  `${API_PATHS.BASE_URL}/uploads/${encodeURIComponent(filename)}`;

export const teamMembers = [
  {
    id: 1,
    name: "Jannatul Baki",
    role: "Frontend Developer",
    bio: "Creates clean, responsive interfaces and smooth user journeys.",
    image: uploadedImage("Neetu.jpg"),
    email: "neetu@jobportal.com",
  },
  {
    id: 2,
    name: "Md. Hasibul Hossain",
    role: "Lead Developer",
    bio: "Leads architecture and turns ideas into reliable platform features.",
    image: uploadedImage("1775632960611-546360755.jpg"),
    email: "hasibul@jobportal.com",
  },
  {
    id: 3,
    name: "Md. Sajid Ahmed",
    role: "Backend Developer",
    bio: "Builds stable backend services for jobs, applications, and analytics.",
    image: uploadedImage("sajid (2).jpg"),
    imagePosition: "object-[center_42%]",
    email: "sajid@jobportal.com",
  },
  {
    id: 5,
    name: "Tandra Das",
    role: "Frontend Developer",
    bio: "Builds polished frontend experiences with clear layouts and smooth interactions.",
    image: uploadedImage("Tandra.png"),
    email: "tandra@jobportal.com",
  },
];
