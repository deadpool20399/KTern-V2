function CheckboxField({ attribute, value, onChange, error }) {
  return (
    <div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={value || false}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
        />
        <span className="text-sm font-medium text-gray-700">
          {attribute.name}
          {attribute.required && <span className="text-red-500 ml-1">*</span>}
        </span>
      </label>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default CheckboxField;
