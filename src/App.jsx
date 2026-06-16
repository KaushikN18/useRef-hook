import { useRef, useState } from "react";
import "./App.css";

function App() {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(
    "https://via.placeholder.com/200"
  );

  const [likes, setLikes] = useState(0);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="container">
      <div className="profile-card">
        <h1>Profile Picture Upload</h1>

        <img
          src={profileImage}
          alt="Profile"
          className="profile-image"
        />

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          style={{ display: "none" }}
        />

        <button
          className="upload-btn"
          onClick={handleUploadClick}
        >
          Upload Picture
        </button>

        <button
          className="like-btn"
          onClick={handleLike}
        >
          ❤️ Like
        </button>

        <h3>Likes: {likes}</h3>
      </div>
    </div>
  );
}

export default App;