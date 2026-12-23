import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

export type DocumentTable = {
  title: string
  description?: string
  columns: string[]
  rows: string[][]
}

export function DocumentTables({ tables }: { tables: DocumentTable[] }) {
  if (tables.length === 0) return null

  return (
    <div className="space-y-4 md:space-y-5">
      {tables.map((table) => (
        <Card
          key={table.title}
          className="border border-border/60 bg-background/90 shadow-[0_28px_70px_-48px_rgba(15,23,42,0.5)]"
        >
          <CardHeader>
            <CardTitle className="font-heading text-lg font-semibold sm:text-xl">
              {table.title}
            </CardTitle>
            {table.description ? (
              <CardDescription>{table.description}</CardDescription>
            ) : null}
          </CardHeader>
          <CardContent>
            <div className="w-full overflow-x-auto rounded-2xl border border-border/60">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    {table.columns.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="px-4 py-3 text-xs font-semibold tracking-[0.1em] text-foreground uppercase"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rowIndex) => (
                    <tr
                      key={`${table.title}-${rowIndex}`}
                      className="border-t border-border/60"
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${table.title}-${rowIndex}-${cellIndex}`}
                          className="px-4 py-3 align-top leading-6 text-foreground"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
