import {useState} from "react";

export default function EditableCell({ value, type, onChange }) {
    const [isEditing, setIsEditing] = useState(false);// Track if cell is in edit mode
    const [inputValue, setInputValue] = useState(// Local state for input value
        value !== undefined || value !== null ? "" : value
    );

    if(type === 'boolean'){// Boolean type rendered as checkbox
        return (
            <input
                className="pretty-checkbox"
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => onChange(e.target.checked)}
            />
        );
    }
    const handleSave = () => {// Save changes and exit edit mode
        let newValue = inputValue;
        if (type === 'number') {
            const parsed = Number(inputValue);
            if (!Number.isNaN(parsed)) {
                newValue = parsed;
            }
        }
        onChange(newValue);
        setIsEditing(false);
    };
    const handleKeyDown = (e) => {// Handle key events for saving or cancelling
        if (e.key === 'Enter') {
            handleSave();
        }
        if (e.key === 'Escape') {// Cancel editing
            setInputValue(value ?? "");
            setIsEditing(false);
        }
    };
    if (isEditing) {// Render input field in edit mode
        return (
            <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                autoFocus
            />
        );
    }
    return (// Display cell value and enter edit mode on click
        <div onClick={() => setIsEditing(true)} style={{cursor: "pointer"}}>
                {value === undefined || value === null || value === "" ? "-": String(value)}
            </div>
    );
}