/* EP01 v2.1: New Tianqiong (First-to-13) + CB-01 2K + MAGI-2 default + SeedAudio 1.5 (ai-filmmaking v0.5.1). */
window.EMBER_EP01_C051 = {
  "version": "EP01 导演执行稿 v2.1（新天穹 + MAGI-2 主力 + SeedAudio 1.5 按需补救 · ai-filmmaking v0.5.1）",
  "status": "5场 15段 27镜（156秒 / 2:36）｜视频与音频默认先用 MAGI-2 原生生成并实听验收；仅当某条原生音频不行时再按需启用 SeedAudio 1.5 补救（非每条必用，candidate 待实测）｜严格顺叙、按分镜从段 01 逐段送审",
  "source_revision": "AHj4eMTlPYthPuNq6q9XCQBPMXqh732WTt4u-j12oyhNWhXAJkvkUSh5tR8GWsVIv71shfA9en-cIREB3GGULMezPhMqLQuAHq2MVu4lWm0",
  "skill_baseline": "Drive ai-filmmaking-v0.5.1 (1oSF5_LOsYITLyP47AZvbRIt2jG6sUtAF)｜MAGI-2 Adapter + SeedAudio 1.5 Audio Adapter",
  "director_doc": "https://docs.google.com/document/d/1YqHL7_tdhpbUUWyGx-YvMIsDYjVSbgDVT1Yas6JBrm8/edit",
  "director_source": "《EMBER｜S1 导演版 01–15》+《EP01_陪练_导演分镜定稿_v2》+《新天穹（5v5高机动战术竞技·抢13盘制）》+ ai-filmmaking-v0.5.1",
  "asset_baseline": "2026-12-02 CB-01 2K Locked + e240527",
  "seconds": 156,
  "shot_count": 27,
  "scene_duration": {
    "1-1": 15,
    "1-2": 25,
    "1-3": 28,
    "1-4": 44,
    "1-5": 44
  },
  "segments": [
    {
      "segment": "EP01-01",
      "scene": "1-1",
      "seconds": 5,
      "title": "大堂快步穿过｜她没有抬头",
      "kind": "video",
      "status": "第1段待审｜参考100%就位（MAGI-2 文本已过三遍自查）",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 5s 全能参考）",
      "aspect": "16:9",
      "shot_ids": [
        "S01"
      ],
      "shots": "S01（5s）｜35mm 大远景跟拍（南朝北，严格顺叙无前置闪回）。西墙巨幅宣传屏占画面左侧（保持平整深灰底板供后期合成 PIC-49E44498 顾行舟金属耳机广告与右下角极简字样「微芯外设 品牌代言人 · ZG.Crown」）。温以宁穿洗得微起毛的白底黑边宽松运动套装、拉链拉到领口、肩背黑色个人外设包（P01-06）沿东侧通行带快步由南向北穿过，不抬头、不停步，离幅前脚步延续入训练室。",
      "handoff": "前后期分工：视频画面不烧录广告文字或 AI 角标，深灰空屏留供后期贴片；先用 MAGI-2 原生音频带出开场 OS「天穹联赛没有性别限制。……规则上没有。」并保持嘴唇自然闭合，原生音频听感合格即直接采用；仅当原生音频不达标时再启用 SeedAudio 1.5 按需替换补救。",
      "reference_uploads": [
        {
          "id": "SC-A3DEA9B47:01",
          "title": "大堂01 空间主视角",
          "kind": "scenes",
          "path": "assets/scenes/ZG-lobby-01.png",
          "source": "https://drive.google.com/file/d/1HpJug2V78DQH14iccWytW4x5KntDAhFI/view",
          "status": "Drive 已有，已目验，待镜头验收",
          "purpose": "锁定西墙宣传屏位置、南北通行带与现实日光光向。",
          "order": 1
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 2
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 3
        },
        {
          "id": "PIC-49E44498",
          "name": "顾行舟·微芯广告海报",
          "path": "assets/props/PIC-49E44498_ZG_Crown_2K.png",
          "status": "已通过",
          "purpose": "锁定西墙大屏顾行舟微芯外设2K商业代言广告画面。",
          "order": 4
        }
      ],
      "pending_bindings": [
        {
          "id": "VOICE-EP01",
          "title": "音频按需补救预案（SeedAudio 1.5）",
          "reason": "仅在 MAGI-2 原生音频实听不行时再按需启用（非必用，candidate）"
        }
      ],
      "post_tasks": [
        "将顾行舟旗舰耳机广告静帧/短视频（PIC-49E44498）按四角透视跟踪合成至西墙宣传屏，右下角叠加极简无衬线小字：微芯外设 品牌代言人 · ZG.Crown；补齐屏幕对地砖的微弱冷白反光。"
      ],
      "asset_links": [
        "SC-A3DEA9B47:01",
        "RB-P-009",
        "P01-06",
        "PIC-49E44498",
        "U01-01"
      ],
      "timeline": {
        "start": 0,
        "end": 5
      },
      "sound_contract": [
        "温以宁（OS，极平静）：天穹联赛没有性别限制。……规则上没有。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 5s）",
          "platform": "LibTV（magi-2）",
          "time_control": "无数字时间轴连续跟拍（MAGI-2 原生出声优先，不行再用 SeedAudio 1.5）",
          "prompt": "当代中国职业电竞俱乐部基地实拍，16:9 横屏电影质感，禁止任何字幕、水印或画面角标，禁止配乐。\n\n参考职责分工：{{Node SC-A3DEA9B47:01}} 仅锁定ZG基地公共大堂西墙宣传屏位置、浅暖灰哑光地砖通道、北端偏东走廊口及白天窗光；{{Node RB-P-009}} 锁定温以宁真实面容、黑长发束起造型及白底黑边微起毛宽松运动套装（拉链拉到领口）；{{Node P01-06}} 锁定她左肩斜挎/单肩背的黑色职业外设背包。\n\n连续单镜（5秒，无剪辑）：35mm成人视线高度机位，摄影机位于大堂通行带南段朝北斜拍，西墙平整深灰空宣传屏占画幅左侧形成冷调压迫感，右侧地砖接缝将视线引向北侧入口走廊。首帧温以宁已在画面前景中右位置稳定迈步，背着黑色外设包沿屏东侧通道由南向北快步穿行；随着她经过宣传屏前，摄影机仅随她步速小幅平稳跟摇、焦点柔和锁定她的侧脸与肩线，她始终目视前方走廊、未曾抬头看屏幕也未停步，步态利落坚定地向北侧走廊深处走去。\n\n物理与声效约束：衣料袖口微起毛质感与背包肩带承重自然，保留大堂空调低沉微嗡与球鞋踩在哑光瓷砖上由近及远的清脆脚步声；温以宁嘴唇全程自然闭合不开口，配以她本人极平静的中文普通话近场画外独白：“天穹联赛没有性别限制。……规则上没有。”"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布（jimeng.jianying.com/ai-tool/home?type=audio）",
          "time_control": "按需补救：仅当 MAGI-2 原生声音不达标时再替换原声",
          "prompt": "为这段约5秒的现代写实电竞短剧开场视频进行中文普通话全能配音，包含画外独白、真实物理脚步声与室内环境底声，对齐视频中温以宁走过走廊的步伐节拍，替换原声，不叠加双重人声。\n[00:00.0-00:05.0] 环境底声与脚步：冷色调写字楼大堂中央空调极轻微的稳定低嗡；温以宁球鞋踩在哑光地砖上的连续利落脚步声，节奏稳、音量适中，随她走向走廊后段略微远去。无配乐。\n[00:00.4-00:02.6] 温以宁（OS）：“天穹联赛没有性别限制。” 声线是19岁年轻女性职业选手的冷淡克制声线，吐字干脆、接近内心近场独白（无大堂空旷混响），音量压在环境底声之上，情绪极平静。\n[00:02.6-00:03.6] 无对白。留出1秒冷寂顿挫，仅保留连续脚步声。\n[00:03.6-00:04.9] 温以宁（OS）：“……规则上没有。” 语气较前句更轻更沉，落定不拖音。\n全程保持温以宁声线稳定、独白贴耳清晰、脚步声真实落地、不生成音乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（仅 MAGI-2 多次改词不达标后再考虑兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "逐镜参考稿（备用）",
          "prompt": "当代中国职业电竞基地实拍，16:9，无字幕无BGM。图1固定ZG大堂布局与西墙深灰广告屏，图2锁定温以宁真实相貌及白底黑边微起毛运动套装，图3锁定她肩背的黑色个人外设包。35mm机位从通道南侧朝北跟拍：温以宁从近处大步走入，全程不抬头看左侧屏幕、不停步，向北侧走廊走去。嘴唇全程闭合，保留鞋底踏地声、低弱空调底噪及平静的画外独白：“天穹联赛没有性别限制。……规则上没有。”"
        }
      },
      "prompt": "当代中国职业电竞俱乐部基地实拍，16:9 横屏电影质感，禁止任何字幕、水印或画面角标，禁止配乐。\n\n参考职责分工：{{Node SC-A3DEA9B47:01}} 仅锁定ZG基地公共大堂西墙宣传屏位置、浅暖灰哑光地砖通道、北端偏东走廊口及白天窗光；{{Node RB-P-009}} 锁定温以宁真实面容、黑长发束起造型及白底黑边微起毛宽松运动套装（拉链拉到领口）；{{Node P01-06}} 锁定她左肩斜挎/单肩背的黑色职业外设背包。\n\n连续单镜（5秒，无剪辑）：35mm成人视线高度机位，摄影机位于大堂通行带南段朝北斜拍，西墙平整深灰空宣传屏占画幅左侧形成冷调压迫感，右侧地砖接缝将视线引向北侧入口走廊。首帧温以宁已在画面前景中右位置稳定迈步，背着黑色外设包沿屏东侧通道由南向北快步穿行；随着她经过宣传屏前，摄影机仅随她步速小幅平稳跟摇、焦点柔和锁定她的侧脸与肩线，她始终目视前方走廊、未曾抬头看屏幕也未停步，步态利落坚定地向北侧走廊深处走去。\n\n物理与声效约束：衣料袖口微起毛质感与背包肩带承重自然，保留大堂空调低沉微嗡与球鞋踩在哑光瓷砖上由近及远的清脆脚步声；温以宁嘴唇全程自然闭合不开口，配以她本人极平静的中文普通话近场画外独白：“天穹联赛没有性别限制。……规则上没有。”"
    },
    {
      "segment": "EP01-02",
      "scene": "1-1",
      "seconds": 10,
      "title": "推门入第三席｜插个人键鼠戴旧耳机",
      "kind": "video",
      "status": "待第1段确认后送审｜参考已齐全",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 10s）",
      "aspect": "16:9",
      "shot_ids": [
        "S02",
        "S03"
      ],
      "shots": "S02（5s）推开训练室东侧玻璃门，五席自西向东为贺之扬、陆川、空着的第三席（中枢位）、谭屹、周牧；她径直坐进第三席，拉开外设包取出自己的比赛键盘（P01-07）与鼠标（P01-08）插上主机。00:08 后期叠入极简名片「温以宁｜ID: Vigil｜ZG青训中枢 / 一队陪练」。\nS03（5s）极近景特写：她拿起桌边用旧的哑光黑降噪耳机扣紧耳廓，双手稳稳落回 P01-07/08 键鼠，冷白屏光映入瞳孔，现实杂音抽空切入战局。",
      "handoff": "连戏硬锁：必须插自己的比赛键盘鼠标（P01-07/08），同时把桌边用旧的哑光黑耳机戴上（同一副耳机在 S12B 留在桌面、EP02 2-1 回来取走）。名片由后期合成。",
      "reference_uploads": [
        {
          "id": "SC-C3C2557A5:03",
          "title": "训练室 03 主要动作全景",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-03.png",
          "source": "https://drive.google.com/file/d/17Gxa09JFVtxXfqqHYaJteVaYV_1T_srk/view",
          "status": "已通过",
          "purpose": "锁定东侧玻璃门入口往第三席走动的真实动线与通道净宽。",
          "order": 1
        },
        {
          "id": "SC-C3C2557A5:06",
          "title": "训练室 06 第三席反打",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-06.png",
          "source": "",
          "status": "已通过",
          "purpose": "锁定从第三席屏幕后朝南反打温以宁正面戴/摘耳机及身后通道。",
          "order": 2
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 3
        },
        {
          "id": "RB-P-052",
          "title": "贺之扬（Blaze）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-052_ZG_casual_final.png",
          "source": "https://drive.google.com/file/d/1RVuV2jE2TVPn1GGOFPouB2-pKZF56ZqX/view",
          "status": "已通过",
          "purpose": "锁定第1席守垒位贺之扬外貌与日常私服。",
          "order": 4
        },
        {
          "id": "RB-P-051",
          "title": "陆川（Ash）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-051_ZG_casual_final.png",
          "source": "https://drive.google.com/file/d/18FOfP-Yc39l23tfNk2W_qZGlrBC6AFIn/view",
          "status": "已通过",
          "purpose": "锁定第2席破阵位陆川外貌与日常私服。",
          "order": 5
        },
        {
          "id": "RB-P-055",
          "title": "谭屹（Yi7）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-055_EP01_casual_final.png",
          "source": "https://drive.google.com/file/d/15pOKVwn994GQ-Y24VBxyo1oDQ8OxtiwQ/view",
          "status": "已通过",
          "purpose": "锁定第4席远射位谭屹外貌与日常私服。",
          "order": 6
        },
        {
          "id": "RB-P-054",
          "title": "周牧（MuZ）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-054_EP01_casual_final.png",
          "source": "https://drive.google.com/file/d/1nkLldo17WVk_49DBlxcAgraEqF--9tKm/view",
          "status": "已通过",
          "purpose": "锁定第5席司辅位周牧外貌与日常私服。",
          "order": 7
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 8
        },
        {
          "id": "P01-07",
          "title": "温以宁｜个人比赛键盘",
          "kind": "props",
          "path": "assets/props/P01-07_EP01.png",
          "source": "https://drive.google.com/file/d/1JE_7B3dPZYMAopuPdTI14c5EQ7LpDhZt/view",
          "status": "已通过",
          "purpose": "锁定职业选手个人比赛机械键盘外观。",
          "order": 9
        },
        {
          "id": "P01-08",
          "title": "温以宁｜个人比赛鼠标",
          "kind": "props",
          "path": "assets/props/P01-08_EP01.png",
          "source": "https://drive.google.com/file/d/1jnAgKZ6zMAgrA1DO5gUA6NyLJmWDYMjI/view",
          "status": "已通过",
          "purpose": "锁定职业选手个人轻量化比赛鼠标外观。",
          "order": 10
        }
      ],
      "pending_bindings": [
        {
          "id": "UI-EP01-CARD",
          "title": "00:08 极简人物名片贴片",
          "reason": "后期右缘叠字：温以宁｜ID: Vigil｜ZG青训中枢 / 一队陪练"
        }
      ],
      "post_tasks": [
        "00:08 屏幕右侧极简黑底白字浮现名片；声场在 00:09.5 戴紧耳机瞬间切真空低频。"
      ],
      "asset_links": [
        "SC-C3C2557A5:03",
        "SC-C3C2557A5:06",
        "RB-P-009",
        "RB-P-051",
        "RB-P-052",
        "RB-P-054",
        "RB-P-055",
        "P01-06",
        "P01-07",
        "P01-08"
      ],
      "timeline": {
        "start": 5,
        "end": 15
      },
      "sound_contract": [
        "温以宁（OS）：但所有人都知道，谁该站在聚光灯下……谁只能藏在屏幕后面。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 10s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（含推门落座、接外设及扣耳机两镜切换与声场抽空）",
          "prompt": "当代中国职业电竞俱乐部一队训练室实拍，16:9，无字幕无配乐。\n【参考职责】场景3锁东玻璃门入第三席走道，场景6锁第三席正面反打；图3-7锁五名选手容貌与私服（由西至东：1贺之扬、2陆川、3温以宁、4谭屹、5周牧），图8-10锁黑色外设包与温以宁自己的比赛键盘鼠标。\n[00:00.0-00:05.0] 镜头1：35mm从玻璃门内斜跟拍，四个男生已分坐第1、2、4、5席操作屏幕，中间第三席空着。温以宁推门进屋走到第三席坐下，从黑色外设包取出自己的比赛键盘鼠标插上桌下主机。\n[00:05.0-00:10.0] 镜头2（硬切）：50mm从第三席屏幕上缘侧方近景反打至极近景，温以宁抬手把桌边一副用旧的哑光黑包耳式降噪耳机扣紧耳廓，双手稳稳落回自己刚接好的键盘与鼠标上，冷白屏幕光照进沉静的瞳孔。全片嘴唇闭合，保留门响、四席清脆键鼠声、USB轻响与耳机扣紧刹那的寂静过渡。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确时码替换原声（含耳机扣紧抽空现实杂音效果）",
          "prompt": "为10秒现代电竞训练室片段做中文普通话全能配音与物理音效，对齐推门、落座、插USB与扣紧耳机动作，替换原声，不叠加双重人声。无音乐。\n[00:00.0-00:05.0] 玻璃门轻响、其余四席男生密集而克制的机械键盘和鼠标点击声；[00:01.0-00:04.8] 温以宁（OS，平静冷静）：“但所有人都知道，谁该站在聚光灯下……”\n[00:05.0-00:08.5] 拉链轻响、USB插入主机轻响与耳罩拿起声；[00:05.8-00:08.8] 温以宁（OS，压低落定）：“……谁只能藏在屏幕后面。”\n[00:08.8-00:10.0] 无对白。双耳罩稳稳扣合耳廓，四周键盘鼠标杂音在半秒内迅速被物理隔音抽空为深沉真空低频，末尾轻微接通一丝微弱无线电底噪准备切战局。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "分镜时码参考（备用）",
          "prompt": "16:9 现代训练室实拍。温以宁推门走到空着的第三席，从个人外设包掏出自己的键鼠插上主机，随后近景切至她扣上用旧的哑光黑降噪耳机，双手落回键鼠、屏幕冷光映瞳孔。嘴唇全程闭合，无字幕。"
        }
      },
      "prompt": "当代中国职业电竞俱乐部一队训练室实拍，16:9，无字幕无配乐。推门坐进中间空着的第三席，插上个人键鼠（P01-07/08），近景扣紧用旧哑光黑降噪耳机、双手落回键鼠。"
    },
    {
      "segment": "EP01-03",
      "scene": "1-2",
      "seconds": 8,
      "title": "山巅古战坛｜赛点 1v1 残局起势",
      "kind": "video",
      "status": "资产 100% 齐全（CB-01 + C-018 + C-069）",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 8s）",
      "aspect": "16:9",
      "shot_ids": [
        "S04",
        "S05"
      ],
      "shots": "S04（4s）超广角大远景贴合 CB-01 构图微推：200米黑青湿石古战坛与云海浮岛宫阙巍然矗立，水镜中仅剩月白绮罗（中坪铜环阵眼前，面北）与火袍伊格尼（远端偏北背靠25米主核方碑，面南）隔空25米对峙。周牧耳机声：「对面就剩伊格尼了——小陪练，收个尾？」\nS05（4s）50mm 低仰拍伊格尼：红发袍角火星翻卷，双臂胸前聚起炽烈火浪大招，热浪蒸腾薄水膜起白雾。贺之扬耳机声：「阵眼后头，交完位移了。」陆川急促提示：「他有大，先拉！」",
      "handoff": "完全采用锁定母图 CB-01（2816×1584）+ C-018 + C-069，停用旧地图案。所有队伍通话走现实层耳机对讲通道音色（仅声音，画内只出 2 名 COS 角色，零肉搏近身）。",
      "reference_uploads": [
        {
          "id": "CB-01",
          "title": "CB-01｜新天穹·山巅古战坛｜锁定母图 2K",
          "kind": "scenes",
          "path": "assets/scenes/CB-01-shandian-guzhantan-2k.png",
          "source": "",
          "status": "已通过 · LibTV i-sSIJmZG2tY",
          "purpose": "锁定200米黑青湿石古战坛、极浅水膜与齐平古铜石环阵眼、右后方悬浮云海青瓦宫阙与远端25米主核方碑。",
          "order": 1
        },
        {
          "id": "C-018",
          "title": "温以宁 × 绮罗｜COS 定妆板",
          "kind": "cos_looks",
          "path": "assets/characters/C-018_single_16x9_final.png",
          "source": "https://drive.google.com/file/d/1rHgfvocnxkbY1oRYOymYw-mBtl8GioVU/view",
          "status": "已通过",
          "purpose": "锁定温以宁本人面部辨识、月白浅玉青纱裙、银镶玉兰冠与白靴造型。",
          "order": 2
        },
        {
          "id": "C-069",
          "title": "欧阳嘉树 × 伊格尼｜COS 定妆板",
          "kind": "cos_looks",
          "path": "assets/characters/C-069_single_16x9_final.png",
          "source": "https://drive.google.com/file/d/1Vz57YvxvN0BltGrb_JDOOcjUm7cgE3xp/view",
          "status": "已通过",
          "purpose": "锁定欧阳嘉树本人面部、红发造型及暗红火袍款式。",
          "order": 3
        }
      ],
      "pending_bindings": [],
      "post_tasks": [
        "后期校准耳机通话无线电滤波声场，确保贺之扬「阵眼后头，交完位移了」与陆川「他有大，先拉！」清晰分层。"
      ],
      "asset_links": [
        "CB-01",
        "C-018",
        "C-069"
      ],
      "timeline": {
        "start": 15,
        "end": 23
      },
      "sound_contract": [
        "周牧（耳机声）：对面就剩伊格尼了——小陪练，收个尾？",
        "贺之扬（耳机声）：阵眼后头，交完位移了。",
        "陆川（耳机声）：他有大，先拉！"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 8s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（远景建立轴线→切伊格尼仰拍蓄力，严禁动画风漂移）",
          "prompt": "真人电影IMAX实拍级奇幻战棋实景，16:9，无字幕无游戏血条UI，无BGM。\n【参考职责】{{Node CB-01}} 锁定200米黑青湿石古战坛全部建筑、齐平古铜石环阵眼、薄水镜、右后方悬浮云海青瓦宫阙与远端25米主核方碑；{{Node C-018}} 锁定温以宁本人容貌与月白浅玉青绮罗纱裙白靴；{{Node C-069}} 锁定欧阳嘉树本人容貌与红发暗红火袍。\n[00:00.0-00:04.0] 镜头1：贴合 {{Node CB-01}} 视角极缓推进，山风吹拂湿石浅水与衣袂长发。前景中坪铜环阵眼前站立背向镜头偏侧的绮罗，约25米外远端偏北站立面南的伊格尼，背靠25米主核方碑，双人隔水遥相对峙。\n[00:04.0-00:08.0] 镜头2（硬切）：50mm低角度仰拍伊格尼中近景，红发扬起、暗红袍角火星翻卷，双臂猛然抬至胸前聚起炽烈旋转火浪大招，灼热气浪将脚下薄水膜蒸腾出翻涌白雾。两位角色此时均未张口说话。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确时码植入 ZG 现实层队内耳机语音 + 山风火浪音效",
          "prompt": "为8秒真人奇幻战场视频配置高空山风、火焰蓄力音效与现实层战队耳机通讯人声，替换原声，不叠加双重人声。\n[00:00.0-00:04.0] 凛冽高空山风拂过空旷石坪声与轻微耳机电流底噪；[00:00.8-00:03.6] 周牧（耳机通信滤音，20岁青年男声带一丝松弛笃定）：“对面就剩伊格尼了——小陪练，收个尾？”\n[00:04.0-00:08.0] 烈火在胸前骤然聚合的低吼与薄水蒸腾的滋滋水汽声；[00:04.2-00:06.1] 贺之扬（耳机通信滤音，短促冷静报点）：“阵眼后头，交完位移了。”；[00:06.2-00:07.8] 陆川（耳机通信滤音，语调骤提紧绷）：“他有大，先拉！”\n所有语音呈无线电耳麦通道听感，与画面中闭口对峙的角色明确区隔。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用两镜时码稿",
          "prompt": "真人实拍IMAX风格，16:9，无UI字幕。图1锁定山巅古战坛2K母图，图2温以宁×绮罗，图3欧阳嘉树×伊格尼。0-4秒远景建立25米隔水对峙；4-8秒切50mm仰拍伊格尼抬手聚起烈焰大招蒸腾水雾。"
        }
      },
      "prompt": "IMAX真人奇幻实景，16:9，绑定 CB-01、C-018、C-069。0-4s超广角推进建立25米对峙，4-8s低仰拍伊格尼蓄火大招蒸腾水雾，无游戏UI/无近身肉搏。"
    },
    {
      "segment": "EP01-04",
      "scene": "1-2",
      "seconds": 8,
      "title": "不退反进｜银弦贴水破空",
      "kind": "video",
      "status": "资产 100% 齐全（CB-01 + C-018）",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 8s）",
      "aspect": "16:9",
      "shot_ids": [
        "S06",
        "S07"
      ],
      "shots": "S06（4s）85mm 特写正反打：火光映亮绮罗冷静的脸，面对队友「先拉」的警告，她极淡开口「不用，能杀。」；镜头下切白靴踩碎薄水不退反进向前踏步溅起清晰水花。\nS07（4s）极近景十指特写→掠水破空：冷白发光银弦从十指弹出如冷电掠过镜面薄水疾射二十余米，带起一溜细碎水线，留足纯视听张力（无喊话）。",
      "handoff": "全能远距离武器（琴弦投射攻击），绝不近身砍杀；C-018 锁定脸部与月白浅玉青服装一致性。",
      "reference_uploads": [
        {
          "id": "CB-01",
          "title": "CB-01｜新天穹·山巅古战坛｜锁定母图 2K",
          "kind": "scenes",
          "path": "assets/scenes/CB-01-shandian-guzhantan-2k.png",
          "source": "",
          "status": "已通过 · LibTV i-sSIJmZG2tY",
          "purpose": "锁定200米黑青湿石古战坛、极浅水膜与齐平古铜石环阵眼、右后方悬浮云海青瓦宫阙与远端25米主核方碑。",
          "order": 1
        },
        {
          "id": "C-018",
          "title": "温以宁 × 绮罗｜COS 定妆板",
          "kind": "cos_looks",
          "path": "assets/characters/C-018_single_16x9_final.png",
          "source": "https://drive.google.com/file/d/1rHgfvocnxkbY1oRYOymYw-mBtl8GioVU/view",
          "status": "已通过",
          "purpose": "锁定温以宁本人面部辨识、月白浅玉青纱裙、银镶玉兰冠与白靴造型。",
          "order": 2
        }
      ],
      "pending_bindings": [],
      "post_tasks": [
        "可按成品水花与银弦反光程度补充极克制的冷光高亮追踪（如原生已够亮则不叠）。"
      ],
      "asset_links": [
        "CB-01",
        "C-018"
      ],
      "timeline": {
        "start": 23,
        "end": 31
      },
      "sound_contract": [
        "温以宁（COS 绮罗，冷稳极淡）：不用，能杀。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 8s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（面部口型+踏步水花→十指弹弦破空）",
          "prompt": "IMAX真人奇幻实拍，16:9，无字幕无UI。\n【参考职责】{{Node CB-01}} 锁山巅黑青湿石地面薄水膜与阴天高空漫射光；{{Node C-018}} 锁温以宁×绮罗容貌、银镶玉兰冠、浅玉青纱裙与白靴。\n[00:00.0-00:04.0] 镜头1：85mm特写绮罗冷静正侧脸，远处火光暖橘微光晃过她的眉眼，她轻启唇沉稳说出“不用，能杀。”；镜头随动作紧接下切至脚踝与地面——面对前方压迫火光，她不退反进，白靴干脆向前踏实一步踩碎薄水膜溅起清晰水花。\n[00:04.0-00:08.0] 镜头2（急切）：极近景捕捉她十指微拨——数道极细冷白发光银弦瞬间从指间破空弹出，贴着镜面薄水疾射前方二十余米外，掠起一溜晶莹细碎水线。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确对齐绮罗说话口型 + 踏水与崩弦破空音效",
          "prompt": "为8秒真人动作片段配音并合成高频弦音与水花音效，替换原声，不叠加双重人声。\n[00:00.2-00:01.8] 温以宁（现实选手透过英雄口型发声，冷稳极淡，带极轻微耳麦质地与实战冷静）：“不用，能杀。”（嘴型完全对应这四个字）。\n[00:01.8-00:04.0] 无对白。白靴干脆踏入浅水溅起清脆水花声，伴随琴弦绷紧起震的低频「嗡——」。\n[00:04.0-00:08.0] 无对白。尖锐清冷的金属银弦破空啸音撕裂空气与远处火焰呼啸，掠过水面激发一连串细碎清亮水珠迸溅声。无其他说话声与音乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9 IMAX实拍。图1古战坛，图2绮罗。0-4s绮罗特写说“不用，能杀。”后下切白靴踏前溅水花；4-8s极近景十指弹出冷白发光银弦贴水疾射二十余米带起水线。"
        }
      },
      "prompt": "IMAX真人实拍，16:9。绑 CB-01 + C-018。绮罗开口「不用，能杀。」→ 白靴前踏溅水 → 十指弹出发光银弦贴水破空二十余米。"
    },
    {
      "segment": "EP01-05",
      "scene": "1-2",
      "seconds": 9,
      "title": "银弦绞腕｜伊格尼碎成火星",
      "kind": "video",
      "status": "资产 100% 齐全（CB-01 + C-018 + C-069）",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 9s）",
      "aspect": "16:9",
      "shot_ids": [
        "S08",
        "S09"
      ],
      "shots": "S08（4s）急切正反打：发光银弦精准缠死伊格尼高举蓄力的双腕，火环震颤失控 → 急切绮罗手腕冷利一旋、十指狠狠收紧。\nS09（5s）慢镜爆发中景：伊格尼来不及释放大招，整个人在慢镜中碎裂化作漫天细小炽烈火星与白雾，余烬落水滋滋熄灭，远端25米主核方碑暗红微光熄灭。谭屹耳机声：「我靠……真硬顶着大给秒了？！」无缝切进下一段训练室屏幕。",
      "handoff": "绝无流血或近身肉搏，完全靠远程银弦碎裂化为火星；谭屹反应语音在碎片化开瞬间进入并作为声桥无缝切入 1-3 训练室。",
      "reference_uploads": [
        {
          "id": "CB-01",
          "title": "CB-01｜新天穹·山巅古战坛｜锁定母图 2K",
          "kind": "scenes",
          "path": "assets/scenes/CB-01-shandian-guzhantan-2k.png",
          "source": "",
          "status": "已通过 · LibTV i-sSIJmZG2tY",
          "purpose": "锁定200米黑青湿石古战坛、极浅水膜与齐平古铜石环阵眼、右后方悬浮云海青瓦宫阙与远端25米主核方碑。",
          "order": 1
        },
        {
          "id": "C-018",
          "title": "温以宁 × 绮罗｜COS 定妆板",
          "kind": "cos_looks",
          "path": "assets/characters/C-018_single_16x9_final.png",
          "source": "https://drive.google.com/file/d/1rHgfvocnxkbY1oRYOymYw-mBtl8GioVU/view",
          "status": "已通过",
          "purpose": "锁定温以宁本人面部辨识、月白浅玉青纱裙、银镶玉兰冠与白靴造型。",
          "order": 2
        },
        {
          "id": "C-069",
          "title": "欧阳嘉树 × 伊格尼｜COS 定妆板",
          "kind": "cos_looks",
          "path": "assets/characters/C-069_single_16x9_final.png",
          "source": "https://drive.google.com/file/d/1Vz57YvxvN0BltGrb_JDOOcjUm7cgE3xp/view",
          "status": "已通过",
          "purpose": "锁定欧阳嘉树本人面部、红发造型及暗红火袍款式。",
          "order": 3
        }
      ],
      "pending_bindings": [],
      "post_tasks": [
        "导出视频后剪入 1-3 屏幕击杀切点，谭屹最后半句语音做 0.3s J-cut/L-cut 声桥衔接。"
      ],
      "asset_links": [
        "CB-01",
        "C-018",
        "C-069"
      ],
      "timeline": {
        "start": 31,
        "end": 40
      },
      "sound_contract": [
        "谭屹（耳机声，脱口而出）：我靠……真硬顶着大给秒了？！"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 9s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（绕腕急切→慢镜碎裂为火星收尾）",
          "prompt": "IMAX真人奇幻实拍，16:9，零血腥零近身肉搏，无字幕无UI。\n【参考职责】{{Node CB-01}} 锁古战坛湿石水镜及远端主核方碑；{{Node C-018}} 锁绮罗，{{Node C-069}} 锁伊格尼。\n[00:00.0-00:02.0] 镜头1A：特写冷白发光银弦精准缠绕锁死伊格尼高举蓄力的手腕，手中火焰环剧烈震颤崩乱。\n[00:02.0-00:04.0] 镜头1B（硬切）：反拍绮罗中近景，神色沉静无波，右腕冷利一旋、十指银弦狠狠收紧。\n[00:04.0-00:09.0] 镜头2（硬切）：中景微慢镜爆发——伊格尼大招瞬间逆冲溃散，整个人干净利落地碎成漫天细小炽烈橘红火星与蒸腾白雾（无尸体无血液），炽热余烬飘落黑青水镜滋滋熄灭，背景远端25米巨石主核方碑暗红微光随之灭去。画内两人此刻不再张口。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确对齐绞弦闷爆、清越崩弦与谭屹脱口欢呼",
          "prompt": "为9秒动作高潮片段配制物理音效与队内耳机人声，替换原声，不叠加双重人声。\n[00:00.0-00:03.8] 无对白。金属绞弦高速勒紧的摩擦声「嗡喀」，接旋腕收紧时一声干脆利落的绷弦锐响。\n[00:03.8-00:05.8] 无对白。清越沉厚的崩弦主音「铮——」叠加火焰逆冲的沉闷空气爆裂声与万千火星轻散水面的「滋滋」声。\n[00:06.0-00:08.8] 谭屹（耳机通信滤音，年轻男声难掩震惊脱口而出，语速快带微哑笑意）：“我靠……真硬顶着大给秒了？！”末尾预留清脆游戏击杀反馈余韵以切回现实。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9 IMAX实拍。绑CB-01、C-018、C-069。0-4s银弦缠死伊格尼手腕→切绮罗旋腕收紧；4-9s慢镜伊格尼碎成漫天火星与白雾熄灭于水面，无血腥近身。"
        }
      },
      "prompt": "IMAX真人实拍，16:9。绑 CB-01 + C-018 + C-069。银弦缠腕→绮罗旋腕收紧→伊格尼碎作火星散落水镜、方碑红光熄灭。"
    },
    {
      "segment": "EP01-06",
      "scene": "1-3",
      "seconds": 4,
      "title": "屏幕击杀署名与公屏误认",
      "kind": "post",
      "status": "纯后期合成段（0视频生成费）｜底图 SC-C3C2557A5:05 已通过",
      "platform": "AE / 剪映（后期透明图层合成）",
      "model": "无需视频生成模型（已通过 05 屏幕近景静帧加微震动+HUD）",
      "aspect": "16:9",
      "shot_ids": [
        "S10"
      ],
      "shots": "S10（4s）极近景屏拍（复用已通过的训练室 05 第三席屏幕近景）：显示器右上角冷冷跳出「ZG.Crown 击杀 PLG.Rift」；左下全体公屏弹出对面文字：「舟哥今天吃什么了？」",
      "handoff": "禁止用视频模型硬写中文字，直接使用已通过的 ZG-training-room-05.png，在后期合成游戏结算前底图与可编辑高对比 UI 字层，加 1% 镜头自然微抖与清脆击杀音效。",
      "reference_uploads": [
        {
          "id": "SC-C3C2557A5:05",
          "title": "训练室 05 第三席屏幕近景",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-05.png",
          "source": "https://drive.google.com/file/d/1ormn5k46q27bUgn_oZFvBol7AB-heNiV/view",
          "status": "已通过",
          "purpose": "锁定第三席光年 LIGHTYEAR 显示器边框比例与黑屏净面供后期贴 HUD。",
          "order": 1
        }
      ],
      "pending_bindings": [
        {
          "id": "U01-02",
          "title": "训练室第三席 HUD 贴片（击杀与公屏）",
          "reason": "AE / PSD 制作透明图层叠加，避免文字乱码"
        }
      ],
      "post_tasks": [
        "右上角贴出：ZG.Crown 击杀 PLG.Rift；左下公屏逐帧弹出：舟哥今天吃什么了？"
      ],
      "asset_links": [
        "SC-C3C2557A5:05",
        "U01-02"
      ],
      "timeline": {
        "start": 40,
        "end": 44
      },
      "sound_contract": [
        "清脆《新天穹》击杀提示音「叮咚」，自然切回现实键盘轻响。"
      ],
      "model_prompts": {
        "seedaudio": {
          "model": "SeedAudio 1.5 / 剪映音效库",
          "platform": "剪映 / 即梦音频",
          "time_control": "4s 击杀音切现实机械键盘轻响",
          "prompt": "为4秒训练室屏幕特写配音，纯音效无对白。\n[00:00.0-00:04.0] 无对白。0.2秒处一声清脆科技感的《新天穹》击杀提示音，随后自然铺开室内另外几台电脑清脆的机械键盘敲击与鼠标微声，衔接现实训练室空间感。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        }
      },
      "prompt": "【纯后期合成，不消耗视频生成积分】以已通过的 assets/scenes/ZG-training-room-05.png 为底板，后期按屏幕四角透视合成右上角击杀条「ZG.Crown 击杀 PLG.Rift」与左下全体频道对话「舟哥今天吃什么了？」。"
    },
    {
      "segment": "EP01-07",
      "scene": "1-3",
      "seconds": 5,
      "title": "贺之扬一瞥｜陆川不抬头评价",
      "kind": "video",
      "status": "参考全部已有｜按顺序推进",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 5s）",
      "aspect": "16:9",
      "shot_ids": [
        "S11"
      ],
      "shots": "S11（5s）五席侧全景切陆川中近景：1席守垒位贺之扬回头冷淡扫了坐第三席的温以宁一眼又转回屏幕；2席破阵位陆川没抬头，手指敲着桌面顺口说：「比舟哥自己打得还干净。」",
      "handoff": "严格按五席西向东位置：1贺之扬、2陆川、3温以宁（用自己键鼠 P01-07/08）、4谭屹、5周牧。",
      "reference_uploads": [
        {
          "id": "SC-C3C2557A5:04",
          "title": "训练室 04 窗侧五席",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-04.png",
          "source": "https://drive.google.com/file/d/1DYUQBdxBZLRkVRBFpG9aUmX47R8wrGAw/view",
          "status": "已通过",
          "purpose": "锁定西窗侧光方向及五席沿长桌排列间距。",
          "order": 1
        },
        {
          "id": "RB-P-052",
          "title": "贺之扬（Blaze）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-052_ZG_casual_final.png",
          "source": "https://drive.google.com/file/d/1RVuV2jE2TVPn1GGOFPouB2-pKZF56ZqX/view",
          "status": "已通过",
          "purpose": "锁定第1席守垒位贺之扬外貌与日常私服。",
          "order": 2
        },
        {
          "id": "RB-P-051",
          "title": "陆川（Ash）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-051_ZG_casual_final.png",
          "source": "https://drive.google.com/file/d/18FOfP-Yc39l23tfNk2W_qZGlrBC6AFIn/view",
          "status": "已通过",
          "purpose": "锁定第2席破阵位陆川外貌与日常私服。",
          "order": 3
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 4
        },
        {
          "id": "RB-P-055",
          "title": "谭屹（Yi7）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-055_EP01_casual_final.png",
          "source": "https://drive.google.com/file/d/15pOKVwn994GQ-Y24VBxyo1oDQ8OxtiwQ/view",
          "status": "已通过",
          "purpose": "锁定第4席远射位谭屹外貌与日常私服。",
          "order": 5
        },
        {
          "id": "RB-P-054",
          "title": "周牧（MuZ）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-054_EP01_casual_final.png",
          "source": "https://drive.google.com/file/d/1nkLldo17WVk_49DBlxcAgraEqF--9tKm/view",
          "status": "已通过",
          "purpose": "锁定第5席司辅位周牧外貌与日常私服。",
          "order": 6
        }
      ],
      "pending_bindings": [],
      "post_tasks": [
        "核实北墙队徽在视角边缘的透视一致性。"
      ],
      "asset_links": [
        "SC-C3C2557A5:04",
        "SC-C3C2557A5:01",
        "RB-P-052",
        "RB-P-051",
        "RB-P-009",
        "RB-P-055",
        "RB-P-054"
      ],
      "timeline": {
        "start": 44,
        "end": 49
      },
      "sound_contract": [
        "陆川（平静自然）：比舟哥自己打得还干净。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 5s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（五席侧全景一瞥→切陆川中近景开口）",
          "prompt": "当代职业电竞训练室实拍，16:9，无字幕无配乐。\n【参考职责】{{Node SC-C3C2557A5:04}} 锁定窗侧五席纵深与日光方向；图2-6按西向东锁定1席贺之扬、2席陆川、3席温以宁（戴黑旧耳机）、4席谭屹、5席周牧。\n[00:00.0-00:02.3] 镜头1：35mm从窗侧斜拍五席侧面全景。1席贺之扬侧过头朝3席温以宁扫了一眼，神情平淡随即转回自己屏幕；温以宁平静注视屏幕未作声。\n[00:02.3-00:05.0] 镜头2（硬切）：50mm切至2席陆川中近景，他视线始终没离开自己的显示器，右手食指轻敲桌面两下，自然开口说出：“比舟哥自己打得还干净。”（仅陆川说话，其余人安静）。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确对齐陆川说话口型与手指敲桌音",
          "prompt": "为5秒训练室群像视频配音，替换原声，不叠加双重人声。\n[00:00.0-00:02.3] 无对白。轻微椅子转动布料摩擦声与远处键盘微响。\n[00:02.3-00:05.0] 陆川（20岁左右年轻男声，轻松略带慵懒佩服，近场清晰现场人声）：“比舟哥自己打得还干净。” 句首搭配两声极轻的手指敲击木质桌面「叩、叩」物理声。无背景音乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9训练室实拍。图1窗侧五席，图2-6锁定五名角色。0-2.3s 1席贺之扬回头看3席温以宁一眼转回；2.3-5s切2席陆川不抬头敲桌说“比舟哥自己打得还干净。”"
        }
      },
      "prompt": "16:9训练室实拍，1-3 S11：贺之扬侧眸一瞥转回，切陆川不抬头轻敲桌面评价「比舟哥自己打得还干净。」"
    },
    {
      "segment": "EP01-08",
      "scene": "1-3",
      "seconds": 4,
      "title": "13:11 · 胜利结算定格",
      "kind": "post",
      "status": "纯后期合成段（0视频生成费）｜抢13盘制比分对齐",
      "platform": "AE / 剪映",
      "model": "无需视频生成模型（已通过 05 屏幕近景 + 后期 UI）",
      "aspect": "16:9",
      "shot_ids": [
        "S12A"
      ],
      "shots": "S12A（4s）屏幕结算特写：第三席显示器中央冷冽跳出「13:11 · 胜利」横幅（契合《新天穹》抢 13 盘制），其余几席陆续松开鼠标靠向椅背的虚化背景动势。",
      "handoff": "原旧版仅写“胜利”，现改为《新天穹》精确比分「13:11 · 胜利」，全交后期精排合成以免乱码。",
      "reference_uploads": [
        {
          "id": "SC-C3C2557A5:05",
          "title": "训练室 05 第三席屏幕近景",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-05.png",
          "source": "https://drive.google.com/file/d/1ormn5k46q27bUgn_oZFvBol7AB-heNiV/view",
          "status": "已通过",
          "purpose": "锁定第三席光年 LIGHTYEAR 显示器边框比例与黑屏净面供后期贴 HUD。",
          "order": 1
        }
      ],
      "pending_bindings": [
        {
          "id": "U01-02-WIN",
          "title": "13:11 · 胜利结算 UI 贴片",
          "reason": "后期叠加屏幕中央浅金极简文字与微光横幅"
        }
      ],
      "post_tasks": [
        "屏幕正中弹出：13:11 · 胜利，停留两拍后切入 S12B 设置菜单。"
      ],
      "asset_links": [
        "SC-C3C2557A5:05",
        "U01-02"
      ],
      "timeline": {
        "start": 49,
        "end": 53
      },
      "sound_contract": [
        "游戏胜局结算重音 + 四周男生松开鼠标靠椅背轻响。"
      ],
      "model_prompts": {
        "seedaudio": {
          "model": "SeedAudio 1.5 / 音效库",
          "platform": "剪映 / 即梦音频",
          "time_control": "4s 胜利结算音",
          "prompt": "为4秒结算屏幕特写配音，纯音效无对白。\n[00:00.0-00:04.0] 无对白。一声低沉厚重但不刺耳的游戏对局胜利结算提示音，随即响起训练室座椅靠背轻响与队员松懈轻叹的微弱环境声。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        }
      },
      "prompt": "【纯后期合成，0生成费】复用 05 第三席屏幕近景，屏幕中央精确合成《新天穹》抢13盘制终局结算「13:11 · 胜利」。"
    },
    {
      "segment": "EP01-09",
      "scene": "1-3",
      "seconds": 7,
      "title": "一键载入 Crown 键位预设｜退号收个人外设",
      "kind": "video",
      "status": "已拆宽节奏防赶拍｜参考齐全",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 7s）",
      "aspect": "16:9",
      "shot_ids": [
        "S12B"
      ],
      "shots": "S12B（7s）屏幕设置近景→桌面手部中景连贯动作：温以宁平静点开设置（后期叠「载入键位预设：Crown（默认）」高亮点击与退出账号界面）→ 双手拔线收好个人比赛键盘（P01-07）与鼠标（P01-08）装进黑色外设包（P01-06），唯独把那副用旧的哑光黑降噪耳机摘下留在桌面（对齐 EP02 2-1 取走旧耳机）。",
      "handoff": "键位恢复使用职业队日常“两击预设菜单”合理简化，不瞎按几十秒；桌面必须明显留下用旧的哑光黑耳机，个人键鼠必须被装入包内带走。",
      "reference_uploads": [
        {
          "id": "SC-C3C2557A5:07",
          "title": "训练室 07 第三席外设近景",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-07.png",
          "source": "",
          "status": "已通过",
          "purpose": "锁定第三席木纹桌沿与桌面外设摆放空间。",
          "order": 1
        },
        {
          "id": "SC-C3C2557A5:05",
          "title": "训练室 05 第三席屏幕近景",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-05.png",
          "source": "https://drive.google.com/file/d/1ormn5k46q27bUgn_oZFvBol7AB-heNiV/view",
          "status": "已通过",
          "purpose": "锁定第三席光年 LIGHTYEAR 显示器边框比例与黑屏净面供后期贴 HUD。",
          "order": 2
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 3
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 4
        },
        {
          "id": "P01-07",
          "title": "温以宁｜个人比赛键盘",
          "kind": "props",
          "path": "assets/props/P01-07_EP01.png",
          "source": "https://drive.google.com/file/d/1JE_7B3dPZYMAopuPdTI14c5EQ7LpDhZt/view",
          "status": "已通过",
          "purpose": "锁定职业选手个人比赛机械键盘外观。",
          "order": 5
        },
        {
          "id": "P01-08",
          "title": "温以宁｜个人比赛鼠标",
          "kind": "props",
          "path": "assets/props/P01-08_EP01.png",
          "source": "https://drive.google.com/file/d/1jnAgKZ6zMAgrA1DO5gUA6NyLJmWDYMjI/view",
          "status": "已通过",
          "purpose": "锁定职业选手个人轻量化比赛鼠标外观。",
          "order": 6
        }
      ],
      "pending_bindings": [
        {
          "id": "U01-PRESET",
          "title": "载入键位预设：Crown（默认）菜单贴片",
          "reason": "前2.5秒显示器画面由后期清晰合成该按钮点击反馈与退出账号确认"
        }
      ],
      "post_tasks": [
        "前2.5秒屏幕贴入点击「载入键位预设：Crown（默认）」与「退出 ZG.Crown」UI。"
      ],
      "asset_links": [
        "SC-C3C2557A5:07",
        "SC-C3C2557A5:05",
        "RB-P-009",
        "P01-06",
        "P01-07",
        "P01-08"
      ],
      "timeline": {
        "start": 53,
        "end": 60
      },
      "sound_contract": [
        "鼠标两次清脆点击 + 拔线声 + 外设包拉链「刷」地拉合声。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 7s）",
          "platform": "LibTV（magi-2）",
          "time_control": "无数字时间轴连续俯斜桌面中近景（避免切镜跳道具）",
          "prompt": "当代职业电竞训练室桌面实拍，16:9，无字幕无配乐。\n【参考职责】{{Node SC-C3C2557A5:07}} 与 {{Node SC-C3C2557A5:05}} 锁定第三席木纹桌面、显示器底边及外设空间；{{Node RB-P-009}} 锁定温以宁袖口微起毛白底黑边袖摆与手部体型；{{Node P01-06}}、{{Node P01-07}}、{{Node P01-08}} 严格锁定她个人外设包、比赛键盘与比赛鼠标。\n连续动作（7秒，略俯45°中近景，上缘带到屏幕下沿，下缘覆盖桌面操作区）：首帧温以宁右手搭在比赛鼠标上平静点击两次（屏幕画面保持可后期合成），随后她干脆拔掉自己机械键盘和鼠标的连接线，依次将 {{Node P01-07}} 键盘与 {{Node P01-08}} 鼠标规整装入桌旁的 {{Node P01-06}} 黑色外设包并拉上拉链；动作最后她摘下头上的用旧哑光黑降噪耳机，轻稳地平放在桌面显示器底座旁，双手收回外设包背带准备起身。全程不说话。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：纯动作Foley对齐7秒",
          "prompt": "为7秒训练室收拾外设桌面近景配制写实物理Foley音效，纯音效无对白无配乐，替换原声。\n[00:00.0-00:02.3] 无对白。两次干脆清晰的电竞鼠标左键微动「咔哒、咔哒」声。\n[00:02.3-00:07.0] 无对白。依次拔掉USB数据线轻响、键盘鼠标放入尼龙外设包的厚实摩擦音、拉链利落「刷——」拉合声，最后哑光黑塑料耳机轻放在木纹桌面发出一声极克制的闷响。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9桌面中近景。温以宁鼠标点击两次后拔线将个人P01-07键盘、P01-08鼠标装入P01-06外设包拉上拉链，并把用旧哑光黑耳机留在桌面。嘴唇闭合无对白。"
        }
      },
      "prompt": "16:9第三席桌面连续中近景（7s）：点击预设与退号 → 拔线装入个人键鼠 P01-07/08 至外设包 P01-06 → 留用旧黑耳机在桌面（接 EP02 2-1）。"
    },
    {
      "segment": "EP01-10",
      "scene": "1-3",
      "seconds": 8,
      "title": "秦岳椅后记板｜温以宁开口找他",
      "kind": "video",
      "status": "参考全部已有｜按顺序推进",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 8s）",
      "aspect": "16:9",
      "shot_ids": [
        "S13"
      ],
      "shots": "S13（8s）过肩双人镜→正反打：温以宁拎起装好外设的黑色背包起身，主教练秦岳站在她椅后低头写字板（P01-02）记一笔、连眼皮都没抬，淡声交代：「打完把号退了，键位给行舟调回去。」温以宁迎上他目光平静回：「调好了。岳哥，我有事找你。」",
      "handoff": "桌面需留有刚才放下的旧耳机，温以宁肩背 P01-06 背包，直接切进 1-4 教练办公室。",
      "reference_uploads": [
        {
          "id": "SC-C3C2557A5:06",
          "title": "训练室 06 第三席反打",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-06.png",
          "source": "",
          "status": "已通过",
          "purpose": "锁定从第三席屏幕后朝南反打温以宁正面戴/摘耳机及身后通道。",
          "order": 1
        },
        {
          "id": "SC-C3C2557A5:01",
          "title": "训练室 01 空间主视角",
          "kind": "scenes",
          "path": "assets/scenes/ZG-training-room-01.png",
          "source": "https://drive.google.com/file/d/1wgQvoCj2D7olWHHTEV2B_ZRxMyLCJQJp/view",
          "status": "已通过",
          "purpose": "锁定五席长桌东西向排布、北墙ZG队徽区与椅后通道。",
          "order": 2
        },
        {
          "id": "RB-X-3866297EF",
          "title": "秦岳｜ZG 基地工作定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-X-3866297EF_EP01_final.png",
          "source": "https://drive.google.com/file/d/1-RCv6gvmfFCpVO7ZOOtJw9eZDac_muTO/view",
          "status": "已通过",
          "purpose": "锁定主教练秦岳外貌与日常深色教练着装。",
          "order": 3
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 4
        },
        {
          "id": "P01-02",
          "title": "写字板",
          "kind": "props",
          "path": "assets/props/P01-02_EP01.png",
          "source": "https://drive.google.com/file/d/1NVZuRAGYBV9Aju43yxJe6ujNt06675A0/view",
          "status": "已通过",
          "purpose": "锁定秦岳记录训练赛数据的手持写字板。",
          "order": 5
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 6
        }
      ],
      "pending_bindings": [],
      "post_tasks": [
        "无新增UI；保证两人视线高度真实。"
      ],
      "asset_links": [
        "SC-C3C2557A5:06",
        "SC-C3C2557A5:01",
        "RB-X-3866297EF",
        "RB-P-009",
        "P01-02",
        "P01-06"
      ],
      "timeline": {
        "start": 60,
        "end": 68
      },
      "sound_contract": [
        "秦岳：打完把号退了，键位给行舟调回去。",
        "温以宁：调好了。岳哥，我有事找你。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 8s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（起身过肩→秦岳低头写板开口→温以宁迎视接话）",
          "prompt": "当代中国职业电竞训练室实拍，16:9，无字幕无配乐。\n【参考职责】{{Node SC-C3C2557A5:06}} 与 {{Node SC-C3C2557A5:01}} 锁定第三席椅背通道与光照；{{Node RB-X-3866297EF}} 锁定秦岳相貌与深色工作服，{{Node RB-P-009}} 锁定温以宁，{{Node P01-02}} 锁定写字板，{{Node P01-06}} 锁定她背上的外设包。\n[00:00.0-00:04.2] 镜头1：50mm过肩双人镜，秦岳立于第三席偏东通道，低头看着手中 {{Node P01-02}} 写字板用笔轻记，全程未抬头看站起身的温以宁，公事公办开口：“打完把号退了，键位给行舟调回去。”\n[00:04.2-00:08.0] 镜头2（反打近景）：相机在通道同一轴线侧面向温以宁，她背着黑色外设包站直，视线冷静平稳迎向秦岳，“调好了。岳哥，我有事找你。”（一人说完另一人再接，不抢话）。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确双人顺序对白 + 笔尖写字板声",
          "prompt": "为8秒训练室双人对话片段配中文普通话对白与写字板音效，替换原声，不叠加双重人声。\n[00:00.0-00:04.2] 签字笔在写字板纸面「沙沙」写字的细微摩擦声；[00:00.8-00:04.0] 秦岳（30多岁男教练低沉冷静声线，语速平稳略显疏离）：“打完把号退了，键位给行舟调回去。”\n[00:04.2-00:08.0] 背包带轻擦衣物声；[00:04.5-00:07.8] 温以宁（冷淡坚定，克制而礼貌）：“调好了。岳哥，我有事找你。” 语气平静但分寸硬朗。无音乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9训练室实拍。温以宁起身背上外设包，秦岳立于椅后低头记写字板说“打完把号退了，键位给行舟调回去。”反打温以宁平静回应“调好了。岳哥，我有事找你。”"
        }
      },
      "prompt": "16:9训练室过肩切反打（8s）：秦岳低头记板交代退号调键位 → 温以宁背好外设包站直迎视「调好了。岳哥，我有事找你。」"
    },
    {
      "segment": "EP01-11",
      "scene": "1-4",
      "seconds": 17,
      "title": "教练办公室摊牌｜赞助商签的是他的脸",
      "kind": "video",
      "status": "待补空景｜需先出 SC-AE8FB112D 教练办公室空景母图",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 17s · 支持最长30s）",
      "aspect": "16:9",
      "shot_ids": [
        "S14",
        "S15",
        "S16"
      ],
      "shots": "S14（6s）3/4 中全景关系镜：墙上挂 ZG 队徽与全男一队合照，秦岳坐桌后翻合同，温以宁肩背外设包站得笔直：「岳哥，下赛季一队大名单，能不能给我一个位置。」\nS15（7s）秦岳近景：「啪」地合上合同抬头直视她，公事公办摊牌：「ZG 的中枢位只有一个席位。赞助商签的是他的脸。他上得了场，就轮不到你。」\nS16（4s）温以宁 85mm 特写：表情丝毫未乱，干脆平静接话：「那放我挂牌吧。」",
      "handoff": "生成前需先补全 SC-AE8FB112D（教练办公室空景，���墙上队徽/合照位置），避免办公室内装修漂移；注意全部台词用「中枢位」。",
      "reference_uploads": [
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 1
        },
        {
          "id": "RB-X-3866297EF",
          "title": "秦岳｜ZG 基地工作定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-X-3866297EF_EP01_final.png",
          "source": "https://drive.google.com/file/d/1-RCv6gvmfFCpVO7ZOOtJw9eZDac_muTO/view",
          "status": "已通过",
          "purpose": "锁定主教练秦岳外貌与日常深色教练着装。",
          "order": 2
        },
        {
          "id": "P01-03",
          "title": "ZG｜选手签约合同",
          "kind": "props",
          "path": "assets/props/P01-03_EP01.png",
          "source": "https://drive.google.com/file/d/1c_Uo3obzh1GapVVFTz0DXSmAMo4F7djE/view",
          "status": "已通过",
          "purpose": "锁定合同纸张板式与质感，违约金数字清楚可读区域交后期核实。",
          "order": 3
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 4
        },
        {
          "id": "P-009",
          "title": "温以宁｜身份母版",
          "kind": "characters",
          "path": "assets/characters/P-009_single_16x9_Drive.png",
          "source": "https://drive.google.com/file/d/1FxtQkSFmPTv0P32X3InQ7KtA2Xp6KXhI/view",
          "status": "已通过",
          "purpose": "跨集身份正脸基准（特写加强五官辨识）。",
          "order": 5
        }
      ],
      "pending_bindings": [
        {
          "id": "SC-AE8FB112D",
          "title": "ZG基地·教练办公室空景（待补）",
          "reason": "当前工作台暂无教练办公室已验收空景，进入 1-4 生成前需先补图"
        }
      ],
      "post_tasks": [
        "如空景墙上队徽/合照用净框生成，后期将 ZG-official-logo 与合照图按透视贴入。"
      ],
      "asset_links": [
        "SC-AE8FB112D",
        "RB-P-009",
        "RB-X-3866297EF",
        "P01-03",
        "P01-06",
        "P-009"
      ],
      "timeline": {
        "start": 68,
        "end": 85
      },
      "sound_contract": [
        "温以宁：岳哥，下赛季一队大名单，能不能给我一个位置。",
        "秦岳：ZG 的中枢位只有一个席位。赞助商签的是他的脸。他上得了场，就轮不到你。",
        "温以宁：那放我挂牌吧。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 17s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码三镜正反打（暂缺 SC-AE8FB112D 需补齐后绑定）",
          "prompt": "当代中国职业电竞俱乐部教练办公室日间实拍，16:9，无字幕无配乐。\n【参考职责】场景空景锁定后作为图1（含深灰墙面队徽框与全男一队合照框）；{{Node RB-P-009}} 与 {{Node P-009}} 锁定温以宁，{{Node RB-X-3866297EF}} 锁定秦岳，{{Node P01-03}} 锁定桌上纸质合同，{{Node P01-06}} 锁定她肩背黑色外设包。\n[00:00.0-00:06.0] 镜头1：3/4中全景，秦岳坐于宽大办公桌后低头翻合同，温以宁肩背外设包站于桌前腰背笔直，开口说道：“岳哥，下赛季一队大名单，能不能给我一个位置。”\n[00:06.0-00:13.0] 镜头2（硬切）：50mm秦岳近景，他手一顿「啪」地合上合同抬头直视她，冷静摊牌：“ZG 的中枢位只有一个席位。赞助商签的是他的脸。他上得了场，就轮不到你。”\n[00:13.0-00:17.0] 镜头3（硬切）：85mm温以宁特写，眼神一丝波澜也无，干脆利落回应：“那放我挂牌吧。”"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确三轮对白顺序 + 啪合合同音效",
          "prompt": "为17秒办公室摊牌对话片段配中文普通话对白与合合同音效，替换原声，不叠加双重人声。\n[00:00.5-00:05.5] 温以宁（站姿对谈，声音清冷克制、直截了当）：“岳哥，下赛季一队大名单，能不能给我一个位置。”\n[00:06.0-00:06.6] 无对白。厚纸质合同「啪」地一声合拢在木桌上的干脆重音。\n[00:06.8-00:12.7] 秦岳（成年男教练，不带私人情绪的商业冷酷腔调）：“ZG 的中枢位只有一个席位。赞助商签的是他的脸。他上得了场，就轮不到你。”\n[00:13.5-00:16.5] 温以宁（丝毫未乱，干脆冷静接话）：“那放我挂牌吧。” 全程保有办公室内室微弱冷空调底声，无配乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9 教练办公室三镜正反打。温以宁请求一队位置→秦岳合合同说ZG的中枢位只有一个席位、赞助商签的是他的脸→温以宁特写回“那放我挂牌吧。”"
        }
      },
      "prompt": "16:9教练办公室日内摊牌三镜（17s，待补 SC-AE8FB112D）：要一队位置→秦岳合合同「中枢位只有一个席位/赞助商签的是他的脸」→温以宁「那放我挂牌吧。」"
    },
    {
      "segment": "EP01-12",
      "scene": "1-4",
      "seconds": 9,
      "title": "违约金封锁线｜明天继续顶上",
      "kind": "video",
      "status": "待补空景｜沿用 SC-AE8FB112D",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 9s）",
      "aspect": "16:9",
      "shot_ids": [
        "S17"
      ],
      "shots": "S17（9s）合同翻页滑推极近景 → 秦岳近景：秦岳将合同翻到末页「唰」推到桌沿、食指重压违约金数字：「先看看你的青训约。顶级联赛还没有哪支队会花这笔钱，签一个女选手打主力。回去休息，明天下午约了 ORC，行舟拍定妆照，你继续顶上。」",
      "handoff": "合同纸张质感绑定 P01-03；具体违约金模糊小字不靠视频模型强行拼写（只突出被食指压住栏位的压迫姿态，如需清晰金额可后期微调贴片）。",
      "reference_uploads": [
        {
          "id": "RB-X-3866297EF",
          "title": "秦岳｜ZG 基地工作定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-X-3866297EF_EP01_final.png",
          "source": "https://drive.google.com/file/d/1-RCv6gvmfFCpVO7ZOOtJw9eZDac_muTO/view",
          "status": "已通过",
          "purpose": "锁定主教练秦岳外貌与日常深色教练着装。",
          "order": 1
        },
        {
          "id": "P01-03",
          "title": "ZG｜选手签约合同",
          "kind": "props",
          "path": "assets/props/P01-03_EP01.png",
          "source": "https://drive.google.com/file/d/1c_Uo3obzh1GapVVFTz0DXSmAMo4F7djE/view",
          "status": "已通过",
          "purpose": "锁定合同纸张板式与质感，违约金数字清楚可读区域交后期核实。",
          "order": 2
        }
      ],
      "pending_bindings": [
        {
          "id": "SC-AE8FB112D",
          "title": "ZG基地·教练办公室空景（待补）",
          "reason": "须与 EP01-11 使用同一办公室桌面木纹与光向"
        }
      ],
      "post_tasks": [
        "核对末页签字/金额版面是否需清晰贴片。"
      ],
      "asset_links": [
        "SC-AE8FB112D",
        "RB-X-3866297EF",
        "P01-03"
      ],
      "timeline": {
        "start": 85,
        "end": 94
      },
      "sound_contract": [
        "秦岳：先看看你的青训约。顶级联赛还没有哪支队会花这笔钱，签一个女选手打主力。回去休息，明天下午约了 ORC，行舟拍定妆照，你继续顶上。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 9s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（翻页推合同极近景→抬升至秦岳近景说完）",
          "prompt": "当代职业电竞教练办公室日间实拍，16:9，无字幕无配乐。\n【参考职责】绑定办公室同一空间与木纹桌面，{{Node RB-X-3866297EF}} 锁定秦岳，{{Node P01-03}} 锁定纸质合同。\n[00:00.0-00:03.2] 镜头1：桌面极近景，秦岳手指迅速将合同翻到末页「唰」地滑推到桌沿朝向来访者，食指重重压在违约金金额栏上。\n[00:03.2-00:09.0] 镜头2（硬切/顺势上摇）：50mm秦岳中近景，微抬下颌公事公办说道：“先看看你的青训约。顶级联赛还没有哪支队会花这笔钱，签一个女选手打主力。回去休息，明天下午约了 ORC，行舟拍定妆照，你继续顶上。”（语速稳健连续）。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "精准9秒台词容量对齐 + 推合同纸摩擦声",
          "prompt": "为9秒教练办公室压制戏配音，替换原声，不叠加双重人声。\n[00:00.0-00:01.6] 无对白。纸张快速翻页「唰啦」及合同贴着哑光木桌推至桌沿的摩擦音与手指笃定按纸声。\n[00:01.0-00:08.8] 秦岳（成年男教练，语气冷硬务实、不容置疑，语速偏紧但吐字清楚）：“先看看你的青训约。顶级联赛还没有哪支队会花这笔钱，签一个女选手打主力。回去休息，明天下午约了 ORC，行舟拍定妆照，你继续顶上。” 无配乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9办公室实拍。秦岳翻到合同末页推到桌沿食指按住金额栏，切近景说出青训违约金及明天下午约ORC行舟拍定妆照继续顶上的整段台词。"
        }
      },
      "prompt": "16:9办公室（9s，待补 SC-AE8FB112D）：翻合同压违约金极近景→秦岳近景「顶级联赛不会签女主力／明天 ORC 你继续顶上」。"
    },
    {
      "segment": "EP01-13",
      "scene": "1-4",
      "seconds": 18,
      "title": "市价加班费反击｜摔门而出",
      "kind": "video",
      "status": "待补空景｜完整保留导演版反击高光",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 18s）",
      "aspect": "16:9",
      "shot_ids": [
        "S18",
        "S19"
      ],
      "shots": "S18（10s）俯拍合同→85mm温以宁特写：她垂眼扫了一眼数字，缓缓抬头直视秦岳，嘴角极轻地扯了一下、眼神带锋：「行啊。不过按市价，代打顶级联赛一队训练赛，一小时可不止青训这点工资——岳哥，记得让财务把加班费结了。」\nS19（8s）秦岳微僵特写 → 温以宁背影推门：秦岳脸色一僵、手指停在合同上；她不等他接话，直接转身推门而出，「砰」一声重重关上。",
      "handoff": "此段是 EP01 前半场核心反击钩子：用商业规则（市价代打费/加班费）硬刚商业规则，不煽动极端对立。温以宁肩背 P01-06 外设包转身出门。",
      "reference_uploads": [
        {
          "id": "P-009",
          "title": "温以宁｜身份母版",
          "kind": "characters",
          "path": "assets/characters/P-009_single_16x9_Drive.png",
          "source": "https://drive.google.com/file/d/1FxtQkSFmPTv0P32X3InQ7KtA2Xp6KXhI/view",
          "status": "已通过",
          "purpose": "跨集身份正脸基准（特写加强五官辨识）。",
          "order": 1
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 2
        },
        {
          "id": "RB-X-3866297EF",
          "title": "秦岳｜ZG 基地工作定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-X-3866297EF_EP01_final.png",
          "source": "https://drive.google.com/file/d/1-RCv6gvmfFCpVO7ZOOtJw9eZDac_muTO/view",
          "status": "已通过",
          "purpose": "锁定主教练秦岳外貌与日常深色教练着装。",
          "order": 3
        },
        {
          "id": "P01-03",
          "title": "ZG｜选手签约合同",
          "kind": "props",
          "path": "assets/props/P01-03_EP01.png",
          "source": "https://drive.google.com/file/d/1c_Uo3obzh1GapVVFTz0DXSmAMo4F7djE/view",
          "status": "已通过",
          "purpose": "锁定合同纸张板式与质感，违约金数字清楚可读区域交后期核实。",
          "order": 4
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 5
        }
      ],
      "pending_bindings": [
        {
          "id": "SC-AE8FB112D",
          "title": "ZG基地·教练办公室空景与木门（待补）",
          "reason": "须包含桌前视线与出办公室木门结构"
        }
      ],
      "post_tasks": [
        "配合门扉重响干脆卡点切进 1-5 楼梯间冷寂环境。"
      ],
      "asset_links": [
        "SC-AE8FB112D",
        "P-009",
        "RB-P-009",
        "RB-X-3866297EF",
        "P01-03",
        "P01-06"
      ],
      "timeline": {
        "start": 94,
        "end": 112
      },
      "sound_contract": [
        "温以宁：行啊。不过按市价，代打顶级联赛一队训练赛，一小时可不止青训这点工资——岳哥，记得让财务把加班费结了。",
        "硬切：木门「砰」一声重重关上。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 18s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确时码（俯扫合同+带锋反击特写→秦岳微僵→转身摔门）",
          "prompt": "当代职业电竞教练办公室日间实拍，16:9，无字幕无配乐。\n【参考职责】绑定办公室统一光影与门框，{{Node P-009}} 与 {{Node RB-P-009}} 锁定温以宁正脸微表情与套装，{{Node RB-X-3866297EF}} 锁定秦岳，{{Node P01-03}} 锁合同，{{Node P01-06}} 锁背包。\n[00:00.0-00:10.0] 镜头1：俯拍桌沿合同数字半秒后迅速上摇聚焦至85mm温以宁特写。她��眼冷淡扫了一眼合同，缓缓抬头直视秦岳，嘴角极轻向上扯了一丝带锋的弧度，从容锐利说出：“行啊。不过按市价，代打顶级联赛一队训练赛，一小时可不止青训这点工资——岳哥，记得让财务把加班费结了。”\n[00:10.0-00:13.5] 镜头2（硬切）：50mm秦岳近景，他脸色明显一僵、按在合同上的食指骤然停住。\n[00:13.5-00:18.0] 镜头3（硬切）：跟拍温以宁背影，不等秦岳接话直接利落转身，背着外设包推开办公室木门跨出，随即干脆将门「砰」地合上。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确18秒反击语速与摔门重音",
          "prompt": "为18秒商业规则反击高光片段配音，替换原声，不叠加双重人声。\n[00:00.0-00:01.0] 无对白。极短暂的窒息寂静。\n[00:01.0-00:09.8] 温以宁（冷讽而不失礼貌、字字清晰带锋芒）：“行啊。不过按市价，代打顶级联赛一队训练赛，一小时可不止青训这点工资——岳哥，记得让财务把加班费结了。”\n[00:10.0-00:14.0] 无对白。秦岳微抽半口冷气但被憋住的沉默停顿，随后利落转身鞋子摩擦地面与包带轻响。\n[00:14.0-00:18.0] 无对白。门把手下压转动，随即「砰！」一声沉实厚重的办公室门合拢巨响收束全段。无背景音乐。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9 教练办公室实拍。0-10s温以宁垂眼看合同后抬头冷锋说出按市价结加班费反击；10-13.5s秦岳脸色一僵手指停住；13.5-18s温以宁背对镜头转身开门重重关门。"
        }
      },
      "prompt": "16:9办公室反击（18s，待补 SC-AE8FB112D）：市价加班费反击特写→秦岳微僵→温以宁转身摔门而出。"
    },
    {
      "segment": "EP01-14",
      "scene": "1-5",
      "seconds": 19,
      "title": "日内楼梯间｜三通渐短电话碰壁",
      "kind": "video",
      "status": "待补空景｜须为日内时段以自然衔接凌晨两点",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 19s）",
      "aspect": "16:9",
      "shot_ids": [
        "S20",
        "S21",
        "S22"
      ],
      "shots": "S20（7s）高角度俯拍日内灰暗冰冷楼梯间：温以宁独坐中段水泥台阶举手机贴耳。吴昊电话音：「我们基地住的全是男生，宿舍管理不方便。」\nS21（6s）近景：温以宁垂眼按断（后期可局部叠手机计时 00:08→00:05）。孟繁星电话音：「首发给不了。替补兼直播，签不签？」\nS22（6s）侧脸近景（计时 00:03）：刘建军电话音：「转会费加违约金多少？……那算了。」第三声刺耳忙音「嘟——」落下，OST 骤停留白 1 秒！",
      "handoff": "严禁拍成夜景！必须是日内灰暗楼道光线（下午下训后），才符合接下来通知里约“今晚两点”；通话计时数字 00:08/00:05/00:03 由后期贴片；OST（极简冷钢琴+清冷女声副歌）独立在音频轨合成。",
      "reference_uploads": [
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 1
        },
        {
          "id": "P-009",
          "title": "温以宁｜身份母版",
          "kind": "characters",
          "path": "assets/characters/P-009_single_16x9_Drive.png",
          "source": "https://drive.google.com/file/d/1FxtQkSFmPTv0P32X3InQ7KtA2Xp6KXhI/view",
          "status": "已通过",
          "purpose": "跨集身份正脸基准（特写加强五官辨识）。",
          "order": 2
        },
        {
          "id": "P01-04",
          "title": "iPhone｜外观",
          "kind": "props",
          "path": "assets/props/P01-04_EP01.png",
          "source": "https://drive.google.com/file/d/1oTZ4y7ChnJt6JPzbQZW8wU1C-MLq5Tfc/view",
          "status": "已通过",
          "purpose": "锁定温以宁手持深色智能手机外观，屏内UI交后期贴片。",
          "order": 3
        },
        {
          "id": "P01-06",
          "title": "温以宁｜ZG 个人外设包",
          "kind": "props",
          "path": "assets/props/P01-06_Drive.png",
          "source": "https://drive.google.com/file/d/1PH02j3inQ2mAXIzwXWVSsrgOC9UPN9vR/view",
          "status": "已通过",
          "purpose": "锁定温以宁随身黑色比赛外设背包外观。",
          "order": 4
        }
      ],
      "pending_bindings": [
        {
          "id": "SC-3B4F77618",
          "title": "ZG青训宿舍·楼梯间空景（日内·待补）",
          "reason": "须补全南低北高单段水泥梯段、东侧金属扶手、日内灰冷光"
        },
        {
          "id": "UI-CALL-TIMER",
          "title": "00:08 / 00:05 / 00:03 通话计时贴片",
          "reason": "后期叠至手机屏内，保证读数精确递减"
        }
      ],
      "post_tasks": [
        "后期贴入手机通话计时（00:08→00:05→00:03）；19秒前铺入极简冷钢琴 OST，在第三声忙音「嘟——」落定后骤停制造 1 秒真空留白。"
      ],
      "asset_links": [
        "SC-3B4F77618",
        "RB-P-009",
        "P-009",
        "P01-04",
        "P01-06"
      ],
      "timeline": {
        "start": 112,
        "end": 131
      },
      "sound_contract": [
        "吴昊（电话音）：我们基地住的全是男生，宿舍管理不方便。",
        "孟繁星（电话音）：首发给不了。替补兼直播，签不签？",
        "刘建军（电话音）：转会费加违约金多少？……那算了。",
        "三声忙音「嘟——」落下，OST骤停。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 19s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确三镜递进时码（日内灰冷光、手机通话贴耳至渐短挂断）",
          "prompt": "当代宿舍楼灰暗水泥楼梯间日间实拍，16:9，无字幕无BGM。\n【参考职责】锁定同一日内灰白冷光楼梯间台阶与东侧扶手，{{Node RB-P-009}} 与 {{Node P-009}} 锁定温以宁，{{Node P01-04}} 锁定深色智能手机，{{Node P01-06}} 黑色外设包放在台阶脚边。\n[00:00.0-00:07.0] 镜头1：高角度俯拍大远景，冰冷灰暗的日间楼梯间里，温以宁独坐在中段水泥台阶上微弓着背举手机贴耳倾听，眼神平静而疏离，未张口说话。\n[00:07.0-00:13.0] 镜头2（硬切）：50mm垂眼近景，她听完手机那端后没有任何废话，大拇指直接干脆按下挂断键又立即回拨重抬起贴耳。\n[00:13.0-00:19.0] 镜头3（硬切）：85mm侧脸近景，手机贴耳刚听两秒即传来忙音，她闭嘴极平静地缓缓垂下握着手机的手臂。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 + 剪映插 OST · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：精确三通电话音通道滤音 + 挂断忙音后留白1秒",
          "prompt": "为19秒日间楼梯间通话碰壁片段配制手机听筒话外音与楼梯间短回响，替换原声，不叠加双重人声（极简钢琴OST由后期独立音轨叠加以便精确骤停）。\n[00:00.0-00:07.0] 压抑空旷的楼道短微弱空气回响；[00:00.8-00:05.6] 吴昊（电话听筒窄频滤音，客套敷衍的中年经理男声）：“我们基地住的全是男生，宿舍管理不方便。” [00:05.8-00:06.6] 清脆「滴」按断音。\n[00:07.0-00:13.0] [00:08.2-00:12.0] 孟繁星（电话听筒滤音，精明直接的中年女经理/领队声）：“首发给不了。替补兼直播，签不签？” [00:12.2-00:12.9] 按断音。\n[00:13.0-00:19.0] [00:13.8-00:17.2] 刘建军（电话听筒滤音，一听数额立刻降温挂断的男声）：“转会费加违约金多少？……那算了。” [00:17.2-00:18.2] 刺耳尖锐的挂断忙音「嘟——嘟——」，随即在18.2秒骤然收干成1秒真空绝对寂静。温以宁全程不出声。只说引号内标明的台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9 日内宿舍灰暗楼梯间实拍。0-7s高俯拍温以宁坐台阶举P01-04手机贴耳听；7-13s近景垂眼按断；13-19s侧脸近景听完第三通后缓缓放下手机。人物全程闭合嘴唇。"
        }
      },
      "prompt": "16:9日内楼梯间三通电话碰壁（19s，待补 SC-3B4F77618）：高俯孤寂远景→垂眼挂断→侧脸近景+忙音骤停。"
    },
    {
      "segment": "EP01-15",
      "scene": "1-5",
      "seconds": 25,
      "title": "黑屏映眼｜掌上天穹「长明#0613」与按下同意",
      "kind": "video",
      "status": "待补空景｜PC端游逻辑已锁为「掌上天穹」伴侣 APP",
      "platform": "LibTV（magi-2）",
      "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 25s）",
      "aspect": "16:9",
      "shot_ids": [
        "S23",
        "S24",
        "S25",
        "S26"
      ],
      "shots": "S23（6s）极近景：手机熄灭的纯黑玻璃屏清晰映出温以宁沉静锋利的眼睛（2秒寂静）。\nS24（7s）手机屏幕骤亮！后期合成官方端游伴侣 APP 锁屏推送：【掌上天穹】好友申请｜EMB丨沈清 请求添加「长明#0613」为好友｜附言：今晚两点，你们基地对面的便利店，我请你吃夜宵。侧方浮现极简名片「沈清｜ID: Lark｜EMB战队老板兼主教练」。\nS25（6s）温以宁冷光映脸特写，OS：「女队？……只要肯付违约金，谁的台子我都敢上。」\nS26（6s）指尖特写稳稳按下屏幕「同意」位置，按钮微亮反光后干脆切黑收官。",
      "handoff": "全剧 EP01 收官定海神针：手机不得表现“电脑端游直接跑在手机上”，必须是官方伴侣 APP「掌上天穹」弹窗（U01-03 后期精确贴文字与界面）。",
      "reference_uploads": [
        {
          "id": "P01-04",
          "title": "iPhone｜外观",
          "kind": "props",
          "path": "assets/props/P01-04_EP01.png",
          "source": "https://drive.google.com/file/d/1oTZ4y7ChnJt6JPzbQZW8wU1C-MLq5Tfc/view",
          "status": "已通过",
          "purpose": "锁定温以宁手持深色智能手机外观，屏内UI交后期贴片。",
          "order": 1
        },
        {
          "id": "P-009",
          "title": "温以宁｜身份母版",
          "kind": "characters",
          "path": "assets/characters/P-009_single_16x9_Drive.png",
          "source": "https://drive.google.com/file/d/1FxtQkSFmPTv0P32X3InQ7KtA2Xp6KXhI/view",
          "status": "已通过",
          "purpose": "跨集身份正脸基准（特写加强五官辨识）。",
          "order": 2
        },
        {
          "id": "RB-P-009",
          "title": "温以宁（Vigil）｜ZG 基地私服定妆板",
          "kind": "base_reality_looks",
          "path": "assets/characters/RB-P-009_ZG_Drive.png",
          "source": "https://drive.google.com/file/d/1iIOlua-ZhLCl3HgZLnVJ0DqkxQ-DYLqO/view",
          "status": "已通过",
          "purpose": "锁定温以宁真实面容、发型与白底黑边微起毛运动套装。",
          "order": 3
        }
      ],
      "pending_bindings": [
        {
          "id": "SC-3B4F77618",
          "title": "ZG青训宿舍·楼梯间空景（待补）",
          "reason": "与 EP01-14 共用日内灰暗楼梯背景"
        },
        {
          "id": "U01-03",
          "title": "【掌上天穹】好友申请与名片后期贴片",
          "reason": "AE / PSD 合成清晰通知弹窗（长明#0613 + 今晚两点便利店夜宵）及沈清名片"
        }
      ],
      "post_tasks": [
        "在 S24 手机亮屏区域精准贴入：【掌上天穹】好友申请｜EMB丨沈清 请求添加「长明#0613」为好友 / 今晚两点，你们基地对面的便利店，我请你吃夜宵。",
        "02:27（S24 第 1 秒）侧方浮现极简名片：沈清｜ID: Lark｜EMB战队老板兼主教练。",
        "S26 指尖触屏一刻叠加按钮微亮反馈，干脆切黑收住全集。"
      ],
      "asset_links": [
        "SC-3B4F77618",
        "P01-04",
        "P-009",
        "RB-P-009",
        "U01-03"
      ],
      "timeline": {
        "start": 131,
        "end": 156
      },
      "sound_contract": [
        "清脆端游伴侣「叮——」提示音。",
        "温以宁（OS，冷淡带锋）：女队？……只要肯付违约金，谁的台子我都敢上。",
        "指尖轻脆触屏音 + 低音余韵收束。"
      ],
      "model_prompts": {
        "magi": {
          "model": "MAGI-2（magi-2 · 16:9 / 1080p / count=1 / 25s）",
          "platform": "LibTV（magi-2）",
          "time_control": "按需补救（原生音质不行再替换）：精确四镜时码（黑屏映眼→纯白亮屏反光留空贴UI→冷光映脸→指尖按下）",
          "prompt": "当代宿舍楼灰暗水泥楼梯间日间写实近景，16:9，禁止视频模型生成任何可读屏幕文字、水印或配乐。\n【参考职责】{{Node P01-04}} 锁定手持黑色智能手机外框与亮黑玻璃面，{{Node P-009}} 与 {{Node RB-P-009}} 锁定温以宁脸部眼瞳及白底黑边运动服，背景延续楼梯间灰冷光。\n[00:00.0-00:06.0] 镜头1：极近景斜拍，她掌中倾斜拿稳的纯黑熄屏智能手机玻璃表面，隐约清晰倒映着她沉静锋利的眼瞳。\n[00:06.0-00:13.0] 镜头2（硬切）：竖向手机斜角近景特写，屏幕突然由黑转微弱柔亮白蓝通知底光（屏内保持深色极简纯底空框供后期贴片文字，不出任何乱码汉字），手指停在屏幕下方未动。\n[00:13.0-00:19.0] 镜头3（硬切）：85mm温以宁冷光映脸特写，微冷的手机屏幕光打亮她的下颌与眼底，她眼神毫无迟疑与动摇，极轻冷然定住（嘴唇保持闭合，此处为内心独白）。\n[00:19.0-00:25.0] 镜头4（硬切）：手机屏与右手食指/拇指指尖极近景，指尖平稳利落按向屏幕中下部弹窗右侧「同意」位置，触碰后画面短停随即切黑。"
        },
        "seedaudio": {
          "model": "SeedAudio 1.5（仅 MAGI-2 原生音频不行时按需启用 · candidate）",
          "platform": "即梦 AI 画布",
          "time_control": "按需补救（原生音质不行再替换）：2秒绝对寂静→清脆伴侣提示音→OS收官→按键收住",
          "prompt": "为25秒EP01大结局楼梯间收尾片段配置提示音、内心独白与按键声，替换原声，不叠加双重人声。\n[00:00.0-00:06.0] 无对白。绝对冰冷寂静的楼梯间空气静场。\n[00:06.0-00:13.0] 无对白。6.2秒处一声极清脆干练的手机端游伴侣推送提示音「叮咚——」，在安静楼道里格外清楚。\n[00:13.5-00:18.8] 温以宁（OS，极贴近内心独白，冷淡中带出破釜沉舟的锐利锋芒）：“女队？……只要肯付违约金，谁的台子我都敢上。”\n[00:19.0-00:25.0] 无对白。22秒指尖轻触玻璃屏发出一声克制清脆的按键反馈「嗒」，随即接一记极克制深沉的低音余韵收住全集。只说引号内标明���台词，不朗读角色名、时间戳或声音说明。"
        },
        "seedance": {
          "model": "Seedance 2.5（兜底）",
          "platform": "LibTV（seedance-2-5）",
          "time_control": "备用",
          "prompt": "16:9 楼梯间日间近景。0-6s熄屏手机玻璃映出温以宁眼睛；6-13s手机骤亮纯深色底框留供后期合成推送；13-19s冷屏光映亮她冷淡带锋的脸（闭口不说话）；19-25s指尖按向屏幕位置收黑。"
        }
      },
      "prompt": "16:9楼梯间全集收官四镜（25s）：黑屏映眼→「掌上天穹」推送长明#0613（UI后期合成）→OS「谁的台子我都敢上」→按下同意切黑。"
    }
  ]
};
