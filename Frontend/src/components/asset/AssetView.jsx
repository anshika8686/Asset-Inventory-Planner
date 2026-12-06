import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { getMaintenanceStatus } from "./AssetTable";
import useAsset from "../../hooks/Asset.hook";

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", { timeZone: "UTC" });
};

const getLocalTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-slate-500">{label}</p>
    <p className="mt-1 text-sm font-medium text-slate-800">{value ?? "—"}</p>
  </div>
);

const AssetView = ({ asset, onClose }) => {
  const { recordMaintenance, getAssetById } = useAsset();

  const [currentAsset, setCurrentAsset] = useState(asset);
  const [maintenanceDate, setMaintenanceDate] = useState("");
  const [history, setHistory] = useState(asset?.maintenanceHistory || []);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setCurrentAsset(asset);
    setHistory(asset?.maintenanceHistory || []);
  }, [asset]);

  if (!currentAsset) return null;

  const handleMaintenance = async (e) => {
    e.preventDefault();

    if (maintenanceDate > getLocalTodayDate()) {
      setMessage("Maintenance date cannot be in the future.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await recordMaintenance(currentAsset._id, maintenanceDate);

      const updatedAsset = await getAssetById(currentAsset._id);

      setCurrentAsset(updatedAsset);
      setHistory(updatedAsset.maintenanceHistory || []);
      setMaintenanceDate("");
      setMessage("Maintenance recorded successfully.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Asset Details</h2>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Basic Information */}
        <section>
          <h3 className="mb-4 font-semibold">Basic Information</h3>
          <div className="grid grid-cols-2 gap-5">
            <DetailItem label="Asset ID" value={currentAsset.assetId} />
            <DetailItem label="Asset Name" value={currentAsset.assetName} />
            <DetailItem label="Category" value={currentAsset.category} />
            <DetailItem label="Manufacturer" value={currentAsset.manufacturer} />
            <DetailItem label="Model" value={currentAsset.model} />
            <DetailItem label="Serial Number" value={currentAsset.serialNumber} />
            <DetailItem
              label="Installation Date"
              value={formatDate(currentAsset.installationDate)}
            />
            <DetailItem
              label="Expected Service Life"
              value={
                currentAsset.expectedServiceLifeYears
                  ? `${currentAsset.expectedServiceLifeYears} years`
                  : "—"
              }
            />
            <DetailItem label="Criticality" value={currentAsset.criticality} />
          </div>
        </section>

        {/* Current Condition */}
        <section className="mt-7">
          <h3 className="mb-4 font-semibold">Current Condition</h3>
          <div className="grid grid-cols-2 gap-5">
            <DetailItem label="Health Status" value={currentAsset.healthStatus} />
            <DetailItem
              label="Asset Health Index (AHI)"
              value={currentAsset.healthStatus === "Not Assessed" ? "Not Assessed" : (currentAsset.healthScore ?? "Not Assessed")}
            />
            <DetailItem
              label="Maintenance Priority"
              value={currentAsset.maintenancePriority}
            />
            <DetailItem
              label="Maintenance Priority Index (MPI)"
              value={currentAsset.maintenancePriorityScore ?? "Not Assessed"}
            />
          </div>
        </section>

        {/* Latest Readings */}
        <section className="mt-7">
          <h3 className="mb-4 font-semibold">Latest Readings</h3>

          {currentAsset.readings?.length > 0 ? (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    {[
                      "Parameter",
                      "Value",
                      "Condition",
                      "Assessment",
                      "Updated By",
                    ].map((heading) => (
                      <th key={heading} className="p-3">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentAsset.readings.map((reading, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-3">{reading.parameter}</td>
                      <td className="p-3">{reading.value ?? "—"}</td>
                      <td className="p-3">
                        {reading.condition || "Not Assessed"}
                      </td>
                      <td className="p-3">{reading.assessmentType || "—"}</td>
                      <td className="p-3">
                        {reading.updatedBy?.name ||
                          reading.updatedBy?.email ||
                          "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No readings available.</p>
          )}
        </section>

        {/* Maintenance Information */}
        <section className="mt-7">
          <h3 className="mb-4 font-semibold">Maintenance Information</h3>
          <div className="grid grid-cols-2 gap-5">
            <DetailItem
              label="Last Maintenance Date"
              value={formatDate(currentAsset.lastMaintenanceDate)}
            />
            <DetailItem
              label="Next Maintenance Date"
              value={formatDate(currentAsset.nextMaintenanceDate)}
            />
            <DetailItem
              label="Maintenance Interval"
              value={
                currentAsset.maintenanceIntervalDays
                  ? `${currentAsset.maintenanceIntervalDays} days`
                  : "—"
              }
            />
            <DetailItem
              label="Maintenance Status"
              value={getMaintenanceStatus(currentAsset.nextMaintenanceDate)}
            />
          </div>
        </section>

        {/* Record Maintenance */}
        <section className="mt-7 rounded-lg border p-4">
          <h3 className="mb-4 font-semibold">Record Maintenance</h3>

          <form
            onSubmit={handleMaintenance}
            className="flex flex-wrap items-end gap-3"
          >
            <div className="flex-1">
              <label className="mb-2 block text-sm">Maintenance Date</label>
              <input
                type="date"
                value={maintenanceDate}
                onChange={(e) => setMaintenanceDate(e.target.value)}
                max={getLocalTodayDate()}
                required
                className="w-full rounded-lg border p-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm text-white disabled:opacity-50"
            >
              {loading ? "Saving..." : "Record Maintenance"}
            </button>
          </form>

          {message && <p className="mt-3 text-sm text-slate-600">{message}</p>}
        </section>

        {/* Maintenance History */}
        <section className="mt-7">
          <h3 className="mb-4 font-semibold">Maintenance History</h3>

          {history.length > 0 ? (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="p-3">Asset ID</th>
                    <th className="p-3">Maintenance Date</th>
                    <th className="p-3">Updated By</th>
                    <th className="p-3">Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {[...history].reverse().map((item, index) => (
                    <tr key={item._id || index} className="border-t">
                      <td className="p-3">{currentAsset.assetId}</td>
                      <td className="p-3">
                        {formatDate(item.maintenanceDate)}
                      </td>
                      <td className="p-3">
                        {item.updatedBy?.name ||
                          item.updatedBy?.email ||
                          item.updatedBy ||
                          "—"}
                      </td>
                      <td className="p-3">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleString("en-IN")
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No maintenance history available.
            </p>
          )}
        </section>

        {/* Close */}
        <div className="mt-7 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-100 px-5 py-2 text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetView;
