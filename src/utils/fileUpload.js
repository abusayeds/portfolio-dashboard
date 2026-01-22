import { useState } from "react";
import { BASE_URL } from "../../baseUrl";

const useFileUpload = () => {
    const [fileUrl, setFileUrl] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [uploading, setUploading] = useState(false);

    const uploadFile = async (file) => {
        if (!file) return null;

        // preview
        setPreviewImage(URL.createObjectURL(file));

        const formData = new FormData();
        formData.append("file", file);

        setUploading(true);

        try {
            const res = await fetch(`${BASE_URL}/api/v1/file-upload`, {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (data?.success && data?.data?.path) {
                setFileUrl(data.data.path);
                return data.data.path;
            } else {
                throw new Error("File upload failed");
            }
        } catch (error) {
            console.error("Upload error:", error);
        } finally {
            setUploading(false);
        }
    };

    return {
        uploadFile,
        fileUrl,
        previewImage,
        setPreviewImage,
        uploading,
    };
};

export default useFileUpload;
