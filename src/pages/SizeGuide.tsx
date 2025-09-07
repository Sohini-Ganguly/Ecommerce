import React from "react";

const SizeGuide: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <h1 className="text-4xl font-bold text-primary-800 text-center mb-10">Size Guide</h1>

        {/* Section: How to Measure */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">How to Measure</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Use a flexible tape measure and follow the guide below to find your perfect jacket fit:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li><strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape level under your arms.</li>
            <li><strong>Waist:</strong> Measure around your natural waistline (above the belly button).</li>
            <li><strong>Sleeve:</strong> Measure from the shoulder seam to the wrist.</li>
            <li><strong>Length:</strong> Measure from the top of your shoulder to your hip or desired jacket length.</li>
          </ul>
        </section>

        {/* Section: Size Chart */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">Size Chart (Unisex)</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-gray-700 text-sm sm:text-base">
              <thead className="bg-primary-100 text-primary-800">
                <tr>
                  <th className="p-3 font-medium">Size</th>
                  <th className="p-3 font-medium">Chest (in)</th>
                  <th className="p-3 font-medium">Waist (in)</th>
                  <th className="p-3 font-medium">Sleeve (in)</th>
                  <th className="p-3 font-medium">Length (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { size: "S", chest: "34-36", waist: "28-30", sleeve: "32", length: "26" },
                  { size: "M", chest: "38-40", waist: "32-34", sleeve: "33", length: "27" },
                  { size: "L", chest: "42-44", waist: "36-38", sleeve: "34", length: "28" },
                  { size: "XL", chest: "46-48", waist: "40-42", sleeve: "35", length: "29" },
                ].map(({ size, chest, waist, sleeve, length }) => (
                  <tr key={size}>
                    <td className="p-3 font-medium">{size}</td>
                    <td className="p-3">{chest}</td>
                    <td className="p-3">{waist}</td>
                    <td className="p-3">{sleeve}</td>
                    <td className="p-3">{length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: Fit Tips */}
        <section>
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">Fit Tips</h2>
          <p className="text-gray-600 leading-relaxed">
            Our jackets are designed for layering. If you're between sizes or prefer a looser fit, we recommend sizing up.
            For a more fitted style, go with your true size.
          </p>
        </section>
      </div>
    </div>
  );
};

export default SizeGuide;
