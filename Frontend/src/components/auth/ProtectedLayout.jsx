
import { AssetProvider } from "../../context/AssetContext";
import Layout from "../Layout";

const ProtectedLayout = () => {
  return (
    <AssetProvider>
      <Layout />
    </AssetProvider>
  );
};

export default ProtectedLayout;