import { useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import "./EditImageModel.css";

export default function ImageUploadModal({
  isOpen,
  onClose,
  onSave,
  value,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    file: any,
    preview: string,
    overlay: { color: string; opacity: number }
  ) => void;
  value: { image: any; show: boolean; color?: string; opacity?: number };
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [overlayColor, setOverlayColor] = useState("#000000");
  const [overlayOpacity, setOverlayOpacity] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSave = () => {
    if (file) {
      onSave(file, preview!, { color: overlayColor, opacity: overlayOpacity });
      onClose();
    }
  };

  useEffect(() => {
    if (value) {
      setPreview(value.image);
      setFile(value.image);
      setOverlayColor(value.color || "#000000");
      setOverlayOpacity(value.opacity || 0);
    }
  }, [value]);

  return (
    <Dialog open={isOpen} onClose={onClose} className="edit-image-modal-root">
      <div className="modal-backdrop" aria-hidden="true" />
      <div className="modal-container">
        <Dialog.Panel className="modal-panel">
          <Dialog.Title className="modal-title">
            Upload & Customize Image
          </Dialog.Title>

          {/* Upload section */}
          <div className="upload-box">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              id="fileInput"
              className="hidden-input"
            />
            <label htmlFor="fileInput" className="upload-label">
              Choose Image
            </label>
          </div>

          {/* Live preview with overlay */}
          {preview && (
            <div className="preview-box">
              <div
                className="preview-wrapper"
                style={{
                  backgroundImage: `url(${preview})`,
                }}
              >
                <div
                  className="overlay"
                  style={{
                    backgroundColor: overlayColor,
                    opacity: overlayOpacity,
                  }}
                />
              </div>
            </div>
          )}

          {/* Overlay customization section */}
          {value?.show && (
            <div className="overlay-settings">
              <h4 className="overlay-title">Overlay Settings</h4>

              <div className="overlay-controls">
                <div className="overlay-control">
                  <label>Color:</label>
                  <input
                    type="color"
                    style={{
                      height: "20px",
                      width: "20px",
                      background: overlayColor,
                    }}
                    value={overlayColor}
                    onChange={(e) => {
                      setOverlayColor(e.target.value);
                      if (overlayOpacity === 0) {
                        setOverlayOpacity(0.4);
                      }
                    }}
                  />
                </div>

                <div className="overlay-control">
                  <label>Opacity:</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={overlayOpacity}
                    onChange={(e) =>
                      setOverlayOpacity(parseFloat(e.target.value))
                    }
                  />
                  <span className="opacity-value">{overlayOpacity}</span>
                </div>
              </div>
            </div>
          )}

          {/* Footer buttons */}
          <div className="modal-actions">
            <button className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn-save"
              onClick={handleSave}
              disabled={!file}
            >
              Save
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
