import { useState } from "react";
import axios from "axios";

function UploadResult() {
  const [file, setFile] = useState(null);

  const uploadFile = async () => {
    const formData = new FormData();

    formData.append(
      "result_type",
      "Regular"
    );

    formData.append(
      "branch",
      "CSE"
    );

    formData.append(
      "year",
      "3"
    );

    formData.append(
      "semester",
      "1"
    );

    formData.append(
      "file",
      file
    );

    await axios.post(
      "http://127.0.0.1:8000/results/upload",
      formData
    );

    alert("Uploaded");
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button
        onClick={uploadFile}
      >
        Upload
      </button>
    </div>
  );
}

export default UploadResult;