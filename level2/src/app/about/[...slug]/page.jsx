import React from 'react'

async function page({params}) {
    const data = await params
    console.log(data) // /about/hi/bud  //slug: (2) ['hi', 'bud'][[Prototype]]: Object

  return (
    <>
    Catch all Segments
    </>
  )
}

export default page
