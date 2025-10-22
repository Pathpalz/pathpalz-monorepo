import { useEffect, useState } from "react";
import { BiTrash } from "react-icons/bi";
import "./BankDetailOverview.css";
import EditBankDetails from "../../Modals/EditBankDetails/EditBankDetails";
import DeleteBankDetails from "../../Modals/DeleteBankDetails/DeleteBankDetails";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { DeleteUserBank, ListAllBanks } from "@/store/slices/auth";
import { BankType } from "@/interfaces/auth";
import toast from "react-hot-toast";
// Define the type for bank details
interface BankDetailOverviewType {
  SwitchLayoutFun: (param: string) => void;
}
interface BankDetail {
  id: number;
  name: string;
  accountNumber: string;
  bank: string;
}

function BankDetailOverview({ SwitchLayoutFun }: BankDetailOverviewType) {
  // Initialize bank details with proper types
  const [bankDetails, setBankDetails] = useState<BankDetail[]>([
    { id: 1, name: "Matt Luke", accountNumber: "123456789", bank: "Wema Bank" },
    {
      id: 2,
      name: "Jane Doe",
      accountNumber: "987654321",
      bank: "Zenith Bank",
    },
  ]);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [EditItem, setEditItem] = useState<BankType | null>(null);

  // State for "Select All" checkbox and selected rows
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const dispatch = useAppDispatch();
  const bankStore = useAppSelector((store) => store.auth.userbanks);

  // Handle "Select All" checkbox toggle
  const handleSelectAllChange = () => {
    setSelectAll(!selectAll);
    if (!selectAll) {
      setSelectedRows(bankDetails.map((item) => item.id));
    } else {
      setSelectedRows([]);
    }
  };

  // Handle individual row selection
  const handleSelectRowChange = (id: number) => {
    if (selectedRows[0] === id) {
      setSelectedRows([]);
    } else {
      setSelectedRows([id]);
    }
  };

  // Handle deletion of a bank detail
  const handleDelete = () => {
    if (selectedRows.length !== 1)
      return toast.error("Select account to delete");
    setDeleteModal(true);
  };

  // Handle editing of a bank detail (placeholder logic)
  const handleEdit = (id: number) => {
    const selectBankDetail = bankStore.data.find((v: BankType) => v.id === id);
    console.log("edit", selectBankDetail);
    if (typeof selectBankDetail !== "undefined") {
      setEditItem(selectBankDetail);
      setEditModal(true);
    } else {
      toast.error("Bank detail not found");
    }
  };

  // Handle saving the bank details (placeholder logic)
  const handleSave = () => {
    console.log("Save bank details:", bankDetails); // Here, you can implement the actual save logic (e.g., API call)
  };
  useEffect(() => {
    dispatch(ListAllBanks());
    return () => {};
  }, [dispatch]);

  return (
    <div className="bank-detail-overview">
      <div className="bank-detail-overview__header">
        <div className="bank-detail-overview__title">Your Bank Details</div>
        <div className="bank-detail-overview__add-button">
          <button
            className="bank-detail-overview__add-button__btn"
            onClick={() => SwitchLayoutFun("addBankDetails")}
          >
            Add bank
          </button>
        </div>
      </div>
      <div className="bank-detail-overview__table-container">
        {bankStore.data.length === 0 && !bankStore.loading ? (
          <div className="not-available">No Bank Account Found</div>
        ) : bankStore.data.length === 0 && bankStore.loading ? (
          <div className="not-available">Loading..</div>
        ) : (
          <table className="bank-detail-overview__table">
            <thead>
              <tr className="bank-detail-overview__table-row bank-detail-overview__table-row--header">
                <th className="bank-detail-overview__table-cell"></th>
                <th className="bank-detail-overview__table-cell">
                  Account Name
                </th>
                <th className="bank-detail-overview__table-cell">
                  Account Number
                </th>
                <th className="bank-detail-overview__table-cell">Bank</th>
                <th className="bank-detail-overview__table-cell">
                  <button
                    className="bank-detail-overview__button bank-detail-overview__button--delete"
                    onClick={handleDelete}
                  >
                    <BiTrash size={20} />
                  </button>
                </th>
              </tr>
            </thead>

            <tbody>
              {bankStore.data.map((data: BankType, index) => (
                <tr key={index} className="bank-detail-overview__table-row">
                  <td className="bank-detail-overview__table-cell">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(data.id)}
                      onChange={() => handleSelectRowChange(data.id)}
                      className="bank-detail-overview__checkbox"
                    />
                  </td>
                  <td className="bank-detail-overview__table-cell">
                    {data.account_name}
                  </td>
                  <td className="bank-detail-overview__table-cell">
                    {data.account_number}
                  </td>
                  <td className="bank-detail-overview__table-cell">
                    {data.bankName}
                  </td>
                  <td className="bank-detail-overview__table-cell">
                    <button
                      className=" bank-detail-overview__button--edit"
                      onClick={() => handleEdit(data.id)}
                    >
                      edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {/* <div className="bank-detail-overview__save-button-container">
          <button
            className="bank-detail-overview__button bank-detail-overview__button--save"
            onClick={handleSave}
          >
            Save
          </button>
        </div> */}
      </div>
      {EditItem && (
        <EditBankDetails
          isModalOpen={editModal}
          data={EditItem}
          bankId={EditItem?.id}
          isModalOpenFunc={setEditModal}
        />
      )}
      <DeleteBankDetails
        isModalOpen={deleteModal}
        setIsModalOpen={setDeleteModal}
        selectedRow={selectedRows}
        setSelectedRow={setSelectedRows}
      />
    </div>
  );
}

export default BankDetailOverview;
