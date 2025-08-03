import React from "react";
import { Download, FileText } from "lucide-react";

const DocumentCard = ({ doc }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md flex items-start justify-between hover:shadow-lg transition">
      <div className="flex items-start gap-4">
        <FileText className="w-8 h-8 text-blue-600 mt-1" />
        <div>
          <h2 className="font-semibold text-lg">{doc.title}</h2>
          <p className="text-sm text-gray-500">{doc.description}</p>
          <p className="text-xs text-gray-400 mt-1">
            Uploaded by: {doc.uploader} · {new Date(doc.date).toLocaleDateString()}
          </p>
        </div>
      </div>
      <a
        href={doc.file_url}
        download
        className="text-blue-600 hover:text-blue-800"
        title="Download"
      >
        <Download className="w-6 h-6" />
      </a>
    </div>
  );
};

export default DocumentCard;
