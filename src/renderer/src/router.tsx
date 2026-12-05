import { createHashRouter } from 'react-router'
import { Headbreak } from './Headbreak'

export const router = createHashRouter([
  {
    path: '/:modal?',
    Component: Headbreak
  }
])
