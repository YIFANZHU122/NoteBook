import React, { useEffect, useState } from 'react'
import styles from './index.module.less'

let timer = null

export default function Pull({ children, onLoad, finished, setFinished }) { // 插槽




    const [touchStartY, setTouchStartY] = useState(0)
    const [touchMoveY, setTouchMoveY] = useState(0)
    const [distance, setDistance] = useState(0)
    const [translateY, setTranslateY] = useState(0)
    const max = 150
    const middle = 100
    const [current, setCurrent] = useState('下拉刷新...')



    const onTouchStart = (e) => {
        const start_y = e.touches[0].clientY
        setTouchStartY(start_y)
    }
    const onTouchMove = (e) => {

        const move_y = e.touches[0].clientY
        if (move_y < touchStartY) {
            return
        }
        setTouchMoveY(move_y)
        setDistance(move_y - touchStartY)
        if (distance >= middle) {
            setCurrent('释放刷新...')
        }
        if (distance > max) {
            return
        }
        setTranslateY(distance ** 0.8)



    }
    const onTouchEnd = (e) => {
        if (distance >= middle) {

            setCurrent('加载中...')
            timer = setInterval(() => {
                setTranslateY((prev) => prev - 5)
            }, 20)
            onLoad()
            setDistance(0)
        }

    }
    useEffect(() => {

        if (translateY <= 40) {
            clearInterval(timer)

        }
    }, [translateY])

    useEffect(() => {
        if (finished) {
            setTranslateY(0)
            setFinished(false)

        }

    }, [finished])

    return (
        <div
            className={styles['pull-wrapper']}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            style={{ transform: `translateY(${translateY}px)` }}
        >


            <div className={styles['pull-header']} >

                <p className={styles['pull-header-title']}>{current}</p>
            </div>
            {children}
        </div>
    )
}
