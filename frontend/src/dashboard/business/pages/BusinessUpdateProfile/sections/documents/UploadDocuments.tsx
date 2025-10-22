import React, { useEffect, useState } from "react";
import { userKycDocument } from "@/interfaces/user";
import "./UploadDocuments.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { resetKycRedirect, UpdateKyc } from "@/store/slices/auth";
import { Icon } from "@iconify/react/dist/iconify.js";
import { switchUpdateTab } from "@/interfaces/auth";
import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useGetUser } from "@/states/user";
import { useGetCountries } from "@/states/location";

function UploadDocuments({ setTabFunc }: switchUpdateTab) {
  const { data: user } = useGetUser();

  const { data: countries } = useGetCountries();
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState<userKycDocument>({
    bvn: "",
    identity_type: "",
    identity_card_no: "",
    nationality: "",
    marital_status: "",
    business_registration_number: "",
  });
  const kycStore = useAppSelector((store) => store.auth);
  const kycErrors = kycStore.update_kyc?.errors;

  const [TrackUpload, setTrackUpload] = useState({
    identity_card: false,
    proof_of_address: false,
    utility_bill: false,
    business_registration_certificate: false,
  });

  const [uploadedDocuments, setUploadedDocuments] = useState({
    identity_card: null as File | null | string,
    proof_of_address: null as File | null | string,
    utility_bill: null as File | null | string,
    business_registration_certificate: null as File | string | null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    console.log(formData, "formData");
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleDocumentUpload = (type: keyof typeof TrackUpload) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".jpg,.jpeg,.png,.webp,.pdf";
    input.onchange = (event: Event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      setTrackUpload((prevState) => ({
        ...prevState,
        [type]: true,
      }));
      if (file) {
        setUploadedDocuments((prevState) => ({
          ...prevState,
          [type]: file,
        }));
      }
      console.log(uploadedDocuments, "uploadedDocuments ");
    };
    input.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submissionData = new FormData();
    // Append form data
    Object.entries(formData).forEach(([key, value]) => {
      submissionData.append(key, value?.toString() || "");
    });

    // Append uploaded documents
    Object.entries(uploadedDocuments).forEach(([key, file]) => {
      if (file) {
        submissionData.append(key, file as File);
      }
    });
    dispatch(UpdateKyc(submissionData));
  };

  useEffect(() => {
    const userKyc = kycStore.userDetails.data.user.kyc;
    setFormData({
      bvn: "",
      identity_type: "",
      identity_card_no: userKyc?.identity_card_no || "",
      nationality: userKyc?.nationality || "",
      marital_status: userKyc?.marital_status || "",
      business_registration_number: userKyc?.business_registration_number || "",
    });

    return () => {};
  }, [kycStore.userDetails.data.user.kyc]);

  useEffect(() => {
    if (kycStore.update_kyc.shouldRedirect) {
      dispatch({ type: resetKycRedirect.type });
      if (setTabFunc) setTabFunc(() => "bank-details");
      // setTimeout(() => {
      //   navigate("/business/dashboard/overview");
      // }, 2000);
    }
  }, [kycStore.update_kyc.shouldRedirect]);

  return (
    <div className="personal-doc_info">
      <form className="personal-doc_info__form">
        <div className="personal-doc_info__form-group">
          <div className="personal-doc_info__field">
            <div className="personal-doc_info__field">
              <label htmlFor="bvn" className="personal-doc_info__label">
                BVN
                <span className="personal-doc_info__fied-required">*</span>
              </label>
              <input
                type="text"
                id="bvn"
                className="personal-doc_info__input"
                value={formData.bvn}
                onChange={handleChange}
              />
            </div>
            <div className="personal-doc_info__select-wrapper">
              <label
                htmlFor="identity_type"
                className="personal-doc_info__label"
              >
                Identity Type{" "}
                <span className="personal-doc_info__fied-required">*</span>
              </label>
              <select
                id="identity_type"
                className="personal-doc_info__input"
                value={formData.identity_type}
                onChange={handleChange}
                required
              >
                <option value=""></option>
                <option value="Driving License">Driving License</option>
                <option value="International Passport">
                  International Passport
                </option>
                <option value="National ID card">National ID card</option>
                <option value="Voter's card">Voter's card</option>
              </select>
            </div>
          </div>
          <div className="personal-doc_info__field">
            <label className="personal-doc_info__label">
              Upload the following documents: <br />
              <small>Click on each to upload</small>
            </label>
            <div className="personal-doc_info__file">
              <span onClick={() => handleDocumentUpload("identity_card")}>
                Means of ID{" "}
                <span className="personal-doc_info__fied-required">*</span>
              </span>

              {TrackUpload?.identity_card && (
                <Icon
                  icon="ix:attachment-upload"
                  className="personal-doc_info__upload-icon"
                />
              )}
              {user?.kycData?.identity_card && !TrackUpload.identity_card && (
                <a target="_blank" href={user?.kycData?.identity_card} download>
                  <Icon
                    icon="material-symbols:download"
                    className="personal-doc_info__upload-icon"
                  />
                </a>
              )}
            </div>
            <div className="personal-doc_info__file">
              <span onClick={() => handleDocumentUpload("proof_of_address")}>
                Proof of Address{" "}
                <span className="personal-doc_info__fied-required">*</span>
              </span>
              {TrackUpload.proof_of_address && (
                <Icon
                  icon="ix:attachment-upload"
                  className="personal-doc_info__upload-icon"
                />
              )}
              {user?.kycData?.proof_of_address &&
                !TrackUpload.proof_of_address && (
                  <a
                    target="_blank"
                    href={user?.kycData?.proof_of_address}
                    download
                  >
                    <Icon
                      icon="material-symbols:download"
                      className="personal-doc_info__upload-icon"
                    />
                  </a>
                )}
            </div>
            <div className="personal-doc_info__file">
              <span onClick={() => handleDocumentUpload("utility_bill")}>
                Utility Bill
              </span>
              {TrackUpload.utility_bill && (
                <Icon
                  icon="ix:attachment-upload"
                  className="personal-doc_info__upload-icon"
                />
              )}
              {user?.kycData?.utility_bill && !TrackUpload.utility_bill && (
                <a target="_blank" href={user?.kycData?.utility_bill} download>
                  <Icon
                    icon="material-symbols:download"
                    className="personal-doc_info__upload-icon"
                  />
                </a>
              )}
            </div>
            <div className="personal-doc_info__file">
              <span
                onClick={() =>
                  handleDocumentUpload("business_registration_certificate")
                }
              >
                CAC
              </span>
              {TrackUpload.business_registration_certificate && (
                <Icon
                  icon="ix:attachment-upload"
                  className="personal-doc_info__upload-icon"
                />
              )}
              {user?.kycData?.business_registration_certificate &&
                !TrackUpload.business_registration_certificate && (
                  <a
                    target="_blank"
                    href={user?.kycData?.business_registration_certificate}
                    download
                  >
                    <Icon
                      icon="material-symbols:download"
                      className="personal-doc_info__upload-icon"
                    />
                  </a>
                )}
            </div>
          </div>
        </div>
        <div className="personal-doc_info__form-group">
          <div className="personal-doc_info__select-wrapper">
            <label
              htmlFor="marital_status"
              className="personal-doc_info__label"
            >
              Nationality{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <select
              id="nationality"
              className="personal-info__input"
              value={formData.nationality}
              onChange={handleChange}
              required
              // disabled={true}
            >
              <option value="" disabled>
                Select nationality
              </option>
              {countries &&
                countries?.map((value, index) => (
                  <option data-id={value.id} value={value.name} key={index}>
                    {value.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="personal-doc_info__field">
            <label
              htmlFor="identity_card_no"
              className="personal-doc_info__label"
            >
              Identity ID{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="identity_card_no"
              className="personal-doc_info__input"
              value={formData.identity_card_no}
              onChange={handleChange}
              required
            />
          </div>
          <div className="personal-doc_info__field">
            <label
              htmlFor="business_registration_number"
              className="personal-doc_info__label"
            >
              Business Registration Number{" "}
              <span className="personal-doc_info__fied-required">*</span>
            </label>
            <input
              type="text"
              id="business_registration_number"
              className="personal-doc_info__input"
              value={formData.business_registration_number}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </form>
      <div className="personal-doc_info__fileUpload-button-wrap">
        <AsyncButton isLoading={kycStore.update_kyc.loading} label="Save">
          <button
            onClick={handleSubmit}
            className="personal-doc_info__fileUpload-button"
          >
            Save
          </button>
        </AsyncButton>
      </div>
      {kycErrors?.identity_card?.length > 0 &&
        kycErrors?.identity_card.map((v, index) => (
          <p className="register_error" key={index}>
            {v}
          </p>
        ))}
      {kycErrors?.proof_of_address?.length > 0 &&
        kycErrors?.proof_of_address.map((v, index) => (
          <p className="register_error" key={index}>
            {v}
          </p>
        ))}
      {kycErrors?.utility_bill?.length > 0 &&
        kycErrors?.utility_bill.map((v, index) => (
          <p className="register_error" key={index}>
            {v}
          </p>
        ))}
      {kycErrors?.business_registration_certificate?.length > 0 &&
        kycErrors?.business_registration_certificate.map((v, index) => (
          <p className="register_error" key={index}>
            {v}
          </p>
        ))}
    </div>
  );
}

export default UploadDocuments;
