import { useLoaderData } from "react-router"

const Child = () => {
  const {name, content} = useLoaderData()
  return <div>
    <h1>{name}</h1>
    <p>{content}</p>
  </div>
}

export default Child