import { JSX, lazy, Suspense } from 'react'
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider as NativeRouterProvider
} from 'react-router'
import { ROUTE_PATHS } from '@/utils/constants'
import {
  RootErrorBoundary,
  Layout, Spinner
} from '@/components'
import App from '@/App'
import { ProtectedRoute } from "@/components/protectedRoute.tsx";

const Scanner = lazy(async () => await import('../pages/scanner'))
const History = lazy(async () => await import('../pages/history'))
const Login = lazy(async () => await import('../pages/login'))

// eslint-disable-next-line react-refresh/only-export-components
export const routes: ({ path: string; element: JSX.Element })[] = [
  {
    path: ROUTE_PATHS.SCANNER,
    element: <Scanner/>,
    isProtected: true
  },
  {
    path: ROUTE_PATHS.LOGIN,
    element: <Login/>
  },
  {
    path: ROUTE_PATHS.HISTORY,
    element: <History/>,
    isProtected: true
  }
]

const createRoutes = () =>
  createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={ <App/> } errorElement={ <RootErrorBoundary/> }>
        <Route path="/" element={ <Layout/> } errorElement={ null }>
          { routes.map(({ path, element, isProtected }) => {
            const routeElement = isProtected ? <ProtectedRoute>{ element }</ProtectedRoute> : element;

            return (
              <Route
                key={ path }
                path={ path }
                element={
                  <Suspense
                    fallback={
                      <Spinner
                        w="50px"
                        h="50px"
                        size="4px"
                        color="--chakra-colors-blue-300"
                      />}>
                    { routeElement }
                  </Suspense>
                }
              />)})}
        </Route>
        <Route path="*" element={ <RootErrorBoundary/> }/>
      </Route>
    ),
  )
export const RouterProvider = () => {
  return <NativeRouterProvider router={ createRoutes() }/>
}
