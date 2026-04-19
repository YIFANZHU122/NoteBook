const jwt = require('jsonwebtoken')

function sign(options, time) {
    return jwt.sign(options, 'nice_zyf', {
        expiresIn: time || '86400'
    })
}

function verify() {
    return async (ctx, next) => {
        const token = ctx.header.authorization
        if (token) {
            // 校验合法
            try {
                const decoded = jwt.verify(token, 'nice_zyf')
                if (decoded.id) { // 合法
                    ctx.userId = decoded.id
                    await next()
                }
            } catch (error) {
                ctx.status = 401
                ctx.body = {
                    code: '0',
                    msg: '登陆失效',
                }

            }
        } else {
            ctx.status = 401
            ctx.body = {
                code: '0',
                msg: '未登陆',
            }

        }
    }
}

function refreshVerify(token) {

    // 校验合法
    try {
        const decoded = jwt.verify(token, 'nice_zyf')
        if (decoded.id) { // 合法
            return decoded
        }
    } catch (error) {
        return false
    }
}
    




module.exports = {
    sign,
    verify,
    refreshVerify
}


