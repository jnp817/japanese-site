"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Users, Expand, BedSingle, ChevronDown } from 'lucide-react';
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

const SlideImages = [
    { id: 1, url: "https://placehold.jp/350x240.png?text=1", alt: "スライド1" },
    { id: 2, url: "https://placehold.jp/350x240.png?text=2", alt: "スライド2" },
    { id: 3, url: "https://placehold.jp/350x240.png?text=3", alt: "スライド3" },
    { id: 4, url: "https://placehold.jp/350x240.png?text=4", alt: "スライド4" },
    { id: 5, url: "https://placehold.jp/350x240.png?text=5", alt: "スライド5" },
]

export default function Slider() {
    const [images, setImages] = useState(SlideImages);
    const [isOpen, setIsOpen] = useState(false);
    const [isOpen2, setIsOpen2] = useState(false);
    const [isOpen3, setIsOpen3] = useState(false);

    const paginationRef1 = useRef(null);
    const paginationRef2 = useRef(null);
    const paginationRef3 = useRef(null);

    // const changeIsOpen = (currentID: number) => {
    //     setImages(
    //         images.map((img) =>
    //             img.id === currentID
    //                 ? { ...img, isOpen: !img.isOpen }
    //                 : img
    //         )
    //     )
    // }

    return (
        <section className="py-8 max-w-3xl mx-auto space-y-10">
            <p className="text-2xl font-bold text-center">
                客室
            </p>
            <div className="text-center font-bold text-xl">
                <p className="">
                    山と川に囲まれた環境を、<br />
                    そのまま客室の心地よさに取り込んだ設え。<br />
                    季節ごとの自然が、滞在の質をつくります。
                </p>
            </div>

            {/* 部屋1 */}
            <div className="flex items-start justify-center gap-10">
                {/* スライダー部分 */}
                <div className="w-[350px]">
                    <Swiper
                        modules={[Pagination]}
                        pagination={{
                            clickable: true,
                        }}
                        onBeforeInit={(swiper) => {
                            (swiper.params.pagination as any).el = paginationRef1.current;
                        }}
                    >
                        {images.map((img) => (
                            <SwiperSlide key={img.id}>
                                <Image
                                    src={img.url}
                                    alt={img.alt}
                                    width={350}
                                    height={240}
                                    className="object-cover rounded"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* カスタムページネーション */}
                    <div ref={paginationRef1} className="flex justify-center gap-2 mt-4" />
                </div>

                {/* 説明部分 */}
                <div className="flex flex-col gap-10 justify-center">
                    <div className="flex flex-col gap-2 justify-center">
                        <p className="text-xl font-bold">水音の部屋</p>
                        <div className="flex gap-2 text-nowrap">
                            <div className="flex gap-2 items-center">
                                <Users size={20} />
                                <p className="text-xs font-bold">1~4名</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <Expand size={20} />
                                <p className="text-xs font-bold">57m²〜68m²</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <BedSingle size={20} />
                                <p className="text-xs font-bold">ダブル　または　トリプル</p>
                            </div>
                        </div>
                        <p className="font-bold">集落を流れる川の気配を、間近に感じる客室</p>
                    </div>
                    <div className="border-t border-b">
                        <button
                            onClick={() => setIsOpen((prev) => !prev)}
                            className="flex w-full items-center gap-2 px-2 py-2 hover:bg-gray-50 transition-colors"
                        >
                            詳細
                            <ChevronDown
                                size={20}
                                className={cn(
                                    "ml-auto transition-transform duration-300",
                                    isOpen && "rotate-180"
                                )}
                            />
                        </button>
                        <div
                            className={cn(
                                "overflow-hidden transition-all duration-300 flex flex-col gap-10 py-2",
                                isOpen ? "max-h-80  opacity-100" : "max-h-0 opacity-0"
                            )}
                        >
                            <div className="flex gap-2  justify-start px-2">
                                <BedSingle size={20} />
                                <div className="flex flex-col text-sm">
                                    <p className="">200 x 105cm</p>
                                    <p className="">200 x 105cm</p>
                                    <p className="">200 x 105cm</p>
                                    <p className="text-nowrap text-[10px]">※4名様でお休みの場合、4組目の寝具はソファに設えます。</p>
                                </div>
                            </div>
                            <button className="bg-orange-200 py-2 px-4 rounded-xl hover:bg-amber-400">
                                予約に進む
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 部屋2 */}
            <div className="flex items-start justify-center gap-10">
                {/* スライダー部分 */}
                <div className="w-[350px]">
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={0}
                        modules={[Pagination]}
                        pagination={{
                            el: '.custom-pagination',
                            clickable: true,
                        }}
                        className="mb-4"
                    >
                        {images.map((img) => (
                            <SwiperSlide key={img.id}>
                                <Image
                                    src={img.url}
                                    alt={img.alt}
                                    width={350}
                                    height={240}
                                    className="object-cover rounded"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* カスタムページネーション */}
                    <div className="custom-pagination flex justify-center gap-2 mt-4"></div>
                </div>

                {/* 説明部分 */}
                <div className="flex flex-col gap-10 justify-center">
                    <div className="flex flex-col gap-2 justify-center">
                        <p className="text-xl font-bold">森林の部屋</p>
                        <div className="flex gap-2 text-nowrap">
                            <div className="flex gap-2 items-center">
                                <Users size={20} />
                                <p className="text-xs font-bold">1~4名</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <Expand size={20} />
                                <p className="text-xs font-bold">57m²〜68m²</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <BedSingle size={20} />
                                <p className="text-xs font-bold">ダブル　または　トリプル</p>
                            </div>
                        </div>
                        <p className="font-bold">森林の香りと空間を感じる客室</p>
                    </div>
                    <div className="border-t border-b">
                        <button
                            onClick={() => setIsOpen2((prev) => !prev)}
                            className="flex w-full items-center gap-2 px-2 py-2 hover:bg-gray-50 transition-colors"
                        >
                            詳細
                            <ChevronDown
                                size={20}
                                className={cn(
                                    "ml-auto transition-transform duration-300",
                                    isOpen2 && "rotate-180"
                                )}
                            />
                        </button>
                        <div
                            className={cn(
                                "overflow-hidden transition-all duration-300 flex flex-col gap-10 py-2",
                                isOpen2 ? "max-h-80  opacity-100" : "max-h-0 opacity-0"
                            )}
                        >
                            <div className="flex gap-2  justify-start px-2">
                                <BedSingle size={20} />
                                <div className="flex flex-col text-sm">
                                    <p className="">200 x 105cm</p>
                                    <p className="">200 x 105cm</p>
                                    <p className="">200 x 105cm</p>
                                    <p className="text-nowrap text-[10px]">※4名様でお休みの場合、4組目の寝具はソファに設えます。</p>
                                </div>
                            </div>
                            <button className="bg-orange-200 py-2 px-4 rounded-xl hover:bg-amber-400">
                                予約に進む
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 部屋3 */}
            <div className="flex items-start justify-center gap-10">
                {/* スライダー部分 */}
                <div className="w-[350px]">
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={0}
                        modules={[Pagination]}
                        pagination={{
                            el: '.custom-pagination',
                            clickable: true,
                        }}
                        className="mb-4"
                    >
                        {images.map((img) => (
                            <SwiperSlide key={img.id}>
                                <Image
                                    src={img.url}
                                    alt={img.alt}
                                    width={350}
                                    height={240}
                                    className="object-cover rounded"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* カスタムページネーション */}
                    <div className="custom-pagination flex justify-center gap-2 mt-4"></div>
                </div>

                {/* 説明部分 */}
                <div className="flex flex-col gap-10 justify-center">
                    <div className="flex flex-col gap-2 justify-center">
                        <p className="text-xl font-bold">水音の部屋</p>
                        <div className="flex gap-2 text-nowrap">
                            <div className="flex gap-2 items-center">
                                <Users size={20} />
                                <p className="text-xs font-bold">1~4名</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <Expand size={20} />
                                <p className="text-xs font-bold">57m²〜68m²</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <BedSingle size={20} />
                                <p className="text-xs font-bold">ダブル　または　トリプル</p>
                            </div>
                        </div>
                        <p className="font-bold">集落を流れる川の気配を、間近に感じる客室</p>
                    </div>
                    <div className="border-t border-b">
                        <button
                            onClick={() => setIsOpen3((prev) => !prev)}
                            className="flex w-full items-center gap-2 px-2 py-2 hover:bg-gray-50 transition-colors"
                        >
                            詳細
                            <ChevronDown
                                size={20}
                                className={cn(
                                    "ml-auto transition-transform duration-300",
                                    isOpen3 && "rotate-180"
                                )}
                            />
                        </button>
                        <div
                            className={cn(
                                "overflow-hidden transition-all duration-300 flex flex-col gap-10 py-2",
                                isOpen3 ? "max-h-80  opacity-100" : "max-h-0 opacity-0"
                            )}
                        >
                            <div className="flex gap-2  justify-start px-2">
                                <BedSingle size={20} />
                                <div className="flex flex-col text-sm">
                                    <p className="">200 x 105cm</p>
                                    <p className="">200 x 105cm</p>
                                    <p className="">200 x 105cm</p>
                                    <p className="text-nowrap text-[10px]">※4名様でお休みの場合、4組目の寝具はソファに設えます。</p>
                                </div>
                            </div>
                            <button className="bg-orange-200 py-2 px-4 rounded-xl hover:bg-amber-400">
                                予約に進む
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* スタイル */}
            <style jsx global>{`
                /* ページネーションのドット */
                .custom-pagination .swiper-pagination-bullet {
                    width: 10px;
                    height: 10px;
                    background: #d1d5db;
                    opacity: 1;
                    transition: all 0.3s;
                }

                .custom-pagination .swiper-pagination-bullet-active {
                    background: #3b82f6;
                    width: 10px;
                    border-radius: 5px;
                }
            `}</style>
        </section>
    )
}