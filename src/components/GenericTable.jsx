import { useMemo,useState,useEffect } from "react";
import EditableCell from "./EditableCell.jsx";
import ColumnSelector from "./ColumnSelector.jsx";

const STORRAGE_KEY = "generic-table-rows";

export default function GenericTable({ columns, data }) {

    const sortedColumns = useMemo(() => {// Sort columns by ordinalNo
        return [...columns].sort((a, b) => a.ordinalNo - b.ordinalNo);
    }, [columns]);

    const [rows, setRows] = useState(()=> data);// Local state for table data

    const [visibleIds, setVisibleIds] = useState(// Initially all columns are visible
        () => sortedColumns.map((col) => col.id)
    );
    const visibleColumns = useMemo(// Filter columns based on visibility
        () => sortedColumns.filter((col) => visibleIds.includes(col.id)),
        [sortedColumns, visibleIds]
    );
    const handleToggleColumn = (Id) => {// Toggle column visibility
        setVisibleIds((prevVisibleIds) => {
            if (prevVisibleIds.includes(Id)) {
                if (prevVisibleIds.length === 1) {
                    return prevVisibleIds; // Prevent hiding all columns
                }   
                return prevVisibleIds.filter((id) => id !== Id);
            }
            return [...prevVisibleIds, Id];
        });
    }

    useEffect(() => {// Load rows from localStorage on mount
        try {
            const stored = localStorage.getItem(STORRAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setRows(parsed);
                }
            }
        } catch (e) {
            console.error("Failed to load rows from localStorage", e);
        }
    }, []);

    const handleSave = () => {// Save rows to localStorage on change
        try {
            localStorage.setItem(STORRAGE_KEY, JSON.stringify(rows));
            alert("Data saved localy!");
        } catch (e) {
            console.error("Failed to save rows to localStorage", e);
        }
    };

    const handleRest = () => {// Save rows to localStorage on change
        setRows(data);
        try {
            localStorage.removeItem(STORRAGE_KEY);
        } catch (e) {
            console.error("Failed to reset rows in localStorage", e);
        }
    };
    
  return (
    <div className="generic-table-container">
      <h2 className="table-title">Generic Table</h2>

      <div className="table-toolbar">
        <ColumnSelector
          columns={sortedColumns}
          visibleIds={visibleIds}
          onToggle={handleToggleColumn}
        />

        <div className="table-actions">
          <button onClick={handleSave}>Save Changes</button>
          <button onClick={handleRest}>Reset Data</button>
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            {visibleColumns.map((col) => (
              <th key={col.id}>{col.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {visibleColumns.map((col) => (
                <td key={col.id}>
                  <EditableCell
                    value={row[col.id]}
                    type={col.type}
                    options={col.options}
                    onChange={(newValue) => {
                      setRows((prevRows) =>
                        prevRows.map((r) =>
                          r.id === row.id
                            ? { ...r, [col.id]: newValue }
                            : r
                        )
                      );
                    }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}