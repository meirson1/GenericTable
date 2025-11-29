export default function ColumnSelector({ columns, visibleIds, onToggle }) {
  return (
    <div className="column-selector">
      {columns.map((col) => (
        <label key={col.id} className="column-selector-item">
          <input
            className="pretty-checkbox"
            type="checkbox"
            checked={visibleIds.includes(col.id)}
            onChange={() => onToggle(col.id)}
          />
          {col.title}
        </label>
      ))}
    </div>
  );
}
