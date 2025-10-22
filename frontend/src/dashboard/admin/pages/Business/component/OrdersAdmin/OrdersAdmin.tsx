import "./OrdersAdmin.css"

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
import { GetAllOrdersDataAction, setActiveModal , openActiveModal, setSpecificOrderData} from "@/store/slices/adminSlice/business";
import TabMenu from "../TabMenu/TabMenu";

const OrdersAdmin = () => {
	const dispatch = useAppDispatch();
  const adminBusiness = useAppSelector((store) => store.adminBusiness);
  const { data, loading, error } =
    adminBusiness.allOrders;


   useEffect(() => {
      dispatch(GetAllOrdersDataAction(1));
      console.log("calll that guyyy")
    }, [dispatch]);



    const handleViewOrder = (node: any) => {
             alert("handle view order");
             //  dispatch(setActiveBusinessInterface("specificStoreInterface"));
              dispatch(setSpecificOrderData(node.data));
              dispatch(setActiveModal("orderedItemsModal"));
              dispatch(openActiveModal(true));
              // dispatch(setStorePreviewData(node.data));
    
              console.log("row data for view order", node.data)
           };
  



  const [rowData, setRowData] = useState<StorefrontRowData[]>([
    {
      id: 1,
      orderId: "1",
      orderSlug: "Slug",
      orderNumber: "1",
      orderAmount: "100",

      store: "store 1",

      noOfItems: 10,
      buyer: "buyer 1",
      orderStatus: "in transit",
    },
    {
      id: 2,
      orderId: "2",
      orderSlug: "Slug",
      orderNumber: "2",
      orderAmount: "100",

      store: "store 2",

      noOfItems: 10,
      buyer: "buyer 2",
      orderStatus: "in transit",
    },
    {
      id: 3,
      orderId: "3",
      orderSlug: "Slug",
      orderNumber: "1",
      orderAmount: "100",

      store: "store 1",

      noOfItems: 10,
      buyer: "buyer 1",
      orderStatus: "in transit",
    },
    {
      id: 4,
      orderId: "1",
      orderSlug: "Slug",
      orderNumber: "1",
      orderAmount: "100",

      store: "store 1",

      noOfItems: 10,
      buyer: "buyer 1",
      orderStatus: "in transit",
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
    { field: "orderNumber", headerName: "Order Number", filter: true },
    { field: "noOfItems", headerName: "No of items", filter: true },
    { field: "store", headerName: "Store", filter: true },
    { field: "buyer", headerName: "Buyer", filter: true },
    // { field: "dateCreated", filter: true, width: 100 },
    { field: "status", filter: true },
    // { field: "productName", headerName: "Product Name", filter: true },
    // { field: "category", headerName: "Category", filter: true },
    // { field: "brand", headerName: "brand", filter: true },
    // { field: "storeUrl", headerName: "Store Url", filter: true },

    // {
    //   field: "price",
    //   filter: true,
    //   valueFormatter: (word: ValueFormatterParams) =>
    //     word.value.charAt(0).toUpperCase() + word.value.slice(1).toLowerCase(),
    // },
    {
      field: "orderAmount",
      headerName: "Order Amount",
      valueFormatter: (p: ValueFormatterParams) =>
        "£" + p.value.toLocaleString(),
      width: 150,
      filter: true,
    },
    {
      field: "actions",
      width: 100,
      headerName: "",
      cellRenderer: (params: CustomCellRendererParams) => (
        <div
          className="orders-admin-vieworder"
          onClick={() => params.onViewOrder(params.node)}
        >
          <button>View Order</button>
        </div>
      ),
      cellRendererParams: {
        // onDelete: handleDelete,
        onViewOrder: handleViewOrder,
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
    <section className="orders-admin">
      <div className="orders-admin-container">
        <div className="orders-admin-subcontainer">
          <div className="orders-admin-header">
            <div>Order</div> <TabMenu />{" "}
           </div>
          <div className="orders-admin-table">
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
        </div>
      </div>
    </section>
  );
}

export default OrdersAdmin