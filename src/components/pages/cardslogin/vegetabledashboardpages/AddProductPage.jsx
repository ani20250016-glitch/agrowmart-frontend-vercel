// src/pages/cardslogin/vegetabledashboardpages/AddProductPage.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import appleMain from "../../../../assets/greenapple.png";
// FIX 1: Import required API functions
import { createProduct } from "../../../../api/productApi";
// FIX 2: Import apiClient for vendor profile
import apiClient from "../../../../api/apiClient";
const api = apiClient;

const AddProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productName: "",
    // FIX 3: Add categoryId state
    categoryId: "",
    dietaryPreference: "VEG",
    unit: "kg",
    weight: "",
    minPrice: "",
    maxPrice: "",
    disclaimer: "",
    shopName: "",
    shopAddress: "",
    country: "India",
    shelfLife: "",
  });

  // FIX 4: Add categories state
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load vendor profile and Categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Vendor Profile
        // FIX 5: Use /auth/me to fetch current user profile for shop details
        const profileRes = await api.get("/auth/me");
        const shop = profileRes.data;
        setFormData((prev) => ({
          ...prev,
          shopName: shop?.businessName || shop?.name || prev.shopName,
          shopAddress: shop?.address || prev.shopAddress,
          country: shop?.country || "India",
        }));

        // FIX 6: Mock Categories (Replace with actual API call if needed)
        // Note: Since you need a category, we mock a list if fetching from backend is complex.
        setCategories([
          { id: 1, name: "Root Vegetables" },
          { id: 2, name: "Leafy Greens" },
          { id: 3, name: "Fruits" },
          { id: 4, name: "Other" },
        ]);
      } catch (error) {
        console.error("Error loading vendor profile or categories:", error);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleSave = async () => {
    if (!formData.productName || images.length === 0 || !formData.categoryId) {
      alert(
        "Please add product name, select a category, and upload at least one image"
      );
      return;
    }

    setLoading(true);
    const data = new FormData();

    // Mapping frontend state to backend DTO fields (ProductCreateDTO)
    data.append("productName", formData.productName);
    // FIX 7: Send CategoryId
    data.append("categoryId", formData.categoryId);

    // FIX 8: shortDescription DTO ला आवश्यक आहे
    data.append(
      "shortDescription",
      `${formData.productName} - Freshly available.`
    );

    // FIX 9: Map fields to backend's veg-prefixed DTO fields
    data.append("vegUnit", formData.unit);
    data.append("vegWeight", formData.weight);

    if (formData.minPrice) data.append("vegMinPrice", formData.minPrice);
    if (formData.maxPrice) data.append("vegMaxPrice", formData.maxPrice);
    data.append("vegDisclaimer", formData.disclaimer);

    // Common fields
    data.append("shopName", formData.shopName);
    data.append("shopAddress", formData.shopAddress);
    data.append("country", formData.country);
    data.append("shelfLife", formData.shelfLife);
    data.append("dietaryPreference", formData.dietaryPreference);

    // Images
    images.forEach((img) => data.append("images", img));

    try {
      // FIX 10: Use createProduct function from productApi
      await createProduct(data);

      alert("Product Added Successfully!");
      // FIX 11: Redirect to the Product List page
      navigate("/vendor/vegetable/products");
    } catch (err) {
      console.error("Error adding product:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-[clamp(1.4rem,4vw,2rem)] font-bold text-gray-900">
          Add New Product
        </h1>

        <button
          onClick={handleSave}
          disabled={loading}
          className="px-5 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition disabled:opacity-70"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>

      {/* MAIN */}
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
              className="w-[280px] aspect-square rounded-lg object-cover border"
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
              className="px-4 py-2 bg-green-100 text-green-700 rounded-lg cursor-pointer hover:#b2d138"
            >
              Choose Images
            </label>

            {images.length > 0 && (
              <p className="mt-3 text-sm text-green-600">
                {images.length} selected
              </p>
            )}
          </div>
        </div>

        {/* RIGHT: FORM FIELDS */}
        <div className="flex-1 flex flex-col gap-6">
          {/* GENERAL INFO */}
          <div className="bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              General Information
            </h2>

            <div className="flex flex-col gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Product Name
                </label>
                <input
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="e.g. Fresh Green Apples"
                  required
                />
              </div>

              {/* FIX 12: Add Category Select */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Category*
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                >
                  <option value="" disabled>
                    Select a Category
                  </option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* dietaryPreference select */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Dietary Preference*
                </label>
                <select
                  name="dietaryPreference"
                  value={formData.dietaryPreference}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                >
                  <option value="VEG">VEG</option>
                  <option value="NON-VEG">NON-VEG</option>
                </select>
              </div>
            </div>
          </div>

          {/* ITEM DETAILS */}
          <div className="bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Item Details
            </h2>

            {/* Unit + Weight */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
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
                  <option value="kg">kg</option>
                  <option value="bunch">bunch</option>
                  <option value="piece">piece</option>
                  <option value="dozen">dozen</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Weight*
                </label>
                <input
                  type="text"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder='e.g. "Approx 500g", "1 kg"'
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            </div>

            {/* Price Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Min Price
                </label>
                <input
                  type="number"
                  name="minPrice"
                  value={formData.minPrice}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Optional"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Max Price
                </label>
                <input
                  type="number"
                  name="maxPrice"
                  value={formData.maxPrice}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Optional"
                />
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700">
                Disclaimer
              </label>
              <textarea
                name="disclaimer"
                rows="3"
                value={formData.disclaimer}
                onChange={handleChange}
                placeholder='e.g. "Weight may vary ±10%"'
                className="w-full p-3 border rounded-lg"
              />
            </div>

            {/* Shelf Life */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700">
                Shelf Life
              </label>
              <input
                type="text"
                name="shelfLife"
                value={formData.shelfLife}
                onChange={handleChange}
                placeholder='e.g. "Best consumed within 3 days"'
                className="w-full p-3 border rounded-lg"
              />
            </div>

            {/* Country */}
            <div className="mb-2">
              <label className="text-sm font-medium text-gray-700">
                Country*
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
              >
                <option value="India">India</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* SHOP DETAILS */}
          <div className="bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Shop Details
            </h2>

            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700">
                Shop Name*
              </label>
              <input
                name="shopName"
                value={formData.shopName}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Shop Address*
              </label>
              <textarea
                name="shopAddress"
                value={formData.shopAddress}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg bg-gray-50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
