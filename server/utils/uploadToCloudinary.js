import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();


cloudinary.config({
    cloud_name: 'djgwwf2zy',
    api_key: '995986278314727',
    api_secret: 'pJeFbgdqr56lciQfn7nB1ySlfuQ'
});

const uploadToCloudinary = async (filePath) => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: "events",
        });
        return result;
    } catch (error) {
        console.error("Cloudinary upload error:", error);
        return null;
    }
};

export default uploadToCloudinary;