import { Outlet } from "react-router-dom";
import Header from "../components/Header";
// import Footer from "../components/Footer"; // (nếu bạn có footer)

export default function ClientLayout() {
  return (
    <div>
      <Header />

      <main className="container my-4">
        <Outlet />
      </main>

      {/* <Footer /> */}
    </div>
  );
}
