import { createContext, useContext } from "react";
export const TodoContext = createContext({
    todos: [
        {
        id: 1,
        todo: 'Todo msg',
        completed: false
        }
    ],

    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}

})

export const TodoProvider = TodoContext.Provider

export const useTodo = () => {
    return useContext(TodoContext)
}

// sabse phle context create krenge 'createContext()' se fir isme default values/object pass krdenge jin jin cheezon ko manage krna h
// export const NameofContext = createContext({jo jo cheezein manage krni hai})
// uske baad ab jb context bnn gya h to context provider bhi bnana pdega to wo bhi bna denge
// export const NameofContextProvider = NameofContext/createdContext.Provider

// abb hum context use krna k liye yehi pe 'useContext()' me jo context humne create kiya hai usko pss krdenge taaki
// apne code directly use kr ske br br useContext() likh ke usme context pass nhi krna pde...ye step optional hai agr nhi krenge to
// code me jahan pe bhi context use krna ki zroort pdega wahan wahan useContext() k andr br br context pss krna pdega
// jbb bhi useContext() use krenge to use ek context dena pdega ki hum kis ke baare me baat kr rhe hai