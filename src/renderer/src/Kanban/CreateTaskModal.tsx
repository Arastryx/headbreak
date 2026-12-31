import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material'
import React, { useRef, useState } from 'react'
import { TaskEditor } from './TaskEditor'

export interface CreateTaskModalProps {
  columnId: string
  open: boolean
  onClose?: () => void
}

export function CreateTaskModal({ columnId, open, onClose }: CreateTaskModalProps) {
  const [showConfirmClose, setShowConfirmClose] = useState(false)
  const hasValuesRef = useRef(false)

  const handleEditorClose = () => {
    if (hasValuesRef.current) {
      setShowConfirmClose(true)
    } else {
      onClose?.()
    }
  }

  return (
    <>
      <Dialog open={open} onClose={handleEditorClose} maxWidth="sm" fullWidth>
        <DialogTitle>Create Task</DialogTitle>
        <DialogContent>
          <TaskEditor
            onClose={handleEditorClose}
            columnId={columnId}
            onUse={(hasValues) => (hasValuesRef.current = hasValues)}
          />
        </DialogContent>
      </Dialog>
      <Dialog
        open={showConfirmClose}
        onClose={() => setShowConfirmClose(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Discard unsaved changes?</DialogTitle>
        <DialogContent>
          The information you have entered here won't be saved if you close.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowConfirmClose(false)}>Cancel</Button>
          <Button
            color="error"
            onClick={() => {
              setShowConfirmClose(false)
              onClose?.()
              hasValuesRef.current = false
            }}
          >
            Discard
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
