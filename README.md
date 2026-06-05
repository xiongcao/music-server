# koa2-sequelize-rest

## 简介
<br/> 

### 1.简述
- 使用koa + sequelize + mysql搭建的 Node 后端 REST风格 的脚手架。
- 对实体、接口请求、响应数据等，都进行了封装，加入了登录校验、密码加密、swagger、访问统计等功能。

### 2.技术栈
- **koa2：** Koa 是一个新的 web 框架，由 Express 幕后的原班人马打造， 致力于成为 web 应用和 API 开发领域中的一个更小、更富有表现力、更健壮的基石。 通过利用 async 函数，Koa 帮你丢弃回调函数，并有力地增强错误处理。 Koa 并没有捆绑任何中间件， 而是提供了一套优雅的方法，帮助您快速而愉快地编写服务端应用程序。

- **sequelize：**  Sequelize 是一个基于 promise 的 Node.js ORM, 目前支持 Postgres, MySQL, MariaDB, SQLite 以及 Microsoft SQL Server. 它具有强大的事务支持, 关联关系, 预读和延迟加载,读取复制等功能。

- **crypto：** 提供了加密功能，包括对 OpenSSL 的哈希、HMAC、加密、解密、签名、以及验证功能的一整套封装。

- **nunjucks：** JavaScript 专用的功能丰富、强大的模板引擎。

### 3.项目目录
```bash
├── controllers                                # 控制器层，处理请求、响应数据
    ├── AlbumController.js                     # 专辑管理
    ├── FollowController.js                    # 关注管理
    ├── IndexController.js                     # 首页-请求页面
    ├── LikeSongController.js                  # 喜欢歌曲管理
    ├── SearchController.js                    # 搜索管理
    ├── SheetController.js                     # 歌单管理
    ├── SingerController.js                    # 歌手管理
    ├── SingerTypeController.js                # 歌手分类管理
    ├── TagController.js                       # 标签管理
    ├── UserController.js                      # 用户-处理登录、注册、session
    ├── VisitCountController.js                # 访问统计
├── db                                         # 数据库相关配置
    ├── config-default.js                      # 数据库默认配置
    ├── config-override.js                     # 生产环境数据库配置
    ├── config-test.js                         # 开发环境数据库配置
    ├── config.js                              # 整合生产与开发的数据库配置
    ├── db.js                                  # 数据模型实例公共字段处理
    ├── init-db.js                             # 数据库初始化
    ├── model.js                               # 数据实例与数据库字段映射处理
├── models                                     # 数据库表-模型实例的关系映射
    ├── Album.js                               # 专辑实例
    ├── Follow.js                              # 关注实例
    ├── LikeSong.js                            # 喜欢歌曲实例
    ├── Sheet.js                               # 歌单实例
    ├── Singer.js                              # 歌手/用户实例
    ├── SingerSheetMapping.js                  # 歌手-歌单关联
    ├── SingerSongMapping.js                   # 歌手-歌曲关联
    ├── SingerType.js                          # 歌手分类实例
    ├── Song.js                                # 歌曲实例
    ├── Tag.js                                 # 标签实例
├── service                                    # 业务层，操作数据库，处理数据
    ├── AlbumService.js                        # 专辑业务
    ├── FollowService.js                       # 关注业务
    ├── LikeSongService.js                     # 喜欢歌曲业务
    ├── SheetService.js                        # 歌单业务
    ├── SingerService.js                       # 歌手业务
    ├── SingerTypeService.js                   # 歌手分类业务
    ├── SongService.js                         # 歌曲业务
    ├── TagService.js                          # 标签业务
    ├── UserService.js                         # 用户业务
├── static                                     # 资源文件
    ├── css
    ├── images
    ├── js
├── utils                                      # 工具函数
├── views                                      # 页面模板
    ├── base.html                              # 页面主结构
    ├── index.html                             # 首页
    ├── register.html                          # 注册页
    ├── signin.html                            # 登录页
    ├── swagger.html                           # swagger文档页
├── app.js                                     # 程序主文件
├── controller.js                              # 控制器中间件
├── package.json                               # 项目依赖
├── README.md                                  # 项目介绍
├── rest.js                                    # 响应中间件
├── static-files.js                            # 静态文件中间件
├── templating.js                              # 模板引擎中间件
```

### 4.API 接口

#### 用户模块
| 方法   | 路径                       | 说明         |
|--------|----------------------------|--------------|
| GET    | /                          | 首页         |
| GET    | /signin                    | 登录页       |
| GET    | /register                  | 注册页       |
| POST   | /api/signin                | 用户名登录   |
| POST   | /api/signin/phoneNumber    | 手机号登录   |
| POST   | /api/register              | 注册         |
| GET    | /api/user/:id              | 查询用户     |
| GET    | /api/signout               | 退出登录     |

#### 访问统计
| 方法   | 路径               | 说明         |
|--------|--------------------|--------------|
| GET    | /api/visit/add     | 增加访问次数 |
| GET    | /api/visit/count   | 获取访问次数 |
| GET    | /api/visit/reset   | 重置访问次数 |
| POST   | /api/visit/save    | 保存访问记录 |
| GET    | /api/visit/log     | 获取访问日志 |

## 待完善
- 权限管理、路由拦截；
- 定义全局的状态及状态码，如成功、未找到、未登录、无权限等等；
- WebSocket通信。

## 使用
<br/>

### 1.克隆

``` bash
  git clone git@github.com:xiongcao/koa2-sequelize-rest.git
```

### 2.下载依赖

``` bash
  yarn
```

or

``` bash
  npm i
```
### 3.运行

``` bash
  yarn dev
```

## 版本更新
1. 重新设置swagger文件访问路径
2. 获取controllers文件名称，使之接口可以省略路由名称
3. rest添加默认返回状态和信息
4. 新增访问统计功能
