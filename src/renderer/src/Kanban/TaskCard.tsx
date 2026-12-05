import { Card, CardHeader, CardContent, Typography, Box, Stack } from '@mui/material'
import { useSortable } from '@dnd-kit/react/sortable'
import { useKanban } from '../KanbanProvider/KanbanProvider'
import dayjs from 'dayjs'
import { ContextMenu } from '../Common/Components/ContextMenu'
import { FadeOutText } from '../Common/Components/FadeOutText'
import { TagChip } from '@renderer/Common/Components/TagChip'
import { MovementWarning } from './MovementWarning'
import { TaskNumber } from './TaskNumber'
import { useNavigate } from 'react-router'

export const TASK_TYPE = 'task'

export interface TaskCardProps {
  task: Headbreak.Task
  index: number
  columnId: string
  size?: 'medium' | 'small'
}

const SMALL_SPACING = 0.75
const SMALL_PADDING = 1.5

export function TaskCard({ task, index, columnId, size = 'medium' }: TaskCardProps) {
  const { ref, isDragging } = useSortable({
    id: task.id,
    index,
    type: TASK_TYPE,
    accept: TASK_TYPE,
    group: columnId
  })

  const { deleteTask } = useKanban()

  const createdThisYear = dayjs(task.createdAt).year() === dayjs().year()

  const navigate = useNavigate()

  const getSectionPadding = (hasNext: boolean) => {
    if (size === 'medium') {
      return {}
    }

    return { pb: hasNext ? 0.75 : 1.5, px: 1.5 }
  }

  return (
    <Box ref={ref} sx={[isDragging && { pointerEvents: 'none' }]}>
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
          <Card
            elevation={isDragging ? 6 : 1}
            onContextMenu={open}
            onClick={() => navigate(`/${task.number}`)}
            sx={{
              position: 'relative',
              flexShrink: 0,
              cursor: 'pointer',
              '&:hover': {
                boxShadow: isDragging ? 6 : 3
              }
            }}
          >
            <CardHeader
              title={
                <Stack direction={'row'} spacing={0.5} sx={{ alignItems: 'center' }}>
                  <Typography
                    variant="h5"
                    sx={[size === 'small' && { fontWeight: 400, fontSize: 16 }]}
                  >
                    <TaskNumber
                      number={task.number}
                      sx={[size == 'small' && { fontSize: 10, mr: 0 }]}
                    />{' '}
                    {task.title}
                  </Typography>{' '}
                  <MovementWarning task={task} />
                </Stack>
              }
              sx={[
                { pb: task.description ? 1 : undefined },
                size === 'small' && { pt: 1.5 },
                getSectionPadding(task.description != null || task.tags.length > 0)
              ]}
            />
            {task.description && (
              <CardContent
                sx={[
                  {
                    pt: 0
                  },
                  getSectionPadding(task.tags.length > 0)
                ]}
              >
                <FadeOutText
                  variant={size === 'medium' ? 'body1' : 'body2'}
                  active={(task.description.length ?? 0) > (size === 'medium' ? 164 : 80)}
                  sx={{
                    whiteSpace: 'pre-wrap',
                    maxHeight: size === 'medium' ? 90 : 30,
                    overflow: 'hidden'
                  }}
                >
                  {task.description}
                </FadeOutText>
              </CardContent>
            )}
            {task.tags.length > 0 && (
              <CardContent
                sx={[
                  {
                    pt: 0
                  },
                  getSectionPadding(false)
                ]}
              >
                <Stack direction={'row'} spacing={1}>
                  {task.tags.map((t) => (
                    <TagChip key={t} tag={t} size="small" collapsed={size == 'small'} />
                  ))}
                </Stack>
              </CardContent>
            )}
            <Typography
              variant="caption"
              color="textSecondary"
              sx={{ position: 'absolute', bottom: 0, right: 2 }}
            >
              Created {dayjs(task.createdAt).format(createdThisYear ? 'MMM D' : 'll')}
            </Typography>
          </Card>
        )}
      ></ContextMenu>
    </Box>
  )
}
