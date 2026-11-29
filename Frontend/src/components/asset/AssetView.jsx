import { X } from "lucide-react";
import { getMaintenanceStatus } from "./AssetTable";

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN");
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-slate-500">{label}</p>
    <p className="mt-1 text-sm font-medium text-slate-800">{value ?? "—"}</p>
  </div>
);

const AssetView = ({ asset, onClose }) => {
  if (!asset) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Asset Details</h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Basic Information */}
        <section>
          <h3 className="mb-4 font-semibold text-slate-800">
            Basic Information
          </h3>

          <div className="grid grid-cols-2 gap-5">
            <DetailItem label="Asset ID" value={asset.assetId} />
            <DetailItem label="Asset Name" value={asset.assetName} />
            <DetailItem label="Category" value={asset.category} />
            <DetailItem label="Manufacturer" value={asset.manufacturer} />
            <DetailItem label="Model" value={asset.model} />
            <DetailItem label="Serial Number" value={asset.serialNumber} />
            <DetailItem
              label="Installation Date"
              value={formatDate(asset.installationDate)}
            />
            <DetailItem
              label="Expected Service Life"
              value={
                asset.expectedServiceLifeYears
                  ? `${asset.expectedServiceLifeYears} years`
                  : "—"
              }
            />
            <DetailItem label="Criticality" value={asset.criticality} />
          </div>
        </section>

        {/* Current Condition */}
        <section className="mt-7">
          <h3 className="mb-4 font-semibold text-slate-800">
            Current Condition
          </h3>

          <div className="grid grid-cols-2 gap-5">
            <DetailItem label="Health Status" value={asset.healthStatus} />
            <DetailItem
              label="Asset Health Index (AHI)"
              value={asset.healthIndexScore ?? "Not Assessed"}
            />
            <DetailItem
              label="Maintenance Priority"
              value={asset.maintenancePriority}
            />
            <DetailItem
              label="Maintenance Priority Index (MPI)"
              value={asset.maintenancePriorityScore ?? "Not Assessed"}
            />
          </div>
        </section>

        {/* Latest Readings */}
        <section className="mt-7">
          <h3 className="mb-4 font-semibold text-slate-800">Latest Readings</h3>

          {asset.readings?.length > 0 ? (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-3">Parameter</th>
                    <th className="p-3">Value</th>
                    <th className="p-3">Condition</th>
                    <th className="p-3">Assessment</th>
                  </tr>
                </thead>

                <tbody>
                  {asset.readings.map((reading, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-3">{reading.parameter}</td>
                      <td className="p-3">{reading.value ?? "—"}</td>
                      <td className="p-3">
                        {reading.condition || "Not Assessed"}
                      </td>
                      <td className="p-3">{reading.assessmentType || "—"}</td>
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
          <h3 className="mb-4 font-semibold text-slate-800">
            Maintenance Information
          </h3>

          <div className="grid grid-cols-2 gap-5">
            <DetailItem
              label="Last Maintenance Date"
              value={formatDate(asset.lastMaintenanceDate)}
            />
            <DetailItem
              label="Next Maintenance Date"
              value={formatDate(asset.nextMaintenanceDate)}
            />
            <DetailItem
              label="Maintenance Interval"
              value={
                asset.maintenanceIntervalDays
                  ? `${asset.maintenanceIntervalDays} days`
                  : "—"
              }
            />
            <DetailItem
              label="Maintenance Status"
              value={getMaintenanceStatus(asset.nextMaintenanceDate)}
            />
          </div>
        </section>

        {/* Close Button */}
        <div className="mt-7 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-100 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetView;
