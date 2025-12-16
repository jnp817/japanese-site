import Image from "next/image";
import { ChevronDown } from 'lucide-react';

export default function TopPage() {
    return (
        <div className="relative">
            {/* メインビジュアル */}
            <div className="relative w-screen h-screen">
                <Image
                    src="https://placehold.jp/1920x1080.png"
                    alt="トップ画像"
                    className="object-cover"
                    fill
                />

            </div>
            {/* ロゴ画像 */}
            <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Image
                    src="/next.svg"
                    alt="ロゴ画像"
                    width={300}
                    height={300}
                />
            </div>

            {/* スクロールアイコン */}
            <div className="absolute z-10 bottom-10 left-1/2 -translate-x-1/2">
                <div className="flex flex-col justify-center items-center">
                    <span className="font-bold hover:text-amber-300">SCROLL</span>

                    <ChevronDown size={30} color="#666" className="animate-scroll"/>
                </div>
            </div>
        </div>
    )
}

