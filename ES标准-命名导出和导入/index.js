/* 
一.ES标准 - 命名导出和导入：
1.需求：
封装并导出基地址和求数组元素和的函数
2.命名标准使用：
(1).导出：
export 修饰定义语句
(2).导入：
import {同名变量} from '模块名或路径'
3.如何选择 ：
按需加载，使用命名导出和导入
全部加载，使用默认导出和导入
========================================================
二.代码演示：
导出：
export const baseURL = ''
export const getArraySum = array=>
  array.reduce((sum,items)=>{
    sum+=items
  },0)
===================================================================
导入：
import {baseURL,getArraySum} from './utils.js'
===================================================================
*/

//导入
import {baseURL,getArraySum} from './utils.js'

console.log(baseURL)
console.log(getArraySum)
