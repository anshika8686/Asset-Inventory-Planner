//display the table consisiting of all the detail about an asset
import { Eye, Pencil, Trash2 } from "lucide-react";

// 1. Check maintenance status using the next maintenance date
export const getMaintenanceStatus = (nextMaintenanceDate) => {
  if (!nextMaintenanceDate) return "Not Available";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextDate = new Date(nextMaintenanceDate);
  nextDate.setHours(0, 0, 0, 0);

  return today > nextDate
    ? "Maintenance Needed"
    : "Maintenance Not Required";
};

// 2. Display maintenance status with appropriate styling
const getMaintenanceStyle = (status) => {
  if (status === "Maintenance Needed") {
    return "bg-red-100 text-red-700";
  }

  if (status === "Maintenance Not Required") {
    return "bg-green-100 text-green-700";
  }

  return "bg-slate-100 text-slate-600";
};

const AssetTable = ({
  assets = [],
  loading = false,
  onView,
  onEdit,
  onDelete,
}) => {

  // 3. Show loading state
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
        Loading assets...
      </div>
    );
  }

  // 4. Show empty state
  if (assets.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="font-medium text-slate-700">
          No assets found
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Add an asset or try a different search.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[1200px] text-left text-sm">

        {/* Table headings */}
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-5 py-4">Asset</th>
            <th className="px-5 py-4">Category</th>
            <th className="px-5 py-4">Manufacturer</th>
            <th className="px-5 py-4">Health Status</th>
            <th className="px-5 py-4">AHI</th>
            <th className="px-5 py-4">MPI</th>
            <th className="px-5 py-4">Priority</th>
            <th className="px-5 py-4">Maintenance Status</th>
            <th className="px-5 py-4 text-center">Actions</th>
          </tr>
        </thead>

        {/* Asset rows */}
        <tbody className="divide-y divide-slate-100">
          {assets.map((asset) => {

            const maintenanceStatus = getMaintenanceStatus(
              asset.nextMaintenanceDate
            );

            return (
              <tr
                key={asset._id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {asset.assetName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {asset.assetId}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {asset.category}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {asset.manufacturer || "—"}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {asset.healthStatus || "Not Assessed"}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {asset.healthStatus === "Not Assessed" ? "—" : (asset.healthScore ?? "—")}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {asset.maintenancePriorityScore ?? "—"}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {asset.maintenancePriority || "Not Assessed"}
                </td>

                {/* Maintenance status */}
                <td className="px-5 py-4">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${getMaintenanceStyle(maintenanceStatus)}`}
                  >
                    {maintenanceStatus}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-center gap-3">

                    <button
                      type="button"
                      title="View asset"
                      onClick={() => onView(asset)}
                      className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      type="button"
                      title="Edit asset"
                      onClick={() => onEdit(asset)}
                      className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      title="Delete asset"
                      onClick={() => onDelete(asset)}
                      className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AssetTable;
