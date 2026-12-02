// Backend URL. Local mein khaali rehne do (Vite proxy use hota hai).
// Deploy ke baad client/.env.production mein VITE_API_URL=https://your-backend.com likho.
export const API = import.meta.env.VITE_API_URL || "";

// Apne links bharo. Khaali rahe to site par nahi dikhenge.
export const links = {
  email: "",
  github: "",
  linkedin: "",
  resume: "",
};