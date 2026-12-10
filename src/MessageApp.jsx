import React, { useState } from 'react'

const MessageApp = () => {

    const [show, SetShow]=useState(false);
  return (
    <div>
      <h1>Message app</h1>
      <button onClick={()=> SetShow(!show)}>shoe/hide msg</button>

      {
        show && <h2>hello interns</h2>
      }
    </div>
  )
}

export default MessageApp
