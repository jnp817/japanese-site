import React from 'react'

export default function Access() {
    return (
        <div className='max-w-6xl w-full mx-auto px-4 py-12'>
            <h1 className="text-center font-bold text-3xl mb-12">アクセス</h1>
            <div className="flex flex-col md:flex-row md:items-center">
                <div className="mb-8">
                    <table className='w-full border-collapse' >
                        <tbody>
                            <tr className="border-b border-gray-300">
                                <th className="text-left py-3 px-3 bg-gray-50 font-normal text-gray-700 w-1/4 align-top">店舗名</th>
                                <td className="py-3 px-3 align-top">山と森の温泉旅館</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <th className="text-left py-3 px-3 bg-gray-50 font-normal text-gray-700 align-top">住所</th>
                                <td className="py-3 px-3 align-top">
                                    〒396-0041<br />長野県伊那市西箕輪３４８０−１
                                </td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <th className="text-left py-3 px-3 bg-gray-50 font-normal text-gray-700 align-top">アクセス</th>
                                <td className="py-3 px-3 align-top">
                                    電車・・・京都市営地下鉄烏丸線「北山駅」2・4番出口より徒歩１分<br />
                                    車・・・お客様専用駐車場完備
                                </td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <th className="text-left py-3 px-3 bg-gray-50 font-normal text-gray-700 align-top">電話番号</th>
                                <td className="py-3 px-3 align-top">xxx-xxxx-xxxx</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <th className="text-left py-3 px-3 bg-gray-50 font-normal text-gray-700 align-top">FAX</th>
                                <td className="py-3 px-3 align-top">xxx-xxxx-xxxx</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <th className="text-left py-3 px-3 bg-gray-50 font-normal text-gray-700 align-top">営業時間</th>
                                <td className="py-3 px-3 align-top">10：00 〜 19：00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="w-full h-96 rounded-lg overflow-hidden shadow-md">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d412617.98661939014!2d137.7192198611515!3d35.90399772580409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601ce54a0c41cbed%3A0xc89c4af0c4ed584b!2z44G_44Gv44KJ44GX44Gu5rmv!5e1!3m2!1sja!2sjp!4v1766286299214!5m2!1sja!2sjp"
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </div>
    )
}