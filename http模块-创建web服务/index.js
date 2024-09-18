/* 
一.http模块-创建web服务：
1.需求：
创建Web服务并相应内容给浏览器
2.步骤：
(1).加载http模块，创建web服务对象
const http = require('http')
const server = http.createServer
(2).监听request请求事件，设置响应头和响应体
server.on('request',(req,res)=>{
  //设置响应头：内容类型，普通文本，编码格式为utf-8
  res.setHeader('Content-Type','test/plain;charset=utf-8')
  res.end('你好')
  })
(3).配置端口号并启动Web服务
server.listen(3000,()=>{
  console.log('web 服务已经启动')
  })
(4).浏览器请求 http://localhost:3000测试
===========================================================================
*/

//1.创建http对象
const http = require('http')

//2.使用http创建浏览器服务
const server = http.createServer()

//3.为浏览器服务对象设置请求事件，并设置响应头和响应体
server.on('request',(req,res)=>{
  // 响应头
  res.setHeader('Content-Type','test/plain;charset=utf-8')
  //响应体
  res.end('你好，开启浏览器服务')
})

//4.配置浏览器服务的端口号
server.listen(3000,()=>{
  console.log('web服务已经启动')
})