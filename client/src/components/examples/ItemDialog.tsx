import { useState } from 'react'
import ItemDialog from '../ItemDialog'
import { Button } from '@/components/ui/button'

export default function ItemDialogExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <ItemDialog
        open={open}
        onOpenChange={setOpen}
        supermarketName="Tesco"
        onSubmit={(name, price) => {
          console.log('Submitted:', { name, price })
          setOpen(false)
        }}
      />
    </div>
  )
}
