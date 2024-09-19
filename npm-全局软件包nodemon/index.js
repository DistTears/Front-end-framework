/* 
一.npm-全局软件包 nodemon：
1.软件包区别：
(1).本地软件包：
当前项目内使用，封装属性和方法，存在于node_modules
(2).全局软件包：
本机所有项目使用，封装命令和工具，存在于系统设置的位置
2.作用：
替代node命令，检测代码更改，自动重启程序
3.使用：
(1).安装：
npm i nodemon -g (-g代表安装到全局环境中)
(2).运行：
nodemon 待执行的目标js文件
4.需求：
启动准备好的项目，修改代码保存后，观察自动重启应用程序
5.如果上述指令下载失败，那么使用下面该代码：
npx nodemon
==================================================================
*/

//1.使用dayjs软件包，查看当前时间
const dayjs = require('dayjs')
const dateStr = dayjs().format('YYYY-MM-DD')
console.log(dateStr)

//2.使用lodash软件包，查找数组的最大值
const lodash = require('lodash')
console.log(lodash.max([1,2,3,4,5,6]))

