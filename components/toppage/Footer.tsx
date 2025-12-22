import Image from "next/image";

export default function Footer() {
    return (
        <footer className="w-full bg-gray-300">
            <div className="max-w-5xl mx-auto py-10 px-4">
                <Image src="/next.svg" width={150} height={100} alt="ロゴ画像" />

                <div className="flex text-black mt-16 gap-8">
                    {/* 左カラム */}
                    <div className="w-2/5 ">
                        <p className="pb-4 text-xs"> {/* 線との間隔調整 */}
                            花嫁の声から生まれた花嫁のための京都前撮り「花嫁和婚」は京都・北山のウェディングドレス・和装サロン「TOP WEDDING」がプロデュースしております。
                        </p>

                        <div className="">
                            <p className="border-b mb-10">店舗情報</p>
                            <button className="text-xs gap-2 border px-2 py-1 flex justify-between items-center">
                                グーグルマップで場所を確認する
                                  <Image src="/footer-button-arrow.svg" width={30} height={30} alt="" />
                            </button>
                        </div>
                        <p className="pt-4"> {/* 線との間隔調整 */}

                        </p>
                    </div>

                    {/* 右カラム */}
                    <div className="w-3/5 flex gap-8 border-l border-black pl-8">
                        <div className="flex-1">
                            <h3 className="font-bold mb-2">おすすめコンテンツ</h3>
                            <ul className="space-y-1">
                                <li>コンテンツ1</li>
                                <li>コンテンツ2</li>
                            </ul>
                        </div>

                        <div className="flex-1">
                            <h3 className="font-bold mb-2">おすすめコンテンツ</h3>
                            <ul className="space-y-1">
                                <li>コンテンツ1</li>
                                <li>コンテンツ2</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
}
