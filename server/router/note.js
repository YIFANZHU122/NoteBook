const Router = require('@koa/router')
const router = new Router()
const { verify } = require('../utils/jwt.js')
const { findNoteListByType, findNoteDetailById, puslishNote } = require('../controllers/index.js')




router.get('/findNoteListByType', verify(), async (ctx) => {
    const { note_type } = ctx.request.query //从 url 后面解析参数
    try {
        const res = await findNoteListByType(note_type, ctx.userId)
        if (res.length > 0) {
            ctx.body = {
                code: '1',
                msg: '查询成功',
                data: res
            }
        } else {
            ctx.body = {
                code: '0',
                msg: '暂无数据',
                data: []
            }
        }
    } catch (err) {
        ctx.body = {
            code: '-1',
            msg: '服务器异常',
            data: err

        }
    }

})

router.get('/findNoteDetailById', verify(), async (ctx) => {
    const { note_id } = ctx.request.query //从 url 后面解析参数
    try {
        const res = await findNoteDetailById(note_id)
        if (res.length > 0) {

            ctx.body = {
                code: '1',
                msg: '查询成功',
                data: res[0]
            }

        } else {
            ctx.body = {
                code: '0',
                msg: '查询失败',
                data: []
            }

        }

    } catch (err) {
        ctx.body = {
            code: '-1',
            msg: '服务器异常',
            data: err
        }
    }
})

router.post('/note-publich', verify(), async (ctx) => {
    const { note_title, note_content, note_img, note_type } = ctx.request.body //从 url 后面解析参数
    const user_id = ctx.userId
    try {
        const res = await puslishNote({
            note_title,
            note_content,
            note_img,
            note_type,
            user_id,
            create_time:Date.now(),
            update_time:Date.now()
        })
        console.log(res);
        

    } catch (err) {
        ctx.body = {
            code: '-1',
            msg: '服务器异常',
            data: err
        }
    }
})
module.exports = router
