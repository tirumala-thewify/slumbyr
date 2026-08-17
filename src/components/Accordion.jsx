import { useState } from "react";
import { Plus } from "lucide-react";
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.title}>
            <h3>
              <button
                aria-expanded={expanded}
                aria-controls={`accordion-${i}`}
                onClick={() => setOpen(expanded ? -1 : i)}
              >
                {item.title}
                <Plus />
              </button>
            </h3>
            <div
              id={`accordion-${i}`}
              className={`accordion-panel ${expanded ? "open" : ""}`}
            >
              <div>
                <p>{item.content}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
