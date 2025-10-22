import "./AllProductAdmin.css"
import { AgGridReact } from "ag-grid-react";
import { useEffect, useState } from "react";
import {
  ValueFormatterParams,
  ColDef,
  // , ICellRendererParams
} from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { useAppDispatch, useAppSelector } from "@/store/hook";

import {
  GetAllProductsDataAction,
  // setActiveBusinessInterface,
  setActiveModal,
  openActiveModal,
  setProductPreviewData
} from "@/store/slices/adminSlice/business";
import Pagination from "../Pagination/Pagination";
import TabMenu from "../TabMenu/TabMenu";

const AllProductAdmin = () => {
	const dispatch = useAppDispatch();

  const adminBusiness = useAppSelector((store) => store.adminBusiness);
  const { data, loading, currentPage, lastPage, error } =
    adminBusiness.allProducts;
  console.log(data);


  useEffect(() => {
    dispatch(GetAllProductsDataAction(currentPage));
  }, [dispatch, currentPage]);


  const handlePageChange = (page: number) => {
          console.log("page", page);
          if (page > 0 && page <= lastPage) {
            dispatch(GetAllProductsDataAction(page));
          }
        };



   const handleProductPreview = (node: any) => {
           alert("product preview");
           //  dispatch(setActiveBusinessInterface("specificStoreInterface"));
            dispatch(setActiveModal("productPreviewModal"));
            dispatch(openActiveModal(true));
            dispatch(setProductPreviewData(node.data));
  
            console.log("row data for product", node.data)
         };



  const [rowData, setRowData] = useState<StorefrontRowData[]>([
    {
      id: 1,
      product: "product 1",
      productId: "1",
      productName: "Bag",
      productCategory: "Fashion",
      productBrand: "Nike",
      productPrice: "100",
      storeId: "1",
      dateCreated: "2021-09-01",
      storeName: "store 1",
      ownerName: "owner 1",
      noOfProducts: 10,
      storeUrl: "store1.com",
      status: "active",
      inventory: 10,
      category: "category 1",
      brand: "brand 1",
      price: "100",
      image: "https://via.placeholder.com/150",
      store: "store 1",
    },
    {
      id: 2,
      product: "product 2",
      productId: "1",
      productName: "Bag",
      productCategory: "Fashion",
      productBrand: "Nike",
      productPrice: "100",
      storeId: "2",
      dateCreated: "2021-09-01",
      storeName: "store 2",
      ownerName: "owner 2",
      noOfProducts: 10,
      storeUrl: "store2.com",
      status: "active",
      inventory: 20,
      category: "category 2",
      brand: "brand 2",
      price: "200",
      image: "https://via.placeholder.com/150",
      store: "store 2",
    },
    {
      id: 3,
      product: "product 3",
      productId: "1",
      productName: "Bag",
      productCategory: "Fashion",
      productBrand: "Nike",
      productPrice: "100",
      storeId: "1",
      dateCreated: "2021-09-01",
      storeName: "store 3",
      ownerName: "owner 3",
      noOfProducts: 10,
      storeUrl: "store3.com",
      status: "active",
      inventory: 30,
      category: "category 3",
      brand: "brand 3",
      price: "300",
      image: "https://via.placeholder.com/150",
      store: "store 3",
    },
  ]);


  const [mainColDefs, setMainColDefs] = useState<ColDef<StorefrontRowData>[]>([
    {
      headerCheckboxSelection: true, // Checkbox in the header to select/deselect all
      checkboxSelection: true, // Checkbox in each row
      headerName: "",
      width: 50, // Adjust width for the checkbox column
    },
    // {
    //   field: "image",
    //   width: 100,

    //   cellRenderer: (params: CustomCellRendererParams) => (
    //     <div className="product__list__image">
    //       <img
    //         src={params.value}
    //         alt={params.data.product}
    //         style={{ width: "30px", height: "100%", borderRadius: "5px" }}
    //       />
    //     </div>
    //   ),
    //   autoHeight: true,
    //   cellStyle: {
    //     display: "flex",
    //     alignItems: "center",
    //     justifyContent: "center",
    //   },
    // },
    { field: "productId", headerName: "Product Id", filter: true },
    { field: "dateCreated", filter: true, width: 100 },
    { field: "status", filter: true },
    { field: "productName", headerName: "Product Name", filter: true },
    { field: "category", headerName: "Category", filter: true },
    // { field: "brand", headerName: "brand", filter: true },
    // { field: "storeUrl", headerName: "Store Url", filter: true },

    {
      field: "price",
      filter: true,
      valueFormatter: (word: ValueFormatterParams) =>
        word.value.charAt(0).toUpperCase() + word.value.slice(1).toLowerCase(),
    },
    {
      field: "price",
      valueFormatter: (p: ValueFormatterParams) =>
        "£" + p.value.toLocaleString(),
      width: 90,
      filter: true,
    },
    {
      field: "actions",
      width: 130,
      headerName: "",
      cellRenderer: (params: CustomCellRendererParams) => (
        <div
          className="all-product-admin-previewproduct"
          onClick={() => params.onProductPreview(params.node)}
        >
          <button>Preview Product</button>
        </div>
      ),
      cellRendererParams: {
        onProductPreview: handleProductPreview,
      },
      cellStyle: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // backgroundColor: "blue"
      },
    },
  ]);
  return (
    <section className="all-product-admin">
      <div className="all-product-admin-container">
        <div className="all-product-admin-subcontainer">
          <div className="all-product-admin-header">
            <div>All Products</div> <TabMenu />{" "}
          </div>
          <div className="all-product-admin-table">
            <div
              className="ag-theme-quartz" // applying the Data Grid theme
              style={{ height: 500 }} // the Data Grid will fill the size of the parent container
            >
              <AgGridReact
                rowData={data}
                columnDefs={mainColDefs}
                rowSelection="multiple"
                // onGridReady={onGridReady}
              />
            </div>
          </div>
          <div className="all-store-admin-pagination">
            <Pagination
              currentPage={currentPage}
              totalPages={lastPage}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AllProductAdmin