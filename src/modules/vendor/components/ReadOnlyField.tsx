import React from "react";

type ReadOnlyFieldProps = {
  label: string;
  value?: string | number;
};

const ReadOnlyField = ({ label, value }: ReadOnlyFieldProps) => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-sans mb-1">{label}</span>
      <div className="px-3 py-2 rounded-md border bg-gray-50 text-gray-800">{value ?? "-"}</div>
    </div>
  );
};

export default ReadOnlyField;
