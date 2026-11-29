
import api from "../config/api";

// Fetch Asset Health, MPI
const getAssetInfo = async () => {
  const response = await api.get("/asset-info");
  return response.data;
};

//fetch all the parameters, units and all details
const getAssetConfig = async () => {
  const response = await api.get("/config");
  return response.data;
};

// Create a new asset
const createAsset = async (assetData) => {
  const response = await api.post("/asset/create", assetData);
  return response.data;
};

// Fetch all assets
const getAllAssets = async (params = {}) => {
  const response = await api.get("/asset/get-all", {
    params,
  });
  return response.data;
};

// Fetch a single asset
const getAssetById = async (id) => {
  const response = await api.get(`/asset/get/${id}`);
  return response.data;
};

// Update an asset
const updateAsset = async (id, assetData) => {
  const response = await api.put(
    `/asset/update/${id}`,
    assetData
  );
  return response.data;
};

// Delete an asset
const deleteAsset = async (id) => {
  const response = await api.delete(`/asset/delete/${id}`);
  return response.data;
};

const recordMaintenance = async (id, maintenanceDate) => {
  const response = await api.patch(`/asset/maintenance/${id}`, {
    maintenanceDate,
  });

  return response.data;
};

const assetService = {
  getAssetInfo,
  getAssetConfig,
  createAsset,
  getAllAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
  recordMaintenance
};

export default assetService;
