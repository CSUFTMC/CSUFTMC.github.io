---
title: 服务器列表
icon: server
footer: false
sidebar: false
comment: false
photoSwipe: false
---

# 🎮 服务器列表

当前开放的是迭代后的 **CSUFTMC 新服**：主世界生存 + 小游戏服，Java 与基岩双端互通，支持离线登录，长期开放。

## 🌲 主服务器

<ClientOnly>
  <ServerStatus host="play.akihito.dpdns.org" />
</ClientOnly>

| 项目 | 内容 |
| :--- | :--- |
| Java 版地址 | <CopyText text="play.akihito.dpdns.org" format="bold" /> |
| 基岩版地址 | <CopyText text="mc1.akihito.dpdns.org" format="bold" /> |
| 基岩版端口 | <CopyText text="8705" format="bold" /> |
| 网页地图 | [mc-map.insar.top](https://mc-map.insar.top)（公开，含实时玩家位置） |
| 启动器下载 | [PCL 森域长物修改版（阿里云直链）](http://47.122.127.164:8707/launcher/PCL-NeoL.exe) |

Java 玩家推荐用专用启动器：一键同步整合包后点开始游戏直达进服，详见[加入服务器](./docs/join.md)。基岩玩家在游戏内添加服务器，填上面的地址与端口 8705。

## 玩法概览

- **主世界生存**：原版生存为主，经济、拍卖行、技能、钓鱼、墓碑、家与地标传送齐全。主世界全防爆，爆炸不破坏方块；地狱与末地允许爆炸破坏方块。
- **小游戏服**：独立小游戏世界，进服后按游戏内菜单/指令切换。
- **语音**：整合包内置双语音并已全配置，进服即可用。左 Alt 说话，F9 静音。

## 快捷链接

- [加入服务器](./docs/join.md)
- [网页地图](https://mc-map.insar.top)
- [排行榜](./ranks.md)
- [玩家守则](./docs/rules.md)
- [捐赠](./docs/donate.md)
- [历史与已关闭服务器](./history.md)
- [历史归档](./archive/)

<script setup>
import CopyText from "@source/.vuepress/components/CopyText.vue";
import ServerStatus from "@source/.vuepress/components/ServerStatus.vue";
</script>
