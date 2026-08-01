import { useState, useEffect, useCallback } from "react";

export default function EditableCell({ value, type, options, onChange }) {

  if (type === "boolean") {//checkbox
    return (
      <input
        type="checkbox"
        checked={Boolean(value)}
        onChange={(e) => onChange(e.target.checked)}
      />
    );
  }

  if (type === "select") {//dropdown
    return (
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
      >
        {options?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  const [isEditing, setIsEditing] = useState(false);//text input
  const [draft, setDraft] = useState(value ?? "");//local state for editing

  useEffect(() => {//sync draft with value when not editing
    if (!isEditing) {
        setDraft(value ?? "");
        }
    }, [value, isEditing]);

  const commit = () => {//save changes
    let newValue = draft;

    if (type === "number") {
      const parsed = Number(draft);
      if (!Number.isNaN(parsed)) {
        newValue = parsed;
      }
    }

    onChange(newValue);
    setIsEditing(false);
  };

  const cancel = () => {//revert changes
    setDraft(value ?? "");
    setIsEditing(false);
  };

  const handleKeyDown = useCallback((e) => { 
    setDraft(e.target.value);
  },[]);

  if (!isEditing) {//display mode
    return (
      <div
        style={{ cursor: "pointer" }}
        onClick={() => setIsEditing(true)}
      >
        {value === undefined || value === null || value === ""
          ? "—"
          : String(value)}
      </div>
    );
  }

  return (
    <input
      autoFocus
      value={draft}
      onChange={handleKeyDown}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") cancel();
      }}
    />
  );
}
