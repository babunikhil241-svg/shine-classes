import React, { useState, useEffect } from "react";
import axios from "axios";
import { UploadCloud, Plus, X } from "lucide-react"; // X आइकॉन क्लोज करने के लिए

const Gallery = ({ isAdmin }) => {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  
  // बड़ी फोटो दिखाने के लिए नई स्टेट
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await axios.get("http://localhost/shine-api/upload.php");
      setImages(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const onFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) return alert("Select image");
    if (!password) return alert("Enter admin password");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("password", password);

    try {
      await axios.post("http://localhost/shine-api/upload.php", formData);
      alert("Uploaded Successfully");
      setFile(null);
      setPreview(null);
      fetchImages();
    } catch (err) {
      alert("Upload Failed");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Shine Institute Gallery</h1>

      {isAdmin && (
        <div style={styles.adminPanel}>
          <h3><UploadCloud size={20} /> Add Image</h3>
          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.password}
          />
          <div style={styles.uploadFlex}>
            <label style={styles.customUpload}>
              <Plus size={24} />
              <input type="file" onChange={onFileChange} style={{ display: "none" }} />
            </label>
            {preview && <img src={preview} style={styles.previewImg} alt="preview" />}
            {file && (
              <button onClick={handleUpload} style={styles.uploadBtn}>Upload</button>
            )}
          </div>
        </div>
      )}

      {loading && <p style={{ textAlign: "center" }}>Loading images...</p>}

      <div style={styles.grid}>
        {images.map((img) => (
          <div
            key={img.id}
            style={styles.imageCard}
            // फोटो पर क्लिक करने पर उसे सेलेक्ट करें
            onClick={() => setSelectedImg(`http://localhost/shine-api/${img.image_path}`)}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector(".overlay").style.opacity = "1";
              e.currentTarget.querySelector("img").style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector(".overlay").style.opacity = "0";
              e.currentTarget.querySelector("img").style.transform = "scale(1)";
            }}
          >
            <img
              src={`http://localhost/shine-api/${img.image_path}`}
              style={styles.galleryImg}
              alt="Gallery"
            />
            <div className="overlay" style={styles.overlay}>
               <span style={{color: 'white', fontWeight: 'bold'}}>View Full Size</span>
            </div>
          </div>
        ))}
      </div>

      {/* ================= LIGHTBOX (बड़ी फोटो का व्यू) ================= */}
      {selectedImg && (
        <div style={styles.lightbox} onClick={() => setSelectedImg(null)}>
          <button style={styles.closeBtn} onClick={() => setSelectedImg(null)}>
            <X size={40} color="white" />
          </button>
          <img src={selectedImg} style={styles.fullImg} alt="Full view" />
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "40px", background: "#f3f4f6", minHeight: "100vh" },
  mainTitle: { textAlign: "center", marginBottom: "40px", color: "#333" },
  adminPanel: { background: "white", padding: "20px", borderRadius: "10px", marginBottom: "40px", maxWidth: "500px", margin: "auto", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
  password: { width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" },
  uploadFlex: { display: "flex", gap: "15px", alignItems: "center" },
  customUpload: { width: "60px", height: "60px", border: "2px dashed blue", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: "8px" },
  previewImg: { width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" },
  uploadBtn: { background: "blue", color: "white", border: "none", padding: "10px 20px", cursor: "pointer", borderRadius: "5px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" },
  imageCard: { position: "relative", height: "250px", overflow: "hidden", borderRadius: "12px", cursor: "pointer", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" },
  galleryImg: { width: "100%", height: "100%", objectFit: "cover", transition: "0.4s" },
  overlay: { 
    position: "absolute", top: "0", left: "0", width: "100%", height: "100%", 
    background: "rgba(0,0,0,0.4)", opacity: "0", transition: "0.4s", 
    display: "flex", alignItems: "center", justifyContent: "center" 
  },
  
  // --- Lightbox Styles ---
  lightbox: {
    position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
    background: "rgba(0,0,0,0.9)", display: "flex", alignItems: "center",
    justifyContent: "center", zIndex: 2000, padding: "20px"
  },
  fullImg: { maxWidth: "90%", maxHeight: "90%", borderRadius: "10px", boxShadow: "0 0 20px rgba(255,255,255,0.2)" },
  closeBtn: { position: "absolute", top: "20px", right: "20px", background: "none", border: "none", cursor: "pointer" }
};

export default Gallery;