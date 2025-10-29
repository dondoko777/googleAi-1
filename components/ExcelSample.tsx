
import React from 'react';

interface ExcelSampleProps {
  title: string;
  data: string[][];
}

const ExcelSample: React.FC<ExcelSampleProps> = ({ title, data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">{title}</h3>
        <p className="text-gray-500">サンプルデータがありません。</p>
      </div>
    );
  }

  const [headers, ...rows] = data;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-200">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index} className="px-4 py-2 bg-gray-100 border border-gray-300 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="bg-white hover:bg-gray-50">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExcelSample;
