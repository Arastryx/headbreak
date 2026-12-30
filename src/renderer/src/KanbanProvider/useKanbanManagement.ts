import { produce } from 'immer'
import { useRef, useCallback } from 'react'
import { useDebounceEffect } from '../Common/Hooks/useDebounceEffect'
import { useIpcCall, useIpcData } from '../Common/Hooks/useIpcCall'
import { useTaskManagement } from './useTaskManagement'
import { useColumnManagement } from './useColumnManagement'
import { useCommentManagement } from './useCommentManagement'
import { useTagManagement } from './useTagManagement'
import { useAttachmentManagement } from './useAttachmentManagement'

export type ColumnPayload = Omit<Headbreak.Column, 'id' | 'tasks' | 'markForDeletion'>
export type TagPayload = Omit<Headbreak.Tag, 'id' | 'markForDeletion'>

export type KanbanModifier = (modify: (kanban: Headbreak.Kanban) => void) => void

const SYNC_DELAY = 1000

/** @package */
export function useKanbanManagement() {
  const {
    data,
    setData: setKanban,
    isLoading,
    reload
  } = useIpcData(() => window.kanbanApi.get(), [])

  const kanban = data?.columns
  const tags = data?.tags

  const dirtyRef = useRef(false)

  const modifyKanban = useCallback(
    (modify: (kanban: Headbreak.Kanban) => void) => {
      if (!data) {
        throw new Error('Attempted to modify kanban before it was loaded')
      }

      const result = produce(data, modify)
      setKanban(result)

      dirtyRef.current = true
    },
    [data]
  )

  const findTaskByNumber = useCallback(
    (taskNumber: number) => {
      for (const c of kanban ?? []) {
        const task = c.tasks.find((t) => t.number == taskNumber)

        if (task) {
          return task
        }
      }

      return null
    },
    [kanban]
  )

  const taskManagement = useTaskManagement(modifyKanban)
  const columnManagement = useColumnManagement(modifyKanban)
  const commentManagement = useCommentManagement(modifyKanban)
  const tagManagement = useTagManagement(modifyKanban)
  const attachmentManagement = useAttachmentManagement(modifyKanban)

  const { callIpc: sync, isLoading: isSyncing } = useIpcCall(window.kanbanApi.sync, [])

  useDebounceEffect(
    () => {
      if (dirtyRef.current && !isSyncing && kanban && tags) {
        ;(async () => {
          dirtyRef.current = false
          await sync(kanban, tags)

          //Changes might have been made while the payload was syncing. If so, we skip
          // reloading so that those changes are preserved and the sync can trigger again
          if (!dirtyRef.current) {
            //Unfortunately, changes that are made while the payload is reloading on the
            // other hand still get overwritten. Not much I can do there besides disabling
            // every single input while this happens (which seems overkill)
            reload()
          }
        })()
      }
    },
    SYNC_DELAY,
    [kanban, tags, isSyncing, sync]
  )

  return {
    kanban,
    tags,
    findTaskByNumber,
    isLoading,
    isSyncing,
    ...taskManagement,
    ...columnManagement,
    ...commentManagement,
    ...tagManagement,
    ...attachmentManagement
  }
}
