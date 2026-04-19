const Router = require('@koa/router')
const router = new Router()
const { userLogin, userFind, userRegister } = require('../controllers/index.js')

const { sign, verify, refreshVerify } = require('../utils/jwt.js')
const { escape } = require('../utils/security.js')



router.prefix('/user') // 所有的路由都要以 /user 开头


router.post('/login', async (ctx) => {
    // 1. 获取请求体账号密码
    // post 请求携带的参数都在请求体中
    let { username, password } = ctx.request.body

    username = escape(username)
    password = escape(password)



    // 2. 校验账号密码
    // 去数据库查询账号密码是否正确
    try {
        const res = await userLogin(username, password)
        if (res.length) { // 找到了有数据
            let data = {
                id: res[0].id,
                username: res[0].username,
                nickname: res[0].nickname,
                createTime: res[0].createTime
            }

            const access_token = sign(data, '1h')
            const refresh_token = sign(data, '7d')

            ctx.body = {
                code: '1',
                msg: '登录成功',
                data: data,
                access_token: access_token, // 短 token
                refresh_token: refresh_token, // 长 token


            }

        } else { // 逻辑性错误
            ctx.body = {
                code: '0',
                msg: '登录失败',
                data: {}
            }

        }
    } catch (error) { // 程序性错误

        ctx.body = {
            code: '-1',
            msg: '服务器异常',
            data: error
        }
    }
})


// 注册
router.post('/register', async (ctx) => {
    let { username, password, nickname } = ctx.request.body
    // 校验参数
    if (!username || !password || !nickname) {
        ctx.body = {
            code: '0',
            msg: '账号密码昵称不能为空',
            data: {}
        }
        return
    }
    // 转义标签, 防止 sql 注入
    username = escape(username)
    password = escape(password)
    nickname = escape(nickname)

    try {
        // 校验账号是否存在
        const res = await userFind(username)
        if (res.length) {
            ctx.body = {
                code: '0',
                msg: '账号已存在',
                data: {}
            }
            return
        }
        // 数据库写入

        const result = await userRegister({ username, password, nickname, create_time: Date.now() })
        if (result.affectedRows) {
            ctx.body = {
                code: '1',
                msg: '注册成功',
                data: {}
            }
        } else {
            ctx.body = {
                code: '0',
                msg: '注册失败',
                data: {}
            }
        }
    } catch (error) {
        ctx.body = {
            code: '-1',
            msg: '服务器异常',
            data: error
        }
    }
})

// 刷新 token
router.post('/refresh', async (ctx) => {
    const { refresh_token } = ctx.request.body
    // 校验 refresh_token 是否有效
    const valid = refreshVerify(refresh_token)
    if (valid.id) {
        // 刷新 token
        const data = {
            id: valid.id,
            username: valid.username,
            nickname: valid.nickname,
            createTime: valid.createTime

        }
        const access_token = sign(data, '1h')
        const refresh_token = sign(data, '7d')
        ctx.body = {
            code: '1',
            msg: 'token刷新成功',
            access_token,
            refresh_token
        }
    } else { // 长 token 过期
        ctx.status = 416
        ctx.body = {
            code: '0',
            msg: '登录失效',
        }

    }


})


// 测试jwt
router.get('/test', verify(), (ctx) => {
    ctx.body = {
        code: '1',
        msg: '测试成功',
    }
})

module.exports = router
