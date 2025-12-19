import { useVendor } from "../../context/VendorContext"; // Correct path is ../../
import DairyDashboard from "./dairydashboardpages/DairyDashboard.jsx";
import DoctorDashboard from "./doctordashboardpages/DoctorDashboard.jsx";
import MeatDashboard from "./MeatSeafoodPages/MeatDashboard.jsx"; // Assuming MeatSeafoodPages is a sibling of dashboard in /pages/
import VegetableDashboard from "./vegetabledashboardpages/VegetableDashboard.jsx";
import WomenDashboard from "./womendashboardpages/WomenDashboard.jsx";

export default function Dashboard() {
  const { vendor } = useVendor();
  const role = vendor?.roleName;

  // The main Dashboard component now acts as a router based on the logged-in role
  if (role === "DOCTOR") {
    return <DoctorDashboard />;
  }
  if (role === "DAIRY") {
    return <DairyDashboard />;
  }
  if (role === "MEAT" || role === "SEAFOOD") {
    return <MeatDashboard />;
  }
  if (role === "VEGETABLE") {
    return <VegetableDashboard />;
  }
  if (role === "WOMEN") {
    return <WomenDashboard />;
  }

  // Default fallback for general or unrecognized vendor role
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome to AgrowMart Dashboard!
      </h1>
      <p className="text-gray-600 mt-2">
        Your role ({role || "N/A"}) specific dashboard components will appear
        here upon full configuration. Please use the sidebar for navigation.
      </p>
    </div>
  );
}
