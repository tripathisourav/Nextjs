import React from 'react'

function page() {
  return (
    <>
    Optional catch all segments
    {/* if we req on temp/anything it won't give a 404 error like it gives in [slug] we don't need to create a page.jsx for [[name]] */}
    {/* in simple agar hmne temp ke andar [[name]] bnaya or hm /temp pe gye koi error nhi aayega temp ke aange kuch bhi lgaye woh toh obviously valid hai hi temp/sorv/tripathi we will get a object [sorv, tripathi]  */}
    </>
  )
}

export default page
