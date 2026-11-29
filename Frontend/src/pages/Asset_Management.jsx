import { useState, useRef, useEffect } from "react";
import { Plus, Search } from "lucide-react";

import useAsset from "../hooks/Asset.hook";
import AssetForm from "../components/asset/AssetForm";
import AssetTable from "../components/asset/AssetTable";
import AssetView from "../components/asset/AssetView";
import Button from "../components/auth/Button";

const Asset_Management = () => {
  const {
    assets,
    assetConfig,
    loadingAssets,
    loadingConfig,
    createAsset,
    updateAsset,
    deleteAsset,
    getAssetById,
  } = useAsset();

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);

  const [viewAsset, setViewAsset] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const formRef = useRef(null);

  useEffect(() => {
    if (showForm) {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showForm]);

  const closeForm = () => {
    setShowForm(false);
    setIsEditing(false);
    setSelectedAsset(null);
  };

  const handleEdit = (asset) => {
    setSelectedAsset(asset);
    setIsEditing(true);
    setShowForm(true);
    setMessage("");
  };

  const handleSubmit = async (payload) => {
    setLoading(true);
    setMessage("");

    try {
      if (isEditing) {
        await updateAsset(selectedAsset._id, payload);
        setMessage("Asset updated successfully.");
      } else {
        await createAsset(payload);
        setMessage("Asset added successfully.");
      }

      closeForm();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (asset) => {
    try {
      setLoading(true);
      const response = await getAssetById(asset._id);
      setViewAsset(response?.asset || response?.data?.asset || response);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load asset details."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (asset) => {
    if (!window.confirm(`Delete ${asset.assetName}?`)) return;

    try {
      await deleteAsset(asset._id);
      setMessage("Asset deleted successfully.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete asset."
      );
    }
  };

  const filteredAssets = assets.filter((asset) =>
    `${asset.assetId} ${asset.assetName} ${asset.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Asset Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor your organization's assets.
          </p>
        </div>

        <Button
          onClick={() => {
            setSelectedAsset(null);
            setIsEditing(false);
            setShowForm(true);
            setMessage("");
          }}
        >
          <Plus size={18} className="mr-2" />
          Add New Asset
        </Button>
      </div>

      {/* Message */}
      {message && (
        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
          {message}
        </p>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <div
          ref={formRef}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="mb-5 text-lg font-semibold text-slate-800">
            {isEditing ? "Edit Asset" : "Add New Asset"}
          </h2>

          {loadingConfig ? (
            <p>Loading asset configuration...</p>
          ) : (
            <AssetForm
              key={selectedAsset?._id || "new"}
              assetConfig={assetConfig}
              initialData={selectedAsset}
              isEditing={isEditing}
              onSubmit={handleSubmit}
              onCancel={closeForm}
              loading={loading}
            />
          )}
        </div>
      )}

      {/* Asset List */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Asset List
            </h2>
            <p className="text-sm text-slate-500">
              {filteredAssets.length} assets found
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assets..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <AssetTable
          assets={filteredAssets}
          loading={loadingAssets}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Asset Details */}
      {viewAsset && (
        <AssetView
          asset={viewAsset}
          onClose={() => setViewAsset(null)}
        />
      )}
    </div>
  );
};

export default Asset_Management;