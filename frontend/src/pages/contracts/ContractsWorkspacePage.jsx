import { PageHeader } from '@/components/shared/PageHeader'
import { SectionCard } from '@/components/shared/SectionCard'
import { DataTable } from '@/components/shared/DataTable'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, CalendarClock } from 'lucide-react'

const contractRows = [
  { id: 1, contract: 'C-1002', supplier: 'Vertex Cloud', term: '12 months', status: 'Active', value: '$240K' },
  { id: 2, contract: 'C-1008', supplier: 'Northwind Supplies', term: '6 months', status: 'Expiring Soon', value: '$84K' },
  { id: 3, contract: 'C-1011', supplier: 'Acme Components', term: '18 months', status: 'Draft', value: '$32K' },
]

export function ContractsWorkspacePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Contracts workspace"
        subtitle="Review contract health, renewals, and obligations without leaving the platform."
        actions={<Button variant="outline"><FileText className="h-4 w-4" /> New contract</Button>}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <SectionCard title="Renewals due" subtitle="2 this month" icon={CalendarClock} />
        <SectionCard title="Active value" subtitle="$324K" icon={FileText} />
      </div>

      <DataTable
        columns={[
          { key: 'contract', label: 'Contract', sortable: true },
          { key: 'supplier', label: 'Supplier' },
          { key: 'term', label: 'Term' },
          { key: 'status', label: 'Status', render: (value) => <Badge variant={value === 'Active' ? 'default' : 'warning'}>{value}</Badge> },
          { key: 'value', label: 'Value' },
        ]}
        data={contractRows}
        pageSize={10}
      />
    </div>
  )
}
