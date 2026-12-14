import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

//acede ao auth context
export function useAuth(){
    const context = useContext(AuthContext)

    if(context === undefined){
        throw new Error(
            "useAuth deve ser utilizado dentro do AuthProvider"
        )
    }

    return context
}

//deixa mais simples ir buscar os dados do authcontext