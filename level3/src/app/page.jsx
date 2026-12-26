'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

function page() {
  const router = useRouter()
  return (
    <div>
      <ul>
        <Link href={"/"} >home</Link>
        <Link href={"/about"} >about</Link>
        <Link href={"/contact"} >contact</Link>
      </ul>

      <button onClick={() => {router.push('/about')}}>
        google
      </button>
    </div>
  )
}

export default page
