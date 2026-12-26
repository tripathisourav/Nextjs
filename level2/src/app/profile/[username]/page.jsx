import React from 'react'

async function page({params}) {
    const { username } = await params
  return (
    <>
    name is - {username}
    </>
  )
}

export default page
