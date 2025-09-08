import ImageKit from "imagekit";
import dotenv from "dotenv";

dotenv.config();

var imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

export const uploadFile = async (fileBuffer, fileName) => {
  try {
    const result = await imagekit.upload({
      file: fileBuffer.toString("base64"), // 👈 buffer ko base64 me convert
      fileName: fileName,
    });
    return result;
  } catch (error) {
    console.error("Error while uploading file:", error);
    throw error;
  }
};
