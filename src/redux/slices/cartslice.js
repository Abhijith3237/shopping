import { createSlice } from "@reduxjs/toolkit";

const cartslice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{

        addToCart:(state,action)=>{

            const existingProduct=state.find(pro=>pro.id==action.payload.id)
            if(existingProduct){
                const remainingProducts=state.filter(pro=>pro.id!=existingProduct.id)
                existingProduct.quantity++
                existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
                state=[...remainingProducts,existingProduct]
                alert("product quantity incremented")
            }
            else{
                state.push({...action.payload,quantity:1,totalPrice:action.payload.price})
            }

        },
removeFromCart:(state,action)=>{
            return state.filter(pro=>pro.id!=action.payload)
        
        },
       incrementQuantity:(state,action)=>{

            const existingProduct=state.find(pro=>pro.id==action.payload)

             const remainingProducts=state.filter(pro=>pro.id!=existingProduct.id)

                existingProduct.quantity++
                existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
                state=[...remainingProducts,existingProduct]

        },
        decrementQuantity:(state,action)=>{

            const existingProduct=state.find(pro=>pro.id==action.payload)

             const remainingProducts=state.filter(pro=>pro.id!=existingProduct.id)

                existingProduct.quantity--
                existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
                state=[...remainingProducts,existingProduct]

        },
emptyCart:(state,action)=>{
    return []
}

    }

})
export const {addToCart,removeFromCart,incrementQuantity,decrementQuantity,emptyCart}=cartslice.actions
export default cartslice.reducer