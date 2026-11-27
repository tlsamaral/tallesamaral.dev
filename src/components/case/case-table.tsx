import type { CaseTable } from '@/content/cases/types'

/**
 * A real table on wide screens. On phones each row stacks into a block and the
 * column name is repeated before every extra cell, so nothing scrolls sideways.
 */
export function CaseDataTable({ table }: { table: CaseTable }) {
  return (
    <div data-reveal className="mt-10">
      <h3 className="text-xl font-medium tracking-[-0.02em]">{table.title}</h3>
      <table className="mt-4 w-full border-collapse text-left text-[0.9375rem] leading-relaxed max-sm:block">
        <thead className="max-sm:sr-only">
          <tr className="border-b border-border">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="eyebrow pb-2 pr-4">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {table.rows.map(([name, ...cells]) => (
            <tr
              key={name}
              className="border-b border-hairline max-sm:block max-sm:py-4"
            >
              <th
                scope="row"
                className="py-3 pr-4 align-top font-medium max-sm:block max-sm:py-0 sm:w-[28%]"
              >
                {name}
              </th>
              {cells.map((cell, i) => (
                <td
                  key={table.columns[i + 1]}
                  className="py-3 pr-4 align-top text-muted-foreground max-sm:block max-sm:py-0 max-sm:pt-1.5"
                >
                  <span className="eyebrow mr-2 sm:hidden">
                    {table.columns[i + 1]}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.note && <p className="mt-2 text-sm text-faint">{table.note}</p>}
    </div>
  )
}
