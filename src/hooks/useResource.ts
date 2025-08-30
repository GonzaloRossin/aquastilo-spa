import { useEffect, useState } from "react";
import axios from "axios";


export const useResource = (url: string, refreshDependencies: any[]) => {
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState(null);

    useEffect(() => {(
        async () => {
            const response  = await axios.get(url);
            setData(response.data);
            setIsLoading(false);
        }
    )
    ();
    },refreshDependencies ? refreshDependencies : [])

    return { isLoading, data };
}