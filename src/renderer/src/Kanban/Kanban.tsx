import { Column, COLUMN_TYPE } from './Column'
import { Box, Dialog, DialogContent, Stack, Typography } from '@mui/material'
import { DragDropProvider } from '@dnd-kit/react'
import { useKanban } from '../KanbanProvider/KanbanProvider'
import { TaskFilters } from './filterTasks'
import { EmptyPlaceholder } from './EmptyPlaceholder'

interface Column {
  id: number
  label?: string
}

export interface KanbanProps {
  filters?: TaskFilters
}

export function Kanban({ filters }: KanbanProps) {
  const { kanban, moveTaskToColumn, reorderTasks } = useKanban()

  return (
    <DragDropProvider
      onDragOver={({ operation }) => {
        if (
          !operation.source?.id ||
          !operation.target?.id ||
          operation.source?.id === operation.target?.id
        ) {
          return
        }

        if (operation.target.type === COLUMN_TYPE) {
          moveTaskToColumn(operation.source.id as string, operation.target.id as string)
        } else {
          reorderTasks(operation.source.id as string, operation.target.id as string)
        }
      }}
    >
      {kanban?.length != 0 && (
        <Stack direction={'row'} spacing={2} sx={{ height: '100%' }}>
          {kanban
            ?.filter((c) => !c.markForDeletion)
            .map((c) => (
              <Column key={c.id} column={c} filters={filters} />
            ))}
        </Stack>
      )}
      {(kanban?.length ?? 0) == 0 && <EmptyPlaceholder />}
    </DragDropProvider>
  )
}
