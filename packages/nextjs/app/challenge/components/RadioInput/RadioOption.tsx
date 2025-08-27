type RadioOptionProps = {
  isChecked: boolean;
  value: string;
  onChange: (value: string) => void;
  label: string;
};
export default function RadioOption({ isChecked, value, onChange, label }: RadioOptionProps) {
  return (
    <label className="flex items-center cursor-pointer group">
      <div className="relative">
        <input
          type="radio"
          value={value}
          checked={isChecked}
          onChange={e => onChange(e.target.value)}
          className="sr-only"
        />
        <div
          className={`w-5 h-5 rounded-full border-2 transition-all duration-200 ${
            isChecked ? "border-blue-600 bg-blue-600" : "border-gray-300 bg-white hover:border-blue-400"
          }`}
        >
          {isChecked && (
            <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          )}
        </div>
      </div>
      <span className="ml-3 text-gray-700">{label}</span>
    </label>
  );
}
