import {createContext,useContext} from 'react';
export const BookContext = createContext();

export const useBooks = () => {
   const context = useContext(BookContext);
   if(!context)
   {
    throw new Error("user book must be used within a book provider");;
   }
   return context;
}
