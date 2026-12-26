import React from 'react'
import Image from 'net/image'

function page() {
  return (
    <div>
      About page 

      <Image src={'/vercel.svg'} alt='vercel' width={200} height={200} />
      <Image src={'/https://imgs.search.brave.com/P9ociS2N6OzKHp87RygzN7n6gMWFqakVCWmy5q-wOyw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE1/MzMwOTQ2OTI5NzEt/NWY0YzU2ZWMxMzM5/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU5Id3hNakEzZkRB/PQ'} alt='vercel' width={200} height={200} />
    </div>
  )
}

export default page
