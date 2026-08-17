import { ImagePlus } from "lucide-react";

export default function ProductImageUploader({ image }) {
  return (
    <div className="admin-uploader">
      {image ? <img src={image} alt="Current product" /> : <ImagePlus />}
      <div>
        <b>Product images</b>
        <p>
          Choose product imagery. Upload storage will connect to the future
          backend.
        </p>
        <button type="button" className="admin-button secondary">
          Choose Images
        </button>
      </div>
    </div>
  );
}
