import { Link } from "react-router-dom";
import { elements } from "../data/elements";
import ElementCard from "./ElementCard";

function PeriodicTable() {
  return (
    <div className="periodic-table-shell">
      <div className="periodic-grid">
        {elements.map((element, idx) => (
          <Link
            to={`/element/${element.atomicNumber}`}
            key={element.atomicNumber}
            className={`element-tile ${element.category.replace(/\s+/g, "-").toLowerCase()}`}
            style={{ gridColumn: element.group, gridRow: element.period }}
          >
            <ElementCard element={element} key={idx} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PeriodicTable;
