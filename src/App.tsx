import { Outlet } from 'react-router';
import { RootProvider } from "@/providers";

function App() {
  return (
    <RootProvider>
      <Outlet/>
    </RootProvider>
  );
}

export default App;