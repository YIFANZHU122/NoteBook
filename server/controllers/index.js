// 数据库相关操作
const mysql = require('mysql2/promise')
const config = require('../config/index.js')

// 创建线程池 (连接池)
const pool = mysql.createPool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database

})

// 执行 sql 的方法
const allServices = {
    async query(sql, values) {
        try {
            // 通过连接池连接mysql
            const conn = await pool.getConnection()
            // 执行各种增删改查的 sql 语句
            const [rows, fields] = await conn.query(sql, values)
            // 释放连接
            pool.releaseConnection()
            // 返回结果
            return Promise.resolve(rows)
        } catch (err) {
            return Promise.reject(err)
        }
    }
}

// 登录要执行函数
const userLogin = (username, password) => {
    let _sql = `select * from user where username="${username}" and password="${password}";`
    return allServices.query(_sql)
}

// 查找账号是否存在
const userFind = (username) => {
    let _sql = `select * from user where username="${username}";`
    return allServices.query(_sql)
}

// 注册要执行函数
const userRegister = (userInfo) => {
    let _sql = `insert into user (username, password, nickname, create_time) values ("${userInfo.username}", "${userInfo.password}", "${userInfo.nickname}", "${userInfo.create_time}");`
    return allServices.query(_sql)

}

// 根据类型查找日记列表数据
const findNoteListByType = (note_type, userId) => {
    let _sql = `select * from note where note_type="${note_type}" and user_id="${userId}";`
    return allServices.query(_sql)
}

// 根据id查找日记详情数据
const findNoteDetailById = (note_id) => {
  // 移除note_id的双引号，使用参数化查询防止SQL注入
  let _sql = `select * from note where id=?;`
  // 将note_id作为参数传入，而不是直接拼接
  return allServices.query(_sql, [note_id])
}

const puslishNote = (data) => {
    let _sql = `insert into note (note_title, note_content, note_img, note_type, user_id, create_time, update_time) values ("${data.note_title}", "${data.note_content}", "${data.note_img}", "${data.note_type}", "${data.user_id}", "${data.create_time}", "${data.update_time}");`
    return allServices.query(_sql)
}


module.exports = {
    userLogin,
    userFind,
    userRegister,
    findNoteListByType,
    findNoteDetailById,
    puslishNote
}

