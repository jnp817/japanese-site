import React from 'react'
const DESC1 = "かつて湯治場として人々を癒してきたこの地に佇む、和風温泉旅館。山と川、四季折々の自然に抱かれながら、静かな時の流れに身を委ねる滞在が魅力です。木の香りや畳の感触、やわらかな灯りが、訪れる人を穏やかに迎え入れます。";
const DESC2 = "館内には、温泉、客室、庭園へと続く落ち着いた空間が広がり、どこにいても自然と寄り添う心地よさを感じることができます。湯に浸かり、旬の味を楽しみ、何もせず過ごす時間が、日常の緊張をほどいていきます。";
const DESC3 = "決められた過ごし方はなく、滞在のかたちは人それぞれ。日本の美意識と温泉文化が紡ぐひとときを味わいながら、心を整える旅へ。ここで過ごす時間が、静かに心に残る物語となります。";

export default function About() {
    return (
        <div className='max-w-5xl mx-auto px-4 md:px-12'>
            <div className='flex flex-col md:flex-row gap-6 md:gap-10 items-start'>
                {/* モバイル用（横書き） */}
                <div className="block md:hidden text-2xl font-bold gap-3">
                    <span>いにしえから続く</span>
                    <span>日本温泉文化が紡ぐひととき。</span>
                </div>

                {/* デスクトップ用（縦書き） */}
                <div className="
                    hidden md:flex
                    writing-vertical-rl 
                    text-upright
                    flex-col 
                    text-3xl 
                    font-bold 
                    gap-3 
                    text-nowrap 
                    shrink-0
                ">
                    <span>いにしえから続く</span>
                    <span className="mt-15">日本温泉文化が紡ぐひととき。</span>
                </div>

                {/* 説明文 */}
                <div className="flex flex-col gap-5 font-bold flex-1">
                    <p>{DESC1}</p>
                    <p>{DESC2}</p>
                    <p>{DESC3}</p>
                </div>

                {/* 画像エリア */}
                <div className="w-full md:w-64 aspect-square bg-gray-200 shrink-0 md:mt-10">
                    <div className="w-full h-full bg-black/20 flex items-center justify-center">
                        <p className="text-white">1:1</p>
                    </div>
                </div>
            </div>
        </div>
    )
}