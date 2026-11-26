import { SORT_OPTIONS } from '../services/constants.js';

/** Dropdown urutan hasil pencarian */
function SortSelect({ value, onChange }) {
  return (
    <label className="select-field">
      <span className="sr-only">Urutkan</span>
      <select className="select" value={value} onChange={(event) => onChange(event.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value || 'relevan'} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SortSelect;
