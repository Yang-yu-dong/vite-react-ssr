import App from '../App'
import Child from '../Child'

export default [
  {
    path: '/',
    Component: App,
    children: [
      {
        path: '/child',
        Component: Child
      }
    ]
  }
]
