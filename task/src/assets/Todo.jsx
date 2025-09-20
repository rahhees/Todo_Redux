import { createSlice } from "@reduxjs/toolkit";



const todoReducer =createSlice({
    name:'todo',
    initialState:[],
    reducers:{
        addtoTask:(state,action)=>{
            state.push({
                id:Date.now(),
                text:action.payload
            
            })
        },deleteTask:(state,action)=>{
           return state.filter((todo)=>todo.id!==action.payload)
        },editTask:(state,action)=>{
            const {id, newText} =action.payload;
            const todo = state.find((t)=>t.id===id);
            if(todo){
                todo.text = newText
            } 
        }
    }
})


export const {addtoTask,deleteTask,editTask} = todoReducer.actions
export default todoReducer.reducer