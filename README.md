# H-Bot 公网插件市场 QA 测试夹具

这是 H-Bot 的**公网签名插件市场测试仓库**，用于在真实 HTTPS 环境验证：

- 拉取 `market.json` 校验索引格式与 Ed25519 签名
- 下载插件包并核对文件大小、SHA-256 与清单
- 插件市场展示、搜索、安装
- 同步远端市场后的已安装插件自动更新

## 市场配置

在测试项目 `.hbot/agent.json` 中设置：

```json
{
  "pluginMarket": "https://haijiawe.github.io/hbot-plugin-market-qa/market.json",
  "pluginMarketKey": "0jUSCPHSUQUxlVaHXnv0qjOJZ0G4P++yd1+/vkNvh/o="
}
```

- 索引地址：https://haijiawe.github.io/hbot-plugin-market-qa/market.json
- 公钥文件：`market-key.pub`（Ed25519 原始 32 字节公钥的 base64）
- 插件：`qa-weather`（当前 v1.2.0）、`qa-echo`（v1.0.0）

两个插件都是纯声明式 QA 夹具，仅声明一个不会自动调用的 HTTP 测试工具（指向 example.com，权限 network）；除非手动试跑，否则不访问网络，也不执行命令。

## 本地验签

```bash
node scripts/verify-market.mjs
```

会逐项校验索引签名、包大小与 SHA-256；不会读取或保存任何私钥。
