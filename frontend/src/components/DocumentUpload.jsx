import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { v4 as uuidv4 } from "uuid";

const DocumentUpload = ({ onUploadSuccess }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file || !title) return;

    const fileExt = file.name.split(".").pop();
    const fileName = `${uuidv4()}.${fileExt}`;

    const { data, error: uploadError } = await supabase.storage
      .from("documents")
      .upload(fileName, file);

    if (uploadError) {
      alert("Upload failed!");
      return;
    }

    const fileUrl = `${process.env.REACT_APP_SUPABASE_URL}/storage/v1/object/public/documents/${fileName}`;

    const { error: insertError } = await supabase.from("documents").insert([
      {
        title,
        description,
        file_url: fileUrl,
        uploaded_by: (await supabase.auth.getUser()).data.user.id,
      },
    ]);

    if (insertError) {
      alert("Insert failed!");
      return;
    }

    setTitle("");
    setDescription("");
    setFile(null);
    onUploadSuccess();
  };

  return (
    <div className="mb-6 p-4 bg-gray-50 border rounded-xl">
      <h2 className="font-bold text-lg mb-2">Upload Document</h2>
      <input
        type="text"
        className="w-full border p-2 rounded mb-2"
        placeholder="Document Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full border p-2 rounded mb-2"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} className="mb-2" />
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={handleUpload}
      >
        Upload
      </button>
    </div>
  );
};

export default DocumentUpload;
