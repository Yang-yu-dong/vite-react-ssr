import React, { useState, Suspense } from 'react'
import { Outlet, Link, Routes, Route } from 'react-router'
import './App.css'
// import Child from './Child'
const Child = React.lazy(() => import('./Child'))

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <Link to={'/child'}>to child 1</Link>
        {/* 这里显示router children组件内容 */}
        <div className='children'>
          <Outlet />
        </div>
      </div>
    </>
  )
}

export default App
