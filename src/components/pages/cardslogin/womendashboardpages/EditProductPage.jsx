//women empowerment
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload, X, Loader2 } from "lucide-react";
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

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(isEditMode); // load only in edit mode
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    description: "",
    price: "",
    stock: 0,
    unit: "kg",
    imageUrls: "", // CSV
    isAvailable: true,
  });

  // existingImages: array of { id?, url } or simple urls (we normalize to objects)
  const [existingImages, setExistingImages] = useState([]);
  const [deletedExistingIds, setDeletedExistingIds] = useState([]);

  // newly selected files + previews
  const [newFiles, setNewFiles] = useState([]); // File[]
  const [newPreviews, setNewPreviews] = useState([]); // dataURLs or objectUrls

  // categories for select (optional)
  const [categories, setCategories] = useState([]);

  // helpers for imageUrls CSV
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

  // load product + categories when editing
  useEffect(() => {
    if (!isEditMode) return;

    const load = async () => {
      try {
        setLoading(true);

        // fetch categories (optional)
        try {
          const cRes = await api.get("/categories");
          setCategories(cRes.data || []);
        } catch (e) {
          // ignore if categories fail
          setCategories([]);
        }

        // fetch product
        const res = await api.get(`/women-entrepreneur/products/${id}`);
        const prod = res.data;

        // fill form
        setFormData((prev) => ({
          ...prev,
          productName: prod.productName ?? prev.productName,
          category: prod.category ?? prev.category,
          description:
            prod.description ?? prod.shortDescription ?? prev.description,
          price: prod.price ?? prev.price,
          stock: prod.stock ?? prev.stock,
          unit: prod.unit ?? prev.unit,
          imageUrls: Array.isArray(prod.imageUrls)
            ? prod.imageUrls.join(",")
            : prod.imageUrls ?? prev.imageUrls,
          isAvailable:
            typeof prod.isAvailable === "boolean"
              ? prod.isAvailable
              : prev.isAvailable,
        }));

        // normalize existing images to { id, url }
        let imgs = [];
        if (Array.isArray(prod.images)) {
          imgs = prod.images.map((it, idx) =>
            typeof it === "string"
              ? { id: `u-${idx}`, url: it }
              : { id: it.id ?? `i-${idx}`, url: it.url ?? it }
          );
        } else if (prod.imageUrls && Array.isArray(prod.imageUrls)) {
          imgs = prod.imageUrls.map((u, idx) => ({ id: `url-${idx}`, url: u }));
        } else if (prod.imageUrl) {
          imgs = [{ id: "main", url: prod.imageUrl }];
        }
        setExistingImages(imgs);
      } catch (err) {
        console.error("Failed to load product:", err);
        alert("Failed to load product data.");
        navigate("/vendor/products");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, isEditMode, navigate]);

  // handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  // handle new file selection
  const handleNewFiles = (e) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setNewFiles((prev) => [...prev, ...files]);

    // create previews (using object URLs)
    const previews = files.map((f) => URL.createObjectURL(f));
    setNewPreviews((prev) => [...prev, ...previews]);

    // use filenames as placeholder URLs if user hasn't set imageUrls
    if (!formData.imageUrls) {
      setImageUrlList(files.map((f) => f.name));
    }
  };

  // remove a newly selected image
  const removeNewFile = (index) => {
    // revoke object URL to avoid leaks
    const url = newPreviews[index];
    if (url) URL.revokeObjectURL(url);

    setNewFiles((prev) => prev.filter((_, i) => i !== index));
    setNewPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // remove existing image (mark for deletion)
  const removeExistingImage = (imgId) => {
    setExistingImages((prev) => prev.filter((img) => img.id !== imgId));
    setDeletedExistingIds((prev) => [...prev, imgId]);
  };

  // validate same rules as add
  const validate = () => {
    const errs = [];
    if (!formData.productName?.trim()) errs.push("Product name is required.");
    if (!formData.category) errs.push("Category is required.");
    if (!formData.description?.trim()) errs.push("Description is required.");
    if (formData.price === "" || isNaN(Number(formData.price)))
      errs.push("Valid price is required.");
    if (formData.stock === "" || isNaN(Number(formData.stock)))
      errs.push("Valid stock is required.");
    if (!formData.unit) errs.push("Unit is required.");
    if (
      existingImages.length + newPreviews.length === 0 &&
      getImageUrlList().length === 0
    )
      errs.push("At least one image is required.");
    return errs;
  };

  // handle save/update
  const handleSave = async () => {
    const errors = validate();
    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }

    setSaving(true);
    try {
      const data = new FormData();
      data.append("productName", formData.productName);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("price", String(formData.price));
      data.append("stock", String(formData.stock));
      data.append("unit", formData.unit);
      data.append("imageUrls", formData.imageUrls || "");
      data.append("isAvailable", String(formData.isAvailable));

      // append new files
      newFiles.forEach((f) => data.append("images", f, f.name));

      // append deleted existing ids (if any)
      if (deletedExistingIds.length)
        data.append("deletedImageIds", JSON.stringify(deletedExistingIds));

      // choose PUT endpoint for edit
      if (isEditMode) {
        await api.put(`/women-entrepreneur/products/${id}`, data);
        alert("Product updated successfully!");
      } else {
        await api.post("/women-entrepreneur/products", data);
        alert("Product added successfully!");
      }

      navigate("/vendor/products");
    } catch (err) {
      console.error("Save failed:", err);
      alert(err?.response?.data?.message || "Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // When unmounting, revoke object URLs to avoid leaks
  useEffect(() => {
    return () => {
      newPreviews.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch (_) {}
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-green-600" />
      </div>
    );
  }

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
            disabled={saving}
            className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 disabled:opacity-70 flex items-center gap-2"
          >
            {saving && <Loader2 className="w-5 h-5 animate-spin" />}
            {saving ? "Saving..." : "Save Product"}
          </button>
        </div>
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
              src={
                newPreviews[0]
                  ? newPreviews[0]
                  : existingImages[0]?.url
                  ? existingImages[0].url
                  : appleMain
              }
              className="w-[280px] max-w-full aspect-square rounded-lg object-cover border"
              alt="Product preview"
            />
          </div>

          {/* IMAGE THUMBNAILS */}
          <div className="flex gap-2 flex-wrap mb-6">
            {existingImages.map((img) => (
              <div key={img.id} className="relative">
                <img
                  src={img.url}
                  className="w-14 h-14 rounded-lg border-2 border-green-500 object-cover"
                  alt={`existing-${img.id}`}
                />
                <button
                  title="Remove"
                  onClick={() => removeExistingImage(img.id)}
                  className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow"
                >
                  <X className="w-3 h-3 text-red-600" />
                </button>
              </div>
            ))}

            {newPreviews.map((p, i) => (
              <div key={`new-${i}`} className="relative">
                <img
                  src={p}
                  className="w-14 h-14 rounded-lg border-2 border-green-500 object-cover"
                  alt={`new-${i}`}
                />
                <button
                  title="Remove"
                  onClick={() => removeNewFile(i)}
                  className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow"
                >
                  <X className="w-3 h-3 text-red-600" />
                </button>
              </div>
            ))}
          </div>

          {/* UPLOAD INPUT */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-700 mb-1">Upload Images</h3>

            <input
              id="editUploadInput"
              type="file"
              accept="image/*"
              multiple
              onChange={handleNewFiles}
              className="hidden"
            />

            <label
              htmlFor="editUploadInput"
              className="px-4 py-2 bg-green-100 text-green-700 rounded-lg cursor-pointer hover:bg-green-200"
            >
              Choose Images
            </label>

            <p className="mt-3 text-sm text-gray-600">
              Image URLs (CSV):{" "}
              <span className="block text-xs text-gray-500 break-all">
                {formData.imageUrls || "—"}
              </span>
            </p>
            <p className="mt-2 text-sm text-green-600">
              {existingImages.length + newPreviews.length} image(s) total
            </p>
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
                  {categories.map((c) => (
                    <option key={`cat-${c.id}`} value={c.id}>
                      {c.name}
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
                    className="h-4 w-4 rounded border-gray-300"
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

          {/* Image URLs editor */}
          <div className="bg-white rounded-lg border p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Image URLs (CSV)</h3>
            <input
              name="imageUrls"
              value={formData.imageUrls}
              onChange={handleChange}
              placeholder="https://..., https://..."
              className="w-full p-3 border rounded-lg"
            />
            <p className="text-xs text-gray-400 mt-2">
              You can paste comma-separated hosted image URLs. Filenames from
              uploaded files are used as placeholders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProductPage;
