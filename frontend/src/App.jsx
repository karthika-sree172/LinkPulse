import { useLocation } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const location = useLocation();

  const authPages = ["/login"];

  if (authPages.includes(location.pathname)) {
    return <AppRoutes />;
  }

  return (
    <DashboardLayout>
      <AppRoutes />
    </DashboardLayout>
  );
}

export default App;