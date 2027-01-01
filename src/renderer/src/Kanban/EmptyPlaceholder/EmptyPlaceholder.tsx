import { Stack, Box, Typography } from '@mui/material'
import React from 'react'
import arrowLength from './arrowLength.png'
import arrowPoint from './arrowPoint.png'

export interface EmptyPlaceholderProps {}

const ARROW_HEIGHT = 120

export function EmptyPlaceholder({}: EmptyPlaceholderProps) {
  return (
    <Stack direction="row">
      <Box sx={{ flex: 1 }}></Box>
      <Stack sx={{ py: 10, px: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', fontSize: 16 }}>
          Hello and welcome to headbreak!
        </Typography>
        <Typography sx={{ textAlign: 'center' }}>
          You don't have any columns yet! To get started, navigate to the settings page and create a
          few columns.
        </Typography>
      </Stack>
      <Stack direction="row" sx={{ flex: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Box
            component={'img'}
            src={arrowLength}
            sx={{ height: ARROW_HEIGHT, width: '100%', opacity: 0.6 }}
          />
        </Box>

        <Box
          component={'img'}
          src={arrowPoint}
          sx={{ height: ARROW_HEIGHT, pr: 3, opacity: 0.6 }}
        />
      </Stack>
    </Stack>
  )
}
