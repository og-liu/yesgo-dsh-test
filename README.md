# yesgo-dsh-test

在 DSH 桌面端点击侧栏的“测试插件”，主区域显示“测试界面”。无需模型、API Key 或业务服务。

首次启动 DSH 后完全退出，使用桌面端自带的 dsh 命令行，在本项目目录安装本地包。

```sh
npm pack
dsh plugin --profile desktop add "file:$PWD/yesgo-dsh-test-0.1.0.tgz"
```

重新启动并检查页面。完全退出后执行以下命令，重新打开后检查入口已消失。

```sh
dsh plugin --profile desktop remove yesgo-dsh-test
```
