import React, { useState, useEffect } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useVendor } from "../../../context/VendorContext"; // Vendor Context Import
//import api from "../../api/ApiCalling";

export default function Products() {
  const navigate = useNavigate();
  const { vendor } = useVendor(); // Get vendor data
  const vendorType = vendor?.vendorType; // Get the specific vendor type

  const [products, setProducts] = useState([
    // Temporary Dummy Data for testing since API is commented out
    {
      id: "1",
      productName: "Fresh Carrots",
      categoryName: "Vegetable",
      stockQuantityKg: 50,
      price: 50.0,
      status: "Published",
      imageUrls: [],
    },
    {
      id: "2",
      productName: "A2 Cow Milk",
      categoryName: "Dairy",
      stockQuantityKg: 100,
      price: 65.5,
      status: "Draft",
      imageUrls: [],
    },
    {
      id: "3",
      productName: "Chicken Breast",
      categoryName: "Meat",
      stockQuantityKg: 30,
      price: 300.0,
      status: "Published",
      imageUrls: [],
    },
  ]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [loading, setLoading] = useState(false); // Changed to false to show dummy data initially

  useEffect(() => {
    // loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      // const response = await api.get("/products/vendor");
      // setProducts(response.data);
      setLoading(false);
    } catch (err) {
      // console.error("Load products error:", err.response || err);
      // alert("Failed to load products. Please login again.");
      // navigate("/vendor-login");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      // await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
      alert("Product deleted!");
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const getStatusColor = (status) => {
    if (status === "Published") return "bg-green-100 text-green-700";
    if (status === "Draft") return "bg-yellow-100 text-yellow-700";
    return "bg-gray-200 text-gray-600";
  };

  // ===========================================
  // Add Product Redirection Logic
  // ===========================================
  const handleAddProductClick = () => {
    let baseRoute = "";

    // Vendor Type नुसार base route निश्चित करा
    switch (vendorType) {
      case "VEGETABLE":
        baseRoute = "/dashboard/vegetable";
        break;
      case "DAIRY":
        baseRoute = "/dashboard/dairy";
        break;
      case "SEAFOODMEAT":
        baseRoute = "/dashboard/meat";
        break;
      case "WOMEN":
        baseRoute = "/dashboard/women";
        break;
      case "DOCTOR":
        // Doctors have no products, this should theoretically not be reachable
        return alert("Doctors do not manage products.");
      default:
        console.error("Unknown vendor type:", vendorType);
        return alert("Cannot determine dashboard route.");
    }

    // योग्य Add Product पेजवर navigate करा
    navigate(`${baseRoute}/add-product`);
  };

  // ===========================================
  // Edit Product Redirection Logic
  // ===========================================
  const handleEditClick = (productId) => {
    let baseRoute = "";

    // Vendor Type नुसार base route निश्चित करा
    switch (vendorType) {
      case "VEGETABLE":
        baseRoute = "/dashboard/vegetable";
        break;
      case "DAIRY":
        baseRoute = "/dashboard/dairy";
        break;
      case "SEAFOODMEAT":
        baseRoute = "/dashboard/meat";
        break;
      case "WOMEN":
        baseRoute = "/dashboard/women";
        break;
      case "DOCTOR":
        return alert("Doctors do not manage products.");
      default:
        console.error("Unknown vendor type:", vendorType);
        return alert("Cannot determine dashboard route.");
    }

    // योग्य Edit Product पेजवर navigate करा
    navigate(`${baseRoute}/edit-product/${productId}`);
  };

  const filtered = products.filter((p) => {
    const matchesSearch = p.productName
      ?.toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All Status" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-6 transition-all duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-6">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#7c982d] focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#7c982d] focus:outline-none"
          >
            <option>All Status</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </div>

        <button
          onClick={handleAddProductClick} // Add Logic
          className="flex items-center justify-center gap-2 bg-[#7c982d] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#ffff] hover:text-[#7c982d] transition-all text-sm sm:text-base"
        >
          <Plus className="w-5 h-5" /> Add Product
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Desktop */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          p.imageUrls && p.imageUrls.length > 0
                            ? p.imageUrls[0]
                            : "https://via.placeholder.com/60"
                        }
                        alt={p.productName}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {p.productName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {p.categoryName}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-700">
                    {p.stockQuantityKg}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    ₹{p.price}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        p.status
                      )}`}
                    >
                      {p.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditClick(p.id)} // Edit Logic
                        className="p-1.5 hover:bg-gray-100 rounded text-blue-600 transition"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 hover:bg-gray-100 rounded text-red-600 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="block sm:hidden p-4 space-y-4">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex gap-3">
                <img
                  src={
                    p.imageUrls && p.imageUrls.length > 0
                      ? p.imageUrls[0]
                      : "https://via.placeholder.com/80"
                  }
                  alt={p.productName}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-gray-900">
                    {p.productName}
                  </h3>
                  <p className="text-xs text-gray-500">{p.categoryName}</p>
                </div>
              </div>

              <div className="mt-3 text-sm text-gray-700 space-y-1">
                <p>
                  <span className="font-medium">Stock:</span>{" "}
                  {p.stockQuantityKg}
                </p>
                <p>
                  <span className="font-medium">Price:</span> ₹{p.price}
                </p>
                <p>
                  <span className="font-medium">Status:</span>{" "}
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(
                      p.status
                    )}`}
                  >
                    {p.status}
                  </span>
                </p>
              </div>

              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => handleEditClick(p.id)} // Edit Logic
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm"
                >
                  <Pencil className="w-4 h-4" /> Edit
                </button>

                <button
                  onClick={() => handleDelete(p.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
