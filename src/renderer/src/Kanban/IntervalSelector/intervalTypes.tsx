import { isValidCron } from 'cron-validator'
import {
  TimingFieldProps,
  IntervalField,
  DayOfWeekField,
  DayOfMonthField,
  DayOfYearField,
  CustomCronField
} from './TimingFields'

export type IntervalType = 'interval' | 'dayOfWeek' | 'dayOfMonth' | 'dayOfYear' | 'customCron'

export interface IntervalOption {
  type: IntervalType
  label: string
  FieldComponent: (props: TimingFieldProps) => React.ReactNode
  defaultValue: string
}

export const intervalOptions: IntervalOption[] = [
  { type: 'interval', label: 'Interval', FieldComponent: IntervalField, defaultValue: '7' },
  {
    type: 'dayOfWeek',
    label: 'Day of Week',
    FieldComponent: DayOfWeekField,
    defaultValue: '0 0 * * 0'
  },
  {
    type: 'dayOfMonth',
    label: 'Day of Month',
    FieldComponent: DayOfMonthField,
    defaultValue: '0 0 1 * *'
  },
  {
    type: 'dayOfYear',
    label: 'Day of Year',
    FieldComponent: DayOfYearField,
    defaultValue: '0 0 1 1 *'
  },
  {
    type: 'customCron',
    label: 'Custom Cron',
    FieldComponent: CustomCronField,
    defaultValue: '0 0 1 * *'
  }
]

export function getIntervalType(value?: string): IntervalType | undefined {
  if (!value) {
    return
  }

  if (!value.includes('*')) {
    return 'interval'
  }

  if (/^0 0 \* \* \d$/.test(value)) {
    return 'dayOfWeek'
  }

  if (/^0 0 [0-9]+ \* \*$/.test(value)) {
    return 'dayOfMonth'
  }

  if (/^0 0 [0-9]+ [0-9]+ \*$/.test(value)) {
    return 'dayOfYear'
  }

  if (isValidCron(value)) {
    return 'customCron'
  }
}
