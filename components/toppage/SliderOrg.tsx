"use client"
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { cn } from '../../lib/utils';

const SlideImages = [
    { id: 1, url: "https://placehold.jp/3d4070/ffffff/320x240.png?text=Image%201" },
    { id: 2, url: "https://placehold.jp/4a5568/ffffff/320x240.png?text=Image%202" },
    { id: 3, url: "https://placehold.jp/ef4444/ffffff/320x240.png?text=Image%203" },
    { id: 4, url: "https://placehold.jp/f59e0b/ffffff/320x240.png?text=Image%204" },
    { id: 5, url: "https://placehold.jp/10b981/ffffff/320x240.png?text=Image%205" }
];

export default function SliderOrg() {
    // 🎯 配列を3倍に拡張（無限ループ用）
    const extendedImages = [
        ...SlideImages,  // 前セット
        ...SlideImages,  // 中央セット（メイン）
        ...SlideImages   // 後セット
    ];

    const ORIGINAL_LENGTH = SlideImages.length;  // 5
    
    // 🎯 初期位置は中央セット（index 5から開始）
    const [selectIndex, setSelectIndex] = useState(ORIGINAL_LENGTH);
    const [containerWidth, setContainerWidth] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);  // アニメーション制御
    
    const containerRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);

    // 画像のサイズ設定
    const IMAGE_WIDTH = 320;
    const IMAGE_HEIGHT = 240;
    const GAP = 8;

    // コンテナの実際の幅を取得
    useEffect(() => {
        const updateWidth = () => {
            if (containerRef.current) {
                const width = containerRef.current.offsetWidth;
                setContainerWidth(width);
            }
        };

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    // 🎯 無限ループのワープ処理
    useEffect(() => {
        // ワープが必要かチェック
        if (selectIndex < ORIGINAL_LENGTH) {
            // 前セットに入った → 中央セットの最後にワープ
            console.log('🔄 前セットに入った！中央セット最後へワープ');
            handleWarp(selectIndex + ORIGINAL_LENGTH);
        } else if (selectIndex >= ORIGINAL_LENGTH * 2) {
            // 後セットに入った → 中央セットの最初にワープ
            console.log('🔄 後セットに入った！中央セット最初へワープ');
            handleWarp(selectIndex - ORIGINAL_LENGTH);
        }
    }, [selectIndex]);

    // ワープ処理（transitionなしで瞬間移動）
    const handleWarp = (newIndex: number) => {
        // アニメーションを一時的に無効化
        setIsTransitioning(false);
        
        // 次のフレームで位置を変更
        setTimeout(() => {
            setSelectIndex(newIndex);
            
            // さらに次のフレームでアニメーションを再有効化
            setTimeout(() => {
                setIsTransitioning(true);
            }, 50);
        }, 50);
    };

    // 中央表示のための位置計算
    const calculateOffset = () => {
        if (containerWidth === 0) return 0;
        
        const offset =
            -(selectIndex * (IMAGE_WIDTH + GAP)) +
            (containerWidth / 2) -
            (IMAGE_WIDTH / 2);

        return offset;
    };

    // ナビゲーション関数
    const goToPrev = () => {
        setSelectIndex(prev => prev - 1);
    };

    const goToNext = () => {
        setSelectIndex(prev => prev + 1);
    };

    // 実際の画像番号を取得（表示用）
    const getActualImageNumber = (index: number) => {
        return ((index % ORIGINAL_LENGTH) + 1);
    };

    return (
        <section className="max-w-full mx-auto px-4">
            <p className="py-4 text-center text-2xl font-bold">参考画像（Step 2: 無限ループ）</p>

            {/* デバッグ情報 */}
            <div className="mb-4 p-4 bg-gray-100 rounded text-sm space-y-2">
                <p><strong>現在のindex:</strong> {selectIndex} / {extendedImages.length - 1}</p>
                <p><strong>実際の画像:</strong> 画像 {getActualImageNumber(selectIndex)}</p>
                <p><strong>どのセット？:</strong> {
                    selectIndex < ORIGINAL_LENGTH ? '前セット' :
                    selectIndex < ORIGINAL_LENGTH * 2 ? '中央セット（メイン）' :
                    '後セット'
                }</p>
                <p><strong>アニメーション:</strong> {isTransitioning ? 'ON' : 'OFF（ワープ中）'}</p>
                <p className="text-xs text-gray-600">
                    前セット: 0-4 | 中央: 5-9 | 後セット: 10-14
                </p>
            </div>

            {/* ナビゲーションボタン */}
            <div className="flex justify-center gap-4 mb-4">
                <button
                    onClick={goToPrev}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    ← 前へ（無限）
                </button>
                <button
                    onClick={goToNext}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    次へ（無限）→
                </button>
            </div>

            {/* スライダー表示領域 */}
            <div ref={containerRef} className="relative overflow-hidden">
                {/* 中央ガイドライン */}
                <div className="absolute left-1/2 top-0 w-0.5 h-full bg-red-500 z-10 pointer-events-none">
                    <span className="absolute -top-6 left-2 text-red-500 text-xs whitespace-nowrap bg-white px-1">
                        ← 中央
                    </span>
                </div>

                {/* 画像コンテナ */}
                <div
                    ref={sliderRef}
                    className="flex gap-2"
                    style={{
                        transform: `translateX(${calculateOffset()}px)`,
                        transition: isTransitioning ? 'transform 0.5s ease-out' : 'none',
                    }}
                >
                    {extendedImages.map((img, index) => {
                        const actualNumber = getActualImageNumber(index);
                        const isInCenterSet = index >= ORIGINAL_LENGTH && index < ORIGINAL_LENGTH * 2;
                        
                        return (
                            <div
                                key={`${img.id}-${index}`}
                                onClick={() => setSelectIndex(index)}
                                className="relative shrink-0 cursor-pointer"
                                style={{
                                    width: `${IMAGE_WIDTH}px`,
                                    height: `${IMAGE_HEIGHT}px`,
                                }}
                            >
                                <Image
                                    src={img.url}
                                    alt={`イメージ ${actualNumber}`}
                                    width={IMAGE_WIDTH}
                                    height={IMAGE_HEIGHT}
                                    className={cn(
                                        "object-cover rounded transition-all",
                                        selectIndex === index
                                            ? 'border-4 border-blue-500 scale-105'
                                            : 'border-2 border-gray-300 hover:border-blue-300'
                                    )}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                    }}
                                />

                                {/* 画像番号とセット表示 */}
                                <div className="absolute top-2 left-2 space-y-1">
                                    <div className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                                        画像 #{actualNumber}
                                    </div>
                                    <div className={cn(
                                        "px-2 py-1 rounded text-xs",
                                        isInCenterSet 
                                            ? "bg-green-500 text-white" 
                                            : "bg-gray-500 bg-opacity-70 text-white"
                                    )}>
                                        {index < ORIGINAL_LENGTH ? '前' :
                                         index < ORIGINAL_LENGTH * 2 ? '中央' : '後'}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* インジケーター（実際の画像番号で表示） */}
            <div className="flex justify-center gap-2 mt-6">
                {SlideImages.map((_, index) => {
                    const actualIndex = getActualImageNumber(selectIndex) - 1;
                    return (
                        <button
                            key={index}
                            onClick={() => setSelectIndex(index + ORIGINAL_LENGTH)}
                            className={cn(
                                "w-3 h-3 rounded-full transition-all",
                                actualIndex === index
                                    ? 'bg-blue-500 w-8'
                                    : 'bg-gray-300 hover:bg-gray-400'
                            )}
                            aria-label={`画像 ${index + 1} へ移動`}
                        />
                    );
                })}
            </div>

            {/* 説明 */}
            <div className="mt-8 p-4 bg-blue-50 rounded">
                <h3 className="font-bold mb-2">💡 無限ループの仕組み</h3>
                <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>配列を3倍に拡張（前・中央・後セット）</li>
                    <li>初期位置は中央セット（index 5）</li>
                    <li>前セットに入ったら → 中央セット最後へワープ</li>
                    <li>後セットに入ったら → 中央セット最初へワープ</li>
                    <li>ワープ時は <code>transition: none</code> で瞬間移動</li>
                    <li>緑ラベル = 中央セット（メインの表示領域）</li>
                </ul>
                <p className="mt-2 text-xs text-gray-600">
                    🎯 何度「前へ」「次へ」を押しても、永遠にループします！
                </p>
            </div>
        </section>
    );
}