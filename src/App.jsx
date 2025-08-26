import { useState } from 'react';
import './App.css'
import UserListContainer from './components/UserListContainer';
import Sidebar from './components/Sidebar';
import ProductListContainer from './components/ProductListContainer';

function App() {
  const [view, setView] = useState("users");

  return (
    <>
      <div className="h-screen bg-sky-100 dark:bg-slate-900">
        <div className="w-full h-full grid grid-cols-[220px_1fr] gap-6">
          <Sidebar selected={view} onSelect={setView} />

          <main className="p-6 h-full overflow-auto">
            {view === "users" && <UserListContainer />}
            {view === "products" && <ProductListContainer />}
          </main>
        </div>
      </div>
    </>
  )
}

export default App
