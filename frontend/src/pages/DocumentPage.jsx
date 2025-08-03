// import React, { useEffect, useState } from "react";
// import DocumentCard from "../components/DocumentCard";
// import DocumentUpload from "../components/DocumentUpload";
// import { supabase } from "../supabaseClient";
// import { useUser } from "../utils/useUser";

// const DocumentPage = () => {
//   const { role } = useUser();
//   const [documents, setDocuments] = useState([]);

//   const fetchDocuments = async () => {
//     const { data, error } = await supabase
//       .from("documents")
//       .select("id, title, description, file_url, created_at, users(name)")
//       .order("created_at", { ascending: false });

//     if (!error) {
//       const docs = data.map((doc) => ({
//         id: doc.id,
//         title: doc.title,
//         description: doc.description,
//         file_url: doc.file_url,
//         uploader: doc.users?.name || "Unknown",
//         date: doc.created_at,
//       }));
//       setDocuments(docs);
//     }
//   };

//   useEffect(() => {
//     fetchDocuments();
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Document List</h1>

//       {role === "admin" && (
//         <DocumentUpload onUploadSuccess={fetchDocuments} />
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {documents.map((doc) => (
//           <DocumentCard key={doc.id} doc={doc} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DocumentPage;

// import React from "react";

// // Semua import lain kita matikan sementara
// // import DocumentCard from "../components/DocumentCard";
// // import DocumentUpload from "../components/DocumentUpload";
// // import { supabase } from "../supabaseClient";
// // import { useUser } from "../utils/useUser";

// const DocumentPage = () => {
//   // Semua logika kita matikan sementara
//   return (
//     <div className="flex h-screen w-full items-center justify-center bg-black p-8 text-white">
//       <div>
//         <h1 className="text-3xl font-bold">HALAMAN DOKUMEN (VERSI TES)</h1>
//         <p>
//           Jika teks ini muncul, berarti masalahnya 100% ada pada sistem
//           autentikasi (`useUser` atau `supabaseClient`).
//         </p>
//       </div>
//     </div>
//   );
// };

// export default DocumentPage;