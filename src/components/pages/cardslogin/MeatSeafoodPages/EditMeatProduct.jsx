import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload } from "lucide-react";
import seafood from "../../../../assets/seafood.jpg";

const meatCategories = ["MEAT", "POULTRY", "SEAFOOD"];

const EditMeatProductPage = () => {
  const navigate = useNavigate();
  const { productId } = useParams();

  const [formData, setFormData] = useState({
    productName: "",
    shortDescription: "",
    categoryId: "MEAT",
    price: "",
    stockQuantityKg: "",
    quantity: "",
    brand: "",
    cutType: "",
    keyFeatures: "",
    servingSize: "",
    storageInstruction: "",
    usage: "",
    energy: "",
    dietaryPreference: "NONVEG",
    marinated: false,
    packagingType: "",
    disclaimer: "",
    refundPolicy: "",
    shelfLife: "",
    status: "ACTIVE",
  });

  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------- Fetch Product by ID ----------------
  useEffect(() => {
    // if (!productId) return;

    const fetchProduct = async () => {
      try {
        // Replace with actual API call
        // const res = await api.get(`/vendor/product/${productId}`);

        const mockData = {
          productName: "Chicken Boneless",
          shortDescription: "Fresh chicken meat",
          price: 299,
          brand: "FreshFarm",
          categoryId: "MEAT",
          quantity: "500g",
          storageInstruction: "Keep refrigerated",
          packagingType: "Vacuum Pack",
          cutType: "Fillet",
          shelfLife: "3 days",
          stockQuantityKg: "10",
          images: [seafood],
        };

        setFormData({ ...formData, ...mockData });
        setExistingImages(mockData.images || []);
      } catch (err) {
        alert("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  // ---------------- Input Change Handler ----------------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  // ---------------- Image Upload Handler ----------------
  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const isMeatCategory = meatCategories.includes(formData.categoryId);

  // ---------------- Update Product Handler ----------------
  const handleUpdate = async () => {
    if (!formData.productName) {
      alert("Product name is required!");
      return;
    }

    setLoading(true);

    try {
      const updatedData = new FormData();
      Object.entries(formData).forEach(([key, value]) =>
        updatedData.append(key, value)
      );
      images.forEach((img) => updatedData.append("images", img));

      // Replace with real update API
      // await api.put(`/vendor/product/${productId}`, updatedData);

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
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-[clamp(1.4rem,4vw,2rem)] font-bold text-gray-900">
          Edit Product
        </h1>

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="px-5 py-2 bg-[#7c982d] text-white rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-70"
        >
          {loading ? "Updating..." : "Update Product"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* IMAGE SECTION */}
        <div className="w-full lg:w-[35%] bg-gray-50 border rounded-lg p-6 shadow">
          <h2 className="font-bold mb-4 text-gray-800">Product Images</h2>

          <img
            src={
              images[0]
                ? URL.createObjectURL(images[0])
                : existingImages[0] || seafood
            }
            className="w-full max-w-[280px] mx-auto aspect-square rounded-lg object-cover border mb-4"
            alt="Preview"
          />

          {/* Thumbnails */}
          {existingImages.length > 0 && images.length === 0 && (
            <div className="flex gap-2 flex-wrap mb-4">
              {existingImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-14 h-14 rounded-lg border object-cover"
                  alt="Thumbnail"
                />
              ))}
            </div>
          )}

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
          <div className="bg-gray-50 border rounded-lg p-6 shadow">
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
                rows="3"
                className="border p-3 rounded-lg"
                placeholder="Description"
              />
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="bg-gray-50 border rounded-lg p-6 shadow">
            <h2 className="font-bold mb-4 text-gray-900">
              Pricing & Inventory
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="categoryId"
                value={formData.categoryId}
                disabled
                className="border p-3 rounded-lg bg-gray-100"
              />

              <input
                type="number"
                name="price"
                placeholder="Price (₹) *"
                value={formData.price}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              />

              <input
                name="stockQuantityKg"
                placeholder="Stock Qty (kg)"
                value={formData.stockQuantityKg}
                onChange={handleChange}
                className="border p-3 rounded-lg col-span-2"
              />
            </div>
          </div>

          {/* Meat Details Section */}
          {isMeatCategory && (
            <div className="bg-gray-50 border rounded-lg p-6 shadow">
              <h2 className="font-bold mb-4 text-gray-900">
                Meat / Seafood Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="quantity"
                  placeholder="Quantity Pack *"
                  value={formData.quantity}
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
                  name="cutType"
                  value={formData.cutType}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                >
                  <option value="">Cut Type *</option>
                  <option>Breast</option>
                  <option>Leg</option>
                  <option>Whole</option>
                  <option>Fillet</option>
                  <option>Minced</option>
                </select>

                <input
                  name="servingSize"
                  placeholder="Serving Size"
                  value={formData.servingSize}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />
                <input
                  name="energy"
                  placeholder="Energy"
                  value={formData.energy}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                {/* Dietary Preference */}
                <div className="flex items-center gap-3 col-span-2">
                  <label className="font-medium text-gray-700">
                    Dietary Pref:
                  </label>

                  <label className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="dietaryPreference"
                      value="NONVEG"
                      checked={formData.dietaryPreference === "NONVEG"}
                      onChange={handleChange}
                    />{" "}
                    Non-Veg
                  </label>

                  <label className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="dietaryPreference"
                      value="VEG"
                      checked={formData.dietaryPreference === "VEG"}
                      onChange={handleChange}
                    />{" "}
                    Veg
                  </label>
                </div>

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
                  name="storageInstruction"
                  placeholder="Storage Instruction *"
                  value={formData.storageInstruction}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <input
                  name="packagingType"
                  placeholder="Packaging Type *"
                  value={formData.packagingType}
                  onChange={handleChange}
                  className="border p-3 rounded-lg"
                />

                <input
                  name="shelfLife"
                  placeholder="Shelf Life *"
                  value={formData.shelfLife}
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

export default EditMeatProductPage;
