/**
 * 目标：基于 Web 服务，开发提供网页资源的功能
 * 步骤：
 *  1. 基于 http 模块，创建 Web 服务
 *  2. 使用 req.url 获取请求资源路径，并读取 index.html 里字符串内容返回给请求方
 *  3. 其他路径，暂时返回不存在提示
 *  4. 运行 Web 服务，用浏览器发起请求
 */

//1.获取fs和path和http模块对象
const fs = require('fs')
const path = require('path')
const http = require('http')

//2.开启浏览器服务
const sever = http.createServer()

//3.为浏览器服务添加请求，
sever.on('request',(req,res)=>{
  //4.在响应头中设置响应体的数据类型和编码
  res.setHeader('Content-Type','test/html;charset=utf-8')
  //5.开始读取html文件
  fs.readFile(path.join(__dirname,'dist/index.html'),(err,data)=>{
    if(err){
      console.log('错误日志',err)
    }else{
      console.log('查看读取数据',data.toString())
    }

    //6.将读取的数据放入响应体
    res.end(data.toString())
  })

})

//4,设置浏览器服务端口
sever.listen(3000,()=>{
  console.log('浏览器服务开启')
})