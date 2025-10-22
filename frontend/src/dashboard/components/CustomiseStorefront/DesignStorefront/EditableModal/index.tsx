import React from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import "./EditableModal.css";

export default function EditableModal({
  isOpen,
  onClose,
  value,
  onSave,
  maxChars = 50,
}: {
  isOpen: boolean;
  onClose: () => void;
  value?: string;
  onSave: (value: any) => void;
  maxChars?: number;
}) {
  const [content, setContent] = React.useState(value || "");
  const [charCount, setCharCount] = React.useState(0);

  React.useEffect(() => {
    setContent(value || "");
    setCharCount(stripHtml(value || "").length);
  }, [value, isOpen]);

  const stripHtml = (html: string) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const handleChange = (val: string) => {
    const plainText = stripHtml(val);
    if (plainText.length <= maxChars) {
      setContent(val);
      setCharCount(plainText.length);
    } else {
      const truncated = plainText.substring(0, maxChars);
      setContent(truncated);
      setCharCount(maxChars);
    }
  };

  const quillModules = {
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        [{ font: ["sans", "serif", "monospace"] }],
        ["bold", "italic", "underline", "strike"],
        [{ color: [] }, { background: [] }],
        [{ align: [] }],
        ["clean"],
      ],
    },
  };

  const quillFormats = [
    "header",
    "size",
    "font",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "bullet",
    "link",
    "image",
  ];

  return (
    <Dialog open={isOpen} onClose={onClose} className="modal-root">
      <div className="modal-backdrop" aria-hidden="true" />
      <div className="modal-container">
        <DialogPanel className="modal-panel">
          <DialogTitle className="modal-title">Edit Content</DialogTitle>

          <ReactQuill
            modules={quillModules}
            formats={quillFormats}
            theme="snow"
            value={content}
            onChange={handleChange}
          />

          <div
            className="char-limit-label"
            style={{
              textAlign: "right",
              fontSize: "0.9rem",
              color:
                charCount >= maxChars
                  ? "red"
                  : charCount >= maxChars * 0.9
                  ? "orange"
                  : "#666",
              marginTop: "0.5rem",
            }}
          >
            {charCount}/{maxChars} characters
          </div>

          <div className="modal-actions">
            <button className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn-save"
              disabled={charCount === 0}
              onClick={() => {
                onSave(content);
                onClose();
              }}
            >
              Save
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
