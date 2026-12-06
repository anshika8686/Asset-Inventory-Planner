//it collects all the details about an asset
//also handles edit of a field
import { useState } from "react";
import InputField from "../auth/InputField";
import SelectField from "../asset/common/SelectField";
import AssetReadingsForm from "../asset/AssetReadingsForm";
import Button from "../auth/Button";

// Default values when creating a new asset
const initialFormData = {
  assetId: "",
  assetName: "",
  category: "",
  manufacturer: "",
  model: "",
  serialNumber: "",
  installationDate: "",
  expectedServiceLifeYears: "",
  criticality: "",
  lastMaintenanceDate: "",
  maintenanceIntervalDays: "",
};

// Converts a date into the format required by an HTML date input
const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "";

  const year = parsedDate.getUTCFullYear();
  const month = String(parsedDate.getUTCMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getUTCDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Returns today's date in the browser's local timezone as YYYY-MM-DD
const getLocalTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const AssetForm = ({
  assetConfig = {},
  onSubmit,
  onCancel,
  loading = false,
  initialData = null,
  isEditing = false,
}) => {
  // Fill the form with existing asset details in Edit mode
  const [formData, setFormData] = useState(() => ({
    ...initialFormData,
    ...(initialData || {}),
    installationDate: formatDate(initialData?.installationDate),
    lastMaintenanceDate: formatDate(initialData?.lastMaintenanceDate),
  }));

  // Fill the readings when editing an existing asset
  const [readings, setReadings] = useState(() =>
    (initialData?.readings || []).map((reading) => ({
      parameter: reading.parameter,
      value: reading.value ?? "",
      manualCondition:
        reading.assessmentType === "manual" ? reading.condition : "",
    }))
  );
  const [lastMaintenanceError, setLastMaintenanceError] = useState("");

  // 1. Update a form field
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "lastMaintenanceDate") {
      setLastMaintenanceError("");
    }

    // Reset readings if the asset category changes
    if (name === "category") {
      setReadings([]);
    }
  };

  // 2. Prepare form data before sending it to the parent
  const preparePayload = () => ({
    assetId: formData.assetId,
    assetName: formData.assetName,
    category: formData.category,
    manufacturer: formData.manufacturer,
    model: formData.model,
    serialNumber: formData.serialNumber,
    installationDate: formData.installationDate,
    expectedServiceLifeYears: Number(formData.expectedServiceLifeYears),
    criticality: formData.criticality,
    lastMaintenanceDate: formData.lastMaintenanceDate,
    maintenanceIntervalDays: Number(formData.maintenanceIntervalDays),
    readings: readings.map((reading) => ({
      parameter: reading.parameter,
      value:
        reading.value === "" || reading.value === null || reading.value === undefined
          ? null
          : Number(reading.value),
      ...(reading.manualCondition && {
        manualCondition: reading.manualCondition,
      }),
    })),
  });

  // 3. Submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    const localToday = getLocalTodayDate();
    if (
      formData.lastMaintenanceDate &&
      formData.lastMaintenanceDate > localToday
    ) {
      setLastMaintenanceError("Last maintenance date cannot be in the future.");
      return;
    }

    setLastMaintenanceError("");
    const payload = preparePayload();
    onSubmit(payload);
  };

  // 4. Prepare category options
  const categories = Object.keys(assetConfig).map((category) => ({
    label: category,
    value: category,
  }));

  // 5. Get parameters for the selected category
  const parameters = formData.category
    ? assetConfig[formData.category] || []
    : [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Basic Asset Details */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-5 font-semibold text-slate-800">
          Basic Asset Details
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <InputField
            label="Asset ID"
            name="assetId"
            value={formData.assetId}
            onChange={handleChange}
            placeholder="e.g. TR-001"
            required
            disabled={isEditing}
          />

          <InputField
            label="Asset Name"
            name="assetName"
            value={formData.assetName}
            onChange={handleChange}
            placeholder="Enter asset name"
            required
          />

          <SelectField
            label="Asset Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={categories}
            placeholder="Select category"
            required
          />

          <InputField
            label="Manufacturer"
            name="manufacturer"
            value={formData.manufacturer}
            onChange={handleChange}
            placeholder="Enter manufacturer"
          />

          <InputField
            label="Model"
            name="model"
            value={formData.model}
            onChange={handleChange}
            placeholder="Enter model"
          />

          <InputField
            label="Serial Number"
            name="serialNumber"
            value={formData.serialNumber}
            onChange={handleChange}
            placeholder="Enter serial number"
          />

          <InputField
            label="Installation Date"
            name="installationDate"
            type="date"
            value={formData.installationDate}
            onChange={handleChange}
            required
          />

          <InputField
            label="Expected Service Life (Years)"
            name="expectedServiceLifeYears"
            type="number"
            min="1"
            value={formData.expectedServiceLifeYears}
            onChange={handleChange}
            placeholder="e.g. 25"
            required
          />

          <SelectField
            label="Criticality"
            name="criticality"
            value={formData.criticality}
            onChange={handleChange}
            options={[
              { label: "Low", value: "Low" },
              { label: "Medium", value: "Medium" },
              { label: "High", value: "High" },
              { label: "Very High", value: "Very High" },
            ]}
            placeholder="Select criticality"
            required
          />

          <InputField
            label="Last Maintenance Date"
            name="lastMaintenanceDate"
            type="date"
            value={formData.lastMaintenanceDate}
            onChange={handleChange}
            max={getLocalTodayDate()}
            error={lastMaintenanceError}
          />

          <InputField
            label="Maintenance Interval (Days)"
            name="maintenanceIntervalDays"
            type="number"
            min="1"
            value={formData.maintenanceIntervalDays}
            onChange={handleChange}
            placeholder="e.g. 180"
            required
          />
        </div>
      </div>

      {/* Dynamic Readings */}
      {formData.category && (
        <AssetReadingsForm
          parameters={parameters}
          readings={readings}
          setReadings={setReadings}
        />
      )}

      {/* Form Actions */}
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          className="w-auto"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit" className="w-auto" loading={loading}>
          {isEditing ? "Update Asset" : "Create Asset"}
        </Button>
      </div>
    </form>
  );
};

export default AssetForm;
