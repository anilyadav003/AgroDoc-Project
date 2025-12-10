import React, { useState } from "react";

export default function FarmRecords() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    cropName: "",
    date: "",
    expense: "",
    yield: "",
    notes: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add record
  const addRecord = (e) => {
    e.preventDefault();
    if (!form.cropName || !form.date) return;

    setRecords([...records, form]);
    setForm({
      cropName: "",
      date: "",
      expense: "",
      yield: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-emerald-100 py-10 px-6 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-green-700 mb-6 text-center">
        📘 Farm Records
      </h1>

      {/* Form Section */}
      <form
        onSubmit={addRecord}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl border border-green-100 mb-10"
      >
        <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
          Add New Record
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Crop Name
            </label>
            <input
              type="text"
              name="cropName"
              value={form.cropName}
              onChange={handleChange}
              className="w-full p-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="e.g., Tomato"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full p-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expense (₹)
            </label>
            <input
              type="number"
              name="expense"
              value={form.expense}
              onChange={handleChange}
              className="w-full p-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="e.g., 1500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Yield (kg)
            </label>
            <input
              type="number"
              name="yield"
              value={form.yield}
              onChange={handleChange}
              className="w-full p-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="e.g., 250"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes
          </label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="3"
            className="w-full p-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            placeholder="Add any notes (e.g., fertilizer used)"
          ></textarea>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 shadow-md transition-all duration-300"
        >
          ➕ Add Record
        </button>
      </form>

      {/* Records List */}
      <div className="w-full max-w-4xl">
        {records.length === 0 ? (
          <p className="text-gray-600 text-center text-lg">
            No records added yet 🌾
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {records.map((rec, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 border border-green-100 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-green-700 mb-2">
                  🌿 {rec.cropName}
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  <span className="font-semibold">📅 Date:</span> {rec.date}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  <span className="font-semibold">💰 Expense:</span>{" "}
                  {rec.expense ? `₹${rec.expense}` : "N/A"}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  <span className="font-semibold">🌾 Yield:</span>{" "}
                  {rec.yield ? `${rec.yield} kg` : "N/A"}
                </p>
                {rec.notes && (
                  <p className="text-gray-600 text-sm mt-2 italic">
                    “{rec.notes}”
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
