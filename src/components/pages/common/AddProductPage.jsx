import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Loader2 } from "lucide-react";
import appleMain from "../../../assets/greenapple.png";
//import api from "../../services/api"; // Assuming api is correctly imported

// Utility function to determine product type based on category name (Backend logic)
const determineProductType = (categoryName) => {
  if (!categoryName) return "GENERAL";
  const name = categoryName.toUpperCase();
  if (name.includes("VEGETABLE") || name.includes("FRUIT")) return "VEGETABLE";
  if (
    name.includes("DAIRY") ||
    name.includes("MILK") ||
    name.includes("CHEESE")
  )
    return "DAIRY";
  if (
    name.includes("MEAT") ||
    name.includes("CHICKEN") ||
    name.includes("FISH") ||
    name.includes("MUTTON") ||
    name.includes("EGG")
  )
    return "MEAT";
  return "GENERAL";
};

const AddProductPage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [productType, setProductType] = useState("GENERAL");
  const [loading, setLoading] = useState(false);

  // Combine all fields from ProductCreateDTO into one state
  const [formData, setFormData] = useState({
    // Common Fields
    productName: "",
    shortDescription: "",
    categoryId: "",

    // Vendor Registration Info (Common for all detailed products)
    shopName: "",
    shopAddress: "",
    country: "",
    shelfLife: "",

    // Vegetable Fields
    vegWeight: "",
    vegUnit: "g",
    vegMinPrice: "",
    vegMaxPrice: "",
    vegDisclaimer: "",

    // Dairy Fields
    dairyQuantity: "",
    dairyPrice: "",
    dairyBrand: "",
    dairyIngredients: "",
    dairyPackagingType: "",
    dairyProductInfo: "",
    dairyUsageInfo: "",
    dairyUnit: "ml",
    dairyStorage: "",

    // Meat Fields
    meatQuantity: "",
    meatPrice: "",
    meatBrand: "",
    meatKeyFeatures: "",
    meatCutType: "",
    meatServingSize: "",
    meatStorageInstruction: "",
    meatUsage: "",
    meatEnergy: "",
    meatMarinated: false,
    meatPackagingType: "",
    meatDisclaimer: "",
    meatRefundPolicy: "",
  });

  const [images, setImages] = useState([]);
  const [categoryMap, setCategoryMap] = useState({});

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => {
        setCategories(res.data);
        const map = res.data.reduce((acc, cat) => {
          acc[cat.id] = cat.name;
          return acc;
        }, {});
        setCategoryMap(map);
      })
      .catch((err) => {
        console.error("Failed to load categories:", err);
        // 500 Internal Server Error असल्यास, हा अलर्ट दिसेल
        alert("Failed to load categories. Check server logs/Database.");
      });
  }, []);

  useEffect(() => {
    const catName = categoryMap[formData.categoryId];
    setProductType(determineProductType(catName));
  }, [formData.categoryId, categoryMap]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const validateForm = () => {
    if (
      !formData.productName ||
      !formData.categoryId ||
      !formData.shopName ||
      !formData.shopAddress ||
      images.length === 0
    ) {
      alert(
        "Please fill Product Name, Category, Shop Info, and upload at least one image."
      );
      return false;
    }

    if (
      productType === "VEGETABLE" &&
      (!formData.vegWeight || !formData.vegMinPrice)
    ) {
      alert("Please fill Weight and Min Price for Vegetable product.");
      return false;
    }
    if (
      productType === "DAIRY" &&
      (!formData.dairyQuantity || !formData.dairyPrice)
    ) {
      alert("Please fill Quantity and Price for Dairy product.");
      return false;
    }
    if (
      productType === "MEAT" &&
      (!formData.meatQuantity || !formData.meatPrice)
    ) {
      alert("Please fill Quantity and Price for Meat product.");
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setLoading(true);
    const data = new FormData();

    // 1. Common Fields
    data.append("productName", formData.productName);
    data.append("shortDescription", formData.shortDescription);
    data.append("categoryId", formData.categoryId);
    images.forEach((img) => data.append("images", img));

    // 2. Vendor Fields (Common to all detail entities)
    data.append("shopName", formData.shopName);
    data.append("shopAddress", formData.shopAddress);
    data.append("country", formData.country);
    data.append("shelfLife", formData.shelfLife);

    // 3. Type-Specific Fields
    switch (productType) {
      case "VEGETABLE":
        data.append("vegWeight", formData.vegWeight);
        data.append("vegUnit", formData.vegUnit);
        data.append("vegMinPrice", formData.vegMinPrice);
        data.append("vegMaxPrice", formData.vegMaxPrice || 0);
        data.append("vegDisclaimer", formData.vegDisclaimer);
        break;
      case "DAIRY":
        data.append("dairyQuantity", formData.dairyQuantity);
        data.append("dairyPrice", formData.dairyPrice);
        data.append("dairyBrand", formData.dairyBrand);
        data.append("dairyIngredients", formData.dairyIngredients);
        data.append("dairyPackagingType", formData.dairyPackagingType);
        data.append("dairyProductInfo", formData.dairyProductInfo);
        data.append("dairyUsageInfo", formData.dairyUsageInfo);
        data.append("dairyUnit", formData.dairyUnit);
        data.append("dairyStorage", formData.dairyStorage);
        break;
      case "MEAT":
        data.append("meatQuantity", formData.meatQuantity);
        data.append("meatPrice", formData.meatPrice);
        data.append("meatBrand", formData.meatBrand);
        data.append("meatKeyFeatures", formData.meatKeyFeatures);
        data.append("meatCutType", formData.meatCutType);
        data.append("meatServingSize", formData.meatServingSize);
        data.append("meatStorageInstruction", formData.meatStorageInstruction);
        data.append("meatUsage", formData.meatUsage);
        data.append("meatEnergy", formData.meatEnergy);
        data.append("meatMarinated", formData.meatMarinated);
        data.append("meatPackagingType", formData.meatPackagingType);
        data.append("meatDisclaimer", formData.meatDisclaimer);
        data.append("meatRefundPolicy", formData.meatRefundPolicy);
        break;
      default:
        break;
    }

    try {
      await api.post("/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Product Added Successfully!");
      navigate("/vendor/products");
    } catch (err) {
      console.error("API Error:", err.response || err);
      alert(err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  // --- Renderers for Type-Specific Fields ---

  const renderVendorFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Shop Name *</label>
        <input
          name="shopName"
          value={formData.shopName}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="Your Shop Name"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Shop Address *
        </label>
        <input
          name="shopAddress"
          value={formData.shopAddress}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="Shop/Warehouse Address"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Country *</label>
        <input
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. India"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Shelf Life (Days) *
        </label>
        <input
          name="shelfLife"
          type="number"
          value={formData.shelfLife}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 7"
          required
        />
      </div>
    </div>
  );

  const renderVegetableFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Weight *</label>
        <input
          name="vegWeight"
          value={formData.vegWeight}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 100"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Unit *</label>
        <select
          name="vegUnit"
          value={formData.vegUnit}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        >
          <option value="g">Grams (g)</option>
          <option value="kg">Kilograms (kg)</option>
          <option value="piece">Piece (Pcs)</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Min Price (₹) *
        </label>
        <input
          name="vegMinPrice"
          type="number"
          step="0.01"
          value={formData.vegMinPrice}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 50"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Max Price (₹)
        </label>
        <input
          name="vegMaxPrice"
          type="number"
          step="0.01"
          value={formData.vegMaxPrice}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 100"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">Disclaimer</label>
        <textarea
          name="vegDisclaimer"
          rows="2"
          value={formData.vegDisclaimer}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg resize-none"
          placeholder="E.g., Organic, locally sourced."
        />
      </div>
    </div>
  );

  const renderDairyFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Quantity *</label>
        <input
          name="dairyQuantity"
          value={formData.dairyQuantity}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 500"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Unit *</label>
        <select
          name="dairyUnit"
          value={formData.dairyUnit}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        >
          <option value="ml">Milliliters (ml)</option>
          <option value="litre">Litre</option>
          <option value="g">Grams (g)</option>
          <option value="kg">Kilograms (kg)</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Price (₹) *</label>
        <input
          name="dairyPrice"
          type="number"
          step="0.01"
          value={formData.dairyPrice}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 30"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Brand</label>
        <input
          name="dairyBrand"
          value={formData.dairyBrand}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Amul"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">Ingredients</label>
        <textarea
          name="dairyIngredients"
          rows="2"
          value={formData.dairyIngredients}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg resize-none"
          placeholder="E.g., Pasteurised Toned Milk, Vitamin A, Vitamin D."
        />
      </div>

      {/* Additional Dairy Fields */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Packaging Type
        </label>
        <input
          name="dairyPackagingType"
          value={formData.dairyPackagingType}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Pouch"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Storage</label>
        <input
          name="dairyStorage"
          value={formData.dairyStorage}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Refrigerate at 4°C"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">
          Product Information
        </label>
        <textarea
          name="dairyProductInfo"
          rows="2"
          value={formData.dairyProductInfo}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg resize-none"
        />
      </div>
    </div>
  );

  const renderMeatFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Quantity *</label>
        <input
          name="meatQuantity"
          value={formData.meatQuantity}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 500"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Price (₹) *</label>
        <input
          name="meatPrice"
          type="number"
          step="0.01"
          value={formData.meatPrice}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 250"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Brand</label>
        <input
          name="meatBrand"
          value={formData.meatBrand}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Licious"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Cut Type</label>
        <input
          name="meatCutType"
          value={formData.meatCutType}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Curry Cut"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">
          Key Features
        </label>
        <textarea
          name="meatKeyFeatures"
          rows="2"
          value={formData.meatKeyFeatures}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg resize-none"
          placeholder="E.g., Farm fresh, antibiotic-free."
        />
      </div>

      {/* Additional Meat Fields */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Serving Size
        </label>
        <input
          name="meatServingSize"
          value={formData.meatServingSize}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Serves 2-3"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Storage Instruction
        </label>
        <input
          name="meatStorageInstruction"
          value={formData.meatStorageInstruction}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Keep frozen below -18°C"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Usage</label>
        <input
          name="meatUsage"
          value={formData.meatUsage}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Cook thoroughly before consumption"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Energy (kcal)
        </label>
        <input
          name="meatEnergy"
          value={formData.meatEnergy}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 165 per 100g"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Packaging Type
        </label>
        <input
          name="meatPackagingType"
          value={formData.meatPackagingType}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. Vacuum Sealed Tray"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="meatMarinated"
          checked={formData.meatMarinated}
          onChange={handleChange}
          className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
        />
        <label className="text-sm font-medium text-gray-700">Marinated?</label>
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">
          Refund Policy
        </label>
        <input
          name="meatRefundPolicy"
          value={formData.meatRefundPolicy}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          placeholder="e.g. 24 hour replacement policy"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">Disclaimer</label>
        <textarea
          name="meatDisclaimer"
          rows="2"
          value={formData.meatDisclaimer}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg resize-none"
          placeholder="Any warnings or specific handling instructions."
        />
      </div>
    </div>
  );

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
          className="px-5 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition disabled:opacity-70 flex items-center gap-2"
        >
          {loading && <Loader2 className="w-5 h-5 animate-spin" />}
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>

      {/* MAIN LAYOUT - Added max-w-full and overflow-x-hidden for mobile fix */}
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-full overflow-x-hidden">
        {/* LEFT SIDE: IMAGES & BASIC INFO */}
        <div className="w-full lg:w-[35%] flex flex-col gap-6">
          {/* IMAGES */}
          <div className="card-responsive bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-bold mb-4 text-gray-900">
              Product Images
            </h2>
            <div className="w-full flex justify-center mb-4">
              <img
                src={images[0] ? URL.createObjectURL(images[0]) : appleMain}
                alt="Main Preview"
                className="w-[280px] aspect-square rounded-lg object-cover border"
              />
            </div>
            <div className="flex gap-2 flex-wrap mb-6">
              {images.slice(1).map((file, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(file)}
                  className="w-14 h-14 rounded-lg border-2 border-green-500 object-cover"
                />
              ))}
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-700 mb-1">
                Upload Images
              </h3>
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
                className="px-4 py-2 bg-green-100 text-green-700 rounded-lg cursor-pointer hover:bg-green-200 inline-block"
              >
                Choose Images
              </label>
              {images.length > 0 && (
                <p className="mt-3 text-sm text-green-600">
                  {images.length} image(s) selected
                </p>
              )}
            </div>
          </div>

          {/* GENERAL INFO (Category and Basic Description) */}
          <div className="card-responsive bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-bold text-gray-900 mb-4">
              General Information
            </h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Product Name *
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
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Category *
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="">Select Category</option>
                  {/* CRITICAL FIX: Categories now loaded from API if database has data */}
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({determineProductType(cat.name)})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Short Description
                </label>
                <textarea
                  name="shortDescription"
                  rows="3"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg resize-none focus:ring-2 focus:ring-green-500"
                  placeholder="Describe your product briefly..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: VENDOR AND TYPE-SPECIFIC DETAILS - Added min-w-0 for mobile fix */}
        <div className="flex-1 flex flex-col gap-6 w-full min-w-0">
          {/* VENDOR DETAILS */}
          <div className="card-responsive bg-white rounded-lg border p-6 shadow-sm">
            <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-bold mb-4 text-gray-900">
              Vendor/Shop Information
            </h2>
            {renderVendorFields()}
          </div>

          {/* TYPE SPECIFIC FIELDS */}
          {productType === "VEGETABLE" && (
            <div className="card-responsive bg-white rounded-lg border p-6 shadow-sm">
              <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-bold mb-4 text-green-700">
                🥬 Vegetable/Fruit Details
              </h2>
              {renderVegetableFields()}
            </div>
          )}

          {productType === "DAIRY" && (
            <div className="card-responsive bg-white rounded-lg border p-6 shadow-sm">
              <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-bold mb-4 text-blue-700">
                🥛 Dairy Details
              </h2>
              {renderDairyFields()}
            </div>
          )}

          {productType === "MEAT" && (
            <div className="card-responsive bg-white rounded-lg border p-6 shadow-sm">
              <h2 className="text-[clamp(1.1rem,2vw,1.4rem)] font-bold mb-4 text-red-700">
                🥩 Meat/Seafood/Egg Details
              </h2>
              {renderMeatFields()}
            </div>
          )}

          {productType === "GENERAL" && formData.categoryId && (
            <div className="card-responsive bg-yellow-50 rounded-lg border border-yellow-300 p-6 shadow-sm">
              <p className="font-semibold text-yellow-800">
                No specific fields required for this category type (
                {categoryMap[formData.categoryId]})
              </p>
              <p className="text-sm text-yellow-700 mt-1">
                General product details will be used.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
