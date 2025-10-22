import "./DesignStorefront.css";
import { IoIosSearch } from "react-icons/io";
import coloredCart from "@/assets/icons/image 216.svg";
import heroBackground from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_backgroundimage_desktop.png";
import { useEffect, useState } from "react";
import EditableModal from "./EditableModal";
import { FaChevronLeft, FaImage } from "react-icons/fa";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import EditImageModel from "./EditImageModel";
import {
  useCreateStoreDesign,
  useGetStore,
  useGetStoreDesigns,
  useUpdateStoreDesign,
} from "@/states/storefront";
import StyleModal from "./StyleModal";
import { customizedStoreType } from "@/interfaces/storefront";

function DesignStorefront() {
  const { storeId } = useParams();

  if (!storeId) {
    return <div>Store ID is required</div>;
  }

  const { data: storefront, isLoading: loading } = useGetStore(storeId);
  const { data: designs, isLoading: loadingDesign } = useGetStoreDesigns();
  const { mutate: updateDesign, isPending: updating } = useUpdateStoreDesign();
  const { mutate: createDesign, isPending: creating } = useCreateStoreDesign();

  const navigate = useNavigate();

  const [designData, setDesignData] = useState({
    header_logo: {
      image: "",
      previewUrl: "",
    },
    header_text: "",
    header_colour: "",
    headline_text: "",
    headline_text_colour: "",
    headline_description: "",
    headline_background_image: {
      image: "",
      previewUrl: "",
      overlay: { color: "", opacity: 0 },
    },
    footer_text: "",
  });
  const [initialDesignData, setInitialDesignData] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modaImageOpen, setImageOpen] = useState(false);
  const [styleOpen, setStyleOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    if (storefront && designs) {
      const design = designs.find(
        (store: customizedStoreType) => store.store_id === storeId
      );

      const baseDesign = design
        ? {
            ...design,
            header_text: design?.header_text || storefront.store_name,
            footer_text:
              design?.footer_text ||
              `${storefront.store_phone_number}, ${storefront?.city}, ${storefront?.state}, ${storefront?.country}`,
            header_logo: {
              image: design?.header_logo,
              previewUrl: design?.header_logo,
            },
            headline_background_image: {
              image: design?.headline_background_image,
              previewUrl: design?.headline_background_image,
              overlay: {
                color: design?.headline_overlay_colour,
                opacity: design?.headline_overlay_opacity || 0,
              },
            },
          }
        : {
            header_text: storefront.store_name || "",
            footer_text: `${storefront.store_phone_number}, ${storefront?.city}, ${storefront?.state}, ${storefront?.country}`,
            header_logo: { image: "", previewUrl: "" },
            headline_text: "Store headline",
            headline_description: "Store sub headline",
            headline_background_image: {
              image: "",
              previewUrl: "",
              overlay: { color: "", opacity: 0 },
            },
          };

      setDesignData(baseDesign);
      setInitialDesignData(baseDesign);
    }
  }, [storeId, storefront, designs]);

  const handleOpenEdit = (target: string, value: string) => {
    console.log("textedit");
    setEditTarget(target);
    setEditValue(value);
    setModalOpen(true);
  };

  const isDesignChanged =
    JSON.stringify(designData) !== JSON.stringify(initialDesignData);

  const handleGoBack = () => {
    if (isDesignChanged) {
      if (
        window.confirm(
          "You have unsaved changes. Are you sure you want to leave?"
        )
      ) {
        navigate(-1);
      }
    } else {
      navigate(-1);
    }
  };

  const handleCloseModal = () => {
    setEditTarget("");
    setEditValue("");
    setModalOpen(false);
  };

  const handleOpenImageEdit = (target: string, value: any) => {
    console.log("imageedit");
    setEditTarget(target);
    setEditValue(value);
    setImageOpen(true);
  };

  const handleCloseImageModal = () => {
    setEditTarget("");
    setEditValue("");
    setImageOpen(false);
  };

  const handleOpenStyle = (target: string, value: string) => {
    setEditTarget(target);
    setEditValue(value);
    setStyleOpen(true);
  };

  const handleCloseStyle = () => {
    setEditTarget("");
    setEditValue("");
    setStyleOpen(false);
  };

  const handleSave = (newValue: string) => {
    console.log(newValue);
    setDesignData((prev) => ({ ...prev, [editTarget]: newValue }));
  };

  const handleSaveImage = (
    file: any,
    preview: string,
    overlay: { color: string; opacity: number }
  ) => {
    setDesignData((prev) => ({
      ...prev,
      [editTarget]: {
        image: file,
        previewUrl: preview,
        overlay,
      },
    }));
  };

  const handlePublish = () => {
    if (!storeId) return toast.error("StoreId is required");

    const formData = new FormData();
    if (storeId) formData.append("id", storeId);

    formData.append("header_text", designData.header_text);
    formData.append("header_colour", designData.header_colour);
    formData.append("headline_text", designData.headline_text);
    formData.append("headline_text_colour", designData.headline_text_colour);
    formData.append("headline_description", designData.headline_description);
    formData.append("footer_text", designData.footer_text);
    formData.append(
      "headline_overlay_colour",
      designData.headline_background_image.overlay.color
    );
    formData.append(
      "headline_overlay_opacity",
      designData.headline_background_image.overlay.opacity as any
    );
    if (
      designData.headline_background_image.image &&
      (designData.headline_background_image.image as any) instanceof File
    ) {
      formData.append(
        "headline_background_image",
        designData.headline_background_image.image
      );
    }
    if (
      designData.header_logo.image &&
      (designData.header_logo.image as any) instanceof File
    ) {
      formData.append("header_logo", designData.header_logo.image);
    }

    const design = designs.find(
      (store: customizedStoreType) => store.store_id === storeId
    );
    if (design) {
      updateDesign(
        { id: design.id, data: formData },
        {
          onError: (data: any) => {
            toast.error(data?.response?.data?.message || data.message);
          },
          onSuccess: () => {
            toast.success("Store updated successfully");
            setInitialDesignData(designData);
          },
        }
      );
    } else {
      createDesign(
        { id: storeId, data: formData },
        {
          onSuccess: () => toast.success("Store updated successfully"),
        }
      );
    }
  };

  if (loading || loadingDesign) {
    return <div>Loading</div>;
  }

  return (
    <div className="homepage">
      <div className="design-storefront-menu">
        <button onClick={handleGoBack} className="design-store-back">
          <FaChevronLeft />
          Back
        </button>
        <button
          className="store-link"
          onClick={handlePublish}
          disabled={updating || creating}
        >
          {updating || creating ? "Saving" : "Publish Store"}
        </button>
      </div>
      <nav className="navbar">
        <div
          className="editable design-storefront-menu-logo-cont"
          onClick={() =>
            handleOpenImageEdit("header_logo", {
              previewUrl: designData.header_logo.image,
            })
          }
        >
          {designData.header_logo.previewUrl ? (
            <img
              className="design-storefront-menu-logo"
              src={designData.header_logo.previewUrl}
            />
          ) : (
            <FaImage size={20} />
          )}
        </div>
        <div
          className="editable"
          onClick={() => handleOpenStyle("header_text", designData.header_text)}
          dangerouslySetInnerHTML={{
            __html: designData.header_text,
          }}
        />
        <div className="design-storefront-right-nav">
          <div className="search-bar">
            <input type="text" placeholder="Search Product" />
            <button className="search-btn">
              <IoIosSearch size={20} />
            </button>
          </div>
          <div className="cart-icon">
            <img src={coloredCart} alt="Cart" />
          </div>
        </div>
      </nav>

      <header
        className="design-storefront-hero"
        style={{
          backgroundImage: designData.headline_background_image.previewUrl
            ? `url(${designData.headline_background_image.previewUrl})`
            : `url(${heroBackground})`,
        }}
      >
        <div
          className="image-overlay editable"
          onClick={() =>
            handleOpenImageEdit("headline_background_image", {
              image: designData.headline_background_image.image,
              color: designData.headline_background_image.overlay.color,
              opacity: designData.headline_background_image.overlay.opacity,
              show: true,
            })
          }
        >
          <FaImage size={20} className="design-storefront-image-icon" />
        </div>
        <div
          className="hero-custom-overlay"
          style={{
            backgroundColor: designData.headline_background_image.overlay.color,
            opacity: designData.headline_background_image.overlay.opacity,
          }}
        />
        <div className="hero-overlay">
          <div
            onClick={() =>
              handleOpenEdit("headline_text", designData.headline_text)
            }
            className="editable hero-title"
            dangerouslySetInnerHTML={{ __html: designData.headline_text }}
          />
          <div
            onClick={() =>
              handleOpenEdit(
                "headline_description",
                designData.headline_description
              )
            }
            className="editable hero-subtitle"
            dangerouslySetInnerHTML={{
              __html: designData.headline_description,
            }}
          />
        </div>
      </header>
      <section className="products-section">
        <h2 className="section-title">Sample Products</h2>
        <div className="product-grid">
          {[...Array(4)].map((_, index) => (
            <div className="product-card skeleton" key={index}>
              <div className="skeleton-image"></div>
              <div className="skeleton-info">
                <div className="skeleton-line short"></div>
                <div className="skeleton-line"></div>
                <div className="skeleton-btn"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer className="design-storefront-footer">
        <div className="design-storefront-footer-left">
          <p>Powered by Martzync</p>
          <p>product of pathpalz ltd</p>
          <p>
            <a href="/privacy">Privacy Policy</a>
          </p>
        </div>
        <div
          onClick={() => handleOpenStyle("footer_text", designData.footer_text)}
          className="editable active"
          dangerouslySetInnerHTML={{ __html: designData.footer_text }}
        />
      </footer>
      <StyleModal
        isOpen={styleOpen}
        onClose={handleCloseStyle}
        value={editValue}
        onSave={handleSave}
      />
      <EditableModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        value={editValue}
        onSave={handleSave}
      />
      <EditImageModel
        isOpen={modaImageOpen}
        onClose={handleCloseImageModal}
        onSave={handleSaveImage}
        value={editValue as any}
      />
    </div>
  );
}

export default DesignStorefront;
