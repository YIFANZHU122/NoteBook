const Koa = require('koa')
const app = new Koa()
const cors = require('@koa/cors')
const { bodyParser } = require('@koa/bodyparser')

const userRouter = require('./router/user.js')
const noteRouter = require('./router/note.js')


app.use(cors()) // 告诉浏览器, 允许前端跨域请求我
app.use(bodyParser({
    jsonLimit:'50mb',
    formLimit:'50mb',
    textLimit:'50mb',
    enableTypes:['json', 'form', 'text']
})) // 辅助 koa 解析请求体中的数据

// app.use(async (ctx) => {
//     ctx.body = 'hello world'
// })
// 1. 被 app.use 调用的函数中一定有 ctx 这个参数
// 2. userRouter.routes() 就是 user.js 中的所有路由的回调函数

app.use(userRouter.routes(),userRouter.allowedMethods())
app.use(noteRouter.routes(),noteRouter.allowedMethods())




app.listen(3000, () => {
    console.log('server is running at http://localhost:3000')
})