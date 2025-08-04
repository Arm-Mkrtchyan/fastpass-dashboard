import { createRoot } from 'react-dom/client'
import './index.css'
import { ChakraProvider, RouterProvider } from "@/providers";

createRoot(document.getElementById('root')!).render(
  <ChakraProvider>
    <RouterProvider />
  </ChakraProvider>,
)
