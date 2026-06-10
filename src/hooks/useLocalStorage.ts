import { useEffect, useState } from "react";

function useLocalStorage<T>(key:string, intialValue: T) {

    const [storeValue, setStoreValue] = useState<T>(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : intialValue;
        } catch(error) {
            console.warn(`useLocalStorage: erreur lecture clé "${key}"`, error);
            return intialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(storeValue));
        }catch(error) {
            console.warn(`useLocalStorage: erreur écriture clé "${key}"`, error);
        }
        }, [key, storeValue]);
    
    return [storeValue, setStoreValue] as const;
}

export default useLocalStorage;