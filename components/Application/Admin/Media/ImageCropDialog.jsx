"use client";

import { useState } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "@/lib/cropImage";

export default function ImageCropDialog({
  image,
  file,
  cropWidth,
  cropHeight,
  aspect,
  onClose,
  onSave,
}) {
  const [crop, setCrop] = useState({
    x: 0,
    y: 0,
  });

  const [zoom, setZoom] = useState(1);

  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const cropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  async function handleSave() {
    const blob = await getCroppedImg(
      image,
      croppedAreaPixels,
      cropWidth,
      cropHeight,
    );

    const croppedFile = new File([blob], file.name, {
      type: blob.type || file.type,
      lastModified: Date.now(),
    });

    onSave(croppedFile);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
      <div className="bg-white rounded-lg w-175 p-5">
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700">
            Crop size: {cropWidth} x {cropHeight}px
          </p>
        </div>

        <div className="relative h-100 bg-black rounded">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={cropComplete}
          />
        </div>

        <input
          className="w-full mt-4"
          type="range"
          min={1}
          max={3}
          step={0.1}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />

        <div className="flex justify-end gap-3 mt-5">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 rounded bg-green-600 text-white"
          >
            Crop & Upload
          </button>
        </div>
      </div>
    </div>
  );
}
