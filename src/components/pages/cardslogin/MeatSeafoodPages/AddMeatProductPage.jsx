import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import seafood from "../../../../assets/bg.jpg";

const meatCategories = ["MEAT", "POULTRY", "SEAFOOD"];

const AddMeatProductPage = () => {
  const navigate = useNavigate();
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
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const isMeatCategory = meatCategories.includes(formData.categoryId);

  const handleSave = async () => {
    if (!formData.productName || !formData.categoryId || images.length === 0) {
      alert("Please fill required fields and upload images");
      return;
    }

    if (isMeatCategory) {
      const requiredMeatFields = [
        "quantity",
        "brand",
        "cutType",
        "storageInstruction",
        "packagingType",
        "shelfLife",
      ];
      for (let field of requiredMeatFields) {
        if (!formData[field]) {
          return alert(`Please fill required field: ${field}`);
        }
      }
    }

    setLoading(true);
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    images.forEach((img) => data.append("images", img));

    try {
      alert("Product Added Successfully!");
      navigate("/vendor/products");
    } catch (err) {
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-[clamp(1.4rem,4vw,2rem)] font-bold text-gray-900">
          Add New Product
        </h1>

        <button
          onClick={handleSave}
          disabled={loading}
          className="px-5 py-2 bg-[#7c982d] text-white rounded-lg font-semibold hover:bg-green-600 transition disabled:opacity-70"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-[35%] bg-white border rounded-lg p-6 shadow">
          <h2 className="font-bold mb-4 text-gray-800">Product Images</h2>

          <img
            src={images[0] ? URL.createObjectURL(images[0]) : seafood}
            className="w-full max-w-[280px] mx-auto aspect-square rounded-lg object-cover border mb-4"
          />

          <div className="flex gap-2 flex-wrap mb-4">
            {images.map((img, i) => (
              <img
                key={i}
                src={URL.createObjectURL(img)}
                className="w-14 h-14 rounded-lg border object-cover"
              />
            ))}
          </div>

          <div className="border-2 border-dashed rounded-lg p-6 text-center">
            <Upload className="mx-auto mb-2 text-[#7c982d]" />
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
              className="px-4 py-2 text-[#7c982d] rounded-lg cursor-pointer"
            >
              Select Images
            </label>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-6">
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
                placeholder="Description (optional)"
                rows="3"
                className="border p-3 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-gray-50 border rounded-lg p-6 shadow">
            <h2 className="font-bold mb-4 text-gray-900">
              Pricing & Inventory
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="categoryId"
                value="MEAT"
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
                  placeholder="Energy (e.g. 220 kcal)"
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

                <div className="flex items-center gap-2 col-span-2">
                  <input
                    type="checkbox"
                    name="marinated"
                    checked={formData.marinated}
                    onChange={handleChange}
                  />
                  <label>Marinated?</label>
                </div>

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

export default AddMeatProductPage;
