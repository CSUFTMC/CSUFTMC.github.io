---
home: true
containerClass: homepage-only
icon: house
title: 主页
heroFullScreen: true
bgImage: /assets/image/home.webp
bgImageDark: /assets/image/home-dark.webp
bgImageStyle:
  background-attachment: fixed
heroText: 🌲 CSUFTMC
tagline: 这里是中南林业科技大学MineCraft爱好者社区，我们用方块构建无限可能的世界。欢迎加入我们，探索技术与乐趣！

actions:
  - text: 立即加入
    icon: user-plus
    link: "#join-us"
    type: primary
  - text: 服务器
    link: ./servers.md
    icon: server
    type: primary
  - text: 文档
    link: ./docs/
    icon: book
    type: primary
# ================= 配置开始 =================
config:
  # 1. 核心版块 (Bento Grid)
  bento:
    - type: hero
      title: "主服务器"
      desc: "迭代后的新服：主世界生存加小游戏服，Java 与基岩双端互通，支持离线登录。专用启动器一键同步整合包，点开始游戏直达进服。"
      chip: "服务器"
      chipClass: "green"
      img: "/assets/image/a01.webp"
      link: "https://www.csuftmc.dpdns.org/servers.html"


    - type: medium
      title: "主世界生存"
      desc: "原版生存为主：拍卖行、游戏币与点券、技能、钓鱼、墓碑、家与地标。主世界全防爆，建筑安心；地狱与末地允许爆炸，机器玩法照常。"
      chip: "世界"
      chipClass: "blue"

    - type: medium
      title: "小游戏服"
      desc: "独立小游戏世界挂在同一入口下，进服后按菜单切换。生存玩累了就来一局。"
      chip: "世界"
      chipClass: "blue"

    - type: wide
      title: "一键进服与双语音"
      desc: "专用启动器按电脑配置自动选完整版或轻量版整合包，同步后直达进服。近场语音加全频道语音全配置，左 Alt 说话、F9 静音。"
      chip: "体验"
      chipClass: "blue"


    - type: feature
      icon: "⚖️"
      title: "公平公正"
      desc: "严禁任何作弊行为。管理透明，拥有完善的日志审计系统，全力守护每一位玩家的劳动成果。"
    - type: feature
      icon: "📅"
      title: "长期支持"
      desc: "不轻易分周目，致力于打造长久居所。多重冷热备份机制，你的每一块建筑都将永久留存。"
    - type: feature
      icon: "🎮"
      title: "多种玩法"
      desc: "涵盖生存、建筑、红石技术等领域。支持多世界探索与自由贸易，满足不同风格的玩家需求。"
    - type: feature
      icon: "🤝"
      title: "完善社区"
      desc: "跨服聊天互通，活跃的 QQ 交流群。我们不仅是服务器，更是一个温暖、互助的技术爱好者社区。"          
    - type: wide
      title: "玩家驱动的经济系统"
      desc: "拍卖行自由定价、竞价与一口价，游戏币日常结算，点券活动兑换。玩家主导的市场生态。"
      chip: "玩法"
      chipClass: "yellow"
    - type: wide
      title: "网页地图与排行榜"
      desc: "公开网页地图实时看玩家位置与建筑全貌，排行榜每 5 分钟自动更新。"
      chip: "玩法"
      chipClass: "yellow"       

  # 2. 玩家作品 (Gallery)
  gallery:
    - title: "服主基地"
      img: "/assets/image/b01.webp"
      # class: "large"
    - title: "滕王阁"
      img: "/assets/image/b02.webp"
    - title: "多核刷铁机"
      img: "/assets/image/b05.webp"
    - title: "大厅建筑群"
      img: "/assets/image/b03.webp"
      class: "large"
    - title: "HatsuneMiku_cyl的街区"
      img: "/assets/image/b04.webp"
      class: "tall"


  # 3. 发展路线 (Roadmap)
  roadmap:
  - date: "2025 往昔"
    title: "基石阶段：社区创立与初探"
    items:
    - "CSUFTMC 社区成立"
    - "主服务器成功上线，确立生存、建筑、红石多维玩法。"
    - "初步建立 QQ 社区，达成首批核心玩家入驻。"
  - date: "2026 Q1"
    title: "当前重点：体验优化与社区扩张"
    current: true
    items:
      - "服务器迭代完成：新服主世界加小游戏服上线，专用启动器一键进服。"
      - "网页地图与排行榜实时数据上线。"
  - date: "2026 Q2"
    title: "计划：架构细化与功能互通"
    items:
      - "细化社区职能部门（管理、技术、建筑、宣发），各司其职。"

  # 4. 常见问题 (FAQ)
  faq:
    - q: "如何加入服务器？"
      a: "Java 玩家下载专用启动器，一键同步整合包后点开始游戏直达进服；基岩玩家添加 mc1.akihito.dpdns.org 端口 8705。详见加入服务器文档。"
      open: true
    - q: "对客户端版本有要求吗？"
      a: "Java 版用专用启动器自动同步对应版本整合包，无需手动选版本；基岩版添加服务器即可加入。"
    - q: "需要购买正版账户吗？"
      a: "不需要。但我们强烈提倡您购买并使用<a href='https://www.minecraft.net/'  target='_blank'  rel='noopener noreferrer'>Minecraft 正版</a>，以支持游戏开发者，并获得更安全、更完整的游戏体验。但为了让尽可能多的爱好者加入游戏，我们选择了离线登录。"
    - q: "我必须是社区成员或本校学生吗？"
      a: "完全不必。我们欢迎任何同好加入我们。是否加入社区取决于你的选择。但无论如何我们都欢迎你随时一起玩。" 
    - q: "我可以为社区工作做贡献吗？"
      a: "当然。我们非常期待有才华、有热情的伙伴加入建设。无论是技术支持、建筑创作还是资金赞助，我们都由衷感谢。请 <a href='https://www.csuftmc.dpdns.org/docs/info.html'  target='_blank'  rel='noopener noreferrer'>点击此处查看负责人</a>或<a href='https://www.csuftmc.dpdns.org/docs/donate.html'  target='_blank'  rel='noopener noreferrer'>点击此处查看贡献指南</a>。"            
  
  # 5. 贡献者 (Contributors) - 修改为简单的用户名列表
  # 直接在这里添加名字，下方的 PlayerList 组件会自动读取并展示
  contributors:
    - Ceceport
    - Declan
    - Aragron_
    - HatsuneMiku_cyl
    - ovo_Chen

  # 6. 页脚 (Footer)
  footer:
    about: "中南林 Minecraft 爱好者社区。不删档、不换周目，不肝不氪的纯生存养老服务器，支持离线登录。"
    links:
      - text: "服务器列表"
        url: "https://www.csuftmc.dpdns.org/servers.html"
      - text: "加入服务器"
        url: "https://www.csuftmc.dpdns.org/docs/join.html"
      - text: "捐赠方式"
        url: "https://www.csuftmc.dpdns.org/docs/donate.html"
    contact:
      addr: "play.akihito.dpdns.org"
      douyin: "CSUFTMC"

copyright: false
footer: false
---

<!-- bot-block-start -->
<div class="g-section">
  <h2 class="g-title">🧭 探索与发现</h2>
  <div class="bento-grid">
    <template v-for="item in $frontmatter.config.bento">
      <a v-if="item.link" :href="item.link" :class="['bento-item', 'bento-' + item.type]" target="_blank"  rel="noopener noreferrer">
        <div class="bento-content">
          <span v-if="item.chip" :class="['chip', item.chipClass]">{{ item.chip }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
        <div v-if="item.img" class="bento-img-wrapper">
          <img :src="item.img" :alt="item.title" />
        </div>
      </a>
      <div v-else :class="['bento-item', 'bento-' + item.type]">
        <div v-if="item.icon" class="bento-icon">{{ item.icon }}</div>
        <div class="bento-content">
          <span v-if="item.chip" :class="['chip', item.chipClass]">{{ item.chip }}</span>
          <h4 v-if="item.type === 'feature'">{{ item.title }}</h4>
          <h3 v-else>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </template>
  </div>
</div>

<div class="g-section g-bg-soft">
  <h2 class="g-title">🖼️ 玩家作品展示</h2>
  <div class="gallery-bento">
    <div v-for="pic in $frontmatter.config.gallery" :class="['gallery-item', pic.class]">
      <img :src="pic.img" loading="lazy" />
      <span>{{ pic.title }}</span>
    </div>
  </div>
</div>

<div class="g-section">
  <h2 class="g-title">🛠️ 我们在做什么？</h2>
  <div class="roadmap-container">
    <div v-for="step in $frontmatter.config.roadmap" :class="['roadmap-item', { current: step.current }]">
      <div class="roadmap-date">{{ step.date }}</div>
      <div class="roadmap-content">
        <h4>{{ step.title }}</h4>
        <ul>
          <li v-for="li in step.items">{{ li }}</li>
        </ul>
      </div>
    </div>
  </div>
</div>

<div class="g-section g-bg-soft">
  <h2 class="g-title">❓ 大家都在问</h2>
  <div class="g-faq">
    <details v-for="item in $frontmatter.config.faq" :open="item.open">
      <summary>{{ item.q }}</summary>
      <div class="details-content" v-html="item.a"></div>
    </details>
  </div>
</div>

<div class="g-section">
  <h2 class="g-title">💎 开发者与贡献者</h2>
  <div class="player-list-wrapper">

  <PlayerList :username="$frontmatter.config.contributors.join(',')" />

  </div>
</div>

<div id="join-us" class="join-section">
  <div class="join-container">
    <h2 class="g-title">🚀 开启你的旅程</h2>
    <p>准备好进入无限可能的世界了吗？</p>
    <div class="join-actions">
      <a 
        href="https://qun.qq.com/universal-share/share?ac=1&authKey=yVPMC4Gm%2BCkgx%2BUhudMJ1AA/xL9aEuulnPURbd4dxLoQH3nZKgVglRqJ1UHt08e/&busi_data=eyJncm91cENvZGUiOiI5OTYwNzI3MTIiLCJ0b2tlbiI6ImVlT25iaGR4MFlLMTd6S3BQZ1BFRFRldlYzVFIwcXRoNFR2dkVaeU83NW5TenFqSURuK2N3NWcyaEt1MGd2WkkiLCJ1aW4iOiIzOTgyOTQ4NDcxIn0=&data=VG6c1ZLBB15XLTc24BsY1a3W3-Xn2T3uVTuLVPwSxZwPLaeTBU968bP7HjlXcP9cR97oOOczfp4bi-v590f5YWR6NpvX9qycwEDDagbdlSo&svctype=5&tempid=h5_group_info" 
        class="g-btn-primary"
        target="_blank" 
        rel="noopener noreferrer"
      >
        立即加入 QQ 群 (996072712)
      </a>
      <a 
        href="https://www.csuftmc.dpdns.org/servers.html" 
        class="g-btn-outline"
      >
        直接加入服务器
      </a>
    </div>
  </div>
</div>

<footer class="g-footer">
  <div class="footer-grid">
    <div class="footer-col">
      <h3>关于 CSUFTMC</h3>
      <p>{{ $frontmatter.config.footer.about }}</p>
    </div>
    <div class="footer-col">
      <h3>快速链接</h3>
      <a v-for="link in $frontmatter.config.footer.links" :href="link.url" target="_blank"  rel="noopener noreferrer">{{ link.text }}</a>
    </div>
    <div class="footer-col">
      <h3>联系我们</h3>
      <p>📍 {{ $frontmatter.config.footer.contact.addr }}</p>
      <p>📺 抖音: {{ $frontmatter.config.footer.contact.douyin }}</p>
    </div>
  </div>
  <div class="footer-bottom">
    除另有声明本站内容遵循 CC BY-NC-SA 4.0 许可协议 | Copyright © 2025-2026 CSUFTMC
    <a href="https://tally.so/r/MeEbNA" target="_blank" class="feedback-btn">反馈与建议</a>
  </div>
</footer>

<script setup>
import PlayerList from "@source/.vuepress/components/PlayerList.vue";
import McProfile from "@source/.vuepress/components/McProfile.vue";
</script>
<!-- bot-block-end -->
