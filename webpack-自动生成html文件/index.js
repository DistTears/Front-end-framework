/* 
==================该知识点书写在案例-总结webpack项目中==========================
一.webpack让其自动生成html文件
1.下载html-webpack-plugin本地软件包
npm i html -webpack-plugin --sae-dev
2.配置webpack.config.js让webpack拥有插件功能
3.重新打包观察效果
=========================================================================
二.webpack.config.js配置代码：
const HtmlWebpackPlugin = require('html-webpack-plugin')

plugins:[
  new HtmlWebpackPlugin({
    template:path.resolve(__dirname,'public/login.html'),//模板文件
    filename:path.resolve(__dirname,'dist/login/index.html')//输出文件
  })
]
=========================================================================
*/