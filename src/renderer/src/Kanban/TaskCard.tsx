import { Box } from '@mui/material'
import { useSortable } from '@dnd-kit/react/sortable'
import { useKanban } from '../KanbanProvider/KanbanProvider'
import { ContextMenu } from '../Common/Components/ContextMenu'
import { TaskCardContent } from './TaskCardContent'

export const TASK_TYPE = 'task'

export interface TaskCardProps {
  task: Headbreak.Task
  index: number
  columnId: string
  size?: 'medium' | 'small'
}

export function TaskCard({ task, index, columnId, size = 'medium' }: TaskCardProps) {
  const { ref, isDragging } = useSortable({
    id: task.id,
    index,
    type: TASK_TYPE,
    accept: TASK_TYPE,
    group: columnId
  })

  const { deleteTask } = useKanban()

  return (
    <Box ref={ref}>
      <ContextMenu
        options={[
          {
            label: 'Delete',
            danger: true,
            icon: 'delete',
            onClick: () => deleteTask(task.id)
          }
        ]}

        render={({ open }) => (
          <Box onContextMenu={open}>
            <TaskCardContent task={task} size={size} isDragging={isDragging} />
          </Box>
        )}
      ></ContextMenu>
    </Box>
  )
}
