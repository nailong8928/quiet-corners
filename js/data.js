/* ==========================================================================
   Quiet Corners — 12 Generic Campus Preset Spots & LocalStorage Persistence
   ========================================================================== */

(function (global) {
  "use strict";

  var USER_CORNERS_KEY = "quiet_corners_user_spots_v1";

  var PRESET_CORNERS = [
    {
      id: "preset-01",
      isPreset: true,
      name: {
        zh: "图书馆顶层北侧阅览区",
        en: "Library Top-Floor North Reading Wing"
      },
      location: {
        zh: "图书馆顶层 · 靠北窗单人桌",
        en: "Top floor of the library · North window desks"
      },
      quietness: 5,
      activities: ["study"],
      bestTimes: ["morning", "afternoon"],
      hasOutlet: true,
      lighting: {
        zh: "柔和北向自然漫射光，无直射眩光",
        en: "Soft diffused north daylight with zero glare"
      },
      tip: {
        zh: "翻书声都听得见，适合考前深度复习；早上 9 点前去窗边空位最多。",
        en: "Whisper-quiet for deep focus; arrive before 9 AM for the best window seats."
      }
    },
    {
      id: "preset-02",
      isPreset: true,
      name: {
        zh: "教学楼三层东侧连廊",
        en: "3F East Teaching Building Corridor"
      },
      location: {
        zh: "主教学楼三层 · 连接两栋楼的玻璃连廊",
        en: "3rd floor glass bridge linking the teaching wings"
      },
      quietness: 4,
      activities: ["study", "zoneout", "photo"],
      bestTimes: ["morning", "afternoon"],
      hasOutlet: true,
      lighting: {
        zh: "上午斜射暖阳，窗外正对树冠",
        en: "Warm morning side-light framing the treetops"
      },
      tip: {
        zh: "下课铃响时有短暂人流，上课期间非常安静，窗台下每隔两张凳子就有插座。",
        en: "Brief foot traffic between classes, peaceful during lectures; outlets under every other bench."
      }
    },
    {
      id: "preset-03",
      isPreset: true,
      name: {
        zh: "人工湖西岸石阶长椅",
        en: "West Lakeside Stone Steps"
      },
      location: {
        zh: "校园人工湖西侧 · 柳树下的临水石阶",
        en: "West bank of the campus lake · Shaded stone steps"
      },
      quietness: 4,
      activities: ["zoneout", "photo"],
      bestTimes: ["evening"],
      hasOutlet: false,
      lighting: {
        zh: "傍晚黄金时刻逆光柔和，水面有细碎反光",
        en: "Golden-hour backlight with gentle ripples on the water"
      },
      tip: {
        zh: "日落前半小时最出片，带杯热饮坐着看水面发呆很解压。",
        en: "Best 30 minutes before sunset for photography or unwinding with a warm drink."
      }
    },
    {
      id: "preset-04",
      isPreset: true,
      name: {
        zh: "食堂二层靠窗角落位",
        en: "2F Cafeteria Window Corner"
      },
      location: {
        zh: "食堂二楼最里侧 · 落地窗边四人桌",
        en: "Far back corner of 2F cafeteria by the tall windows"
      },
      quietness: 3,
      activities: ["study", "chat"],
      bestTimes: ["afternoon"],
      hasOutlet: true,
      lighting: {
        zh: "大面积落地窗，下午光线明亮通透",
        en: "Floor-to-ceiling windows with bright afternoon light"
      },
      tip: {
        zh: "避开 11:30–13:00 饭点，下午两点到五点很清净，适合小组轻声讨论或赶作业。",
        en: "Skip the lunch rush; from 2 to 5 PM it's calm and great for light study or quiet discussion."
      }
    },
    {
      id: "preset-05",
      isPreset: true,
      name: {
        zh: "宿舍楼下银杏小花园",
        en: "Dormitory Courtyard Garden"
      },
      location: {
        zh: "宿舍区北侧 · 石子路尽头的木长椅",
        en: "North side of the dorms · Wooden bench at the end of the path"
      },
      quietness: 4,
      activities: ["zoneout", "photo", "chat"],
      bestTimes: ["morning", "evening"],
      hasOutlet: false,
      lighting: {
        zh: "树影斑驳，清晨和黄昏光线最温柔",
        en: "Dappled leaf shadows, gentle light at dawn and dusk"
      },
      tip: {
        zh: "离宿舍近、不用走远，刚下晚课或早起想透透气时来这里坐十分钟很舒服。",
        en: "Steps away from the dorms—ideal for a quiet 10-minute breather in the morning or dusk."
      }
    },
    {
      id: "preset-06",
      isPreset: true,
      name: {
        zh: "实验楼二层楼梯转角休息区",
        en: "Lab Building 2F Staircase Landing"
      },
      location: {
        zh: "实验楼西侧楼梯间 · 靠窗单人小桌",
        en: "West stairwell landing · Small window-side desk"
      },
      quietness: 4,
      activities: ["study", "zoneout"],
      bestTimes: ["afternoon", "night"],
      hasOutlet: true,
      lighting: {
        zh: "暖白吸顶灯配小窗，夜晚安静不刺眼",
        en: "Warm overhead lamp and side window, calm at night"
      },
      tip: {
        zh: "做完实验整理数据时经常来，墙角有两个五孔插座，晚上几乎没人经过。",
        en: "Handy for writing up lab notes; two wall outlets and very few passersby at night."
      }
    },
    {
      id: "preset-07",
      isPreset: true,
      name: {
        zh: "图书馆地下一层自习卡座",
        en: "Library B1 Study Carrels"
      },
      location: {
        zh: "图书馆负一层 · 独立隔板卡座区",
        en: "Library basement · Partitioned individual carrels"
      },
      quietness: 5,
      activities: ["study"],
      bestTimes: ["afternoon", "night"],
      hasOutlet: true,
      lighting: {
        zh: "独立桌面台灯，光线集中且稳定",
        en: "Dedicated desk lamps providing focused, steady light"
      },
      tip: {
        zh: "隔音最好、不受天气和时间影响，适合晚上连着写代码或刷题。",
        en: "Best sound isolation and weather-proof—ideal for long evening coding or exam prep."
      }
    },
    {
      id: "preset-08",
      isPreset: true,
      name: {
        zh: "艺术楼中庭天井长凳",
        en: "Arts Building Atrium Bench"
      },
      location: {
        zh: "艺术楼一层中庭 · 采光井下方长凳",
        en: "Ground-floor atrium beneath the glass skylight"
      },
      quietness: 4,
      activities: ["zoneout", "photo"],
      bestTimes: ["afternoon"],
      hasOutlet: false,
      lighting: {
        zh: "玻璃天顶自然垂落光影，几何线条明显",
        en: "Crisp geometric sunlight pouring through the glass skylight"
      },
      tip: {
        zh: "晴天下午两三点光影极佳，很适合拍极简建筑光影或戴耳机画速写。",
        en: "On sunny afternoons around 2–3 PM, the light geometry is wonderful for minimal photos."
      }
    },
    {
      id: "preset-09",
      isPreset: true,
      name: {
        zh: "操场看台最上层东侧",
        en: "Stadium Bleachers Top East Row"
      },
      location: {
        zh: "田径场看台最高排 · 远离跑道入口一端",
        en: "Highest row of the track bleachers, away from the entrance"
      },
      quietness: 3,
      activities: ["zoneout", "photo", "chat"],
      bestTimes: ["evening", "night"],
      hasOutlet: false,
      lighting: {
        zh: "傍晚晚霞视野开阔无遮挡，入夜后灯光柔和",
        en: "Wide unobstructed sunset horizon; soft field glow after dark"
      },
      tip: {
        zh: "看晚霞和吹晚风的首选，离操场广播较远，适合听歌发呆或和朋友聊聊天。",
        en: "Great for sunset skies and evening breeze, far enough from the track speakers."
      }
    },
    {
      id: "preset-10",
      isPreset: true,
      name: {
        zh: "学生活动中心露台角落",
        en: "Student Center Terrace Corner"
      },
      location: {
        zh: "学生活动中心二层 · 半露天遮阳露台",
        en: "2F semi-outdoor shaded terrace at the student center"
      },
      quietness: 3,
      activities: ["study", "chat", "photo"],
      bestTimes: ["morning", "evening"],
      hasOutlet: true,
      lighting: {
        zh: "半遮阳顶棚，自然光均匀不刺眼",
        en: "Half-shaded pergola giving even, comfortable daylight"
      },
      tip: {
        zh: "既有户外通风感又能插电脑，早间人很少，傍晚能拍到屋檐与天空。",
        en: "Fresh air plus outdoor power outlets; quiet in the morning and photogenic at dusk."
      }
    },
    {
      id: "preset-11",
      isPreset: true,
      name: {
        zh: "综合楼四层空教室后排靠窗",
        en: "General Building 4F Back Window Seat"
      },
      location: {
        zh: "综合楼四层 · 非排课教室最后两排靠窗",
        en: "4th floor open classroom · Back two window rows"
      },
      quietness: 5,
      activities: ["study"],
      bestTimes: ["morning", "night"],
      hasOutlet: true,
      lighting: {
        zh: "均匀日光与明亮教室灯，护眼不昏暗",
        en: "Balanced daylight and even room lighting for long sessions"
      },
      tip: {
        zh: "比图书馆更容易抢到座，后排墙边有插座，适合早起背书或晚自习。",
        en: "Much easier to find a seat than the library; wall outlets along the back row."
      }
    },
    {
      id: "preset-12",
      isPreset: true,
      name: {
        zh: "林荫道尽头木质凉亭",
        en: "Tree-Lined Path Wooden Pavilion"
      },
      location: {
        zh: "校园林荫小路深处 · 靠草坪的六角木亭",
        en: "End of the shaded walkway beside the quiet lawn"
      },
      quietness: 4,
      activities: ["zoneout", "photo", "chat"],
      bestTimes: ["morning", "afternoon"],
      hasOutlet: false,
      lighting: {
        zh: "四周绿荫环绕，午后光斑安静柔和",
        en: "Surrounded by green canopy with calm afternoon sunbeams"
      },
      tip: {
        zh: "夏天很凉快，能听到鸟鸣和风吹树叶声，适合读纸质书或拍自然小景。",
        en: "Cool even in warm weather, with birdsong and rustling leaves—lovely for reading print books."
      }
    }
  ];

  function getUserCorners() {
    try {
      var raw = localStorage.getItem(USER_CORNERS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveUserCorners(list) {
    try {
      localStorage.setItem(USER_CORNERS_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getAllCorners() {
    return getUserCorners().concat(PRESET_CORNERS);
  }

  function addUserCorner(corner) {
    var list = getUserCorners();
    var item = Object.assign({}, corner, {
      id: "user-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      isPreset: false,
      createdAt: new Date().toISOString()
    });
    list.unshift(item);
    saveUserCorners(list);
    return item;
  }

  function deleteUserCorner(id) {
    var list = getUserCorners().filter(function (c) {
      return c.id !== id;
    });
    saveUserCorners(list);
    return list;
  }

  global.QuietData = {
    PRESET_CORNERS: PRESET_CORNERS,
    getUserCorners: getUserCorners,
    getAllCorners: getAllCorners,
    addUserCorner: addUserCorner,
    deleteUserCorner: deleteUserCorner
  };
})(window);
