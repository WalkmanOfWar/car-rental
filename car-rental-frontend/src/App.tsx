import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

export default function App() {
  return (
    <div>
      <Outlet />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
