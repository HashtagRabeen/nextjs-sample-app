
import { useRouter } from "next/router"
import { useEffect } from "react"
const useUser=()=>({user:{name:"jhon"}, loading: false})
const Page = () => {
    const router=useRouter()
    console.log(router)
    const user=useUser();
useEffect(()=>{
    if(user.user==null)
      router.replace('/')
},[router,user.user])
  return (
    <div className="space-x-4">
      <h1>this is index page for {router.query.user}</h1>
      <button onClick={(e)=>router.push({
        pathname:'/user/[user]/setting',
        query:{user:'jhon'}
      })}>Open Settings Page</button>
      <button onClick={(e)=>router.push("/")}>Go to home</button>
      <button onClick={(e)=> router.reload()}>Reload</button>
    </div>
  )
}

export default Page
