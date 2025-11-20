import { useState } from 'react'
import SupermarketDialog from '../SupermarketDialog'
import { Button } from '@/components/ui/button'

export default function SupermarketDialogExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <SupermarketDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(name) => {
          console.log('Submitted:', name)
          setOpen(false)
        }}
      />
    </div>
  )
}
