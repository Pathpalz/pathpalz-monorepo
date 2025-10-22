import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import "./TextEditorCustomiseStore"


interface TextEditorProps {
  text: string;
  handleTextChange: (value: string) => void;
}


const TextEditorCustomiseStore: React.FC<TextEditorProps> = ({
  text,
  handleTextChange,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  text: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleTextChange: any;
}) => {
  // const dispatch = useAppDispatch();

  // const toolbarOptions = ["bold", "italic"];

   const toolbarOptions = [
     [{ font: [] }],
     [{ color: [] }],
     [{ size: ["small", false, "large", "huge"] }], // custom dropdown
     ["bold", "italic"],
    //  [{ list: "ordered" }, { list: "bullet" }],
    //  [{ indent: "-1" }, { indent: "+1" }], // outdent/indent
     [{ align: [] }],
    //  ["link", "image"],
     ["clean"], // remove formatting button
   ];


  // const toolbarOptions:any = [
  //   // [{ size: ["small", false, "large", "huge"] }], // custom dropdown for font size
  //   // // ["bold", "italic"], // bold and italic options
  // ];


  const modular = {
    toolbar: toolbarOptions,
  };

  return (
    <div>
      <ReactQuill
        modules={modular}
        // style={{ height: "00px" }}
        value={text}
        theme="snow"
        onChange={handleTextChange}
      />
    </div>
  );
};

export default TextEditorCustomiseStore;
