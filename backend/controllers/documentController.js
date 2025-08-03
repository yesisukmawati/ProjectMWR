// Pastikan 'supabaseService.js' sesuai dengan nama file aslimu
const supabase = require('../services/supabaseService.js');
const uploadDocument = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const { title, description, file_url } = req.body;
    const { data, error } = await supabase.from("documents").insert([
      {
        title,
        description,
        file_url,
        uploaded_by: req.user.id,
      },
    ]);

    if (error) throw error;
    res.status(201).json({ message: "Uploaded successfully", data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getDocuments = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("documents")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { uploadDocument, getDocuments };
