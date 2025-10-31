import React, { Suspense } from 'react'
const App = React.lazy(() => import('../App'))
const Child = React.lazy(() => import('../Child'))

export default [
  {
    path: '/',
    Component: () => <Suspense fallback="加载中">
      <App />
    </Suspense>,
    children: [
      {
        path: '/child',
        Component: () => <Suspense fallback="加载中">
          <Child />
        </Suspense>,
        async loader() {
          return fetch('http://127.0.0.1:8080/data.json').then(res => res.json())
        }
      },
    ]
  }
]
