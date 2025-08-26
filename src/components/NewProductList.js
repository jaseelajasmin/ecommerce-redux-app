import React from 'react'
import { useSelector } from 'react-redux'

export default function NewProductList() {
const newProducts=useSelector((state)=>{
    return state.products.newProducts;//function


}
 )
 const isLoading= useSelector((state)=>{
    return state.products.inProgress;})

  return (
    <div>      {isLoading && <h3>Loading... please wait</h3>}

  
        {
       newProducts && newProducts.map((p)=>{
        return <h4>{p.title}</h4>

        })}
        </div>
  )
}
