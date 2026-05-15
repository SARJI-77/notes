 import React from 'react'
 
 function Create({onCreate}) {
   return (
     <div>
        <button onClick={onCreate} className="bg-red-600 hover:bg-yellow-400 px-2 py-1 rounded-2xl">Create +</button>
     </div>
   )
 }
 
 export default Create