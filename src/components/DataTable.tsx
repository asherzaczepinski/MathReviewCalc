import type { Table } from "@/content/types";
import { M } from "./M";

export function DataTable({ table }: { table: Table }) {
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            {table.head.map((h, i) => (
              <th key={i}>
                <M>{h}</M>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>
                  <M>{c}</M>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
