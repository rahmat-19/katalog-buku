// components/FormTextarea.jsx
export default function FormTextarea({
  label,
  name,
  value,
  onChange,
  required,
  rows = 4,
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
