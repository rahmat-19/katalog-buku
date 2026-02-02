export default function Rating({ value }) {
  return (
    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
      ⭐ {value}
    </span>
  );
}
