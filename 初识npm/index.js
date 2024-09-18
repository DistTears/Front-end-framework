/* 
一.nom-软件包管理器：
1.作用：
作为下载和管理Node.js包依赖的方式
2.使用：
(1).初始化清单文件:
npm init -y (得到package.json 文件)
(2).下载软件包：
npm i 软件包名称
(3).使用软件包
==========================================================
*/

// 需求：使用dayjs软件包，来格式化日期时间

const dayjs = require('dayjs')
const dayStr = dayjs().format('YYYY-MM-DD')
console.log(dayStr)
