/* 
一.关于Webpack：
1.定义：
是一个现代JS应用程序的静态模块打包工具
2.静态模块：
指的是编写代码过程中的html,css,js,图片等固定内容的文件
3.打包：
把静态模块内容，压缩，整合，转译等(前端工程化)
(1).把less/sass转成css代码
(2).把ES6+降级成ES5
(3).支持多种模块标准语法
======================================================================
二.使用Webpack：
1.新建并初始化项目，编写业务源代码
封装utils包，校验手机号长度和验证码长度，在src/index.js中使用并打包观察
2.下载webpack webpack-cli 到当前项目中(版本独立)，并在package.json配置局部自定义命令
npm i webpack webpack-cli --save-dev
"scripts":{
  "build":"webpack"
},
3.运行打包命令，自动产生dist分发文件夹(压缩和优化后，用于最终运行的代码)
npm run build
======================================================================
*/

//导入工具包
import {username,password} from './utils/check.js'

//调用工具包
//1.编写源码
console.log(username('1234567'))
console.log(password('123456'))
//2.准备webpack环境配置
//3.配置自定义命令
//4.运行打包命令


