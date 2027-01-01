import { useKanban } from '../KanbanProvider/KanbanProvider'
import { Box, Button, Container, Grid, Icon, Stack, Tooltip, Typography } from '@mui/material'
import { DragDropProvider } from '@dnd-kit/react'
import { ColumnEditor } from './ColumnEditor'
import { Micon } from '@renderer/Common/Components/Micon'
import { TagEditor } from './TagEditor'
import { useMemo } from 'react'

export interface SettingsProps {}

export function Settings({}: SettingsProps) {
  const { kanban, tags, createColumn, reorderColumn, createTag } = useKanban()
  const initiallyHasColumns = useMemo(() => kanban?.length != 0, [/* intentionally empty */])
  const initiallyHasTags = useMemo(() => tags?.length != 0, [/* intentionally empty */])

  return (
    <Container>
      <Stack spacing={6}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Columns
          </Typography>
          {!initiallyHasColumns && (
            <Stack direction={'row'} spacing={2} sx={{ alignItems: 'center', mb: 1 }}>
              <Micon icon="info" fontSize="large" sx={{ opacity: 0.2 }} />
              <Box>
                <Typography gutterBottom>
                  Columns represent the different stages of completion for your tasks. For the most
                  basic Kanban board, all you need is a "To-Do" column and a "Finished" column, but
                  you're free to add as many columns for as many stages as you need! You can also
                  re-order and rename columns, even if they're currently in use.
                </Typography>{' '}
                <Typography>
                  To get started, add a column using the <Micon icon="add" fontSize="inherit" />{' '}
                  button below!
                </Typography>
              </Box>
            </Stack>
          )}

          <DragDropProvider
            onDragOver={({ operation: e }) => {
              if (e.source?.id && e.target?.id && e.source.id != e.target.id) {
                reorderColumn(e.source.id as string, e.target.id as string)
              }
            }}
          >
            <Stack spacing={1}>
              {kanban
                ?.filter((c) => !c.markForDeletion)
                .map((c, index) => (
                  <ColumnEditor key={c.id} column={c} index={index} />
                ))}
              <Button onClick={createColumn}>
                <Micon icon="add" />
              </Button>
            </Stack>
          </DragDropProvider>
        </Box>
        <Box>
          <Typography variant="h4" gutterBottom>
            Tags
          </Typography>
          {!initiallyHasTags && (
            <Stack direction={'row'} spacing={2} sx={{ alignItems: 'center', mb: 1 }}>
              <Micon icon="info" fontSize="large" sx={{ opacity: 0.2 }} />
              <Box>
                <Typography>
                  You can also create tags here for your tasks as well. They can be used to filter
                  tasks, but personally, I find they just add a nice visual pop to your board!
                </Typography>
              </Box>
            </Stack>
          )}

          <Grid container spacing={2} sx={{ alignItems: 'center' }}>
            {tags
              ?.filter((c) => !c.markForDeletion)
              .map((c) => (
                <Grid>
                  <TagEditor key={c.id} tag={c} />
                </Grid>
              ))}
            <Grid>
              <Button onClick={createTag}>
                <Micon icon="add" />
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Stack>
    </Container>
  )
}
