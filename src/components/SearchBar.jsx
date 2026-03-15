export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by author..."
      value={value}
      onChange={onChange}
      className="
      w-full mb-8 px-4 py-3
      bg-[#18181f]
      border border-[#2a2a34]
      rounded-lg
      text-gray-200
      placeholder-gray-500
      focus:outline-none
      focus:ring-2
      focus:ring-purple-600
      transition
      "
    />
  );
}
