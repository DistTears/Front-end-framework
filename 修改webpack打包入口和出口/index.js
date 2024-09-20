
/* 
==================该知识点书写在案例-总结webpack项目中==========================
一.修改Webpack打包出入口：
1.Webpack配置：
影响Webpack打包过程和结果
2.步骤：
(1).项目根目录，新建webpack.config.js配置文件
(2).导出配置对象，配置入口，出口文件的路径
(3).重新打包观察
3.注意：
只有和入口产生直接/间接的引入关系，才会被打包
========================================================================
二.代码演示：在webpack.config.js文件下：
const path = require('path')

module.exports = {
  //入口
  extry:path.resolve(__dirname,'src/login/index.js')
  //出口
  output:{
  path:path.resolve(__dirname,'dist)
  filename:'./login/index.js'
  },
};
========================================================================

*/
