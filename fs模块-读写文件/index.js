/* 
一.fs模块-读写文件：
1.作用·：
封装了与本机文件系统进行交互的，方法/属性
2.语法：
(1).加载fs模块对象
const fs = require('fs')//fs 是木块标识符：模块的名字
(2).写入文件内容
fs.writeFile('文件路径','写入内容',err =>{
  //写入后的回调函数
  })
(3).读取文件内容
fs.readFile('文件路径'，(err,data) => {
  //读取后的回调函数
  //data 是文件内容的 Buffer 数据流
  })
=========================================================================
*/

//1.创建fs模块对象
const fs = require('fs')

//2.使用fs写入文件
fs.writeFile('./index.txt','HELL,NODE.JS',err => {
  console.log(err)
})

//3.使用fs读取文件
fs.readFile('./index.txt',(err,data)=>{
  console.log(data)//此data是文件内容的十六进制数字
  console.log(data.toString())//需要转为字符串才可以查看
  
})