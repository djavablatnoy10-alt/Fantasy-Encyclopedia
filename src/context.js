import { createContext, useContext } from 'react'
export const Archive = createContext(null)
export const useArchive = () => useContext(Archive)
