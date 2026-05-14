import { Routes, Route } from "react-router";
import Home from "@/pages/Home";
import Auth from "@/pages/Auth";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="auth">
        <Route path="sign-up" element={<Auth mode="sign-up" />} />
        <Route path="sign-in" element={<Auth mode="sign-in" />} />
      </Route>
    </Routes>
  );
}

export default App;
