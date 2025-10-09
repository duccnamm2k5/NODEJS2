import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Users from "./components/User";
import List from "./pages/List";
import Add from "./pages/Add";
import Edit from "./pages/Edit";

import ClientLayout from "./layouts/ClientLayout";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <>
      <Routes>
        {/* Client Layout */}
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<Home />} />
          <Route path="users" element={<Users />} />
        </Route>

        {/* Admin Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<List />} />
          <Route path="list" element={<List />} />
          <Route path="add" element={<Add />} />
          <Route path="edit/:id" element={<Edit />} />
        </Route>
      </Routes>

      <Toaster position="top-right" />
    </>
  );
}

export default App;
