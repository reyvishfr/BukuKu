import { SUBJECTS } from '../services/constants.js';

/** Dropdown filter subjek (daftar statis) */
function SubjectFilter({ value, onChange }) {
  return (
    <label className="select-field">
      <span className="sr-only">Filter subjek</span>
      <select className="select" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Semua subjek</option>
        {SUBJECTS.map((subject) => (
          <option key={subject.value} value={subject.value}>
            {subject.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SubjectFilter;
