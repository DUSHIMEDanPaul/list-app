import React, {useState} from 'react'
function List(){
 const array= ['orange','pineaple','apple']
 const[ol, setOl]=useState(false)
function updateOl(){
if(ol===true){
    setOl(false)}
    else if(ol===false){setOl(true)}
}
let id1=0;
let id2=0;
 return(<>
 <ol className={ol===true?'hover':'hover1'}>
  {array.map((item)=><li key={id1++}>{item}</li>)}
  </ol>
   <ul className={ol===false?'hovers':'hover2'}>
  {array.slice().map((item)=><li key={id2++}>{item}</li>)}
  </ul>
  <button id='button'onClick={updateOl}>Change Order </button>
 </>)
}
export default List