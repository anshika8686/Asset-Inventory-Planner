
import React, {
  createContext,
  useEffect,
  useState
} from "react";

import assetService from "../services/asset.service";

export const AssetContext = createContext();

export const AssetProvider = ({ children }) => {
  // Shared state
  const [assets, setAssets] = useState([]);
  const [assetConfig, setAssetConfig] = useState({});
  const [assetInfo, setAssetInfo] = useState(null);

  // Loading states
  const [loadingAssets, setLoadingAssets] = useState(true);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [loadingInfo, setLoadingInfo] = useState(true);

  // Error state
  const [error, setError] = useState(null);

  // Fetch all assets
  const fetchAssets = async (params = {}) => {
    try {
      setError(null);
      setLoadingAssets(true);

      const response = await assetService.getAllAssets(params);

      setAssets(response.assets || []);

      return response;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    } finally {
      setLoadingAssets(false);
    }
  };

  // Fetch asset configuration
  const fetchAssetConfig = async () => {
    try {
      setError(null);
      setLoadingConfig(true);

      const response = await assetService.getAssetConfig();

      setAssetConfig(response.assetConfig || {});

      return response;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    } finally {
      setLoadingConfig(false);
    }
  };

  // Fetch AHI and MPI information
  const fetchAssetInfo = async () => {
    try {
      setError(null);
      setLoadingInfo(true);

      const response = await assetService.getAssetInfo();

      setAssetInfo(response);

      return response;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    } finally {
      setLoadingInfo(false);
    }
  };

  // Fetch a single asset
  const getAssetById = async (id) => {
    try {
      setError(null);

      const response = await assetService.getAssetById(id);

      return response.asset;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    }
  };

  // Create an asset
  const createAsset = async (assetData) => {
    try {
      setError(null);

      const response = await assetService.createAsset(assetData);

      await fetchAssets();

      return response;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    }
  };

  // Update an asset
  const updateAsset = async (id, assetData) => {
    try {
      setError(null);

      const response = await assetService.updateAsset(id, assetData);

      await fetchAssets();

      return response;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    }
  };

  // Delete an asset
  const deleteAsset = async (id) => {
    try {
      setError(null);

      const response = await assetService.deleteAsset(id);

      await fetchAssets();

      return response;
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      throw error;
    }
  };

  // Record maintenance
const recordMaintenance = async (id, maintenanceDate) => {
  try {
    setError(null);

    const response = await assetService.recordMaintenance(
      id,
      maintenanceDate
    );

    await fetchAssets();

    return response;
  } catch (error) {
    setError(error.response?.data?.message || error.message);
    throw error;
  }
};

  // Load shared data when the provider mounts
  useEffect(() => {
    fetchAssets().catch(() => {});
    fetchAssetConfig().catch(() => {});
    fetchAssetInfo().catch(() => {});
  }, []);

  const value = {
    assets,
    assetConfig,
    assetInfo,

    loadingAssets,
    loadingConfig,
    loadingInfo,

    error,

    fetchAssets,
    fetchAssetConfig,
    fetchAssetInfo,
    getAssetById,
    createAsset,
    updateAsset,
    deleteAsset,
    recordMaintenance
  };

  return (
    <AssetContext.Provider value={value}>
      {children}
    </AssetContext.Provider>
  );
};
