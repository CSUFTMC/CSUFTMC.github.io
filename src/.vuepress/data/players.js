export const playerGroups = {
  // 管理团队
  management: [
    {
      username: "Ceceport",
      joinDate: "2025-11-18",
      role: "管理员",
      desc: "现任服主，运行和维护服务器。",
      customInfo: [{ label: '职位', value: '服务器管理员' }, { label: '状态', value: '活跃' }]
    },
    {
      username: "Aragron_",
      role: "管理员",
      joinDate: "2025-11-18",
      desc: "服务器管理员兼QQ群群主。",
      customInfo: [{ label: '职位', value: '服务器管理员' }, { label: '状态', value: '佛系' }]
    },
    {
      username: "Declan",
      role: "管理员",
      joinDate: "2025-11-18",
      desc: "上一任服务器服主。",
      customInfo: [{ label: '职位', value: '退休干部' }, { label: '状态', value: '佛系' }]
    }
  ],
  
  // 常驻与活跃玩家
  members: [
    {
      username: "ovo_Chen",
      joinDate: "2025-12-16",
      customInfo: [{ label: '状态', value: '常驻' }]
    },
    {
      username: "aasdfghjkl",
      joinDate: "2025-11-18",
      customInfo: [{ label: '状态', value: '活跃' }]
    },
    {
      username: "HatsuneMiku_cyl",
      role: "建筑师",
      joinDate: "2025-11-18",
      desc: "服务器御用建筑师。",
      customInfo: [{ label: '状态', value: '常驻' }]
    },
    {
      username: "Taoliu",
      joinDate: "2025-11-24",
      customInfo: [{ label: '状态', value: '佛系' }]
    },
    {
      username: "LEEKUNJIE",
      joinDate: "2025-11-18",
      customInfo: [{ label: '状态', value: '活跃' }]
    },
      {
      username: "LiUAuXe",
      joinDate: "2025-11-19",
      customInfo: [{ label: '状态', value: '佛系' }]
    }
  ]
};

const allPlayers = [
  ...playerGroups.management,
  ...playerGroups.members
];

export const players = allPlayers.reduce((acc, player) => {
  acc[player.username] = player;
  return acc;
}, {});

export default players;
