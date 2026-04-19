import React from 'react'
import { Contact, Revoke, Setting, createFromIconfontCN } from '@react-vant/icons';

import styles from './index.module.less'
import logo from '@/assets/logo.png'


const IconFont = createFromIconfontCN('//at.alicdn.com/t/c/font_5002514_ved9q6ebmpf.js',);
const userInfo = JSON.parse(localStorage.getItem('user'))

export default function Menu({ setShowMenu }) {



    return (
        <div className={styles['menu-wrapper']}>
            <div className={styles['menu-back']} onClick={() => setShowMenu(false)}>

                <Revoke />
            </div>

            <section className={styles['menu-content']}>
                <div className={styles['menu-avatar']}>
                    <img src={logo} alt="" />
                </div>
                <p className={styles['menu-avatar-name']}>
                    你好, <span>{userInfo?.nickname}</span>
                </p>
                <ul className={styles['menu-list']}>
                    <li className={styles['menu-list-item']}>
                        <Contact />
                        <span>个人中心</span>
                    </li>
                    <li className={styles['menu-list-item']}>
                        <Setting />
                        <span>设置</span>
                    </li>
                    <li className={styles['menu-list-item']}>
                        <IconFont name="icon-yejianmoshi" />
                        <span>夜间模式</span>

                    </li>
                    <li className={styles['menu-list-item']}>
                        <IconFont name="icon-tuichudenglu" />
                        <span>退出登录</span>
                    </li>
                </ul>
            </section>
        </div>
    )
}
