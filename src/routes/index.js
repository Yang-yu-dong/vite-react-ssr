import React, { Suspense } from 'react'
const App = React.lazy(() => import('../App'))
const Child = React.lazy(() => import('../Child'))

export default [
  {
    path: '/',
    Component: <Suspense fallback="加载中">
      <App />
    </Suspense>,
    children: [
      {
        path: '/child',
        Component: <Suspense fallback="加载中">
          <Child />
        </Suspense>,
        async loader() {
          return Promise.resolve({
            data: {
              name: '服务端渲染',
              content: '服务端渲染好得狠'
            }
          })
        }
      },
    ]
  }
]
