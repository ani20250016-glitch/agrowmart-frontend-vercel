import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload } from "lucide-react";
import milk from "../../../../assets/milk.jpg";

// Should match your DB category for dairy products
const dairyCategories = ["DAIRY"];

const EditDairyProductPage = () => {
  const { id } = useParams(); // product ID from route
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: "",
    shortDescription: "",
    categoryId: "DAIRY",
    price: "",
    stockQuantityKg: "",
    volume: "",
    brand: "",
    fatContent: "",
    keyFeatures: "",
    servingSize: "",
    storageInstruction: "",
    usage: "",
    energy: "",
    dietaryPreference: "VEGETARIAN",
    packagingType: "",
    disclaimer: "",
    refundPolicy: "",
    shelfLife: "",
    status: "ACTIVE",
  });

  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]); // Show saved images
  const [loading, setLoading] = useState(false);

  const isDairyCategory = dairyCategories.includes(formData.categoryId);

  // Fetch Existing Product Data
  useEffect(() => {
    // if (!productId) return;

    const fetchData = async () => {
      try {
        // Replace this mock data with actual API call
        const mockProductData = {
          productName: "Amul Gold Milk",
          shortDescription: "Rich & Creamy Full Cream milk",
          price: 62,
          stockQuantityKg: 15,
          volume: "1 Liter",
          brand: "Amul",
          fatContent: "Full Cream",
          packagingType: "Plastic Bottle",
          shelfLife: "2 days",
          storageInstruction: "Keep Refrigerated",
          keyFeatures: "High-quality dairy milk",
          usage: "Ideal for drinking",
          energy: "150 kcal",
          disclaimer: "Consume within expiration",
          refundPolicy: "No refund if opened",
          status: "ACTIVE",
        };

        setFormData({ ...formData, ...mockProductData });
        setExistingImages([milk]); // Replace this with real image URLs
      } catch (err) {
        alert("Failed to load product details");
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleUpdate = async () => {
    if (!formData.productName || !formData.categoryId) {
      alert("Product Name and Category are required");
      return;
    }

    if (isDairyCategory) {
      const requiredDairyFields = [
        "volume",
        "brand",
        "fatContent",
        "packagingType",
        "storageInstruction",
        "shelfLife",
      ];
      for (let field of requiredDairyFields) {
        if (!formData[field]) {
          return alert(`Please fill required field: ${field}`);
        }
      }
    }

    setLoading(true);
    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    images.forEach((img) => data.append("images", img));

    try {
      alert("Product Updated Successfully!");
      navigate("/vendor/products");
    } catch (err) {
      alert("Failed to update product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-4 sm:px-6 lg:px-10 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-[clamp(1.4rem,4vw,2rem)] font-bold text-gray-900">
          Edit Product
        </h1>

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="px-5 py-2 bg-[#7c982d] text-white rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-70"
        >
          {loading ? "Saving..." : "Update Product"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* IMAGE SECTION */}
        <div className="w-full lg:w-[35%] bg-gary-50 border rounded-lg p-6 shadow">
          <h2 className="font-bold mb-4 text-gray-800">Product Images</h2>

          <img
            src={
              images[0]
                ? URL.createObjectURL(images[0])
                : existingImages[0] || milk
            }
            className="w-full max-w-[280px] mx-auto aspect-square rounded-lg object-cover border mb-4"
            alt="preview"
          />

          {/* existing images */}
          {existingImages.length > 0 && images.length === 0 && (
            <div className="flex gap-2 flex-wrap mb-4">
              {existingImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="existing"
                  className="w-14 h-14 rounded-lg border object-cover"
                />
              ))}
            </div>
          )}

          {/* newly selected images */}
          {images.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-4">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(img)}
                  alt="new"
                  className="w-14 h-14 rounded-lg border object-cover"
                />
              ))}
            </div>
          )}

          <div className="border-2 border-dashed rounded-lg p-6 text-center">
            <Upload className="mx-auto mb-2" />
            <input
              type="file"
              id="uploadImg"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <label
              htmlFor="uploadImg"
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg cursor-pointer"
            >
              Replace Images
            </label>
          </div>
        </div>

        {/* RIGHT SIDE FORMS */}
        <div className="flex-1 flex flex-col gap-6">
          {/* General Information */}
          <div className="bg-gary-50 border rounded-lg p-6 shadow">
            <h2 className="font-bold text-gray-900 mb-4">
              General Information
            </h2>

            <div className="flex flex-col gap-4">
              <input
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                className="border p-3 rounded-lg"
                placeholder="Product Name *"
              />

              <textarea
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleChange}
                placeholder="Description (optional)"
                rows="3"
                className="border p-3 rounded-lg"
              />
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="bg-gary-50 border rounded-lg p-6 shadow">
            <h2 className="font-bold mb-4 text-gray-900">
              Pricing & Inventory
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="categoryId"
                value="DAIRY"
                disabled
                className="border p-3 rounded-lg bg-gray-100 cursor-not-allowed"
              />

              <input
                type="number"
                name="price"
                step="0.01"
                placeholder="Price (₹) *"
                value={formData.price}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              />

              <input
                type="number"
                name="stockQuantityKg"
                step="0.1"
                placeholder="Stock Qty (kg)"
                value={formData.stockQuantityKg}
                onChange={handleChange}
                className="border p-3 rounded-lg col-span-2"
              />
            </div>
          </div>

          {/* Dairy Product Details */}
          {isDairyCategory && (
            <div className="bg-gary-50 border rounded-lg p-6 shadow">
              <h2 className="font-bold mb-4 text-gray-900">
                Dairy Product Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="volume"
                  placeholder="Volume (e.g. 1L Pack) *"
                  value={formData.volume}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <input
                  name="brand"
                  placeholder="Brand *"
                  value={formData.brand}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <select
                  name="fatContent"
                  value={formData.fatContent}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                >
                  <option value="">Fat Content *</option>
                  <option>Full Cream</option>
                  <option>Toned</option>
                  <option>Double Toned</option>
                  <option>Skimmed</option>
                </select>

                <select
                  name="packagingType"
                  value={formData.packagingType}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                >
                  <option value="">Packaging Type *</option>
                  <option>Plastic Bottle</option>
                  <option>Tetra Pack</option>
                  <option>Pouch</option>
                </select>

                <input
                  name="shelfLife"
                  placeholder="Shelf Life *"
                  value={formData.shelfLife}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <input
                  name="storageInstruction"
                  placeholder="Storage Instruction *"
                  value={formData.storageInstruction}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <textarea
                  name="keyFeatures"
                  placeholder="Key Features"
                  value={formData.keyFeatures}
                  rows="2"
                  onChange={handleChange}
                  className="border p-3 rounded-lg col-span-2"
                />

                <textarea
                  name="usage"
                  placeholder="Usage Tips"
                  value={formData.usage}
                  rows="2"
                  onChange={handleChange}
                  className="border p-3 rounded-lg col-span-2"
                />

                <input
                  name="energy"
                  placeholder="Energy (e.g. 150 kcal)"
                  value={formData.energy}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <textarea
                  name="disclaimer"
                  placeholder="Disclaimer"
                  value={formData.disclaimer}
                  rows="2"
                  onChange={handleChange}
                  className="border p-3 rounded-lg col-span-2"
                />

                <textarea
                  name="refundPolicy"
                  placeholder="Refund Policy"
                  value={formData.refundPolicy}
                  rows="2"
                  onChange={handleChange}
                  className="border p-3 rounded-lg col-span-2"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditDairyProductPage;
