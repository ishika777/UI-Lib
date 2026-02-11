"use client"

import { de } from "date-fns/locale"
import { SunMoon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const ThemeToggle = () => {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)


    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return (
        <div
            className="cursor-pointer"
            onClick={() => {
                setTheme(theme === "dark" ? "light" : "dark");
            }}
        >
            {theme === "light" ? (
                <SunMoon className="h-5 w-5 text-black" />
            ) : (
                <SunMoon
                    className="h-5 w-5 rotate-180 text-white"
                    color="white"
                />
            )}
        </div>
    )
}

export default ThemeToggle;
