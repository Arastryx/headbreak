import {
  Stack,
  FormControlLabel,
  Checkbox,
  Typography,
  Tooltip,
  Collapse,
  Box,
  TextField,
  MenuItem
} from '@mui/material'
import { Micon } from '@renderer/Common/Components/Micon'
import { useKanban } from '@renderer/KanbanProvider/KanbanProvider'
import React, { useState } from 'react'
import NumberField from '@renderer/Common/Components/NumberField'

export interface ColumnOptionsProps {
  column: Headbreak.Column
}

export function ColumnOptions({ column }: ColumnOptionsProps) {
  const { editColumn } = useKanban()

  const [enableHiding, setEnableHiding] = useState(column.hideDelay != null && column.hideDelay > 0)

  const toggleHiding = (hidingWillBeEnabled: boolean) => {
    editColumn(column.id, { hideDelay: hidingWillBeEnabled ? 30 : undefined })
    setEnableHiding(hidingWillBeEnabled)
  }

  return (
    <Stack direction="row" spacing={2} sx={{ py: 1 }}>
      <Stack direction="row">
        <FormControlLabel
          control={
            <Checkbox
              checked={enableHiding}
              onChange={(e) => toggleHiding(e.currentTarget.checked)}
            />
          }
          label={
            <Stack direction={'row'} spacing={0.5}>
              <Typography>Hide stale tasks</Typography>
              <Tooltip title="Hides tasks that have been in this column for a certain amount of days">
                <Micon icon="info" fontSize="small" sx={{ opacity: 0.9 }} />
              </Tooltip>
            </Stack>
          }
        />
        <Collapse in={enableHiding} orientation="horizontal">
          {/* Hack fix for the very edge of the input still being visible when collapsed for whatever reason */}
          <Box sx={{ pl: 0.1 }}>
            <NumberField
              label="Days until hidden"
              value={column.hideDelay}
              size="small"
              width={155}
              onValueChange={(value) => editColumn(column.id, { hideDelay: value ?? undefined })}
            />
          </Box>
        </Collapse>
      </Stack>
      <TextField
        variant="outlined"
        size="small"
        label="Size"
        select
        value={column.size}
        onChange={(e) =>
          editColumn(column.id, { size: e.target.value as Headbreak.Column['size'] })
        }
        sx={{ width: 170 }}
      >
        <MenuItem value="medium">Medium</MenuItem>
        <MenuItem value="small">Small</MenuItem>
      </TextField>
    </Stack>
  )
}
