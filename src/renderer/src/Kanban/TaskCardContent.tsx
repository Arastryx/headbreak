import { Card, CardHeader, Stack, Typography, CardContent } from '@mui/material'
import { FadeOutText } from '@renderer/Common/Components/FadeOutText'
import { TagChip } from '@renderer/Common/Components/TagChip'
import dayjs from 'dayjs'
import { MovementWarning } from './MovementWarning'
import { TaskNumber } from './TaskNumber'
import { useNavigate } from 'react-router'

export interface TaskCardContentProps {
  task: Headbreak.Task
  size?: 'medium' | 'small'
  isDragging: boolean
}

export function TaskCardContent({ task, isDragging, size }: TaskCardContentProps) {
  const createdThisYear = dayjs(task.createdAt).year() === dayjs().year()

  const navigate = useNavigate()

  const getSectionPadding = (hasNext: boolean) => {
    if (size === 'medium') {
      return {}
    }

    return { pb: hasNext ? 0.75 : 1.5, px: 1.5 }
  }

  return (
    <Card
      elevation={isDragging ? 6 : 1}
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
            <Typography variant="h5" sx={[size === 'small' && { fontWeight: 400, fontSize: 14 }]}>
              <TaskNumber number={task.number} sx={[size == 'small' && { fontSize: 10, mr: 0 }]} />{' '}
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
            active={(task.description.length ?? 0) > (size === 'medium' ? 164 : 40)}
            sx={[
              {
                whiteSpace: 'pre-wrap',
                maxHeight: size === 'medium' ? 90 : 25,
                overflow: 'hidden'
              },
              size === 'small' && { fontSize: 10, color: '#6a6a6a' }
            ]}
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
  )
}
