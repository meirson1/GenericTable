import { columns } from "./data/columns"
import { rows } from "./data/rows"
import GenericTable from "./components/GenericTable"
import "./App.css"

export default function App() {
  
  return (
    <div className="app-root">
      <GenericTable columns={columns} data={rows}/>
    </div>
  )
}
