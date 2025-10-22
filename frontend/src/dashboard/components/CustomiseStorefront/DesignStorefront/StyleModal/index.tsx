import { useState, useRef, useEffect } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import "./StyleModal.css";
import {
  FaBold,
  FaItalic,
  FaUnderline,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaMinus,
  FaPlus,
} from "react-icons/fa";
import {
  MdFormatColorFill,
  MdOutlineRoundedCorner,
  MdTextFields,
} from "react-icons/md";
import { IoColorPalette } from "react-icons/io5";
import { RiLetterSpacing2 } from "react-icons/ri";

interface StyleModalProps {
  isOpen: boolean;
  onClose: () => void;
  value?: string;
  onSave: (value: string) => void;
}

export default function StyleModal({
  isOpen,
  onClose,
  value,
  onSave,
}: StyleModalProps) {
  const [content, setContent] = useState(value || "");
  const [styles, setStyles] = useState<Record<string, string>>({
    padding: "0.4rem",
    "border-radius": "5px",
  });
  const editorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (value) {
      const div = document.createElement("div");
      div.innerHTML = value.trim();

      const firstEl = div.firstElementChild as HTMLElement | null;

      if (firstEl) {
        setContent(firstEl.textContent || "");

        const styleObj: Record<string, string> = {};
        for (const styleName of firstEl.style) {
          styleObj[styleName] = firstEl.style.getPropertyValue(styleName);
        }
        setStyles(styleObj);
      } else {
        setContent(div.textContent || "");
        setStyles({});
      }
    } else {
      setContent("");
      setStyles({});
    }
  }, [value, isOpen]);

  const updateStyle = (property: string, value: string) => {
    setStyles((prev) => ({
      ...prev,
      [property]: value,
    }));
  };

  const adjustValue = (key: string, step: number, min = 0, max = 12) => {
    const current = parseInt(styles[key]?.replace("px", "") || "0", 10);
    const newValue = Math.min(Math.max(current + step, min), max);
    updateStyle(key, `${newValue}px`);
  };

  const handleSave = () => {
    console.log("Saving styled content:", { content, styles });
    const styledHtml = `<div style="${Object.entries(styles)
      .map(([k, v]) => `${k}:${v}`)
      .join(";")}">${content}</div>`;
    onSave(styledHtml);
    setContent("");
    setStyles({});
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="style-modal-root">
      <div className="modal-backdrop" aria-hidden="true" />
      <div className="modal-container">
        <DialogPanel className="modal-panel">
          <DialogTitle className="modal-title">Style Content</DialogTitle>

          <div className="toolbar">
            {/* Font family */}
            <div className="toolbar-group">
              <MdTextFields size={18} />
              <select
                onChange={(e) => updateStyle("font-family", e.target.value)}
                value={styles["font-family"] || "inherit"}
              >
                <option value="inherit">Font</option>
                <option value="Arial">Arial</option>
                <option value="'Times New Roman'">Times New Roman</option>
                <option value="Georgia">Georgia</option>
                <option value="'Courier New'">Courier New</option>
              </select>
            </div>

            {/* Font size */}
            <div className="toolbar-group">
              <select
                onChange={(e) => updateStyle("font-size", e.target.value)}
                value={styles["font-size"] || "inherit"}
              >
                <option value="inherit">Size</option>
                <option value="14px">Small</option>
                <option value="18px">Medium</option>
                <option value="24px">Large</option>
                <option value="32px">Huge</option>
              </select>
            </div>

            {/* Font weight */}
            <div className="toolbar-group">
              <FaBold
                className={
                  (styles["font-weight"] as unknown as number) >= 700
                    ? "active toolbar-icon"
                    : "toolbar-icon"
                }
                onClick={() =>
                  updateStyle(
                    "font-weight",
                    (styles["font-weight"] as unknown as number) >= 700
                      ? "400"
                      : "700"
                  )
                }
              />
              <FaItalic
                className={
                  styles["font-style"] === "italic"
                    ? "active toolbar-icon"
                    : "toolbar-icon"
                }
                onClick={() =>
                  updateStyle(
                    "font-style",
                    styles["font-style"] === "italic" ? "normal" : "italic"
                  )
                }
              />
              <FaUnderline
                className={
                  styles["text-decoration"] === "underline"
                    ? "active toolbar-icon"
                    : "toolbar-icon"
                }
                onClick={() =>
                  updateStyle(
                    "text-decoration",
                    styles["text-decoration"] === "underline"
                      ? "none"
                      : "underline"
                  )
                }
              />
            </div>

            {/* Text color */}
            <div className="toolbar-group">
              <IoColorPalette size={18} />
              <label
                htmlFor="color"
                className="color-label"
                style={{ backgroundColor: styles.color as string }}
              >
                <input
                  id="color"
                  type="color"
                  onChange={(e) => updateStyle("color", e.target.value)}
                  value={styles["color"] || "#000000"}
                />
              </label>
            </div>

            {/* Background color */}
            <div className="toolbar-group">
              <MdFormatColorFill size={18} />
              <label
                htmlFor="background"
                className="color-label"
                style={{
                  backgroundColor: styles["background-color"] as string,
                }}
              >
                <input
                  type="color"
                  id="background"
                  onChange={(e) =>
                    updateStyle("background-color", e.target.value)
                  }
                  value={styles["background-color"] || "#ffffff"}
                />
              </label>
            </div>

            {/* Alignment */}
            <div className="toolbar-group align-group">
              <FaAlignLeft
                className={
                  styles["text-align"] === "left"
                    ? "active toolbar-icon"
                    : "toolbar-icon"
                }
                onClick={() => updateStyle("text-align", "left")}
              />
              <FaAlignCenter
                className={
                  styles["text-align"] === "center"
                    ? "active toolbar-icon"
                    : "toolbar-icon"
                }
                onClick={() => updateStyle("text-align", "center")}
              />
              <FaAlignRight
                className={
                  styles["text-align"] === "right"
                    ? "active toolbar-icon"
                    : "toolbar-icon"
                }
                onClick={() => updateStyle("text-align", "right")}
              />
            </div>

            <div className="toolbar-group spacing-group">
              <RiLetterSpacing2 size={18} />
              <FaMinus
                className="toolbar-icon small-icon"
                onClick={() => adjustValue("padding", -2)}
              />
              <input
                type="number"
                min={0}
                max={12}
                value={parseInt(styles["padding"]?.replace("px", "") || "0")}
                onChange={(e) =>
                  updateStyle(
                    "padding",
                    `${Math.min(12, Math.max(0, Number(e.target.value)))}px`
                  )
                }
              />
              <FaPlus
                className="toolbar-icon small-icon"
                onClick={() => adjustValue("padding", 2)}
              />
            </div>

            {/* Border Radius */}
            <div className="toolbar-group spacing-group">
              <MdOutlineRoundedCorner size={18} />
              <FaMinus
                className="toolbar-icon small-icon"
                onClick={() => adjustValue("border-radius", -2)}
              />
              <input
                type="number"
                min={0}
                max={50}
                value={parseInt(
                  styles["border-radius"]?.replace("px", "") || "0"
                )}
                onChange={(e) =>
                  updateStyle(
                    "border-radius",
                    `${Math.min(50, Math.max(0, Number(e.target.value)))}px`
                  )
                }
              />
              <FaPlus
                className="toolbar-icon small-icon"
                onClick={() => adjustValue("border-radius", 2)}
              />
            </div>
          </div>

          <span ref={editorRef} className="style-preview" style={styles}>
            {content}
          </span>

          <div className="modal-actions">
            <button className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-save" onClick={handleSave}>
              Save
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
