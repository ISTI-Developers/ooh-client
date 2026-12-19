/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface SearchProps {
    value: string;
    setValue: (value: string) => void;
    className?: string;
}

const Search = ({
    value,
    setValue,
    className,
}: SearchProps) => {
    const { pathname } = useLocation();

    const [inputValue, setInputValue] = useState(value);

    useEffect(() => {
        setInputValue(value);
    }, [value]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setValue(inputValue);

            if (inputValue) {
                localStorage.setItem(`search-${pathname}`, inputValue);
            } else {
                localStorage.removeItem(`search-${pathname}`);
            }
        }, 300);

        return () => clearTimeout(handler);
    }, [inputValue, pathname]);

    return (
        <Input
            type="search"
            placeholder="Search..."
            value={inputValue}
            onChange={(event) => {
                setInputValue(event.target.value);
            }}
            tabIndex={-1}
            className={cn(
                "w-full max-w-sm rounded-lg transition-all",
                className
            )}
        />
    );
};

export default Search;