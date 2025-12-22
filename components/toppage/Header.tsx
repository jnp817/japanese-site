"use client"

import Image from "next/image"
import React, { useState } from "react"
import { cn } from "@/lib/utils"

const MenuItems = [
    { id: 1, title: "メニュー1" },
    { id: 2, title: "メニュー2" },
    { id: 3, title: "メニュー3" },
    { id: 4, title: "メニュー4" },
    { id: 5, title: "メニュー5" },
]

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className="absolute top-0 left-0 z-50 h-20 w-full bg-black/50">
            <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8">
                {/* ロゴ */}
                <Image src="/next.svg" alt="ロゴ画像" width={150} height={80} />

                {/* ハンバーガー */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="relative h-[30px] w-[30px] z-[99]"
                >
                    <span
                        className={cn(
                            "absolute left-0 h-0.5 w-full transition-all duration-500",
                            isOpen
                                ? "top-1/2 -translate-y-1/2 -rotate-45 bg-white"
                                : "top-1 bg-black"
                        )}
                    />
                    <span
                        className={cn(
                            "absolute left-0 top-1/2 h-0.5 w-full bg-black transition-all duration-500",
                            isOpen && "opacity-0"
                        )}
                    />
                    <span
                        className={cn(
                            "absolute left-0 h-0.5 w-full transition-all duration-500",
                            isOpen
                                ? "top-1/2 -translate-y-1/2 rotate-45 bg-white"
                                : "bottom-1 bg-black"
                        )}
                    />
                </button>
            </div>

            {/* オーバーレイ */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/75 transition-opacity duration-500",
                    isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                )}
            >
                <div
                    className={cn(
                        "absolute left-1/2 top-1/2 -translate-x-1/2 transition-all duration-500",
                        isOpen
                            ? "-translate-y-1/2 opacity-100"
                            : "translate-y-10 opacity-0"
                    )}
                >
                    {MenuItems.map((item) => (
                        <div
                            key={item.id}
                            className="mb-4 text-center text-2xl text-white"
                        >
                            {item.title}
                        </div>
                    ))}
                </div>
            </div>
        </header>
    )
}
