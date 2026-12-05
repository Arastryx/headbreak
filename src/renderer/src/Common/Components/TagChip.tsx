import { Chip, ChipProps, Collapse } from '@mui/material'
import { useKanban } from '@renderer/KanbanProvider/KanbanProvider'
import { Micon } from './Micon'
import { useState } from 'react'

export interface TagChipProps extends Omit<ChipProps, 'label' | 'icon'> {
  tag: Headbreak.Tag | string
  collapsed?: boolean
}

export function TagChip({ tag: tagOrId, collapsed, sx, ...tagProps }: TagChipProps) {
  const { tags } = useKanban()

  const tag = typeof tagOrId === 'string' ? tags?.find((t) => t.id === tagOrId) : tagOrId

  if (!tag) {
    throw new Error('Could not find tag with given ID')
  }

  const [hovering, setHovering] = useState(false)

  return (
    <Chip
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      label={
        <Collapse orientation="horizontal" in={hovering || !collapsed}>
          {tag.label}
        </Collapse>
      }
      icon={<Micon icon={tag.icon ?? 'circle'} color="inherit" />}
      {...tagProps}
      sx={[
        tagProps.variant === 'filled'
          ? (theme) => ({
              bgcolor: tag.color,
              color: theme.palette.getContrastText(tag.color ?? '#000')
            })
          : {
              borderColor: tag.color,
              color: tag.color
            },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    />
  )
}
