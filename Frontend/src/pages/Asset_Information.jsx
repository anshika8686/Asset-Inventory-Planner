
const Asset_Information = () => {
  const Table = ({ headers, rows }) => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-slate-100">
              {row.map((value, i) => (
                <td key={i} className="px-4 py-3 text-slate-700">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const ScoreCard = ({ title, children }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-3 font-semibold text-slate-800">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">
        Asset Information
      </h1>

      {/* AHI */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          1. Asset Health Index (AHI)
        </h2>

        <ScoreCard title="Condition Scoring">
          <Table
            headers={["Reading Condition", "Score"]}
            rows={[
              ["Normal", 100],
              ["Caution", 70],
              ["Warning", 50],
              ["Critical", 20],
              ["Not Assessed", "No score"],
            ]}
          />
        </ScoreCard>

        <ScoreCard title="Health Score Calculation">
          <p className="text-sm text-slate-700">
            Health Score = Sum of assessed parameter scores /
            Number of assessed parameters
          </p>
          <p className="mt-2 text-sm text-slate-500">
            The average is rounded to the nearest integer.
          </p>
        </ScoreCard>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="font-semibold text-amber-900">
            Overall Health Status
          </h3>
          <p className="mt-2 text-sm text-amber-800">
            The overall asset status is determined by its most
            critical assessed parameter (worst condition), rather
            than the average score. This ensures that a critical
            parameter is never overlooked because of other healthy
            readings.
          </p>
        </div>
      </section>

      {/* MPI */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          2. Maintenance Priority Index (MPI)
        </h2>

        <ScoreCard title="MPI Formula">
          <p className="text-sm font-medium text-slate-800">
            MPI = (H × 0.40) + (C × 0.30) + (O × 0.20) + (A × 0.10)
          </p>
          <div className="mt-4">
            <Table
              headers={["Factor", "Weight"]}
              rows={[
                ["Health Priority (H)", "40%"],
                ["Asset Criticality (C)", "30%"],
                ["Maintenance Overdue (O)", "20%"],
                ["Asset Age (A)", "10%"],
              ]}
            />
          </div>
        </ScoreCard>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ScoreCard title="Health Priority Score (40%)">
            <Table
              headers={["Calculation", "Score"]}
              rows={[["100 − Health Score", "Calculated"]]}
            />
          </ScoreCard>

          <ScoreCard title="Asset Criticality Score (30%)">
            <Table
              headers={["Criticality", "Score"]}
              rows={[
                ["Low", 25],
                ["Medium", 50],
                ["High", 75],
                ["Very High", 100],
              ]}
            />
          </ScoreCard>

          <ScoreCard title="Maintenance Overdue Score (20%)">
            <Table
              headers={["Overdue Period", "Score"]}
              rows={[
                ["Not overdue / due date", 0],
                ["1–30 days", 40],
                ["31–90 days", 70],
                ["More than 90 days", 100],
              ]}
            />
          </ScoreCard>

          <ScoreCard title="Asset Age Score (10%)">
            <Table
              headers={["Service Life Used", "Score"]}
              rows={[
                ["Less than 25%", 0],
                ["25–50%", 25],
                ["51–75%", 50],
                ["76–100%", 75],
                ["More than 100%", 100],
              ]}
            />
          </ScoreCard>
        </div>

        <ScoreCard title="Maintenance Priority Classification">
          <Table
            headers={["MPI Score", "Priority"]}
            rows={[
              ["Below 25", "Low"],
              ["25–49", "Medium"],
              ["50–74", "High"],
              ["75–100", "Critical"],
              ["Not Assessed", "Not Assessed"],
            ]}
          />
        </ScoreCard>
      </section>
    </div>
  );
};

export default Asset_Information;
