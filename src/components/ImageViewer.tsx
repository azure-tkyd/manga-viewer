import { useState } from "react";
import { open } from "@tauri-apps/plugin-dialog";
import { convertFileSrc } from "@tauri-apps/api/core";

export function ImageViewer() {
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const selectImage = async () => {
    try {
      const selected = await open({
        multiple: false,
        filters: [
          {
            name: "Image",
            extensions: ["png", "jpg", "jpeg", "gif", "webp", "bmp"],
          },
        ],
      });

      if (selected && typeof selected === "string") {
        setImagePath(selected);
        const url = convertFileSrc(selected);
        setImageUrl(url);
      }
    } catch (error) {
      console.error("Failed to select image:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <div className="w-full max-w-4xl">
        <button
          onClick={selectImage}
          className="mb-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          画像を開く
        </button>

        {imageUrl && (
          <div className="bg-gray-800 rounded-lg p-4">
            <img
              src={imageUrl}
              alt="Viewer"
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            {imagePath && (
              <p className="mt-2 text-sm text-gray-400 truncate">{imagePath}</p>
            )}
          </div>
        )}

        {!imageUrl && (
          <div className="text-center text-gray-400">
            画像ファイルを選択してください
          </div>
        )}
      </div>
    </div>
  );
}
