/* 
一.压缩前端html代码：
1.需求：
把回车符(\r) 和换行符(\n)去掉后，写入到新的html文件中
2.步骤：
(1).读取源html文件内容
(2).正则替换字符串
(3).写入到新的html文件中
==============================================================
*/



/**
 * 目标1：压缩 html 代码
 * 需求：把回车符 \r，换行符 \n 去掉，写入到新 html 文件中
 *  1.1 读取源 html 文件内容
 *  1.2 正则替换字符串
 *  1.3 写入到新的 html 文件中
 */

//1.获取fs和path模块的对象
const fs = require('fs')
const path = require('path')

//2.使用fs读取index.html文件中的代码
fs.readFile(path.join(__dirname,'public/index.html'),(err,data)=>{
  if(err){
    console.log('错误日志',err)
  }else{
    console.log('读取数据',data.toString())
    //3.获取读取的数据
    const dataStr = data.toString()
    //4.将数据中的\r和\n使用正则表达式替换
    const htmlStr = dataStr.replace(/[\r\n]/g,'')
    //5.
    console.log('查看压缩后的数据',htmlStr)
    //6.将压缩后的数据写入新的文件中
    fs.writeFile(path.join(__dirname,'dist/index.html'),htmlStr,err=>{
      if(err){
        console.log('错误日志',err)
      }
    })
    

  }
})