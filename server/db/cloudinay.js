import { v2 as cloudinary } from "cloudinary";

export const connectCloudinary = async () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY,
  });
  // Log configured values (avoid printing secrets in shared logs)
  console.log(
    `Cloudinary configured: ${process.env.CLOUDINARY_NAME} / ${process.env.CLOUDINARY_API_KEY}`
  );
};
