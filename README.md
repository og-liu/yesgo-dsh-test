# yesgo-dsh-test

在 DSH 桌面端点击侧栏的“测试插件”，主区域显示“测试界面”。无需模型、API Key 或业务服务。

首次启动 DSH 后完全退出，使用桌面端自带的 dsh 命令行从 npm 安装。

```sh
dsh plugin --profile desktop add yesgo-dsh-test
```

如需测试本地源码，可在项目目录中用以下命令安装本地包（macOS 或 Linux）。

```sh
archive=$(npm pack --silent)
dsh plugin --profile desktop add "file:$PWD/$archive"
```

重新启动并检查页面。完全退出后执行以下命令，重新打开后检查入口已消失。

```sh
dsh plugin --profile desktop remove yesgo-dsh-test
```

## 发布

推送到 main 只运行测试和打包检查。首次发布由维护者在本地登录 npm 后执行。之后在 npm 包的 Settings → Trusted Publisher 中选择 GitHub Actions，填入 og-liu、yesgo-dsh-test、publish.yml，环境名留空，允许直接发布。

后续版本先更新 package.json 的版本并推送到 main。打开 GitHub Actions → Publish to npm → Run workflow，选择 main，填写与清单一致的新版本号。工作流使用 GitHub OIDC 身份，无需配置 NPM_TOKEN。已发布版本不可复用。
