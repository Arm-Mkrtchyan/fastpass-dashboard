import { Outlet } from 'react-router';
import { RootProvider } from "@/providers";

function App() {
  console.log('app')
  return (
    <RootProvider>
      <Outlet/>
    </RootProvider>
  );
}

export default App;