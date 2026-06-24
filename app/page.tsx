'use client'

import { useRouter } from "next/navigation"
import { useEffect } from "react"

const page = () => {
  const route = useRouter()
 /*  useEffect(() => {
    setTimeout(()=> {
      route.push("/register")
    },0)
  },[]) */
  return (
    <div>page</div>
  )
}

export default page