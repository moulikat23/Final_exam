import React, { useEffect, useState } from "react";
import axios from "axios";

function PhotoGallery() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://picsum.photos/v2/list?page=${page}&limit=6`)
      .then((response) => {
        setPhotos(response.data);
        setError("");
      })
      .catch(() => {
        setError("Failed to load images");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page]);

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-3">Photo Gallery</h3>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-danger text-center">{error}</p>}

      <div className="row">
        {photos.map((photo) => (
          <div className="col-md-4 mb-3" key={photo.id}>
            <img
              src={photo.download_url}
              alt={photo.author}
              className="img-fluid rounded"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          className="btn btn-secondary m-2"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <button
          className="btn btn-primary m-2"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default PhotoGallery;
