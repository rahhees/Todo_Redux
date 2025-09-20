import {configureStore} from '@reduxjs/toolkit'
import todoReducer from './Todo'
const store = configureStore({
    reducer:{
        todoos:todoReducer
    }
})


export default store