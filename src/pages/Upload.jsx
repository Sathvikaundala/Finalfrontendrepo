import { useState } from "react";
import { uploadResource } from "../services/api";

function Upload() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async () => {
    if (!title.trim() || !category.trim() || !description.trim() || !file) {
      alert("Please fill title, category, description, and choose a file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("category", category.trim());
    formData.append("description", description.trim());
    formData.append("file", file);

    try {
      setIsUploading(true);
      const res = await uploadResource(formData);
      alert(res || "File uploaded successfully");
      setTitle("");
      setCategory("");
      setDescription("");
      setFile(null);
    } catch (err) {
      alert(`Upload failed: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Upload Resource</h2>

      <input
        className="form-control mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="file"
        className="form-control mb-2"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button className="btn btn-primary" onClick={handleUpload}>
        {isUploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}

export default Upload;