//collects the reading parameter for the selected asset
import { Plus, Trash2 } from "lucide-react";
import SelectField from "../asset/common/SelectField";
import InputField from "../auth/InputField";

const AssetReadingsForm = ({
  parameters = [],
  readings = [],
  setReadings,
}) => {

  // 1. Add a new empty reading
  const addReading = () => {
    setReadings((prev) => [
      ...prev,
      {
        parameter: "",
        value: "",
        manualCondition: "",
      },
    ]);
  };

  // 2. Update a particular reading field
  const updateReading = (index, field, value) => {
    setReadings((prev) =>
      prev.map((reading, i) => {
        if (i !== index) return reading;

        return {
          ...reading,
          [field]: value,
          ...(field === "parameter" && {
            manualCondition: "",
          }),
        };
      })
    );
  };

  // 3. Remove a reading
  const removeReading = (index) => {
    setReadings((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // 4. Find the selected parameter configuration
  const getSelectedParameter = (parameterName) => {
    return parameters.find(
      (item) => item.parameter === parameterName
    );
  };

  // 5. Prevent selecting a parameter already used in another row
  const getAvailableParameters = (currentIndex) => {
    const selectedParameters = readings
      .filter((_, index) => index !== currentIndex)
      .map((reading) => reading.parameter);

    return parameters.filter(
      (item) => !selectedParameters.includes(item.parameter)
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">

      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-800">
            Asset Readings
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Enter the measured values for this asset.
          </p>
        </div>

        <button
          type="button"
          onClick={addReading}
          disabled={readings.length >= parameters.length}
          className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={16} />
          Add Reading
        </button>
      </div>

      {readings.length === 0 && (
        <p className="rounded-lg bg-slate-50 py-6 text-center text-sm text-slate-500">
          No readings added yet.
        </p>
      )}

      <div className="space-y-4">
        {readings.map((reading, index) => {

          const selectedParameter = getSelectedParameter(
            reading.parameter
          );

          const isEngineerSupplied =
            selectedParameter?.assessmentMode === "engineer-supplied";

          const availableParameters =
            getAvailableParameters(index);

          // Keep the current selection available in its own dropdown
          if (
            reading.parameter &&
            !availableParameters.some(
              (item) => item.parameter === reading.parameter
            )
          ) {
            const currentParameter = getSelectedParameter(
              reading.parameter
            );

            if (currentParameter) {
              availableParameters.push(currentParameter);
            }
          }

          return (
            <div
              key={index}
              className="grid grid-cols-1 items-end gap-4 rounded-lg border border-slate-200 p-4 md:grid-cols-2"
            >
              <SelectField
                label="Parameter"
                name={`parameter-${index}`}
                value={reading.parameter}
                onChange={(e) =>
                  updateReading(index, "parameter", e.target.value)
                }
                options={availableParameters.map((item) => ({
                  label: `${item.parameter} (${item.unit || "—"})`,
                  value: item.parameter,
                }))}
                placeholder="Select parameter"
                required
              />

              <InputField
                label={`Measured Value ${selectedParameter?.unit ? `(${selectedParameter.unit})` : ""}`}
                name={`value-${index}`}
                type="number"
                value={reading.value}
                onChange={(e) =>
                  updateReading(index, "value", e.target.value)
                }
                placeholder="Enter measured value"
              />

              {isEngineerSupplied && (
                <SelectField
                  label="Condition (Engineer Assessment)"
                  name={`condition-${index}`}
                  value={reading.manualCondition || ""}
                  onChange={(e) =>
                    updateReading(index, "manualCondition", e.target.value)
                  }
                  options={[
                    { label: "Normal", value: "Normal" },
                    { label: "Caution", value: "Caution" },
                    { label: "Warning", value: "Warning" },
                    { label: "Critical", value: "Critical" },
                  ]}
                  placeholder="Select condition"
                />
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeReading(index)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AssetReadingsForm;
