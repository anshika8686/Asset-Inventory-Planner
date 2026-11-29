
import { useContext } from "react";
import { AssetContext } from "../context/AssetContext";

function useAsset() {
  const context = useContext(AssetContext);

  if (!context) {
    throw new Error("useAsset must be used inside AssetProvider");
  }

  return context;
}

export default useAsset;
