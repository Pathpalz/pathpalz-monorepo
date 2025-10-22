import "./ProductPreviewModal.css";
import Modal from "react-modal";
import numberToWords from "number-to-words";

Modal.setAppElement("#root");

import React from "react";
import { correctImgPath } from "@/utils/correctImagePath";
import { BusinessProductType } from "@/interfaces/storefront";
import { BiCircle, BiEdit, BiPlus, BiPlusCircle } from "react-icons/bi";
import { MdDeleteOutline } from "react-icons/md";

interface ProductPreviewModalProps {
	itemPreviewModalOpen: boolean;
	Item: BusinessProductType | null;
	isCSVXLSX?: boolean;
	isUploading?: (params: boolean) => void;
	togglePreviewModal: (param: boolean) => void;
	productIndex?: string | number;
	UploadFile?: () => void;
}

const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
	itemPreviewModalOpen,
	Item,
	UploadFile,
	isUploading,
	isCSVXLSX,
	togglePreviewModal,
}) => {
	return (
		<div>
			<Modal
				isOpen={itemPreviewModalOpen}
				onRequestClose={() => togglePreviewModal(false)}
				contentLabel="Preview your first product"
				style={{
					overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 3 },
					content: {
						// maxWidth: "600px",
						maxHeight: "400px",
						margin: "auto",
						padding: "20px",
						borderRadius: "8px",
						background: "#fff",
						width: "700px",
					},
				}}
			>
				<div className="business-product__previewmodal__content__container">
					<div className="business-product__previewmodal__content__subcontainer">
						<div className="business-product__previewmodal__content__top">
							<div className="business-product__previewmodal__content__top-left">
								Preview your products
							</div>
							<div className="business-product__previewmodal__content__top-right">
								<button>
									<BiEdit /> Update
								</button>
								<button>
									<MdDeleteOutline /> Delete
								</button>
							</div>
						</div>
						<div className="business-product__previewmodal__content__middle admin-feedback-overview__table">
							<div className="admin-feedback-overview__table__subsection">
								<div
								// the Data Grid will fill the size of the parent container
								>
									<table>
										<thead>
											<tr>
												<th>Product Name</th>
												<th>Description</th>
												<th>Category</th>
												<th>Brand</th>
												<th>Price</th>
												<th></th>
											</tr>
										</thead>
										<tbody>
											{true ? (
												Array.from({ length: 7 }).map((feedback, index) => (
													<tr key={index}>
														<td>{Item?.name || "NIL"}</td>
														<td>{Item?.description || "NIL"}</td>
														{/* <td>{Item?.category || "NIL"}</td> */}
														<td>{Item?.brand || "NIL"}</td>
														<td>{Item?.price || "NIL"}</td>

														<td>
															{!isCSVXLSX && (
																<div className="business-product__previewmodal__content__middle-right--img">
																	{Item?.image?.length !== undefined &&
																		Item?.image?.length > 0 &&
																		// eslint-disable-next-line @typescript-eslint/no-explicit-any
																		Item?.image?.map((value: any,index) => (
																			<img
                                      key={index}
																				src={correctImgPath(value.url)}
																				height={50}
																				width={50}
																				style={{ objectFit: "cover" }}
																				alt=""
																			/>
																		))}
																</div>
															)}
														</td>

														<td>
															<button
																className="admin-feedback-overview__view-btn"
																onClick={() => {
																	// setIsChatOpen(true);
																}}
															>
																View
															</button>
														</td>
													</tr>
												))
											) : (
												<tr className="admin-feedback-overview__exempt-row">
													<td colSpan={8}>{/* <FeedbackEmpty /> */}</td>
												</tr>
											)}
										</tbody>
									</table>
								</div>
							</div>
						</div>
						{isCSVXLSX && (
							<div className="business-product__previewmodal__content__bottom">
								<button
									className="business-product__previewmodal__content__cancel__button"
									onClick={() => {
										togglePreviewModal(false);
										if (isUploading) isUploading(false);
									}}
								>
									Cancel
								</button>
								<button
									onClick={() => {
										if (isUploading) isUploading(false);
										if (UploadFile) UploadFile();
									}}
									className="business-product__previewmodal__content__importitem__button"
								>
									Import products
								</button>
							</div>
						)}
					</div>
				</div>
			</Modal>
		</div>
	);
};

export default ProductPreviewModal;
