import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./AppRouter";
import { AuthProvider } from "./context/Auth.context";
import { AssetProvider } from "./context/AssetContext";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AssetProvider>
            <AppRouter />
        </AssetProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
