import { JSX, lazy } from 'react'
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  type RouteProps,
  RouterProvider as NativeRouterProvider
} from 'react-router'
import { ROUTE_PATHS } from '@/utils/constants'
import {
  RootErrorBoundary,
  Layout
} from '@/components'
import App from '@/App'

const Scanner = lazy(async () => await import('../pages/scanner'))
const History = lazy(async () => await import('../pages/history'))

type IRoutes = RouteProps[]
export const routes: ({ path: string; element: JSX.Element } | { path: string; element: JSX.Element })[] = [
  {
    path: ROUTE_PATHS.SCANNER,
    element: <Scanner/>
  },
  {
    path: ROUTE_PATHS.HISTORY,
    element: <History/>
  }
]

const createRoutes = () =>
  createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={ <App/> } errorElement={ <RootErrorBoundary/> }>
        <Route path="/" element={ <Layout/> } errorElement={ null }>
          { routes
            .map(({ path, element }) => (
              <Route key={ path } path={ path } element={ element }/>
            )) }
        </Route>
        {/* ---- */ }
        <Route path="*" element={ <RootErrorBoundary/> }/>
      </Route>
    ),
  )
export const RouterProvider = () => {
  return <NativeRouterProvider router={ createRoutes() }/>
}
