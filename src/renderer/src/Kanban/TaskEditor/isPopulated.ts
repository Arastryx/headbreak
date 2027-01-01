import { DeepPartial } from '@renderer/Common/Types/deepPartial'
import { BasicTaskPayload } from '@renderer/KanbanProvider/useTaskManagement'
import { isValidCron } from 'cron-validator'

export function isPopulated(payload: DeepPartial<BasicTaskPayload>): payload is BasicTaskPayload {
  const populated = (s?: string) => s != null && s != ''

  if (payload.mover) {
    if (!(
      populated(payload.mover.destinationColumn) &&
      populated(payload.mover.sourceColumn) &&
      populated(payload.mover.policy) &&
      populated(payload.mover.policyType)
    )) {
      return false
    }

    if (payload.mover.policyType === 'cron' && !isValidCron(payload.mover.policy ?? '')) {
      return false
    }
  }

  return populated(payload.title)
}
