import React, { useState } from 'react'

const Cases = () => {

  const [first, setfirst] = useState()



  return (
    <div>
      <input type="text" value={'string value'}/>
      <button onClick={(setfirst("state berubah"))}>click me</button>
      <p>{first}</p>
    </div>
  )
}

export default Cases