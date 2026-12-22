import { Route, Routes } from "react-router";
import AuthLayout from "./layouts/AuthLayout";
import AuthPage from "./pages/AuthPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Welcome from "./pages/Welcome";

const App = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route index element={<AuthPage />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      <Route path="welcome" element={<Welcome />} />
    </Routes>
  );
};

export default App;
