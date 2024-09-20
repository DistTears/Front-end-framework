/* 
====================此知识点写在初识webpack项目中============================
一.webpack打包css代码：
1.类别：
(1).加载器 css-loader：
解析css代码
(2).加载器style-loader：
把解析后的css代码插入到DOM
2.步骤：
1.准备css文件代码引入到src/login/index.js中
2.下载css-loader和style-loader本地软件包
npm i css-loader style-loader --save-dev
3.配置webpack.config.js让Webpack拥有该加载器功能
4.打包后观察效果
====================================================================
二.配置代码：
  module: {
    rules: [
      {
        test: /\.css$/i,
        // use: ['style-loader', "css-loader"],
        use: [process.env.NODE_ENV === 'development' ? 'style-loader' : MiniCssExtractPlugin.loader, "css-loader"]
      },
    ],
  },
  ====================================================================
*/