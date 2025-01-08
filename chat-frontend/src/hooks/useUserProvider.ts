import { useContext } from "react";
import { UserContext } from "../providers/UserProvider";

export default function useUserProvider() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUserProvider must be used within a UserProvider");
    }
    return context;
}