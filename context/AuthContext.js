import { Children, createContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ((children)) => {
    const [user, setUser] = useState(null);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged
    })
}