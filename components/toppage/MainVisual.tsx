import Image from "next/image";
import { ChevronDown } from 'lucide-react';

export default function MainVisual() {
    return (
        <div className="relative">
            {/* メインビジュアル - 斜めにカット */}
            <div
                className="relative w-screen h-screen"
                style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 100%)'
                }}
            >
                <div className="w-full h-full bg-black/20" />
                {/* <Images
                    src="https://placehold.jp/1920x1080.png"
                    alt="トップ画像"
                    className="object-cover"
                    fill
                /> */}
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

                    <ChevronDown size={30} color="#666" className="animate-scroll" />
                </div>
            </div>
        </div>
    )
}