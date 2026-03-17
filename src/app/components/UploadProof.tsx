import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import {
  Camera,
  Upload,
  X,
  CheckCircle,
  ArrowLeft,
  Image as ImageIcon,
  Video,
} from "lucide-react";

export function UploadProof() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [fileType, setFileType] = useState<"image" | "video" | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedFile(url);
      setFileType(file.type.startsWith("image") ? "image" : "video");
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      navigate("/challenges");
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-xl">
            <CheckCircle className="w-14 h-14 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Challenge Completed! 🎉
          </h2>
          <p className="text-gray-600 mb-4">
            You've earned 50 points!
          </p>
          <div className="inline-block">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              className="h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-md mx-auto px-5 py-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/challenges")}
            className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Upload Proof</h1>
            <p className="text-sm text-gray-600">Challenge #{challengeId}</p>
          </div>
        </div>

        {/* Challenge Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-5 mb-6 shadow-lg"
        >
          <h2 className="text-white font-semibold text-lg mb-1">
            Use Reusable Bottle
          </h2>
          <p className="text-emerald-100 text-sm mb-3">
            Upload a photo or video showing your reusable bottle in use
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs px-3 py-1 bg-white/20 text-white rounded-full font-medium">
              +50 points
            </span>
          </div>
        </motion.div>

        {/* Upload Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {!uploadedFile ? (
            <div className="bg-white rounded-3xl p-8 shadow-lg mb-6">
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center">
                  <Upload className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">
                  Upload your proof
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  Take a photo or upload from gallery
                </p>

                <div className="space-y-3">
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 px-6 rounded-xl font-semibold cursor-pointer hover:shadow-lg transition-shadow flex items-center justify-center gap-2">
                      <Camera className="w-5 h-5" />
                      Take Photo
                    </div>
                  </label>

                  <label className="block">
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <div className="bg-white border-2 border-emerald-500 text-emerald-600 py-3 px-6 rounded-xl font-semibold cursor-pointer hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2">
                      <Upload className="w-5 h-5" />
                      Choose from Gallery
                    </div>
                  </label>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-5 shadow-lg mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800">Preview</h3>
                <button
                  onClick={() => {
                    setUploadedFile(null);
                    setFileType(null);
                  }}
                  className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center"
                >
                  <X className="w-5 h-5 text-red-600" />
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden mb-4">
                {fileType === "image" ? (
                  <img
                    src={uploadedFile}
                    alt="Uploaded proof"
                    className="w-full h-64 object-cover"
                  />
                ) : (
                  <video
                    src={uploadedFile}
                    controls
                    className="w-full h-64 object-cover"
                  />
                )}
              </div>

              <div className="flex items-center gap-2 mb-4 p-3 bg-emerald-50 rounded-xl">
                {fileType === "image" ? (
                  <ImageIcon className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Video className="w-5 h-5 text-emerald-600" />
                )}
                <p className="text-sm text-emerald-700 font-medium">
                  {fileType === "image" ? "Image" : "Video"} uploaded successfully
                </p>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
              >
                Submit Proof
              </button>
            </div>
          )}
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-50 rounded-2xl p-4"
        >
          <h4 className="font-semibold text-gray-800 mb-2 text-sm">
            💡 Tips for good proof
          </h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Make sure the image is clear and well-lit</li>
            <li>• Show the reusable item in use</li>
            <li>• Include a timestamp if possible</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
