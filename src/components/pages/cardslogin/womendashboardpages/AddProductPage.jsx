import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import appleMain from "../../../../assets/bg.jpg";
import apiClient from "../../../../api/apiClient";
const api = apiClient; // Alias for backward compatibility

const WEP_CATEGORIES = [
  "Papad",
  "Pickle",
  "Spices",
  "Snacks",
  "Handmade",
  "Others",
];
const WEP_UNITS = ["kg", "packet", "jar", "box", "piece"];

const AddProductPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: "", // maps to productName now
    category: "",
    description: "",
    price: "",
    stock: 0,
    unit: "kg",
    imageUrls: "", // CSV
    isAvailable: true,
  });

  // local files selected by user
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // --------- Helpers for imageUrls CSV (split/join) ---------
  const getImageUrlList = () => {
    if (!formData.imageUrls) return [];
    return formData.imageUrls
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  };

  const setImageUrlList = (list = []) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: list.filter(Boolean).join(","),
    }));
  };
  // ---------------------------------------------------------

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  // When user selects files, store them and set imageUrls as placeholder filenames.
  // Replace with actual uploaded URLs when you implement file upload on server.
  const handleImageChange = (e) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setImages(files);

    // Use filenames as placeholder URLs for now
    const placeholderUrls = files.map((f) => f.name);
    setImageUrlList(placeholderUrls);
  };

  const validate = () => {
    const errs = [];
    if (!formData.productName.trim()) errs.push("Product name is required.");
    if (!formData.category) errs.push("Category is required.");
    if (!formData.description.trim()) errs.push("Description is required.");
    if (formData.price === "" || isNaN(Number(formData.price)))
      errs.push("Valid price is required.");
    if (formData.stock === "" || isNaN(Number(formData.stock)))
      errs.push("Valid stock is required.");
    if (!formData.unit) errs.push("Unit is required.");
    if (getImageUrlList().length === 0)
      errs.push("At least one image is required.");
    return errs;
  };

  const handleSave = async () => {
    const errors = validate();
    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();

      // Women Entrepreneur Product fields
      data.append("productName", formData.productName);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("price", String(formData.price));
      data.append("stock", String(formData.stock));
      data.append("unit", formData.unit);
      data.append("imageUrls", formData.imageUrls); // CSV
      data.append("isAvailable", String(formData.isAvailable));

      // Attach raw files as well so backend can process them (optional)
      images.forEach((f) => data.append("images", f, f.name));

      // Submit to women-entrepreneur endpoint (change if needed)
      await api.post("/women-entrepreneur/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Product Added Successfully!");
      navigate("/vendor/products");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-[clamp(1.4rem,4vw,2rem)] font-bold text-gray-900">
          Add Women Entrepreneur Product
        </h1>

        <button
          onClick={handleSave}
          disabled={loading}
          className=" sm:w-auto px-5 py-2 bg-[#7c982d] text-white rounded-lg font-semibold bg-[#7c982d] transition disabled:opacity-70"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT: IMAGES */}
        <div className="w-full lg:w-[35%] bg-white rounded-lg border p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Product Images
          </h2>

          {/* MAIN PREVIEW */}
          <div className="w-full flex justify-center mb-4">
            <img
              src={images[0] ? URL.createObjectURL(images[0]) : appleMain}
              className="w-[280px] max-w-full aspect-square rounded-lg object-cover border"
              alt="Product preview"
            />
          </div>

          {/* IMAGE THUMBNAILS */}
          <div className="flex gap-2 flex-wrap mb-6">
            {images.map((file, i) => (
              <img
                key={i}
                src={URL.createObjectURL(file)}
                className="w-14 h-14 rounded-lg border-2 border-green-500 object-cover"
                alt={`thumb-${i}`}
              />
            ))}
          </div>

          {/* UPLOAD INPUT */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">Upload Images</h3>

            <input
              id="uploadInput"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="hidden"
            />

            <label
              htmlFor="uploadInput"
              className="px-4 py-2 bg-green-100 bg-[#7c982d] rounded-lg cursor-pointer hover:#b2d138"
            >
              Choose Images
            </label>

            <p className="mt-3 text-sm text-gray-600">
              Image URLs (CSV):{" "}
              <span className="block text-xs text-gray-500 break-all">
                {formData.imageUrls || "—"}
              </span>
            </p>
            {images.length > 0 && (
              <p className="mt-2 text-sm text-green-600">
                {images.length} file(s) selected
              </p>
            )}
          </div>
        </div>

        {/* RIGHT: FORM FIELDS */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Product Details
            </h2>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Product Name*
                </label>
                <input
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  placeholder="e.g. Homemade Mango Pickle"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Category*
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                >
                  <option value="">Select Category</option>
                  {WEP_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Price (₹)*
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    placeholder="e.g. 149.00"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Stock*
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    placeholder="0"
                    min={0}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Unit*
                  </label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  >
                    {WEP_UNITS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    id="isAvailable"
                    name="isAvailable"
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-gray-300 accent-[#7c982d]"
                  />
                  <label
                    htmlFor="isAvailable"
                    className="text-sm font-medium text-gray-700"
                  >
                    Is Available
                  </label>
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700">
                    Description*
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={6}
                    className="w-full p-3 border rounded-lg resize-none"
                    placeholder="Long description..."
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    (Rich-text editor can be added later)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
