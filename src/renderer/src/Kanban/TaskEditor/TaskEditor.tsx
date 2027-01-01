import { Box, Button, Stack } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import { useKanban } from '../../KanbanProvider/KanbanProvider'
import { Micon } from '../../Common/Components/Micon'
import dayjs, { Dayjs } from 'dayjs'
import { useImmer } from 'use-immer'
import { DeepPartial } from '@renderer/Common/Types/deepPartial'
import { BasicTaskPayload } from '@renderer/KanbanProvider/useTaskManagement'
import { TaskFields } from './TaskFields'
import { v4 } from 'uuid'
import { isPopulated } from './isPopulated'

function nullOrEmpty(phrase?: string) {
  return phrase == null || phrase == ''
}

export interface TaskEditorProps {
  columnId: string
  task?: Headbreak.Task
  onSubmit?: () => void
  onClose?: () => void
  onUse?: (hasValues: boolean) => void
}

export function TaskEditor({
  columnId,
  onSubmit,
  onClose,
  task: editableTask,
  onUse
}: TaskEditorProps) {
  const [task, setTask] = useImmer<DeepPartial<BasicTaskPayload>>(
    editableTask ?? {
      tags: [],
      attachments: []
    }
  )
  const [attachments, setAttachments] = useState<Headbreak.Payload.Attachment[]>([])

  //Last moved override is stored separately because I have learned my lesson about storing date picker
  // values as strings (it gets messy)
  const [lastMovedOverride, setLastMovedOverride] = useState<Dayjs | null>(null)
  const [showErrorHighlighting, setShowErrorHighlighting] = useState(false)

  const { createTask, editTask } = useKanban()

  //I could check more values than this, but this should cover the 80/20
  const hasValuesRef = useRef(
    !nullOrEmpty(editableTask?.title) || !nullOrEmpty(editableTask?.description)
  )

  useEffect(() => {
    const hasValues = !nullOrEmpty(task.title) || !nullOrEmpty(task.description)

    if (hasValues != hasValuesRef.current) {
      onUse?.(hasValues)
      hasValuesRef.current = hasValues
    }
  }, [task])

  const submit = () => {
    if (!isPopulated(task)) {
      throw new Error('Tried to submit a partially filled task')
    }

    const payload: BasicTaskPayload = {
      ...task,
      lastMoved: lastMovedOverride?.set('hour', 12).toISOString(),
      attachments: (editableTask?.attachments ?? []).concat(
        attachments.map((a) => ({
          ...a,
          id: v4(),
          createdAt: dayjs().toISOString(),
          updatedAt: dayjs().toISOString()
        }))
      )
    }

    if (editableTask) {
      editTask(editableTask.id, payload)
    } else {
      createTask(columnId, payload)
    }

    onSubmit?.()
    onUse?.(false)
    onClose?.()
  }

  return (
    <Box sx={{ minWidth: 400 }}>
      <TaskFields
        task={task}
        attachments={attachments}
        lastMovedOverride={lastMovedOverride}
        columnId={columnId}
        highlightErrors={showErrorHighlighting}
        onLastMovedOverrideChange={setLastMovedOverride}
        setTask={setTask}
        onFilesPasted={(paths) => {
          setAttachments(
            attachments.concat(
              paths.map((p) => ({
                id: v4(),
                link: p.path,
                type: p.type
              }))
            )
          )
        }}
        onDeleteAttachment={(id) => {
          setAttachments(attachments.filter((a) => a.id != id))
        }}
      />
      <Stack direction="row" spacing={2} sx={{ pt: 2, justifyContent: 'flex-end' }}>
        <Button onClick={onClose}>Cancel</Button>
        <Box
          onMouseEnter={() => setShowErrorHighlighting(true)}
          onMouseLeave={() => setShowErrorHighlighting(false)}
        >
          <Button
            variant="contained"
            disabled={!isPopulated(task)}
            startIcon={<Micon icon={task ? 'save' : 'add'} />}
            onClick={submit}
          >
            {task ? 'Save' : 'Create'}
          </Button>
        </Box>
      </Stack>
    </Box>
  )
}
