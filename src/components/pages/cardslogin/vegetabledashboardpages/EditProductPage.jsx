// src/pages/cardslogin/vegetabledashboardpages/EditProductPage.jsx

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload, Trash2, Loader2 } from "lucide-react";
import appleMain from "../../../../assets/bg3.jpeg";
// FIX 1: Import required API functions
import {
  getProductById,
  updateProduct,
  deleteProduct,
} from "../../../../api/productApi";
import apiClient from "../../../../api/apiClient";
const api = apiClient;

const EditProductPage = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();
  // FIX 2: Set base path for redirection
  const basePath = "/vendor/vegetable";

  const [formData, setFormData] = useState({
    productName: "",
    categoryId: "",
    dietaryPreference: "VEG",
    unit: "kg", // Maps to vegUnit
    weight: "", // Maps to vegWeight
    minPrice: "", // Maps to vegMinPrice
    maxPrice: "", // Maps to vegMaxPrice
    disclaimer: "", // Maps to vegDisclaimer
    shopName: "",
    shopAddress: "",
    country: "India",
    shelfLife: "",
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingCats, setLoadingCats] = useState(true);

  const [existingImages, setExistingImages] = useState([]);
  // FIX 3: Track the actual image URLs that need to be removed from the backend
  const [deletedExistingUrls, setDeletedExistingUrls] = useState([]);
  const [newImages, setNewImages] = useState([]);

  // Load categories + product data (only in edit mode)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // FIX 4: Mock Categories (Replace with actual API call if needed)
        setCategories([
          { id: 1, name: "Root Vegetables" },
          { id: 2, name: "Leafy Greens" },
          { id: 3, name: "Fruits" },
          { id: 4, name: "Other" },
        ]);

        if (isEditMode) {
          // FIX 5: Use getProductById from API client
          const prodRes = await getProductById(id);
          const prod = prodRes.data;
          const details = prod.details || {}; // Extract the nested VegetableDetail object

          // FIX 6: Map the nested VegetableDetail fields to state
          setFormData({
            productName: prod.productName || "",
            categoryId: prod.categoryId?.toString() || "",
            dietaryPreference: prod.productType || "VEGETABLE",
            unit: details.unit || "kg",
            weight: details.weight || "",
            minPrice: details.minPrice ?? "",
            maxPrice: details.maxPrice ?? "",
            disclaimer: details.disclaimer || "",
            shopName: details.shopName || "",
            shopAddress: details.shopAddress || "",
            country: details.country || "India",
            shelfLife: details.shelfLife || "",
          });

          // FIX 7: Map image URLs to objects. The URL acts as the identifier.
          const initialImages = (prod.imageUrls || []).map((url) => ({
            id: url, // Use the URL itself as the ID for simpler tracking
            url: url,
          }));
          setExistingImages(initialImages);
        }
      } catch (err) {
        console.error(err);
        alert("डेटा लोड होत नाही, पुन्हा प्रयत्न करा");
      } finally {
        setLoadingCats(false);
      }
    };

    fetchData();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewImageChange = (e) => {
    if (e.target.files) {
      setNewImages(Array.from(e.target.files));
    }
  };

  const removeNewImage = (index) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (imageUrl) => {
    // FIX 8: Track the actual URL which the backend expects in 'removeImageUrls'
    setDeletedExistingUrls((prev) => [...prev, imageUrl]);
    // Remove from local state using the URL
    setExistingImages((prev) => prev.filter((img) => img.url !== imageUrl));
  };

  // Main Save Function
  const handleSave = async () => {
    if (!formData.productName || !formData.categoryId) {
      alert("Product Name आणि Category आवश्यक आहेत!");
      return;
    }

    // Safety check: ensure at least one image remains/is being uploaded
    if (existingImages.length + newImages.length === 0) {
      alert("Product साठी कमीत कमी एक इमेज आवश्यक आहे!");
      return;
    }

    setLoading(true);
    const data = new FormData();

    // Map frontend fields to backend DTO fields (ProductUpdateDTO)
    data.append("productName", formData.productName);
    data.append("categoryId", formData.categoryId);
    // FIX 9: shortDescription DTO ला आवश्यक आहे
    data.append(
      "shortDescription",
      `${formData.productName} - Freshly updated.`
    );

    // FIX 10: Map fields to backend's veg-prefixed DTO fields
    data.append("vegWeight", formData.weight);
    data.append("vegUnit", formData.unit);
    data.append("vegMinPrice", formData.minPrice || "");
    data.append("vegMaxPrice", formData.maxPrice || "");
    data.append("vegDisclaimer", formData.disclaimer);

    // Common fields
    data.append("dietaryPreference", formData.dietaryPreference);
    data.append("shopName", formData.shopName);
    data.append("shopAddress", formData.shopAddress);
    data.append("country", formData.country);
    data.append("shelfLife", formData.shelfLife);

    // Append new images (images: List<MultipartFile>)
    newImages.forEach((file) => data.append("images", file));

    // FIX 11: Append deleted image URLs (removeImageUrls: List<String>)
    deletedExistingUrls.forEach((url) => data.append("removeImageUrls", url));

    try {
      // FIX 12: Use updateProduct from API client
      await updateProduct(id, data);
      alert("Product यशस्वीरीत्या अपडेट झाला!");
      // FIX 13: Redirect to the Product List page
      navigate(`${basePath}/products`);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "काहीतरी चूक झाली");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("खरंच डिलीट करायचं?")) return;
    try {
      // FIX 14: Use deleteProduct from API client
      await deleteProduct(id);
      alert("Product डिलीट झाला");
      // FIX 15: Redirect to the Product List page
      navigate(`${basePath}/products`);
    } catch (err) {
      alert("डिलीट करता आलं नाही");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {isEditMode ? "Edit Product" : "Add New Product"}
        </h1>
        <div className="flex flex-wrap gap-3">
          {isEditMode && (
            <button
              onClick={handleDelete}
              className="px-6 py-3 border-2 border-red-500 text-red-500 rounded-lg font-bold hover:bg-red-50"
            >
              Delete Product
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 disabled:opacity-70 flex items-center gap-2"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            {loading
              ? "Saving..."
              : isEditMode
              ? "Update Product"
              : "Add Product"}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT: IMAGES */}
        <div className="w-full lg:w-[35%] bg-white rounded-lg border p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Product Images
          </h2>

          <div className="w-full flex justify-center mb-4">
            <img
              src={
                existingImages[0]?.url ||
                (newImages[0] && URL.createObjectURL(newImages[0])) ||
                appleMain
              }
              className="w-[280px] aspect-square rounded-lg object-cover border"
              alt="Product preview"
            />
          </div>

          <div className="flex gap-2 flex-wrap mb-6">
            {existingImages.map((img) => (
              <div key={img.id} className="relative">
                <img
                  src={img.url}
                  className="w-14 h-14 rounded-lg border-2 border-green-500 object-cover"
                  alt="thumb"
                />
                <button
                  // FIX 16: Pass the URL to the handler
                  onClick={() => removeExistingImage(img.url)}
                  className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow"
                >
                  <Trash2 className="w-3 h-3 text-red-600" />
                </button>
              </div>
            ))}

            {newImages.map((file, i) => (
              <div key={i} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  className="w-14 h-14 rounded-lg border-2 border-green-500 object-cover"
                  alt="thumb"
                />
                <button
                  onClick={() => removeNewImage(i)}
                  className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow"
                >
                  <Trash2 className="w-3 h-3 text-red-600" />
                </button>
              </div>
            ))}
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">Upload Images</h3>

            <input
              id="editUploadInput"
              type="file"
              accept="image/*"
              multiple
              onChange={handleNewImageChange}
              className="hidden"
            />

            <label
              htmlFor="editUploadInput"
              className="px-4 py-2 bg-green-100 text-green-700 rounded-lg cursor-pointer hover:bg-green-200"
            >
              Choose Images
            </label>

            {newImages.length > 0 && (
              <p className="mt-3 text-sm text-green-600">
                {newImages.length} new image(s) selected
              </p>
            )}
          </div>
        </div>

        {/* RIGHT: FORM FIELDS */}
        <div className="flex-1 flex flex-col gap-6">
          {/* General Information */}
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
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Category*
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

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

          {/* Item Details */}
          <div className="bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Item Details
            </h2>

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

          {/* Shop Details */}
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

export default EditProductPage;
