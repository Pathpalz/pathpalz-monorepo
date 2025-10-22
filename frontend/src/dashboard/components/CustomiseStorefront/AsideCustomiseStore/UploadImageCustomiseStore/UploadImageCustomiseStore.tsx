import "./UploadImageCustomiseStore.css";
import MenuHeaderCustomiseStore from "../MenuHeaderCustomiseStore/MenuHeaderCustomiseStore";
import {
   useAppDispatch,
    useAppSelector
   } from "@/store/hook";

import {
  // setActiveMenu,
  // setActiveContent,
  setHeroImage,
  setHeroImagePreviewUrl,

  goBack,
} from "@/store/slices/customisestore";
import uploadImage from "@/assets/dashboardscreen/storefront/dashboard_customisestorefront_uploadimage_desktop.png"
import { useRef, useState } from "react";


const UploadImageCustomiseStore: React.FC = () => {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
 const previewUrl = useAppSelector(
   (state) => state.customiseStore.views.heroDesign.previewUrl
 );



   const onBack = () => {
     dispatch(goBack()); 
   };

   const handleImageClick = () => {

    if(fileInputRef.current){

      fileInputRef.current.click();

    }

      
   };


   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
     const file = event.target.files?.[0];
     if (file) {
       dispatch(setHeroImage(file));
       const generatedPreviewUrl = URL.createObjectURL(file); 
      //  setPreviewImage(previewUrl); 
      dispatch(setHeroImagePreviewUrl(generatedPreviewUrl));

      //  return () => {
      //    URL.revokeObjectURL(previewUrl);
      //  };
     }
   };

   const handleRemoveImage = () => {
     setPreviewImage(null); 
     dispatch(setHeroImage(null));
    dispatch(setHeroImagePreviewUrl(null));
     fileInputRef.current!.value = ""; 
   };



  


  return (
    <div>
      <MenuHeaderCustomiseStore title={"Background Image"} onBack={onBack} />
      <div className="upload_image_customise_store-content">
        <p>Upload Image</p>
        <div
          className="upload_image_customise_store-content-image-container"
          onClick={!previewUrl ? handleImageClick : undefined}
          style={{
            width: "100%",
          
            cursor: "pointer",
          }}
        >
          <input
            type="file"
            accept=".jpg, .jpeg, .png, .webp"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          {previewUrl ? (
            <div

            >
              <img
                src={previewUrl}
                alt="Preview"
                style={{
                  width: "100%",
                  height: "100%",
                  // border: "2px solid red",
                  marginTop: "10px",
                  marginBottom: "20px",

                  objectFit: "cover",
                }}
              />
              <button onClick={handleRemoveImage}>Remove</button>
            </div>
          ) : (
            <div>
              <img src={uploadImage} alt="Upload" />
              <p>Upload image</p>
              <p>Accepts .jpg /.jpeg /.png /.webp</p>
            </div>
          )}
          {/* <img
            src={previewImage || uploadImage}
            alt="Upload"
            style={
              previewImage
                ? {
                    width: "100%",
                    height: "auto",
                    objectFit: "cover",
                  }
                : {}
            }
          /> */}
          {/* <div>
            <p>Upload image</p>
            <p>Accepts .jpg /.jpeg /.png /.webp</p>
          </div> */}
          {/* {previewImage && (
            <button
              className="remove-image-button"
              onClick={handleRemoveImage}
              style={{
                marginTop: "10px",
                padding: "5px 10px",
                backgroundColor: "#ff4d4f",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Remove Image
            </button>
          )} */}
          {/* {!previewImage && (
            <div>
              <p>Upload image</p>
              <p>Accepts .jpg /.jpeg /.png /.webp</p>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}

export default UploadImageCustomiseStore