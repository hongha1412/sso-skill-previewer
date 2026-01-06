/**
 * SSO Game Data - VI
 * Auto-generated from data-entry.html
 * Generated: 2026-01-06T20:04:45.486Z
 */

window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA['vi'] = {
  "regions": [
    {
      "id": "jung-won",
      "name": "Trung Nguyên (중원)",
      "icon": "🏯",
      "description": "Vùng đất trung tâm, nơi các võ phái chính quy tập trung",
      "color": "#3b82f6",
      "gradient": "linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)",
      "classes": [
        {
          "id": "musa",
          "name": "Võ Sĩ",
          "nameKr": "무사",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_warrior.jpg",
          "type": "",
          "description": "Sử dụng kiếm và đao làm vũ khí chính, Tập trung vào cận chiến, Là chiến binh điển hình trong các trận chiến.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job02_on.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "musa-1",
                "name": "Thường Dân",
                "nameKr": "초보자",
                "icon": "⚔️",
                "levelReq": 1,
                "branch": "main",
                "description": "Trung đạo (4 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "musa-2",
                "name": "Võ Sĩ",
                "nameKr": "숙련자",
                "icon": "⚔️",
                "levelReq": 10,
                "branch": "main",
                "description": "Trung đạo (22 skills)",
                "skills": [
                  {
                    "id": "검신격상",
                    "name": "검신격상",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon50.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "검신격상"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "검 무기를 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "도신격상",
                    "name": "도신격상",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon60.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "도신격상"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "도 무기를 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "학룡멸참",
                    "name": "학룡멸참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon70.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s70_1.jpg",
                    "description": [
                      {
                        "이름": "학룡멸참"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적들에게 관통공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "금력호타",
                    "name": "금력호타",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon80.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s80_1.jpg",
                    "description": [
                      {
                        "이름": "금력호타"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "도의 무게를 이용해 강하게 내려친다."
                      }
                    ]
                  },
                  {
                    "id": "쾌타혈신",
                    "name": "쾌타혈신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon90.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s90_1.jpg",
                    "description": [
                      {
                        "이름": "쾌타혈신"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적에게 두번의 연속 공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "귀검혈도",
                    "name": "귀검혈도",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon100.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s100_1.jpg",
                    "description": [
                      {
                        "이름": "귀검혈도"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 혈을 공격해 움직임을 봉쇄한다."
                      }
                    ]
                  },
                  {
                    "id": "필경체환",
                    "name": "필경체환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon110.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s110_1.jpg",
                    "description": [
                      {
                        "이름": "필경체환"
                      },
                      {
                        "공력": "23"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "방어력을 하락시키며 공격력을 일정시간동안 상승시킨다."
                      }
                    ]
                  },
                  {
                    "id": "요경환력",
                    "name": "요경환력",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon120.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s120_1.jpg",
                    "description": [
                      {
                        "이름": "요경환력"
                      },
                      {
                        "공력": "28"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 체력을 사용해 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "호신강기",
                    "name": "호신강기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon130.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s130_1.jpg",
                    "description": [
                      {
                        "이름": "호신강기"
                      },
                      {
                        "공력": "33"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 방어력을 최대한으로 끌어올린다. (도사의 구호격방과 중복불가)"
                      }
                    ]
                  },
                  {
                    "id": "강완벽탐",
                    "name": "강완벽탐",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon140.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s140_1.jpg",
                    "description": [
                      {
                        "이름": "강완벽탐"
                      },
                      {
                        "공력": "38"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "가드(막기)했을 경우 타격 흡수율이 낮아지며 확률적으로 상대를 밀쳐낸다."
                      }
                    ]
                  },
                  {
                    "id": "매화환검",
                    "name": "매화환검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10111i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10111.jpg",
                    "description": [
                      {
                        "이름": "매화환검"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "환검의 기를 날려 흩날리는 매화 꽃잎과 함께 공격하여 치명적인 상처를 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "파천멸",
                    "name": "파천멸",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10112i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10112.jpg",
                    "description": [
                      {
                        "이름": "파천멸"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 도의 검기를 크게 내려쳐 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]호신강기",
                    "name": "[太]호신강기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13111.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13111.gif",
                    "description": [
                      {
                        "이름": "[太]호신강기"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 방어력을 최대한으로 끌어올린다.(도사의 구호격방과 중복불가)"
                      }
                    ]
                  },
                  {
                    "id": "[太]파천멸",
                    "name": "[太]파천멸",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13110.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13110.gif",
                    "description": [
                      {
                        "이름": "[太]파천멸"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 도의 검기를 강하게 내려쳐 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]매화환검",
                    "name": "[太]매화환검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13109.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13109.gif",
                    "description": [
                      {
                        "이름": "[太]매화환검"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "환검의 기를 매우 빠르게 날려 흩날리는 매화 꽃잎과 함께 공격하여 치명적인 상처를 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]도천파",
                    "name": "[太]도천파",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13108.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13108.gif",
                    "description": [
                      {
                        "이름": "[太]도천파"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "허공을 밟고 뛰어 하늘에서 날카로운 검기로 내려긋는다. 일정 확률로 상대의 속도를 감소 시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]귀검혈도",
                    "name": "[太]귀검혈도",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13107.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13107.gif",
                    "description": [
                      {
                        "이름": "[太]귀검혈도"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "넓은 범위로 상대의 혈을 공격해 움직임을 봉쇄한다. 일정확률로 점혈 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]쾌타혈신",
                    "name": "[太]쾌타혈신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13106.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13106.gif",
                    "description": [
                      {
                        "이름": "[太]쾌타혈신"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력하게 내려친 후 빠르게 베어나가는 쾌속 공격. 일정 시간동안은 피해를 입지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]금력호타",
                    "name": "[太]금력호타",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13103.gif",
                    "description": [
                      {
                        "이름": "[太]금력호타"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "힘을 극한으로 끌어올려 도를 재빠르게 2회 내려친다"
                      }
                    ]
                  },
                  {
                    "id": "[太]학룡멸참",
                    "name": "[太]학룡멸참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13102.gif",
                    "description": [
                      {
                        "이름": "[太]학룡멸참"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적에게 빠르게 2회 연속으로 찌른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]흉요화기",
                    "name": "[太]흉요화기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13101.gif",
                    "description": [
                      {
                        "이름": "[太]흉요화기"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "무기에 자신의 혼력을 주입하여 확률적으로 치명타 피해를 입힌다.(PvP 적용 불가)"
                      }
                    ]
                  },
                  {
                    "id": "[太]필경체환",
                    "name": "[太]필경체환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13104.gif",
                    "description": [
                      {
                        "이름": "[太]필경체환"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원의 방어력을 하락시키며 공격력을 일정시간동안 상승시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-1",
                "order": 0
              },
              {
                "id": "musa-3",
                "name": "Võ Sĩ",
                "nameKr": "전문가",
                "icon": "⚔️",
                "levelReq": 40,
                "branch": "branch-a",
                "description": "Chính phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s350.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-2",
                "order": 0
              },
              {
                "id": "musa-4",
                "name": "Võ Sĩ",
                "nameKr": "달인",
                "icon": "⚔️",
                "levelReq": 40,
                "branch": "branch-b",
                "description": "Tà phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s360_1.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-2",
                "order": 0
              },
              {
                "id": "musa-5",
                "name": "Hiệp Khách",
                "nameKr": "고수",
                "icon": "⚔️",
                "levelReq": 60,
                "branch": "light",
                "description": "Chính phái (13 skills)",
                "skills": [
                  {
                    "id": "쌍호고신",
                    "name": "쌍호고신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-1_31110i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-1_31110.jpg",
                    "description": [
                      {
                        "이름": "쌍호고신"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공간을 가르는 날카로운 검기를 연차적으로 그어낸다."
                      }
                    ]
                  },
                  {
                    "id": "대차력도",
                    "name": "대차력도",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-1_31111i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-1_31111.jpg",
                    "description": [
                      {
                        "이름": "대차력도"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 도를 회전하여 연속으로 2회 휘둘러쳐 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon380.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "참마격타",
                    "name": "참마격타",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon510.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/chamma.jpg",
                    "description": [
                      {
                        "이름": "참마격타"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "정화된 기를 터트려 모든 것들을 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "반월기참",
                    "name": "반월기참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon520.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/banwul.jpg",
                    "description": [
                      {
                        "이름": "반월기참"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 검기가 날카로운 반월의 형태를 띄며 공기를 가른다."
                      }
                    ]
                  },
                  {
                    "id": "귀타환마",
                    "name": "귀타환마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon530.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gulta.jpg",
                    "description": [
                      {
                        "이름": "귀타환마"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 투지와 저항의 힘을 끌어내어 모든 타격을 분노의 근원으로 축적한다."
                      }
                    ]
                  },
                  {
                    "id": "흑귀멸환",
                    "name": "흑귀멸환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon540.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hukgul.jpg",
                    "description": [
                      {
                        "이름": "흑귀멸환"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "폭발적인 귀멸의 투기를 검 끝에 모아 전방으로 뿜어낸다."
                      }
                    ]
                  },
                  {
                    "id": "옥천맹파",
                    "name": "옥천맹파",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon550.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yukchun.jpg",
                    "description": [
                      {
                        "이름": "옥천맹파"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "현란한 칼날의 춤으로 주위의 모든 것들을 쓸어낸다."
                      }
                    ]
                  },
                  {
                    "id": "사자후",
                    "name": "사자후",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon810.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/saja.jpg",
                    "description": [
                      {
                        "이름": "사자후"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "단전에 응축시킨 기를 함성과 함께 터트려 강력한 충격과 혼란을 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "반야불신",
                    "name": "반야불신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon890.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/banya.jpg",
                    "description": [
                      {
                        "이름": "반야불신"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "천불의 기운을 받아 일정 시간 동안 모든 공격에 대해 피해를 입지 않는다. (공력당 시전 실패 확률이 있다.)"
                      }
                    ]
                  },
                  {
                    "id": "용승회류",
                    "name": "용승회류",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon950.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yongsung.jpg",
                    "description": [
                      {
                        "이름": "용승회류"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "체내의 진기를 뿜어내 용의 형상으로 주위를 제압한다. 과도한 기의 운용으로 체력과 귀력이 같이 소진된다."
                      }
                    ]
                  },
                  {
                    "id": "십자혈강",
                    "name": "십자혈강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon960.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sibja.jpg",
                    "description": [
                      {
                        "이름": "십자혈강"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "모든 악함을 정화하는 거대한 칼날바람으로 닿는 모든 것들을 베어버린다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-3",
                "order": 0
              },
              {
                "id": "musa-6",
                "name": "Hắc Khách",
                "nameKr": "절정고수",
                "icon": "⚔️",
                "levelReq": 60,
                "branch": "dark",
                "description": "Tà phái (13 skills)",
                "skills": [
                  {
                    "id": "쌍아흉개",
                    "name": "쌍아흉개",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-2_32110i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-2_32110.jpg",
                    "description": [
                      {
                        "이름": "쌍아흉개"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공간을 가르는 날카로운 검기를 연차적으로 그어낸다."
                      }
                    ]
                  },
                  {
                    "id": "악교혈참",
                    "name": "악교혈참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-2_32111i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-2_32111.jpg",
                    "description": [
                      {
                        "이름": "악교혈참"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 도를 회전하여 연속으로 2회 휘둘러쳐 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon380.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "뇌혼마혈",
                    "name": "뇌혼마혈",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon660.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noihon.jpg",
                    "description": [
                      {
                        "이름": "뇌혼마혈"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 혈에 뇌혼을 주입하여 귀력을 태워버리는 무공, 공격 성공 시 추가로 적의 귀력을 소진시킨다."
                      }
                    ]
                  },
                  {
                    "id": "귀음진격",
                    "name": "귀음진격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon670.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gulum.jpg",
                    "description": [
                      {
                        "이름": "귀음진격"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 진기를 빼앗는 무공으로 공격 성공 시 일정확률로 상대의 체력을 일정량 흡수한다."
                      }
                    ]
                  },
                  {
                    "id": "염혼진기",
                    "name": "염혼진기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon700.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yumhon.jpg",
                    "description": [
                      {
                        "이름": "염혼진기"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "허공에 검기를 고정시켜 또 하나의 검기로 깨뜨리며 타격을 주는 시간차 공격 형태의 2연타 무공."
                      }
                    ]
                  },
                  {
                    "id": "반야음귀",
                    "name": "반야음귀",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon680.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bana.jpg",
                    "description": [
                      {
                        "이름": "반야음귀"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일순간 기혈을 확장해 많은 귀력을 담는 무공, 일정시간 동안 자신의 최대귀력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "멸흔참",
                    "name": "멸흔참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon690.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/mulhon.jpg",
                    "description": [
                      {
                        "이름": "멸흔참"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 검기를 어지럽게 휘둘러 주위의 모든 것들을 흔적도 없이 베어버린다."
                      }
                    ]
                  },
                  {
                    "id": "흑음진공",
                    "name": "흑음진공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon850.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hukum.jpg",
                    "description": [
                      {
                        "이름": "흑음진공"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "단전에 응축시킨 기를 함성과 함께 터트려 강력한 충격과 혼란을 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "반탄강기",
                    "name": "반탄강기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon920.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bangtan.jpg",
                    "description": [
                      {
                        "이름": "반탄강기"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "흡수한 혼으로 몸을 감싸 일정 시간 동안 모든 공격에 대해 피해를 입지 않는다. (공력당 시전 실패 확률이 있다.)"
                      }
                    ]
                  },
                  {
                    "id": "천마제령",
                    "name": "천마제령",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1010.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/chanma.jpg",
                    "description": [
                      {
                        "이름": "천마제령"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 혈을 뿜어내 혈의 기둥으로 근접하는 모든 것들을 말살시킨다."
                      }
                    ]
                  },
                  {
                    "id": "패격금마",
                    "name": "패격금마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1020.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/peakuk.jpg",
                    "description": [
                      {
                        "이름": "패격금마"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "악을 악으로 제압하는 무공, 이계의 검은 악귀를 불러내 강력한 충격을 주며 시각을 빼앗는다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-4",
                "order": 1
              },
              {
                "id": "musa-7",
                "name": "Hiệp Khách",
                "nameKr": "초절정",
                "icon": "⚔️",
                "levelReq": 110,
                "branch": "light",
                "description": "Hoán cốt thoát thai: Chính phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-5",
                "order": 0
              },
              {
                "id": "musa-8",
                "name": "Hắc Khách",
                "nameKr": "무림고수",
                "icon": "⚔️",
                "levelReq": 110,
                "branch": "dark",
                "description": "Hoán cốt thoát thai: Tà phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-6",
                "order": 1
              },
              {
                "id": "musa-9",
                "name": "Kiếm Thánh",
                "nameKr": "무림달인",
                "icon": "⚔️",
                "levelReq": 130,
                "branch": "light",
                "description": "Hóa cảnh: Chính phái (5 skills)",
                "skills": [
                  {
                    "id": "열정충전",
                    "name": "열정충전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon51501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/51101.gif",
                    "description": [
                      {
                        "이름": "열정충전"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "천쇄지혈",
                    "name": "천쇄지혈",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_11.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_11.gif",
                    "description": [
                      {
                        "이름": "천쇄지혈"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "현란한 검무와 함께 검을 찔러 5군데의 급소를 노린다. 확률적으로 점혈 속성이 발동 된다."
                      }
                    ]
                  },
                  {
                    "id": "천공폭",
                    "name": "천공폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_11.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_11.gif",
                    "description": [
                      {
                        "이름": "천공폭"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공간을 수직으로 갈라 그 진공을 전방으로 폭파시킨다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "어검술7식",
                    "name": "어검술7식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_52.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "어검술7식"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "7개의 검을 소환하여 주변을 공격한다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-7",
                "order": 0
              },
              {
                "id": "musa-10",
                "name": "Hung Tinh",
                "nameKr": "무림천재",
                "icon": "⚔️",
                "levelReq": 130,
                "branch": "dark",
                "description": "Hóa cảnh: Tà phái (5 skills)",
                "skills": [
                  {
                    "id": "분노충만",
                    "name": "분노충만",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon52101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/52101.gif",
                    "description": [
                      {
                        "이름": "분노충만"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "지탄오격",
                    "name": "지탄오격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_21.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_21.gif",
                    "description": [
                      {
                        "이름": "지탄오격"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "어지러운 검무와 함께 생혈을 노려 검을 찌른다. 마물에게서만 확률적으로 체력을 흡수한다."
                      }
                    ]
                  },
                  {
                    "id": "귀절추",
                    "name": "귀절추",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_21.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_21.gif",
                    "description": [
                      {
                        "이름": "귀절추"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "도"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "어둠의 혼령을 끌어내어 전방으로 폭사시킨다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "폭검술7식",
                    "name": "폭검술7식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_54.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "폭검술7식"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "7개의 검을 소환하여 전방에 일렬로 내리찍으며 폭발한다."
                      }
                    ]
                  }
                ],
                "parentId": "musa-8",
                "order": 1
              }
            ]
          }
        },
        {
          "id": "jagaek",
          "name": "Thích Khách",
          "nameKr": "자객",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_assassin.jpg",
          "type": "",
          "description": "Sử dụng dao và ám khí làm vũ khí chính, Tấn công nhanh và né tránh linh hoạt, Là chiến binh mạnh mẽ trong cận chiến.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job03.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "jagaek-1",
                "name": "Thường Dân",
                "nameKr": "초보자",
                "icon": "🗡️",
                "levelReq": 1,
                "branch": "main",
                "description": "Trung đạo (4 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "jagaek-2",
                "name": "Thích Khách",
                "nameKr": "숙련자",
                "icon": "🗡️",
                "levelReq": 10,
                "branch": "main",
                "description": "Trung đạo (22 skills)",
                "skills": [
                  {
                    "id": "일지신공",
                    "name": "일지신공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon150.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "일지신공"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "암기 무기를 장착했을 경우 사정거리와 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "흑조신공",
                    "name": "흑조신공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon160.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "흑조신공"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "조 무기를 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "비중관촉",
                    "name": "비중관촉",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon170.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s170_1.jpg",
                    "description": [
                      {
                        "이름": "비중관촉"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암기무기 장착 시 전면에 있는 적들에게 관통공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "용화각진",
                    "name": "용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon180.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s180_1.jpg",
                    "description": [
                      {
                        "이름": "용화각진"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "조 무기를 장착했을 경우 적에게 상승공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "사화투발",
                    "name": "사화투발",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon190.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s190_1.jpg",
                    "description": [
                      {
                        "이름": "사화투발"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암기를 장착했을 경우 2개의 암기가 나간다."
                      }
                    ]
                  },
                  {
                    "id": "뇌진격동",
                    "name": "뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon200.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s200_1.jpg",
                    "description": [
                      {
                        "이름": "뇌진격동"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "조 무기를 장착했을 경우 빠르게 접근하여 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "흑독술",
                    "name": "흑독술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon210.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s210_1.jpg",
                    "description": [
                      {
                        "이름": "흑독술"
                      },
                      {
                        "공력": "23"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 무기에 독을 건 공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "해독술",
                    "name": "해독술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon220.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s220_1.jpg",
                    "description": [
                      {
                        "이름": "해독술"
                      },
                      {
                        "공력": "28"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "중독에 걸렸을 경우 해독할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "은둔술",
                    "name": "은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon230.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s230_1.jpg",
                    "description": [
                      {
                        "이름": "은둔술"
                      },
                      {
                        "공력": "33"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "회격피벽",
                    "name": "회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon240.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s240_1.jpg",
                    "description": [
                      {
                        "이름": "회격피벽"
                      },
                      {
                        "공력": "38"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "데미지를 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "풍운뇌격",
                    "name": "풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10211i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10211_1.jpg",
                    "description": [
                      {
                        "이름": "풍운뇌격"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "풍운투뢰",
                    "name": "풍운투뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10212i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10212_1.jpg",
                    "description": [
                      {
                        "이름": "풍운투뢰"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "넓은 칼날을 가진 암기를 연속으로 3회 날린다.(암기소모)"
                      }
                    ]
                  },
                  {
                    "id": "[太]은둔술",
                    "name": "[太]은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13211.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13211.gif",
                    "description": [
                      {
                        "이름": "[太]은둔술"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다. 추가로 은둔 동안 피해가 감소된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]풍운투뢰",
                    "name": "[太]풍운투뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13210.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13210.gif",
                    "description": [
                      {
                        "이름": "[太]풍운투뢰"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "넓은 칼날을 가진 암기를 연속으로 4회 날린다. (암기 소모)"
                      }
                    ]
                  },
                  {
                    "id": "[太]풍운뇌격",
                    "name": "[太]풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13209.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13209.gif",
                    "description": [
                      {
                        "이름": "[太]풍운뇌격"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강하게 연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "[太]흑독술",
                    "name": "[太]흑독술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13208.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13208.gif",
                    "description": [
                      {
                        "이름": "[太]흑독술"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 행하는 모든 공격에 맹독의 속성을 부여한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]사화투발",
                    "name": "[太]사화투발",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13207.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13207.gif",
                    "description": [
                      {
                        "이름": "[太]사화투발"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "두개의 암기를 연속으로 던진 후 상대의 등뒤에서 다시 두개의 암기를 당겨오며 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]뇌진격동",
                    "name": "[太]뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.gif",
                    "description": [
                      {
                        "이름": "[太]뇌진격동"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근 해 기습공격을 가하고 번개를 불러내 추가 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]회격피벽",
                    "name": "[太]회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13204.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13204.gif",
                    "description": [
                      {
                        "이름": "[太]회격피벽"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원이 일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]비중관촉",
                    "name": "[太]비중관촉",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13202.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13203.gif",
                    "description": [
                      {
                        "이름": "[太]비중관촉"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "보이지않을 정도로 매우 빠르게 전면에 있는 적들에게 관통공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]용화각진",
                    "name": "[太]용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13203.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13202.gif",
                    "description": [
                      {
                        "이름": "[太]용화각진"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용의 발톱과 같은 날카로운 공격을 2회 가한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]파해술",
                    "name": "[太]파해술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13201.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13201.gif",
                    "description": [
                      {
                        "이름": "[太]파해술"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 약점을 파해하여 확률적으로 치명타 피해를 입힌다.(PvP 적용 불가)"
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-1",
                "order": 0
              },
              {
                "id": "jagaek-3",
                "name": "Thích Khách",
                "nameKr": "전문가",
                "icon": "🗡️",
                "levelReq": 40,
                "branch": "main",
                "description": "Chính phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s350.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-2",
                "order": 0
              },
              {
                "id": "jagaek-4",
                "name": "Thích Khách",
                "nameKr": "달인",
                "icon": "🗡️",
                "levelReq": 40,
                "branch": "main",
                "description": "Tà phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s360_1.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-2",
                "order": 0
              },
              {
                "id": "jagaek-5",
                "name": "Nhẫn Giả",
                "nameKr": "고수",
                "icon": "🗡️",
                "levelReq": 60,
                "branch": "light",
                "description": "Chính phái (13 skills)",
                "skills": [
                  {
                    "id": "기류쇄",
                    "name": "기류쇄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-3_31210i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-3_31210.jpg",
                    "description": [
                      {
                        "이름": "기류쇄"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "진기를 끌어내어 몸을 감싸 모든 것을 뚫어버리는 관통공격을 가한다. 도착 시 빈틈이 있다."
                      }
                    ]
                  },
                  {
                    "id": "파천조",
                    "name": "파천조",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-3_31211i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-3_31211.jpg",
                    "description": [
                      {
                        "이름": "파천조"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축된 기를 쏘아 강력한 전기장폭풍을 불러일으킨다. 터지기 전까지는 피해를 입히지 못한다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon380.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "천진퇴격",
                    "name": "천진퇴격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon560.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/chunjin.jpg",
                    "description": [
                      {
                        "이름": "천진퇴격"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공기를 가르는 날카로운 검기를 사방으로 흩뿌린다."
                      }
                    ]
                  },
                  {
                    "id": "비격섬뢰",
                    "name": "비격섬뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon570.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bikek.jpg",
                    "description": [
                      {
                        "이름": "비격섬뢰"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 5개의 암기를 방사형으로 날려 다수의 적을 공격한다. (암기 소모)"
                      }
                    ]
                  },
                  {
                    "id": "북두합일",
                    "name": "북두합일",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon580.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bukdu.jpg",
                    "description": [
                      {
                        "이름": "북두합일"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "모든 속성의 상태이상을 해제하며 11등급 이상부터 모든 속성에 대한 보호가 일정시간 동안 유지된다."
                      }
                    ]
                  },
                  {
                    "id": "쾌조일섬",
                    "name": "쾌조일섬",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon590.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/keajo.jpg",
                    "description": [
                      {
                        "이름": "쾌조일섬"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "바람을 끌어모아 올려치면서 쏘아보내어 상대의 급소를 노린다."
                      }
                    ]
                  },
                  {
                    "id": "혈강폭",
                    "name": "혈강폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon600.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hulkang.jpg",
                    "description": [
                      {
                        "이름": "혈강폭"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "파괴적인 기를 담은 특수한 폭탄을 던져 주위를 폭발시킨다. (혈탄 소모)"
                      }
                    ]
                  },
                  {
                    "id": "진류비쇄",
                    "name": "진류비쇄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon820.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/jinryu.jpg",
                    "description": [
                      {
                        "이름": "진류비쇄"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "칼날의 투기로 몸 전체를 감싸 적에게 받은 데미지의 일정량을 적에게 되돌려준다."
                      }
                    ]
                  },
                  {
                    "id": "귀분신술",
                    "name": "귀분신술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon900.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/guibunsin.jpg",
                    "description": [
                      {
                        "이름": "귀분신술"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 같은 모습의 그림자를 만들어내는 분신술이다. (공력당 시전 실패 확률이 있으며 일부 무공은 사용 안함.)"
                      }
                    ]
                  },
                  {
                    "id": "태화천멸",
                    "name": "태화천멸",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon970.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/teahwa.jpg",
                    "description": [
                      {
                        "이름": "태화천멸"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공기를 응축시켜 공간을 갈라 살과 뼈를 찢는 강력한 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "초격일침",
                    "name": "초격일침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon980.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/chokuk.jpg",
                    "description": [
                      {
                        "이름": "초격일침"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암기에 기를 모아 무수한 칼날이 달린 거대한 암기로 변화시켜 상대를 공격한다. (암기 소모)"
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-3",
                "order": 0
              },
              {
                "id": "jagaek-6",
                "name": "Ẩn Giả",
                "nameKr": "절정고수",
                "icon": "🗡️",
                "levelReq": 60,
                "branch": "dark",
                "description": "Tà phái (13 skills)",
                "skills": [
                  {
                    "id": "암공파",
                    "name": "암공파",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-4_32211i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-4_32211.jpg",
                    "description": [
                      {
                        "이름": "암공파"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "허공을 뚫어 투기를 빨아들이는 검은 구멍을 불러일으킨다. 발동하기 전까지는 피해를 입히지 못한다."
                      }
                    ]
                  },
                  {
                    "id": "나사비",
                    "name": "나사비",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-4_32210i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-4_32210.jpg",
                    "description": [
                      {
                        "이름": "나사비"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "진기를 끌어내어 몸을 감싸 모든 것을 쓸어버리는 회전돌격을 가한다. 도착 시 빈틈이 있다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon380.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "질풍낭기",
                    "name": "질풍낭기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon710.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/jilhung.jpg",
                    "description": [
                      {
                        "이름": "질풍낭기"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "야수의 사냥에서 착안된 무공, 빠른 속도로 목표를 향해 접근하며 세번의 날카로운 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "태오천지",
                    "name": "태오천지",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon720.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/teao.jpg",
                    "description": [
                      {
                        "이름": "태오천지"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "6개의 날카로운 암기모양의 기를 순차적으로 빠르게 양방향으로 날린다."
                      }
                    ]
                  },
                  {
                    "id": "혈신마뢰",
                    "name": "혈신마뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon730.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hulsin.jpg",
                    "description": [
                      {
                        "이름": "혈신마뢰"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "몸을 보호하는 기를 바꾸어 파괴력으로 돌리는 무공, 일정시간 자신의 방어력을 하락시키며 공격력을 상승시킨다."
                      }
                    ]
                  },
                  {
                    "id": "마광기염",
                    "name": "마광기염",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon741.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/makwang.jpg",
                    "description": [
                      {
                        "이름": "마광기염"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 살기를 무기에 담아 일직선으로 뿜어내는 무공, 순식간에 다수의 적을 꿰뚫는다."
                      }
                    ]
                  },
                  {
                    "id": "태공폭",
                    "name": "태공폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon750.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/teakong.jpg",
                    "description": [
                      {
                        "이름": "태공폭"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "파괴적인 기를 담은 특수한 폭탄을 던져 주위를 폭발시킨다. (혈탄 소모)"
                      }
                    ]
                  },
                  {
                    "id": "심혼관답",
                    "name": "심혼관답",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon860.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/simhon.jpg",
                    "description": [
                      {
                        "이름": "심혼관답"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 기를 거울처럼 만들어 몸을 감싸는 무공, 적에게 받은 데미지의 일정량을 적에게 되돌려준다."
                      }
                    ]
                  },
                  {
                    "id": "비환영술",
                    "name": "비환영술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon930.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bhwan.jpg",
                    "description": [
                      {
                        "이름": "비환영술"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 모습을 담은 환영을 만들어내는 분신술. (공력당 시전 실패 확률이 있으며 일부 무공은 사용 안함.)"
                      }
                    ]
                  },
                  {
                    "id": "침조요공",
                    "name": "침조요공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1040.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/chimjo.jpg",
                    "description": [
                      {
                        "이름": "침조요공"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 암기모양의 기를 쏘아 보내 모든 것을 관통시킨다."
                      }
                    ]
                  },
                  {
                    "id": "천흔일섬",
                    "name": "천흔일섬",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1030.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/chunhun.jpg",
                    "description": [
                      {
                        "이름": "천흔일섬"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축된 살기를 터뜨려 칼날의 형상화로 상대를 제거한다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-4",
                "order": 1
              },
              {
                "id": "jagaek-7",
                "name": "Nhẫn Giả",
                "nameKr": "초절정",
                "icon": "🗡️",
                "levelReq": 110,
                "branch": "light",
                "description": "Hoán cốt thoát thai: Chính phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-5",
                "order": 0
              },
              {
                "id": "jagaek-8",
                "name": "Ẩn Giả",
                "nameKr": "무림고수",
                "icon": "🗡️",
                "levelReq": 110,
                "branch": "dark",
                "description": "Hoán cốt thoát thai: Tà phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-6",
                "order": 1
              },
              {
                "id": "jagaek-9",
                "name": "Quỷ Khách",
                "nameKr": "무림달인",
                "icon": "🗡️",
                "levelReq": 130,
                "branch": "light",
                "description": "Hóa cảnh: Chính phái (5 skills)",
                "skills": [
                  {
                    "id": "열정충전",
                    "name": "열정충전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon51501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/51201.gif",
                    "description": [
                      {
                        "이름": "열정충전"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "연혈상탄",
                    "name": "연혈상탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_12.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_12.gif",
                    "description": [
                      {
                        "이름": "연혈상탄"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "짙은 연기로 몸을 감싸며 순식간에 상대의 머리위로 이동해 강력한 폭탄을 떨군다. (혈탄 소모)"
                      }
                    ]
                  },
                  {
                    "id": "증호조",
                    "name": "증호조",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_12.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_12.gif",
                    "description": [
                      {
                        "이름": "증호조"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "범의 날카로운 발톱으로 칼날폭풍처럼 닿는 모든것을 잘라낸다. (지상에서만 사용가능)"
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "우뢰섬격",
                    "name": "우뢰섬격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_56.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "우뢰섬격"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방에 여러 개의 암기를 날린다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-7",
                "order": 0
              },
              {
                "id": "jagaek-10",
                "name": "Ám Khách",
                "nameKr": "무림천재",
                "icon": "🗡️",
                "levelReq": 130,
                "branch": "dark",
                "description": "Hóa cảnh: Tà phái (5 skills)",
                "skills": [
                  {
                    "id": "분노충만",
                    "name": "분노충만",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon52101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/52201.gif",
                    "description": [
                      {
                        "이름": "분노충만"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "암정지격",
                    "name": "암정지격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_22.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_22.gif",
                    "description": [
                      {
                        "이름": "암정지격"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "암기"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "어두운 연기와 함께 그림자 속으로 숨어 상대의 발 아래를 공격한다. (혈탄 소모)"
                      }
                    ]
                  },
                  {
                    "id": "옥아랑",
                    "name": "옥아랑",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_22.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_22.gif",
                    "description": [
                      {
                        "이름": "옥아랑"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "지옥불의 이빨로 상대를 절단내듯이 휘둘러친다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "독운일섬",
                    "name": "독운일섬",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_58.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "독운일섬"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 주변에 독을 발생시키고 암기를 난사한다."
                      }
                    ]
                  }
                ],
                "parentId": "jagaek-8",
                "order": 1
              }
            ]
          }
        },
        {
          "id": "dosa",
          "name": "Đạo Sĩ",
          "nameKr": "도사",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_taoist.jpg",
          "type": "Pháp sư",
          "description": "Sử dụng quạt và trượng làm vũ khí chính, Thi triển phép thuật, Là chiến binh thông thạo cả cận chiến lẫn xa chiến",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job04.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "dosa-1",
                "name": "Thường Dân",
                "nameKr": "초보자",
                "icon": "🔮",
                "levelReq": 1,
                "branch": "main",
                "description": "Trung đạo (4 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "dosa-2",
                "name": "Đạo Sĩ",
                "nameKr": "숙련자",
                "icon": "🔮",
                "levelReq": 10,
                "branch": "main",
                "description": "Trung đạo (22 skills)",
                "skills": [
                  {
                    "id": "음양충천",
                    "name": "음양충천",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon250.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "음양충천"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "선을 장착했을 경우 마공력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "금강활신",
                    "name": "금강활신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon260.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강활신"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "장을 들고 있을 경우 물리 공격력과 마공력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "마화촉살",
                    "name": "마화촉살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon280.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s280_1.jpg",
                    "description": [
                      {
                        "이름": "마화촉살"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면의 일정거리에 있는 적을 불화살로 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "빙백결근",
                    "name": "빙백결근",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon270.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s270_1.jpg",
                    "description": [
                      {
                        "이름": "빙백결근"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적을 얼음의 구형체로 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "결빙원초",
                    "name": "결빙원초",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon290.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s290_1.jpg",
                    "description": [
                      {
                        "이름": "결빙원초"
                      },
                      {
                        "공력": "17"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정거리에 있는 다수의 적을 얼음으로 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "광흑시안",
                    "name": "광흑시안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon300.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s300_1.jpg",
                    "description": [
                      {
                        "이름": "광흑시안"
                      },
                      {
                        "공력": "21"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 적의 시야를 가린다."
                      }
                    ]
                  },
                  {
                    "id": "풍추퇴격",
                    "name": "풍추퇴격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon310.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s310_1.jpg",
                    "description": [
                      {
                        "이름": "풍추퇴격"
                      },
                      {
                        "공력": "25"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "적에게 타격을 입혀 일정거리 밖으로 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "시공환",
                    "name": "시공환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon320.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s320_1.jpg",
                    "description": [
                      {
                        "이름": "시공환"
                      },
                      {
                        "공력": "29"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "현재 맵에서 임의의 위치로 이동한다."
                      }
                    ]
                  },
                  {
                    "id": "구호격방",
                    "name": "구호격방",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon330.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s330_1.jpg",
                    "description": [
                      {
                        "이름": "구호격방"
                      },
                      {
                        "공력": "33"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 속해 있는 무리원과 함께 방어력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "승각혈섭",
                    "name": "승각혈섭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon340.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s340_1.jpg",
                    "description": [
                      {
                        "이름": "승각혈섭"
                      },
                      {
                        "공력": "37"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 SP를 소모하여 HP를 상승시킨다."
                      }
                    ]
                  },
                  {
                    "id": "귀마신공",
                    "name": "귀마신공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10311i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10311.jpg",
                    "description": [
                      {
                        "이름": "귀마신공"
                      },
                      {
                        "공력": "41"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "귀력으로 자신을 보호하는 막을 형성한다. 시전 실패 확률이 있으며 재시전시간이 길다."
                      }
                    ]
                  },
                  {
                    "id": "폭열공",
                    "name": "폭열공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10312i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10312.jpg",
                    "description": [
                      {
                        "이름": "폭열공"
                      },
                      {
                        "공력": "44"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축시킨 대지의 기운을 3개의 순차적인 폭발로 일으켜 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]폭열공",
                    "name": "[太]폭열공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13311.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13311.gif",
                    "description": [
                      {
                        "이름": "[太]폭열공"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축시킨 강력한 대지의 기운을 3개의 순차적인 폭발로 일으켜 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]귀마신공",
                    "name": "[太]귀마신공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13310.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13310.gif",
                    "description": [
                      {
                        "이름": "[太]귀마신공"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "귀력으로 자신을 보호하며 상대를 밀어내는 막을 형성한다. 시전 실패 확률이 있으며 재시전시간이 길다."
                      }
                    ]
                  },
                  {
                    "id": "[太]시공환",
                    "name": "[太]시공환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13309.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13309.gif",
                    "description": [
                      {
                        "이름": "[太]시공환"
                      },
                      {
                        "공력": "101"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "현재 지역에서 임의의 위치로 이동하며 짧은 시간동안 받는 물리 피해를 감소시킨다.(시전하는동안 데미지 입지 않음)"
                      }
                    ]
                  },
                  {
                    "id": "[太]광흑시안",
                    "name": "[太]광흑시안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13308.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13308.gif",
                    "description": [
                      {
                        "이름": "[太]광흑시안"
                      },
                      {
                        "공력": "95"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "칠흑의 음기를 날려 강한 공격과 함께 높은 확률로 적의 시야를 가린다."
                      }
                    ]
                  },
                  {
                    "id": "[太]결빙원초",
                    "name": "[太]결빙원초",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13307.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13307.gif",
                    "description": [
                      {
                        "이름": "[太]결빙원초"
                      },
                      {
                        "공력": "89"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공기중에 극냉의 얼음결정을 만들어 다수의 적에게 내려꽂아 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]풍추퇴격",
                    "name": "[太]풍추퇴격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13306.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13306.gif",
                    "description": [
                      {
                        "이름": "[太]풍추퇴격"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "휘몰아치는 광풍을 날려 타격을 입히며 높은 확률로 상대를 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "[太]구호격방",
                    "name": "[太]구호격방",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13304.gif",
                    "description": [
                      {
                        "이름": "[太]구호격방"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 속해 있는 무리원과 함께 방어력과 상태이상 저항력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]빙백결근",
                    "name": "[太]빙백결근",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13303.gif",
                    "description": [
                      {
                        "이름": "[太]빙백결근"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "음의 기운을 얼음의 창으로 형상화하여 적을 공격한다. 일정확률로 결빙 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]마화촉살",
                    "name": "[太]마화촉살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13302.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13302.gif",
                    "description": [
                      {
                        "이름": "[太]마화촉살"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "양의 기운을 끌어올려 극온의 불의 창을 만들어 날린다. 일정 확률로 화염속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]상기혈",
                    "name": "[太]상기혈",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13301.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13301.gif",
                    "description": [
                      {
                        "이름": "[太]상기혈"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "기의 운용을 촉발시켜 확률적으로 치명타 피해를 입힌다.(PvP 적용 불가)"
                      }
                    ]
                  }
                ],
                "parentId": "dosa-1",
                "order": 0
              },
              {
                "id": "dosa-3",
                "name": "Đạo Sĩ",
                "nameKr": "전문가",
                "icon": "🔮",
                "levelReq": 40,
                "branch": "main",
                "description": "Chính phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s350.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-2",
                "order": 0
              },
              {
                "id": "dosa-4",
                "name": "Đạo Sĩ",
                "nameKr": "달인",
                "icon": "🔮",
                "levelReq": 40,
                "branch": "main",
                "description": "Tà phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s360_1.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-2",
                "order": 0
              },
              {
                "id": "dosa-5",
                "name": "Bạch Vân",
                "nameKr": "고수",
                "icon": "🔮",
                "levelReq": 60,
                "branch": "light",
                "description": "Chính phái (14 skills)",
                "skills": [
                  {
                    "id": "극파한공",
                    "name": "극파한공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-5_31312i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-5_31312.jpg",
                    "description": [
                      {
                        "이름": "극파한공"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극한의 기운을 전방으로 뿜어 닿는 모든 것들을 얼린다."
                      }
                    ]
                  },
                  {
                    "id": "연차전탄",
                    "name": "연차전탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-5_31311i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-5_31311.jpg",
                    "description": [
                      {
                        "이름": "연차전탄"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전기덩어리를 연속으로 쏘아 상대를 따라 공격하는 뇌전무공, 상대를 감전시킨다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/rnlfurtmdgkq.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "쌍붕우뢰",
                    "name": "쌍붕우뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon610.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ssangbong-1.jpg",
                    "description": [
                      {
                        "이름": "쌍붕우뢰"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "천상을 가르는 천둥의 기운으로 상대에게 강력한 번개를 떨어뜨린다."
                      }
                    ]
                  },
                  {
                    "id": "운음설빙",
                    "name": "운음설빙",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon620.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yunum-1.jpg",
                    "description": [
                      {
                        "이름": "운음설빙"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 얼음덩어리를 동시에 떨어뜨려 넓은 지역을 순식간에 냉각시킨다."
                      }
                    ]
                  },
                  {
                    "id": "이형금진",
                    "name": "이형금진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon630.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ehung-1.jpg",
                    "description": [
                      {
                        "이름": "이형금진"
                      },
                      {
                        "공력": "68"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "기혈을 막는 결계의 주술을 쏘아 보내 일정 확률로 상대방을 점혈 상태에 빠뜨린다."
                      }
                    ]
                  },
                  {
                    "id": "화풍천멸",
                    "name": "화풍천멸",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon640.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hwapung-1.jpg",
                    "description": [
                      {
                        "이름": "화풍천멸"
                      },
                      {
                        "공력": "74"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "바람의 기운을 담은 소용돌이를 일으켜 주위의 모든 것들을 충격과 함께 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "난속만근",
                    "name": "난속만근",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon650.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/nansok-1.jpg",
                    "description": [
                      {
                        "이름": "난속만근"
                      },
                      {
                        "공력": "74"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "검은 연기를 머금은 끈적한 공기를 날려 상대의 움직임을 둔화시키는 무공으로 확률적으로 이동속도가 감소된다."
                      }
                    ]
                  },
                  {
                    "id": "쾌근비공",
                    "name": "쾌근비공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon830.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/keakun-1.jpg",
                    "description": [
                      {
                        "이름": "쾌근비공"
                      },
                      {
                        "공력": "80"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "위험한 상황에서 빠져나와 안전한 곳으로 이동하는 이동술, 현재 위치에서 가장 가까운 마을이나 쉼터로 이동한다."
                      }
                    ]
                  },
                  {
                    "id": "백룡공파",
                    "name": "백룡공파",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon840.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bakyung-1.jpg",
                    "description": [
                      {
                        "이름": "백룡공파"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "충격의 힘을 담은 부적을 날려보내 강력한 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "운개등곤",
                    "name": "운개등곤",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon910.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/unkai.jpg",
                    "description": [
                      {
                        "이름": "운개등곤"
                      },
                      {
                        "공력": "92"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회복의 힘이 담긴 부적을 시전해 자신과 무리원 모두의 체력을 일정량 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "봉황팔장",
                    "name": "봉황팔장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon990.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/bonghwang.jpg",
                    "description": [
                      {
                        "이름": "봉황팔장"
                      },
                      {
                        "공력": "98"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "뇌전의 기운을 머금은 봉황의 주술을 펼쳐 닿는 모든 것들의 행동을 제압한다."
                      }
                    ]
                  },
                  {
                    "id": "빙한설진",
                    "name": "빙한설진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1000.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/binghan.jpg",
                    "description": [
                      {
                        "이름": "빙한설진"
                      },
                      {
                        "공력": "98"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극한의 얼음을 소환하여 모든 것들을 얼린 후 뚫어버리는 극냉의 무공, 확률적으로 상대를 얼려버린다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-3",
                "order": 0
              },
              {
                "id": "dosa-6",
                "name": "Hắc Ma",
                "nameKr": "절정고수",
                "icon": "🔮",
                "levelReq": 60,
                "branch": "dark",
                "description": "Tà phái (14 skills)",
                "skills": [
                  {
                    "id": "사화류전",
                    "name": "사화류전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-6_32311i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-6_32311.jpg",
                    "description": [
                      {
                        "이름": "사화류전"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화염덩어리를 연속으로 쏘아 상대를 따라 공격하는 화격무공, 상대를 불살라버린다."
                      }
                    ]
                  },
                  {
                    "id": "부소향",
                    "name": "부소향",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-6_32312i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-6_32312.jpg",
                    "description": [
                      {
                        "이름": "부소향"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "지독한 음기의 기운을 쏘아 닿는 모든 것을 부식시켜 녹인다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon380.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "광제혈석",
                    "name": "광제혈석",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon760.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/kwangje.jpg",
                    "description": [
                      {
                        "이름": "광제혈석"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "불타는 암석을 하늘에 불러내 전방의 넓은 지역에 떨어뜨린다."
                      }
                    ]
                  },
                  {
                    "id": "묵풍파진",
                    "name": "묵풍파진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon770.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/mukpung.jpg",
                    "description": [
                      {
                        "이름": "묵풍파진"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "모든것을 거부하는 부정의 검은 회오리를 날려 보내 충격과 함께 튕겨낸다."
                      }
                    ]
                  },
                  {
                    "id": "항마결계",
                    "name": "항마결계",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon780.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hangma.jpg",
                    "description": [
                      {
                        "이름": "항마결계"
                      },
                      {
                        "공력": "68"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "마를 제압하고 퇴치하는 해태의 결계로써 닿는 모든 것을 구속시키는 속박형 무공, 실패할 확률이 있다."
                      }
                    ]
                  },
                  {
                    "id": "소육도악",
                    "name": "소육도악",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon790.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/soyuk.jpg",
                    "description": [
                      {
                        "이름": "소육도악"
                      },
                      {
                        "공력": "74"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "적의 발 아래에서 검은 구름을 일으켜 암흑 속성의 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "만년독과",
                    "name": "만년독과",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon800.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/mannun.jpg",
                    "description": [
                      {
                        "이름": "만년독과"
                      },
                      {
                        "공력": "74"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "독의 기운을 형상화하여 적을 덮쳐 순식간에 살이 썩어 들어가는 맹독의 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "음광비공",
                    "name": "음광비공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon870.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yumkwang.jpg",
                    "description": [
                      {
                        "이름": "음광비공"
                      },
                      {
                        "공력": "80"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "위험한 상황에서 빠져나와 안전한 곳으로 이동하는 이동술, 현재 위치에서 가장 가까운 마을이나 쉼터로 이동한다."
                      }
                    ]
                  },
                  {
                    "id": "폭화염진",
                    "name": "폭화염진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon880.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/pokhwa.jpg",
                    "description": [
                      {
                        "이름": "폭화염진"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "대지의 기운을 읽어 폭발력으로 바꾸는 파괴적인 무공, 주변 지역을 동시에 폭발시킨다."
                      }
                    ]
                  },
                  {
                    "id": "영환비술",
                    "name": "영환비술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon940.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/younghwan.jpg",
                    "description": [
                      {
                        "이름": "영환비술"
                      },
                      {
                        "공력": "92"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회복의 힘이 담긴 부적을 시전해 자신과 무리원 모두의 체력을 일정량 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "몽령지옥",
                    "name": "몽령지옥",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1060.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/mongrung.jpg",
                    "description": [
                      {
                        "이름": "몽령지옥"
                      },
                      {
                        "공력": "98"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "주위에 사령을 불러모아 공격하는 사악한 술법, 일정 확률로 끔찍한 지옥을 경험하게 한다."
                      }
                    ]
                  },
                  {
                    "id": "음운폭뢰",
                    "name": "음운폭뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon1050.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/umwoon.jpg",
                    "description": [
                      {
                        "이름": "음운폭뢰"
                      },
                      {
                        "공력": "98"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "작은 덩어리로 응축시킨 거대한 고열의 불꽃을 쏘아 터트린다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-4",
                "order": 1
              },
              {
                "id": "dosa-7",
                "name": "Bạch Vân",
                "nameKr": "초절정",
                "icon": "🔮",
                "levelReq": 110,
                "branch": "light",
                "description": "Hoán cốt thoát thai: Chính phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-5",
                "order": 0
              },
              {
                "id": "dosa-8",
                "name": "Hắc Ma",
                "nameKr": "무림고수",
                "icon": "🔮",
                "levelReq": 110,
                "branch": "dark",
                "description": "Hoán cốt thoát thai: Tà phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-6",
                "order": 1
              },
              {
                "id": "dosa-9",
                "name": "Đạo Nhân",
                "nameKr": "무림달인",
                "icon": "🔮",
                "levelReq": 130,
                "branch": "light",
                "description": "Hóa cảnh: Chính phái (5 skills)",
                "skills": [
                  {
                    "id": "열정충전",
                    "name": "열정충전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon51501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/51301.gif",
                    "description": [
                      {
                        "이름": "열정충전"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "빙차사폭",
                    "name": "빙차사폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_13.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_13.gif",
                    "description": [
                      {
                        "이름": "빙차사폭"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 얼음구체를 소환하여 상대를 향해 날린다. 확률적으로 결빙 속성이 발동 된다."
                      }
                    ]
                  },
                  {
                    "id": "구풍격",
                    "name": "구풍격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_13.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_13.gif",
                    "description": [
                      {
                        "이름": "구풍격"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "2개의 강력한 용권을 발생시켜 전방을 휩쓴다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "도인광선",
                    "name": "도인광선",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_60.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "도인광선"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방에 광선을 발사해서 공격을 한다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-7",
                "order": 0
              },
              {
                "id": "dosa-10",
                "name": "Quái Nhân",
                "nameKr": "무림천재",
                "icon": "🔮",
                "levelReq": 130,
                "branch": "dark",
                "description": "Hóa cảnh: Tà phái (5 skills)",
                "skills": [
                  {
                    "id": "분노충만",
                    "name": "분노충만",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon52101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/52301.gif",
                    "description": [
                      {
                        "이름": "분노충만"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "흑차사폭",
                    "name": "흑차사폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_23.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_23.gif",
                    "description": [
                      {
                        "이름": "흑차사폭"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 지옥의 령을 소환하여 상대를 향해 날린다. 확률적으로 점혈 속성이 발동 된다."
                      }
                    ]
                  },
                  {
                    "id": "해운무",
                    "name": "해운무",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_23.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_23.gif",
                    "description": [
                      {
                        "이름": "해운무"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "살을 썩게 만드는 지옥의 내음을 상대 주위에 소환한다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "괴인광선",
                    "name": "괴인광선",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_62.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "괴인광선"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방에 광선을 발사해서 공격을 한다."
                      }
                    ]
                  }
                ],
                "parentId": "dosa-8",
                "order": 1
              }
            ]
          }
        },
        {
          "id": "yeoksa",
          "name": "Chiến Binh",
          "nameKr": "역사",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_strongman.jpg",
          "type": "",
          "description": "Sử dụng búa (rìu) và luân (kiếm vòng) làm vũ khí chủ yếu, Dùng thể lực vượt trội để tham gia vào các trận chiến tàn bạo, Là chiến binh mạnh mẽ trong các trận chiến bạo lực.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job05.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "yeoksa-1",
                "name": "Thường Dân",
                "nameKr": "초보자",
                "icon": "🪓",
                "levelReq": 1,
                "branch": "main",
                "description": "Trung đạo (4 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "yeoksa-2",
                "name": "Chiến Binh",
                "nameKr": "숙련자",
                "icon": "🪓",
                "levelReq": 10,
                "branch": "main",
                "description": "Trung đạo (22 skills)",
                "skills": [
                  {
                    "id": "광열지부",
                    "name": "광열지부",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_04.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "광열지부"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "부 무기 장착 시 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "역근강륜",
                    "name": "역근강륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_16.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "역근강륜"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "륜 무기 장착 시 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "태격출수",
                    "name": "태격출수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_25.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10403.jpg",
                    "description": [
                      {
                        "이름": "태격출수"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "날카로운 도끼모양의 기를 내려꽂는다."
                      }
                    ]
                  },
                  {
                    "id": "철포극침",
                    "name": "철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_23.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10404.jpg",
                    "description": [
                      {
                        "이름": "철포극침"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "날카로운 기를 횡으로 수차례 긋는다."
                      }
                    ]
                  },
                  {
                    "id": "번천호퇴",
                    "name": "번천호퇴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_09.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10405.jpg",
                    "description": [
                      {
                        "이름": "번천호퇴"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "적에게 강한 공격을 함과 동시 일정확률로 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "천류선마",
                    "name": "천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_21.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10406.jpg",
                    "description": [
                      {
                        "이름": "천류선마"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방으로 륜이 날아가 회전하며 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "벽파력",
                    "name": "벽파력",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10407.jpg",
                    "description": [
                      {
                        "이름": "벽파력"
                      },
                      {
                        "공력": "23"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강기로 몸을 감싸 공격 당할 시 데미지를 일정 비율 귀력으로 흡수한다."
                      }
                    ]
                  },
                  {
                    "id": "진공탄강",
                    "name": "진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10408.jpg",
                    "description": [
                      {
                        "이름": "진공탄강"
                      },
                      {
                        "공력": "28"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 이동할 수 없으며 강력한 방어력으로 기본공격만 가능하다. 재시전 시 유지상태 해제 가능. (이동,탑승,캐시상점,변신,낚시,채광 제한)"
                      }
                    ]
                  },
                  {
                    "id": "무월진기",
                    "name": "무월진기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_08.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10409.jpg",
                    "description": [
                      {
                        "이름": "무월진기"
                      },
                      {
                        "공력": "33"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 체력이 지속적으로 회복된다."
                      }
                    ]
                  },
                  {
                    "id": "맹룡승초",
                    "name": "맹룡승초",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_07.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10410.jpg",
                    "description": [
                      {
                        "이름": "맹룡승초"
                      },
                      {
                        "공력": "38"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 공격력이 증가하고 그 후 일정시간 동안 하락한다."
                      }
                    ]
                  },
                  {
                    "id": "분광무흔",
                    "name": "분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412.jpg",
                    "description": [
                      {
                        "이름": "분광무흔"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회전력을 극대화시킨 륜의 칼날로 전방의 적을 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "멸절폭",
                    "name": "멸절폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10411i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10411.jpg",
                    "description": [
                      {
                        "이름": "멸절폭"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "도약을 한 후 폭발적인 파괴력으로 바닥을 내려쳐 강력한 공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]맹룡승초",
                    "name": "[太]맹룡승초",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13411.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13411.gif",
                    "description": [
                      {
                        "이름": "[太]맹룡승초"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강화된 일정시간 동안 공격력이 증가하고 그 후 일정시간 동안 시전 전의 공격력을 가진다."
                      }
                    ]
                  },
                  {
                    "id": "[太]분광무흔",
                    "name": "[太]분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13410_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13410.gif",
                    "description": [
                      {
                        "이름": "[太]분광무흔"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 차륜을 형성하여 천천히 전진시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]멸절폭",
                    "name": "[太]멸절폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13409_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13409.gif",
                    "description": [
                      {
                        "이름": "[太]멸절폭"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "제자리에서 바닥을 내리쳐 강력한 폭발을 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]진공탄강",
                    "name": "[太]진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.gif",
                    "description": [
                      {
                        "이름": "[太]진공탄강"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강기로 몸을 감싸 공격 당할 시 확률적으로 늘어난 무적시간을 가진다. 단 무공이 유지되는 동안은 달릴 수 없다."
                      }
                    ]
                  },
                  {
                    "id": "[太]천류선마",
                    "name": "[太]천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.gif",
                    "description": [
                      {
                        "이름": "[太]천류선마"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 커다란 2개의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]번천호퇴",
                    "name": "[太]번천호퇴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13406.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13406.gif",
                    "description": [
                      {
                        "이름": "[太]번천호퇴"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "도끼의 옆면으로 내려찍어 충격과 함께 잠시간 기절시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]무월진기",
                    "name": "[太]무월진기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13404.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13404.gif",
                    "description": [
                      {
                        "이름": "[太]무월진기"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 자신과 무리원의 체력이 지속적으로 회복된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]철포극침",
                    "name": "[太]철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13403.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13403.gif",
                    "description": [
                      {
                        "이름": "[太]철포극침"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜을 횡으로 3회 연속으로 휘두른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]태격출수",
                    "name": "[太]태격출수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13402.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13402.gif",
                    "description": [
                      {
                        "이름": "[太]태격출수"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "도끼의 무게를 이용해 육중한 회전력으로 적에게 던진다."
                      }
                    ]
                  },
                  {
                    "id": "[太]내진파력",
                    "name": "[太]내진파력",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13401.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13401.gif",
                    "description": [
                      {
                        "이름": "[太]내진파력"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "힘의 한계를 늘려 확률적으로 치명타 피해를 입힌다.(PvP 적용 불가)"
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-1",
                "order": 0
              },
              {
                "id": "yeoksa-3",
                "name": "Chiến Binh",
                "nameKr": "전문가",
                "icon": "🪓",
                "levelReq": 40,
                "branch": "main",
                "description": "Chính phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s350.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-2",
                "order": 0
              },
              {
                "id": "yeoksa-4",
                "name": "Chiến Binh",
                "nameKr": "달인",
                "icon": "🪓",
                "levelReq": 40,
                "branch": "main",
                "description": "Tà phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s360_1.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-2",
                "order": 0
              },
              {
                "id": "yeoksa-5",
                "name": "Bá Vương",
                "nameKr": "고수",
                "icon": "🪓",
                "levelReq": 60,
                "branch": "light",
                "description": "Chính phái (13 skills)",
                "skills": [
                  {
                    "id": "토역풍각",
                    "name": "토역풍각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-7_31410i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-7_31410.jpg",
                    "description": [
                      {
                        "이름": "토역풍각"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "순식간에 상대의 앞으로 돌진해 체중과 무기의 무게를 실어 부딪힘과 동시에 강력한 파괴력을 뿜어낸다."
                      }
                    ]
                  },
                  {
                    "id": "종원회참",
                    "name": "종원회참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-7_31411i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-7_31411.jpg",
                    "description": [
                      {
                        "이름": "종원회참"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 륜형태의 기를 어지러이 날려 상대를 멀리 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/rnlfurtmdgkq.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "광신격부",
                    "name": "광신격부",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_03.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31401.jpg",
                    "description": [
                      {
                        "이름": "광신격부"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전광석화와 같은 속도로 전방으로 돌진하여 충격을 준다."
                      }
                    ]
                  },
                  {
                    "id": "비인차륜",
                    "name": "비인차륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_12.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31407.jpg",
                    "description": [
                      {
                        "이름": "비인차륜"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공간을 뛰어넘어 먼 곳에서 차륜을 불러내 역습을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "독천수",
                    "name": "독천수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_06.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31402.jpg",
                    "description": [
                      {
                        "이름": "독천수"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "외공의 역행으로 반발력을 최소화하여 피해는 크나 어떠한 충격에도 제어 당하지 않는 무공. (단 속성공격은 피해를 입는다.)"
                      }
                    ]
                  },
                  {
                    "id": "초류비",
                    "name": "초류비",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_24.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31408.jpg",
                    "description": [
                      {
                        "이름": "초류비"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "풀잎이 흩날리는 것처럼 여러 개의 차륜이 포물선을 그리며 연속으로 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "패도절개",
                    "name": "패도절개",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/lo_31404.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s31403.jpg",
                    "description": [
                      {
                        "이름": "패도절개"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거칠고 날카로운 투혼으로 공간을 갈라 거대한 4개의 검기를 떨어뜨린다."
                      }
                    ]
                  },
                  {
                    "id": "천성무회",
                    "name": "천성무회",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_22.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31404.jpg",
                    "description": [
                      {
                        "이름": "천성무회"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "혈의 흐름을 제압하는 기를 주입해 일정시간 동안 방어력을 낮춘다. 반발력으로 실패할 확률이 있다."
                      }
                    ]
                  },
                  {
                    "id": "포박술",
                    "name": "포박술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_28.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31405.jpg",
                    "description": [
                      {
                        "이름": "포박술"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "순간적으로 기를 방출해 다수의 상대를 어떠한 행동도 하지 못하게 붙잡는다. 단 실패확률이 있으며 자신도 움직이지 못한다."
                      }
                    ]
                  },
                  {
                    "id": "파공진투",
                    "name": "파공진투",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_26.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31406.jpg",
                    "description": [
                      {
                        "이름": "파공진투"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극도로 응축된 기를 전방으로 폭발시켜 강력한 충격파와 함께 모든 것들을 날려버린다."
                      }
                    ]
                  },
                  {
                    "id": "비화천개",
                    "name": "비화천개",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_13.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31409.jpg",
                    "description": [
                      {
                        "이름": "비화천개"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "만개한 꽃처럼 4개의 차륜이 맹렬히 회전하며 주위를 에워싸 흩뿌려진다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-3",
                "order": 0
              },
              {
                "id": "yeoksa-6",
                "name": "Thiên Ma",
                "nameKr": "절정고수",
                "icon": "🪓",
                "levelReq": 60,
                "branch": "dark",
                "description": "Tà phái (13 skills)",
                "skills": [
                  {
                    "id": "대절단",
                    "name": "대절단",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-8_32410i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-8_32410.jpg",
                    "description": [
                      {
                        "이름": "대절단"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "순식간에 상대의 앞으로 돌진해 체중과 무기의 무게를 실어 거대한 도끼의 기로 찍어내린다."
                      }
                    ]
                  },
                  {
                    "id": "회혈차륜",
                    "name": "회혈차륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-8_32411i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-8_32411.jpg",
                    "description": [
                      {
                        "이름": "회혈차륜"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 륜형태의 기를 갈지자로 휘몰아쳐 상대의 공격을 제압한다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/rnlfurtmdgkq.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "정서흉시",
                    "name": "정서흉시",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_19.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32407.jpg",
                    "description": [
                      {
                        "이름": "정서흉시"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "무기의 날렵함을 이용한 무공, 속도에 중점을 둔 재빠른 공격을 연속으로 가한다."
                      }
                    ]
                  },
                  {
                    "id": "단적참",
                    "name": "단적참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_05.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32401.jpg",
                    "description": [
                      {
                        "이름": "단적참"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 머리위로 빠르게 뛰어 파공음과 함께 내려찍는다."
                      }
                    ]
                  },
                  {
                    "id": "강신혈갑",
                    "name": "강신혈갑",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32402.jpg",
                    "description": [
                      {
                        "이름": "강신혈갑"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "피해는 크나 어떠한 공격에도 밀리지 않는다.(단 속성공격은 피해를 입는다.)"
                      }
                    ]
                  },
                  {
                    "id": "승단투참",
                    "name": "승단투참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_15.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32408.jpg",
                    "description": [
                      {
                        "이름": "승단투참"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "허공으로 올려친 후 륜 형태의 기를 투척해 연속 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "공척파살",
                    "name": "공척파살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32403.jpg",
                    "description": [
                      {
                        "이름": "공척파살"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공간을 찢는 듯한 강기를 뿜어내 상대의 행동을 제압한다."
                      }
                    ]
                  },
                  {
                    "id": "적호파쇄",
                    "name": "적호파쇄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_18.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32404.jpg",
                    "description": [
                      {
                        "이름": "적호파쇄"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "혈의 흐름을 제압하는 기를 주입해 일정시간 동안 물리공격력을 낮춘다. 반발력으로 실패할 확률이 있다."
                      }
                    ]
                  },
                  {
                    "id": "봉쇄술",
                    "name": "봉쇄술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_11.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32405.jpg",
                    "description": [
                      {
                        "이름": "봉쇄술"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "순간적으로 기를 방출해 다수의 상대를 어떠한 행동도 하지 못하게 붙잡는다. 단 실패확률이 있으며 자신도 움직이지 못한다."
                      }
                    ]
                  },
                  {
                    "id": "연화난무",
                    "name": "연화난무",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_17.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32409.jpg",
                    "description": [
                      {
                        "이름": "연화난무"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "무수히 흩어지는 꽃잎들 사이로 일격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "사귀석출",
                    "name": "사귀석출",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_14.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32406.jpg",
                    "description": [
                      {
                        "이름": "사귀석출"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "육중한 무기의 무게를 이용해 굉장한 속도로 휘둘러 연타공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-4",
                "order": 1
              },
              {
                "id": "yeoksa-7",
                "name": "Bá Vương",
                "nameKr": "초절정",
                "icon": "🪓",
                "levelReq": 110,
                "branch": "light",
                "description": "Hoán cốt thoát thai: Chính phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-5",
                "order": 0
              },
              {
                "id": "yeoksa-8",
                "name": "Thiên Ma",
                "nameKr": "무림고수",
                "icon": "🪓",
                "levelReq": 110,
                "branch": "dark",
                "description": "Hoán cốt thoát thai: Tà phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-6",
                "order": 1
              },
              {
                "id": "yeoksa-9",
                "name": "Chiến Tướng",
                "nameKr": "무림달인",
                "icon": "🪓",
                "levelReq": 130,
                "branch": "light",
                "description": "Hóa cảnh: Chính phái (5 skills)",
                "skills": [
                  {
                    "id": "열정충전",
                    "name": "열정충전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon51501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/51401.gif",
                    "description": [
                      {
                        "이름": "열정충전"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "차도중막",
                    "name": "차도중막",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_14.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_14.gif",
                    "description": [
                      {
                        "이름": "차도중막"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 거대한 4개의 륜으로 상대의 사방에서 압박하며 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "영침강",
                    "name": "영침강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_14.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_14.gif",
                    "description": [
                      {
                        "이름": "영침강"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "육중한 파괴력으로 격상한 후 공기를 가르듯이 휘둘러 내친다. (지상에서만 사용가능)"
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "장수돌파",
                    "name": "장수돌파",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_64.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "장수돌파"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사방으로 날린 륜이 되돌아와 거대한 도끼로 변해 전방으로 쏘아진다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-7",
                "order": 0
              },
              {
                "id": "yeoksa-10",
                "name": "Huyết Sát",
                "nameKr": "무림천재",
                "icon": "🪓",
                "levelReq": 130,
                "branch": "dark",
                "description": "Hóa cảnh: Tà phái (5 skills)",
                "skills": [
                  {
                    "id": "분노충만",
                    "name": "분노충만",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon52101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/52401.gif",
                    "description": [
                      {
                        "이름": "분노충만"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "사절비륜",
                    "name": "사절비륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_24.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_24.gif",
                    "description": [
                      {
                        "이름": "사절비륜"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "커다란 2개의 륜을 목표지점으로 날려 분쇄한다. 최대 4 타겟까지 공격할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "광폭주",
                    "name": "광폭주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_24.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_24.gif",
                    "description": [
                      {
                        "이름": "광폭주"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "부"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "불꽃기둥을 자신에게 소환해 주변으로 폭발시킨다. (지상에서만 사용가능)"
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "혈수충파",
                    "name": "혈수충파",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_66.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "혈수충파"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "세개의 도끼가 전방에 떨어지고 도끼가 부서지면서 륜으로 변해 주변을 다시 한번 공격한다."
                      }
                    ]
                  }
                ],
                "parentId": "yeoksa-8",
                "order": 1
              }
            ]
          }
        },
        {
          "id": "sasu",
          "name": "Xạ Thủ",
          "nameKr": "사수",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_marksman.jpg",
          "type": "",
          "description": "Sử dụng cung và pháo làm vũ khí chủ yếu, Thực hiện các cuộc tấn công xa với chiến thuật linh hoạt và đa dạng, Là chiến binh chuyên về tấn công từ xa.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job06.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "sasu-1",
                "name": "Thường Dân",
                "nameKr": "초보자",
                "icon": "🏹",
                "levelReq": 1,
                "branch": "main",
                "description": "Trung đạo (4 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "sasu-2",
                "name": "Xạ Thủ",
                "nameKr": "숙련자",
                "icon": "🏹",
                "levelReq": 10,
                "branch": "main",
                "description": "Trung đạo (22 skills)",
                "skills": [
                  {
                    "id": "붕천격포",
                    "name": "붕천격포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10502ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/passive.jpg",
                    "description": [
                      {
                        "이름": "붕천격포"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "곤포 무기를 장착했을 경우 물리공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "한야격궁",
                    "name": "한야격궁",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10501ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/passive.jpg",
                    "description": [
                      {
                        "이름": "한야격궁"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "궁 무기를 장착했을 경우 물리공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "불초광탄",
                    "name": "불초광탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10504ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10504.jpg",
                    "description": [
                      {
                        "이름": "불초광탄"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화약을 터트려 전방의 상대를 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "파공촉",
                    "name": "파공촉",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10503ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10503.jpg",
                    "description": [
                      {
                        "이름": "파공촉"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "두개의 화살을 동시에 날려 상대를 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "축환비격",
                    "name": "축환비격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10506ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10506.jpg",
                    "description": [
                      {
                        "이름": "축환비격"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "몸을 회전하여 연속으로 두번 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "응조비궁",
                    "name": "응조비궁",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10505ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10505.jpg",
                    "description": [
                      {
                        "이름": "응조비궁"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화살을 매의 발톱처럼 구부려 상대를 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "진수액탄",
                    "name": "진수액탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10507ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10507.jpg",
                    "description": [
                      {
                        "이름": "진수액탄"
                      },
                      {
                        "공력": "23"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "끈적이는 수액을 던져 상대의 움직임을 둔하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "관수진안",
                    "name": "관수진안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10508ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10508.jpg",
                    "description": [
                      {
                        "이름": "관수진안"
                      },
                      {
                        "공력": "28"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 미니맵에 모든 마물을 볼 수 있는 능력을 가진다."
                      }
                    ]
                  },
                  {
                    "id": "무영주",
                    "name": "무영주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10509ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10509.jpg",
                    "description": [
                      {
                        "이름": "무영주"
                      },
                      {
                        "공력": "33"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "재빠르게 뒤로 물러나 공격할 거리를 늘린다."
                      }
                    ]
                  },
                  {
                    "id": "비조벽호",
                    "name": "비조벽호",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10510ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10510.jpg",
                    "description": [
                      {
                        "이름": "비조벽호"
                      },
                      {
                        "공력": "38"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 회피율과 방어력이 동시에 오른다."
                      }
                    ]
                  },
                  {
                    "id": "장초요궁",
                    "name": "장초요궁",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10511i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10511.jpg",
                    "description": [
                      {
                        "이름": "장초요궁"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "까마귀의 힘을 빌어 먼거리의 상대의 눈을 공격해 일정시간 시력을 빼앗는다. (화살 소모)"
                      }
                    ]
                  },
                  {
                    "id": "배화소탄",
                    "name": "배화소탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10512i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10512.jpg",
                    "description": [
                      {
                        "이름": "배화소탄"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리의 상대에게 포탄을 발사해 공격한다. (포탄 소모)"
                      }
                    ]
                  },
                  {
                    "id": "[太]무영주",
                    "name": "[太]무영주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13511.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13511.gif",
                    "description": [
                      {
                        "이름": "[太]무영주"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 있던 곳에 가시 독함정을 설치하며 재빠르게 뒤로 물러나 공격할 거리를 늘린다."
                      }
                    ]
                  },
                  {
                    "id": "[太]배화소탄",
                    "name": "[太]배화소탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13510.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13510.gif",
                    "description": [
                      {
                        "이름": "[太]배화소탄"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리의 상대에게 강렬한 파괴력의 포탄을 발사해 공격한다. (포탄 소모)"
                      }
                    ]
                  },
                  {
                    "id": "[太]장초요궁",
                    "name": "[太]장초요궁",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13509.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13509.gif",
                    "description": [
                      {
                        "이름": "[太]장초요궁"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "까마귀의 힘을 빌어 매우 빠른 속도로 먼거리의 상대의 눈을 공격해 일정시간 시력을 빼앗는다. (화살 소모)"
                      }
                    ]
                  },
                  {
                    "id": "[太]비조벽호",
                    "name": "[太]비조벽호",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13508.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13508.gif",
                    "description": [
                      {
                        "이름": "[太]비조벽호"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "매의 수호를 받아 일정시간 동안 회피율과 방어력이 동시에 오른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]축환비격",
                    "name": "[太]축환비격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13507.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13507.gif",
                    "description": [
                      {
                        "이름": "[太]축환비격"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬한 회전력을 이용해 연속으로 두번 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]응조비궁",
                    "name": "[太]응조비궁",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13506.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13506.gif",
                    "description": [
                      {
                        "이름": "[太]응조비궁"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "매의 날카로운 발톱과 같은 2개의 화살을 날려 상대를 공격한다. 일정 확률로 점혈 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]관수진안",
                    "name": "[太]관수진안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13504.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13504.gif",
                    "description": [
                      {
                        "이름": "[太]관수진안"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원 모두 일정시간 동안 미니맵에 모든 마물을 볼 수 있다.(달인의 경지에 오르면 화면상에서 체력 확인가능)"
                      }
                    ]
                  },
                  {
                    "id": "[太]불초광탄",
                    "name": "[太]불초광탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13503.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13503.gif",
                    "description": [
                      {
                        "이름": "[太]불초광탄"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "곤포 속에서 화약을 터트려 전방으로 거대한 화염을 뿜어낸다. 일정 확률로 상대를 불태운다."
                      }
                    ]
                  },
                  {
                    "id": "[太]파공촉",
                    "name": "[太]파공촉",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13502.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13502.gif",
                    "description": [
                      {
                        "이름": "[太]파공촉"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "호랑이의 이빨처럼 커다란 3개의 화살을 동시에 빠르게 날려 상대에게 관통 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]약점관철",
                    "name": "[太]약점관철",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13501.gif",
                    "description": [
                      {
                        "이름": "[太]약점관철"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극도의 관찰력을 발휘하여 확률적으로 치명타 피해를 입힌다.(PvP 적용 불가)"
                      }
                    ]
                  }
                ],
                "parentId": "sasu-1",
                "order": 0
              },
              {
                "id": "sasu-3",
                "name": "Xạ Thủ",
                "nameKr": "전문가",
                "icon": "🏹",
                "levelReq": 40,
                "branch": "main",
                "description": "Chính phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s350.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-2",
                "order": 0
              },
              {
                "id": "sasu-4",
                "name": "Xạ Thủ",
                "nameKr": "달인",
                "icon": "🏹",
                "levelReq": 40,
                "branch": "main",
                "description": "Tà phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s360_1.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-2",
                "order": 0
              },
              {
                "id": "sasu-5",
                "name": "Siêu Xạ",
                "nameKr": "고수",
                "icon": "🏹",
                "levelReq": 60,
                "branch": "light",
                "description": "Chính phái (13 skills)",
                "skills": [
                  {
                    "id": "상아관격",
                    "name": "상아관격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-9_31510i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-9_31510.jpg",
                    "description": [
                      {
                        "이름": "상아관격"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상아처럼 깨끗한 순백색의 성스러운 불화살을 날려 상대에게 강력한 화염 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "격충파공",
                    "name": "격충파공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-9_31511i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-9_31511.jpg",
                    "description": [
                      {
                        "이름": "격충파공"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "곤포의 울림을 극대화시켜 강력한 파공음을 터트려 음파에 닿는 모든 것들을 갈기갈기 찢어놓는다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/rnlfurtmdgkq.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/passive.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/passive.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "추곤격",
                    "name": "추곤격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31502ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31502.jpg",
                    "description": [
                      {
                        "이름": "추곤격"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 일격으로 상대를 밀어내고 바로 추적포탄을 발사하는 연속 공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "한초결각",
                    "name": "한초결각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31501ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31501.jpg",
                    "description": [
                      {
                        "이름": "한초결각"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극냉 속성을 가진 화살을 발사해 공격한다. 일정확률로 결빙 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "빈유취웅",
                    "name": "빈유취웅",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31503ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31503.jpg",
                    "description": [
                      {
                        "이름": "빈유취웅"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간동안 곰의 힘을 빌어 강한 공격력을 가지지만, 회피율이 하락한다."
                      }
                    ]
                  },
                  {
                    "id": "방사열폭",
                    "name": "방사열폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31505ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31505.jpg",
                    "description": [
                      {
                        "이름": "방사열폭"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "포앞에서 강력한 충격 폭발을 일으켜 낮은확률로 일정시간 동안 상대를 제압한다."
                      }
                    ]
                  },
                  {
                    "id": "천극시우",
                    "name": "천극시우",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31504ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31504.jpg",
                    "description": [
                      {
                        "이름": "천극시우"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘에 화살의 비를 뿌려 무수히 많은 화살을 내려 꽂는 공격을 한다."
                      }
                    ]
                  },
                  {
                    "id": "빙쇄지정",
                    "name": "빙쇄지정",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31506ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31506.jpg",
                    "description": [
                      {
                        "이름": "빙쇄지정"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "바닥에 일정시간 동안 유지 되는 극냉의 함정을 만든다. 강한 충격과 함께 매우 높은 확률로 결빙 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "격호타벽",
                    "name": "격호타벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31507ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31507.jpg",
                    "description": [
                      {
                        "이름": "격호타벽"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "바람의 수호를 받아 가격 당했을 시 타격과 함께 일정 확률로 주변을 몰아내는 강력한 바람을 생성한다."
                      }
                    ]
                  },
                  {
                    "id": "뇌인파염",
                    "name": "뇌인파염",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31509ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31509.jpg",
                    "description": [
                      {
                        "이름": "뇌인파염"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방으로 강력한 연쇄폭발을 일으키는 무공, 폭발의 진동으로 인해 일정확률로 점혈 속성과 같은 충격을 받는다."
                      }
                    ]
                  },
                  {
                    "id": "필천광격",
                    "name": "필천광격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31508ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/31508.jpg",
                    "description": [
                      {
                        "이름": "필천광격"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태양의 빛을 모아 강력한 빛의 화살로 모든 것들을 꿰뚫는다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-3",
                "order": 0
              },
              {
                "id": "sasu-6",
                "name": "Hắc Xạ",
                "nameKr": "절정고수",
                "icon": "🏹",
                "levelReq": 60,
                "branch": "dark",
                "description": "Tà phái (13 skills)",
                "skills": [
                  {
                    "id": "칠흑혈지",
                    "name": "칠흑혈지",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-10_32510i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-10_32510.jpg",
                    "description": [
                      {
                        "이름": "칠흑혈지"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "지옥의 한켠에 존재하는 칠흑의 기운을 머금은 검은 화살을 날려 강력한 속성공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "장송파천",
                    "name": "장송파천",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-10_32511i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/hon_2-10_32511.jpg",
                    "description": [
                      {
                        "이름": "장송파천"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "지옥의 입구에서 들린다는 귀곡성을 발현한 무공, 음을 듣는 자의 영혼을 찢어놓는다."
                      }
                    ]
                  },
                  {
                    "id": "귀력승합",
                    "name": "귀력승합",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/rnlfurtmdgkq.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/passive.jpg",
                    "description": [
                      {
                        "이름": "귀력승합"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 기로를 확장하여 귀력를 상승시키는 무공, 귀력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "신급승체",
                    "name": "신급승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon370.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/passive.jpg",
                    "description": [
                      {
                        "이름": "신급승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 활성화하여 체력을 상승시키는 무공, 체력의 최대값이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "쾌토린포",
                    "name": "쾌토린포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32502ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32502.jpg",
                    "description": [
                      {
                        "이름": "쾌토린포"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "신비한 불꽃을 연속으로 쏘아 공격한다. 파괴력은 약하나 3발의 속사와 넓은 범위로 위력을 가진다."
                      }
                    ]
                  },
                  {
                    "id": "겁화연시",
                    "name": "겁화연시",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32501ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32501.jpg",
                    "description": [
                      {
                        "이름": "겁화연시"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "지옥의 불꽃을 화살에 담아 공격한다. 일정 확률로 화염 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "제중취랑",
                    "name": "제중취랑",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32503ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32503.jpg",
                    "description": [
                      {
                        "이름": "제중취랑"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간동안 늑대의 힘을 빌어 강한 공격력을 가지지만, 방어력이 하락한다."
                      }
                    ]
                  },
                  {
                    "id": "분괴독포",
                    "name": "분괴독포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32505ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32505.jpg",
                    "description": [
                      {
                        "이름": "분괴독포"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "살을 썩게 만드는 맹독을 살포하여 순간적인 피해와 함께 일정확률로 맹독이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "교아귀추",
                    "name": "교아귀추",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32504ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32504.jpg",
                    "description": [
                      {
                        "이름": "교아귀추"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "느린 유도화살을 두번 연속으로 발사하여 공격과 함께 일정 확률로 귀력을 소진시킨다."
                      }
                    ]
                  },
                  {
                    "id": "역혈지정",
                    "name": "역혈지정",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32506ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32506.jpg",
                    "description": [
                      {
                        "이름": "역혈지정"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "바닥에 일정시간 동안 유지 되는 폭발의 함정을 만든다. 강한 충격과 함께 매우 높은 확률로 점혈 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "역퇴화주",
                    "name": "역퇴화주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32507ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32507.jpg",
                    "description": [
                      {
                        "이름": "역퇴화주"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화염의 수호를 받아 가격 당했을 시 타격과 함께 일정 확률로 주변을 몰아내는 강력한 불기둥을 생성한다."
                      }
                    ]
                  },
                  {
                    "id": "난표지격",
                    "name": "난표지격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32508ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32508.jpg",
                    "description": [
                      {
                        "이름": "난표지격"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "허공에 4개의 화살을 불러내어 동시에 상대를 덮친다."
                      }
                    ]
                  },
                  {
                    "id": "육시충폭",
                    "name": "육시충폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32509ii.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/32509.jpg",
                    "description": [
                      {
                        "이름": "육시충폭"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화약을 먹인 6마리의 시충을 터트려 강력한 폭발 공격을 한다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-4",
                "order": 1
              },
              {
                "id": "sasu-7",
                "name": "Siêu Xạ",
                "nameKr": "초절정",
                "icon": "🏹",
                "levelReq": 110,
                "branch": "light",
                "description": "Hoán cốt thoát thai: Chính phái (3 skills)",
                "skills": [
                  {
                    "id": "공용",
                    "name": "공용",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "공용"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "금강불괴"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "공용",
                    "name": "공용",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "공용"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "무력답수"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "공용",
                    "name": "공용",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "공용"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "격공장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-5",
                "order": 0
              },
              {
                "id": "sasu-8",
                "name": "Hắc Xạ",
                "nameKr": "무림고수",
                "icon": "🏹",
                "levelReq": 110,
                "branch": "dark",
                "description": "Hoán cốt thoát thai: Tà phái (3 skills)",
                "skills": [
                  {
                    "id": "공용",
                    "name": "공용",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "공용"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "금강불괴"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "공용",
                    "name": "공용",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "공용"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "무력답수"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "공용",
                    "name": "공용",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill41103.jpg",
                    "description": [
                      {
                        "이름": "공용"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "격공장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-6",
                "order": 1
              },
              {
                "id": "sasu-9",
                "name": "Cung Thủ",
                "nameKr": "무림달인",
                "icon": "🏹",
                "levelReq": 130,
                "branch": "light",
                "description": "Hóa cảnh: Chính phái (5 skills)",
                "skills": [
                  {
                    "id": "열정충전",
                    "name": "열정충전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon51501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/51501.gif",
                    "description": [
                      {
                        "이름": "열정충전"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "붕천운루",
                    "name": "붕천운루",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_15.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_15.gif",
                    "description": [
                      {
                        "이름": "붕천운루"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘에서 물의 창을 내려 꽂아 상대를 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "용벽탄",
                    "name": "용벽탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_15.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_15.gif",
                    "description": [
                      {
                        "이름": "용벽탄"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극한의 결정체를 냉기와 함께 쏘아보내 상대를 얼려버린다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "뇌우",
                    "name": "뇌우",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_68.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "뇌우"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개를 동반한 화살이 비처럼 쏟아진다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-7",
                "order": 0
              },
              {
                "id": "sasu-10",
                "name": "Dạ Ưng",
                "nameKr": "무림천재",
                "icon": "🏹",
                "levelReq": 130,
                "branch": "dark",
                "description": "Hóa cảnh: Tà phái (5 skills)",
                "skills": [
                  {
                    "id": "분노충만",
                    "name": "분노충만",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon52101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/52501.gif",
                    "description": [
                      {
                        "이름": "분노충만"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "오발격중",
                    "name": "오발격중",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon133_25.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s133_25.gif",
                    "description": [
                      {
                        "이름": "오발격중"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "궁"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대를 조준하여 매서운 공격을 연차적으로 가한다."
                      }
                    ]
                  },
                  {
                    "id": "중염충",
                    "name": "중염충",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon136_25.JPG",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s136_25.gif",
                    "description": [
                      {
                        "이름": "중염충"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축된 불꽃을 곤포에 담아 전방으로 2회 발사한다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "염우",
                    "name": "염우",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_70.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "염우"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화염에 휩싸인 화살이 비처럼 쏟아진다."
                      }
                    ]
                  }
                ],
                "parentId": "sasu-8",
                "order": 1
              }
            ]
          }
        },
        {
          "id": "gunsa",
          "name": "Giáo Binh",
          "nameKr": "군사",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_soldier.jpg",
          "type": "",
          "description": "Sử dụng giáo làm vũ khí, Chiến đấu cận chiến có tầm tấn công dài nhất, Đặc trưng với phương thức tấn công dựa trên huyết trận.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job09.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "gunsa-1",
                "name": "Thường Dân",
                "nameKr": "초보자",
                "icon": "🛡️",
                "levelReq": 1,
                "branch": "main",
                "description": "Trung đạo (4 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "1"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "gunsa-2",
                "name": "Giáo Binh",
                "nameKr": "숙련자",
                "icon": "🛡️",
                "levelReq": 10,
                "branch": "main",
                "description": "Trung đạo (18 skills)",
                "skills": [
                  {
                    "id": "전모격창",
                    "name": "전모격창",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs10_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "전모격창"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "창 무기를 장착했을 경우 물리공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "혈문단련",
                    "name": "혈문단련",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs10_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "혈문단련"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "혈문을 단련하여 혈문 축적-개방 무공의 효과를 증가시킨다."
                      }
                    ]
                  },
                  {
                    "id": "쌍모격",
                    "name": "쌍모격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs10_3.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs10_3.gif",
                    "description": [
                      {
                        "이름": "쌍모격"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]전방에 있는 적에게 빠르게 2회 연속으로 찌른다."
                      }
                    ]
                  },
                  {
                    "id": "혈충강",
                    "name": "혈충강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs10_4.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs10_4.gif",
                    "description": [
                      {
                        "이름": "혈충강"
                      },
                      {
                        "공력": "10"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]전방으로 충격파를 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "혈강개문",
                    "name": "혈강개문",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs18.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs18.gif",
                    "description": [
                      {
                        "이름": "혈강개문"
                      },
                      {
                        "공력": "18"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간동안 체력과 귀력의 최대치를 상승시킨다."
                      }
                    ]
                  },
                  {
                    "id": "파수각",
                    "name": "파수각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs23.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs23.gif",
                    "description": [
                      {
                        "이름": "파수각"
                      },
                      {
                        "공력": "23"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]창의 넓은면을 내리쳐 파장을 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "독호포",
                    "name": "독호포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs28.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs28.gif",
                    "description": [
                      {
                        "이름": "독호포"
                      },
                      {
                        "공력": "28"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]전방으로 독의 입김을 내뿜는다. 혈문 사용 시 효과 강화"
                      }
                    ]
                  },
                  {
                    "id": "동혈곡도",
                    "name": "동혈곡도",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs33.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs33.gif",
                    "description": [
                      {
                        "이름": "동혈곡도"
                      },
                      {
                        "공력": "33"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간동안 기혈을 응축시켜 방어력을 올리고 속성을 저항한다."
                      }
                    ]
                  },
                  {
                    "id": "단휘척",
                    "name": "단휘척",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs38.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs38.gif",
                    "description": [
                      {
                        "이름": "단휘척"
                      },
                      {
                        "공력": "38"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]창 끝을 잡고 크게 휘둘러 주변을 휩쓴다."
                      }
                    ]
                  },
                  {
                    "id": "호염기룡",
                    "name": "호염기룡",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs43.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs43.gif",
                    "description": [
                      {
                        "이름": "호염기룡"
                      },
                      {
                        "공력": "43"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]상대의 발 아래에서 화염의 창을 소환한다. 혈문 사용 시 효과 강화"
                      }
                    ]
                  },
                  {
                    "id": "[太]쌍모격",
                    "name": "[太]쌍모격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs65.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs65.gif",
                    "description": [
                      {
                        "이름": "[太]쌍모격"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]전방에 있는 적에게 빠르게 3회 연속으로 찌른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]혈충강",
                    "name": "[太]혈충강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs71.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs71.gif",
                    "description": [
                      {
                        "이름": "[太]혈충강"
                      },
                      {
                        "공력": "71"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]전방으로 충격파를 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]혈강개문",
                    "name": "[太]혈강개문",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs77.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs77.gif",
                    "description": [
                      {
                        "이름": "[太]혈강개문"
                      },
                      {
                        "공력": "77"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간동안 자신과 무리원들의 체력과 귀력의 최대치를 상승시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]파수각",
                    "name": "[太]파수각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs83.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs83.gif",
                    "description": [
                      {
                        "이름": "[太]파수각"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]창의 넓은면을 내리쳐 파장을 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]독호포",
                    "name": "[太]독호포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs89.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs89.gif",
                    "description": [
                      {
                        "이름": "[太]독호포"
                      },
                      {
                        "공력": "89"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]전방으로 강력한 맹독의 입김을 내뿜는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]동혈곡도",
                    "name": "[太]동혈곡도",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs95.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs95.gif",
                    "description": [
                      {
                        "이름": "[太]동혈곡도"
                      },
                      {
                        "공력": "95"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간동안 기혈을 뒤틀어 방어력을 올리고 속성을 저항하고 치명타율를 올린다."
                      }
                    ]
                  },
                  {
                    "id": "[太]단휘척",
                    "name": "[太]단휘척",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs101.gif",
                    "description": [
                      {
                        "이름": "[太]단휘척"
                      },
                      {
                        "공력": "101"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]창 끝을 잡고 크게 휘둘러 주변을 휩쓴다."
                      }
                    ]
                  },
                  {
                    "id": "[太]호염기룡",
                    "name": "[太]호염기룡",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs107.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs107.gif",
                    "description": [
                      {
                        "이름": "[太]호염기룡"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]상대의 발 아래에서 거대한 화염의 창을 소환한다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-1",
                "order": 0
              },
              {
                "id": "gunsa-3",
                "name": "Giáo Binh",
                "nameKr": "전문가",
                "icon": "🛡️",
                "levelReq": 40,
                "branch": "main",
                "description": "Chính phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s350.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-2",
                "order": 0
              },
              {
                "id": "gunsa-4",
                "name": "Giáo Binh",
                "nameKr": "달인",
                "icon": "🛡️",
                "levelReq": 40,
                "branch": "main",
                "description": "Tà phái (4 skills)",
                "skills": [
                  {
                    "id": "연충각",
                    "name": "연충각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "연충각"
                      },
                      {
                        "공력": "45"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "비룡장",
                    "name": "비룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon350.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s360_1.jpg",
                    "description": [
                      {
                        "이름": "비룡장"
                      },
                      {
                        "공력": "50"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천인섭진",
                    "name": "천인섭진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_0303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0303.jpg",
                    "description": [
                      {
                        "이름": "천인섭진"
                      },
                      {
                        "공력": "55"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "파천장",
                    "name": "파천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "파천장"
                      },
                      {
                        "공력": "40"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-2",
                "order": 0
              },
              {
                "id": "gunsa-5",
                "name": "Quyền Binh",
                "nameKr": "고수",
                "icon": "🛡️",
                "levelReq": 60,
                "branch": "light",
                "description": "Chính phái (8 skills)",
                "skills": [
                  {
                    "id": "승아랑",
                    "name": "승아랑",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs62_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs62_1.gif",
                    "description": [
                      {
                        "이름": "승아랑"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]맹렬히 회전하는 창을 전방으로 찌른다."
                      }
                    ]
                  },
                  {
                    "id": "휘무지",
                    "name": "휘무지",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs68_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs68_1.gif",
                    "description": [
                      {
                        "이름": "휘무지"
                      },
                      {
                        "공력": "68"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]빛의 안개를 뿜어내 혈류를 비틀고 동작을 굼뜨게 한다."
                      }
                    ]
                  },
                  {
                    "id": "천수차",
                    "name": "천수차",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs74_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs74_1.gif",
                    "description": [
                      {
                        "이름": "천수차"
                      },
                      {
                        "공력": "74"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방으로 긴 사슬창을 찔러 끌어당긴다. 실패할 수도 있으며 자리 고정형 마물은 끌어당길 수 없다."
                      }
                    ]
                  },
                  {
                    "id": "풍극차모",
                    "name": "풍극차모",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs80_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs80_1.gif",
                    "description": [
                      {
                        "이름": "풍극차모"
                      },
                      {
                        "공력": "80"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]창을 맹렬히 회전시켜 주변을 휩쓴 후 전방으로 날린다."
                      }
                    ]
                  },
                  {
                    "id": "태양광",
                    "name": "태양광",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs86_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs86_1.gif",
                    "description": [
                      {
                        "이름": "태양광"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]전방으로 강력한 섬광을 뿜어 내 타격을 주고 눈을 멀게 한다."
                      }
                    ]
                  },
                  {
                    "id": "이형치환",
                    "name": "이형치환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs92_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs92_1.gif",
                    "description": [
                      {
                        "이름": "이형치환"
                      },
                      {
                        "공력": "92"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "짧은 시간 동안 육체를 이계로 이동시켜 피해를 입지 않는 상태로 바꾼다. (실패 확률이 있으며 공격 시 상태 해제)"
                      }
                    ]
                  },
                  {
                    "id": "열파참",
                    "name": "열파참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs98_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs98_1.gif.gif",
                    "description": [
                      {
                        "이름": "열파참"
                      },
                      {
                        "공력": "98"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]빛의 창을 날려 십자형으로 터트린다."
                      }
                    ]
                  },
                  {
                    "id": "심광판주",
                    "name": "심광판주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs104_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs104_1.gif",
                    "description": [
                      {
                        "이름": "심광판주"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]빛의 기둥을 내려 꽃아 기혈을 역류시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-3",
                "order": 0
              },
              {
                "id": "gunsa-6",
                "name": "Dã Binh",
                "nameKr": "절정고수",
                "icon": "🛡️",
                "levelReq": 60,
                "branch": "dark",
                "description": "Tà phái (8 skills)",
                "skills": [
                  {
                    "id": "토우제",
                    "name": "토우제",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs62_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs62_2.gif",
                    "description": [
                      {
                        "이름": "토우제"
                      },
                      {
                        "공력": "62"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]투기를 바닥에 밀어넣어 전방으로 2회 폭사시킨다."
                      }
                    ]
                  },
                  {
                    "id": "붕귀호",
                    "name": "붕귀호",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs68_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs68_2.gif",
                    "description": [
                      {
                        "이름": "붕귀호"
                      },
                      {
                        "공력": "68"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]전방으로 음파 공격을 날려 내공에 충격을 주고 정신 착란 상태를 일으킨다."
                      }
                    ]
                  },
                  {
                    "id": "흡공차",
                    "name": "흡공차",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs74_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs74_2.gif",
                    "description": [
                      {
                        "이름": "흡공차"
                      },
                      {
                        "공력": "74"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방으로 갈고리창을 던져 끌어당긴다. 실패할 수도 있으며 자리 고정형 마물은 끌어당길 수 없다."
                      }
                    ]
                  },
                  {
                    "id": "반이추",
                    "name": "반이추",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs80_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs80_2.gif",
                    "description": [
                      {
                        "이름": "반이추"
                      },
                      {
                        "공력": "80"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]반원을 그리며 뒤로 창을 휘두른 후 전방으로 파장을 일으키며 찌른다."
                      }
                    ]
                  },
                  {
                    "id": "구쇄난무",
                    "name": "구쇄난무",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs86_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs86_2.gif",
                    "description": [
                      {
                        "이름": "구쇄난무"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]가시 사슬들을 어지러이 휘두른다.(타격 시 확률적으로 체력 회복)"
                      }
                    ]
                  },
                  {
                    "id": "이계치환",
                    "name": "이계치환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs92_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs92_2.gif",
                    "description": [
                      {
                        "이름": "이계치환"
                      },
                      {
                        "공력": "92"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "짧은 시간 동안 육체를 이계로 이동시켜 피해를 입지 않는 상태로 바꾼다. (실패 확률이 있으며 공격 시 상태 해제)"
                      }
                    ]
                  },
                  {
                    "id": "파혈투창",
                    "name": "파혈투창",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs98_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs98_2.gif",
                    "description": [
                      {
                        "이름": "파혈투창"
                      },
                      {
                        "공력": "98"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]핏빛 투기를 뿜은 후 거대한 창 형태로 만들어 던진다."
                      }
                    ]
                  },
                  {
                    "id": "빙극혈운",
                    "name": "빙극혈운",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs104_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs104_2.gif",
                    "description": [
                      {
                        "이름": "빙극혈운"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]얼어붙은 피의 창을 내려꽂아 파괴시킨다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-4",
                "order": 1
              },
              {
                "id": "gunsa-7",
                "name": "Quyền Binh",
                "nameKr": "초절정",
                "icon": "🛡️",
                "levelReq": 110,
                "branch": "light",
                "description": "Hoán cốt thoát thai: Chính phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_1.gif",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-5",
                "order": 0
              },
              {
                "id": "gunsa-8",
                "name": "Dã Binh",
                "nameKr": "무림고수",
                "icon": "🛡️",
                "levelReq": 110,
                "branch": "dark",
                "description": "Hoán cốt thoát thai: Tà phái (3 skills)",
                "skills": [
                  {
                    "id": "금강불괴",
                    "name": "금강불괴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41102.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "금강불괴"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "격공장",
                    "name": "격공장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41103.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all40_2.gif",
                    "description": [
                      {
                        "이름": "격공장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 원거리 공격을 가한다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-6",
                "order": 1
              },
              {
                "id": "gunsa-9",
                "name": "Tu La",
                "nameKr": "무림달인",
                "icon": "🛡️",
                "levelReq": 130,
                "branch": "light",
                "description": "Hóa cảnh: Chính phái (5 skills)",
                "skills": [
                  {
                    "id": "열정충전",
                    "name": "열정충전",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon51501.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/51501.gif",
                    "description": [
                      {
                        "이름": "열정충전"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "기화관주",
                    "name": "기화관주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs133_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs133_1.gif",
                    "description": [
                      {
                        "이름": "기화관주"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "방패"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "불타는 방패를 앞세워 전방으로 돌진해 닿는 모든 것을 불태운다."
                      }
                    ]
                  },
                  {
                    "id": "천상격뇌",
                    "name": "천상격뇌",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs136_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs136_1.gif",
                    "description": [
                      {
                        "이름": "천상격뇌"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]거대한 창을 소환해 빛과 같은 속도로 날려보낸다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "수라파천격",
                    "name": "수라파천격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_72.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "수라파천격"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]창으로 여러회 공격한 후 진기를 폭파시켜 주변을 공격한다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-7",
                "order": 0
              },
              {
                "id": "gunsa-10",
                "name": "Dạ Xoa",
                "nameKr": "무림천재",
                "icon": "🛡️",
                "levelReq": 130,
                "branch": "dark",
                "description": "Hóa cảnh: Tà phái (5 skills)",
                "skills": [
                  {
                    "id": "분노충만",
                    "name": "분노충만",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon52101.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/52101.gif",
                    "description": [
                      {
                        "이름": "분노충만"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다."
                      }
                    ]
                  },
                  {
                    "id": "기폭관주",
                    "name": "기폭관주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs133_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs133_2.gif",
                    "description": [
                      {
                        "이름": "기폭관주"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "방패"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "독이 발린 가시방패를 앞세워 전방으로 돌진해 상대를 중독시킨다."
                      }
                    ]
                  },
                  {
                    "id": "비흉계창",
                    "name": "비흉계창",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs136_2.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gs136_2.gif",
                    "description": [
                      {
                        "이름": "비흉계창"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "창"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[축적]이계의 공간으로 창을 밀어 넣어 급습을 한다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "야차냉파참",
                    "name": "야차냉파참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_74.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "야차냉파참"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "[개방]창으로 여러회 공격한 후 냉기를 폭파시켜 주변을 공격한다."
                      }
                    ]
                  }
                ],
                "parentId": "gunsa-8",
                "order": 1
              }
            ]
          }
        }
      ]
    },
    {
      "id": "ma-gyo",
      "name": "Ma Giáo (마교)",
      "icon": "👹",
      "description": "Vùng đất ma giáo, nơi các thế lực tà ác ẩn náu",
      "color": "#dc2626",
      "gradient": "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #ef4444 100%)",
      "classes": [
        {
          "id": "yenicheri",
          "name": "Pháo Thủ",
          "nameKr": "예니체리",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_janissary.jpg",
          "type": "",
          "description": "Sử dụng kiếm và pháo làm vũ khí, Khả năng sử dụng kiếm xích và vũ khí nổ, Giúp áp chế kẻ thù trong chiến đấu.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_janissary.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "yenicheri-1",
                "name": "Cận Vệ",
                "nameKr": "초보자",
                "icon": "⚔️",
                "levelReq": 1,
                "branch": "main",
                "description": "Ma giáo (31 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "귀화무기",
                    "name": "귀화무기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_01_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀화무기"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기를 끌어올려 무기에 집중한다. 일반공격만 강화되며 무공에는 적용되지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "철쇄마검",
                    "name": "철쇄마검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_06.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "철쇄마검"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "검 무기를 장착했을 경우 공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "마격화포",
                    "name": "마격화포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_07.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "마격화포"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "곤포 무기를 장착했을 경우 공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "학룡멸참",
                    "name": "학룡멸참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_08.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "학룡멸참"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적들에게 관통공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "불초광탄",
                    "name": "불초광탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_09.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "불초광탄"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "곤포 속에서 화약을 터트려 전방으로 화염을 뿜어낸다. 일정 확률로 상대를 불태운다."
                      }
                    ]
                  },
                  {
                    "id": "쾌타혈신",
                    "name": "쾌타혈신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "쾌타혈신"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 내려친 후 앞으로 나아가면서 한번 더 공격하는 2연타 공격."
                      }
                    ]
                  },
                  {
                    "id": "축환비격",
                    "name": "축환비격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_11.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "축환비격"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "몸을 회전하여 회전력을 이용해 연속으로 두번 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "진수액탄",
                    "name": "진수액탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_12.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "진수액탄"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "두꺼비의 끈적이는 점액을 던져 확률적으로 상대의 움직임을 둔하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "관수진안",
                    "name": "관수진안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_13.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "관수진안"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 높은 확률로 미니맵에 모든 마물을 볼 수 있는 능력을 가진다."
                      }
                    ]
                  },
                  {
                    "id": "무영주",
                    "name": "무영주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_14.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "무영주"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "재빠르게 뒤로 물러나 공격할 거리를 늘린다."
                      }
                    ]
                  },
                  {
                    "id": "비조벽호",
                    "name": "비조벽호",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_15.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "비조벽호"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 회피율과 방어력이 동시에 오른다.(도사의 구호격방과 중복불가)"
                      }
                    ]
                  },
                  {
                    "id": "매화환검",
                    "name": "매화환검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_16.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "매화환검"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "환검의 기를 날려 흩날리는 매화 꽃잎과 함께 공격하여 치명적인 상처를 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "배화소탄",
                    "name": "배화소탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_17.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "배화소탄"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리의 상대에게 포탄을 발사해 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]약점관철",
                    "name": "[太]약점관철",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_18.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]약점관철"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "극도의 관찰력을 발휘하여 확률적으로 치명타 피해를 입힌다. 단, 사람에게는 통하지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]학룡멸참",
                    "name": "[太]학룡멸참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_19.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]학룡멸참"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적에게 빠르게 2회 연속으로 찌른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]불초광탄",
                    "name": "[太]불초광탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]불초광탄"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "곤포 속에서 화약을 터트려 전방으로 거대한 화염을 뿜어낸다. 일정 확률로 상대를 불태운다."
                      }
                    ]
                  },
                  {
                    "id": "[太]관수진안",
                    "name": "[太]관수진안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_21.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]관수진안"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원 모두 일정시간 동안 미니맵에 모든 마물을 볼 수 있다.(20등급 이상 화면 상에서 마물의 체력 확인 효과 추가)"
                      }
                    ]
                  },
                  {
                    "id": "[太]쾌타혈신",
                    "name": "[太]쾌타혈신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_22.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]쾌타혈신"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력하게 내려친 후 빠르게 베어나가는 쾌속 공격. 일정 시간동안은 피해를 입지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]축환비격",
                    "name": "[太]축환비격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_23.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]축환비격"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬한 회전력을 이용해 연속으로 두번 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]비조벽호",
                    "name": "[太]비조벽호",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_24.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]비조벽호"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "매의 수호를 받아 일정시간 동안 회피율과 방어력이 동시에 오른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]매화환검",
                    "name": "[太]매화환검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_25.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]매화환검"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "환검의 기를 매우 빠르게 날려 흩날리는 매화 꽃잎과 함께 공격하여 치명적인 상처를 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]배화소탄",
                    "name": "[太]배화소탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_26.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]배화소탄"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리의 상대에게 강렬한 파괴력의 포탄을 발사해 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]무영주",
                    "name": "[太]무영주",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_27.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "[太]무영주"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 있던 곳에 가시 독함정을 설치하며 재빠르게 뒤로 물러나 공격할 거리를 늘린다."
                      }
                    ]
                  },
                  {
                    "id": "묵룡장",
                    "name": "묵룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "묵룡장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "능연각",
                    "name": "능연각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "능연각"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "흡성대법",
                    "name": "흡성대법",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "흡성대법"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "멸천장",
                    "name": "멸천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "멸천장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "yenicheri-2",
                "name": "Cận Vệ",
                "nameKr": "숙련자",
                "icon": "⚔️",
                "levelReq": 60,
                "branch": "main",
                "description": "Ma giáo (13 skills)",
                "skills": [
                  {
                    "id": "반혈승체",
                    "name": "반혈승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_32.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "반혈승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 거꾸로 돌려 체력을 증진시키는 마공, 체력의 최대값이 상승한다. 명교무공."
                      }
                    ]
                  },
                  {
                    "id": "역혈기공",
                    "name": "역혈기공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_33.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "역혈기공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 막고 응축하여 귀력을 상승시키는 마공, 귀력의 최대값이 상승한다. 명교무공."
                      }
                    ]
                  },
                  {
                    "id": "삼연폭검",
                    "name": "삼연폭검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_34.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_01.gif",
                    "description": [
                      {
                        "이름": "삼연폭검"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "검 3자루를 소환하여 적을 공격한다. 명중한 검은 폭발하며 적을 타격한다."
                      }
                    ]
                  },
                  {
                    "id": "화염방사",
                    "name": "화염방사",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_35.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_02.gif",
                    "description": [
                      {
                        "이름": "화염방사"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전방을 향해 화염을 발사한다. 일정확률로 적은 화염에 휩싸인다.(지상에서만 사용가능)"
                      }
                    ]
                  },
                  {
                    "id": "모래뿌리기",
                    "name": "모래뿌리기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_36.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_03.gif",
                    "description": [
                      {
                        "이름": "모래뿌리기"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "모래를 뿌려 적의 시야를 가로막는다. 일정확률로 적을 암흑에 빠뜨린다."
                      }
                    ]
                  },
                  {
                    "id": "사슬검",
                    "name": "사슬검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_37.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_05.gif",
                    "description": [
                      {
                        "이름": "사슬검"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "예니체리의 사슬검은 먼 곳의 적을 공격할 수 있다. 사슬검을 날려 적을 공격하고 빠르게 돌진한다."
                      }
                    ]
                  },
                  {
                    "id": "구식폭탄",
                    "name": "구식폭탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_38.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_04.gif",
                    "description": [
                      {
                        "이름": "구식폭탄"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "위력적인 폭탄을 적을 향해 굴린다."
                      }
                    ]
                  },
                  {
                    "id": "군악대",
                    "name": "군악대",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_42.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_09.gif",
                    "description": [
                      {
                        "이름": "군악대"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "예니체리 군악대를 소환하여 자신과 무리원의 체력과 방어력을 상승시킨다."
                      }
                    ]
                  },
                  {
                    "id": "화염방벽",
                    "name": "화염방벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_39.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_06.gif",
                    "description": [
                      {
                        "이름": "화염방벽"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화염의 열기를 흡수하여 가격 당했을 시 타격과 함께 일정 확률로 주변을 불사르는 강력한 화염을 생성한다."
                      }
                    ]
                  },
                  {
                    "id": "육연폭검",
                    "name": "육연폭검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_07.gif",
                    "description": [
                      {
                        "이름": "육연폭검"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 의지로 적을 찾아가는 폭검을 소환한다. 모두 여섯 자루가 소환되어 적을 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "포검술",
                    "name": "포검술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_41.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_08.gif",
                    "description": [
                      {
                        "이름": "포검술"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "곤포를 휘두르고 쏘아 적을 제압한다.(지상에서만 사용가능)"
                      }
                    ]
                  },
                  {
                    "id": "사슬연검",
                    "name": "사슬연검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_43.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_10.gif",
                    "description": [
                      {
                        "이름": "사슬연검"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사슬검을 두 가닥으로 분리시킨 다음, 크게 휘둘러 전방의 적을 휩쓸어버린다."
                      }
                    ]
                  },
                  {
                    "id": "유탄",
                    "name": "유탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_44.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_11.gif",
                    "description": [
                      {
                        "이름": "유탄"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "연속으로 폭발하는 작은 유탄을 발사한다."
                      }
                    ]
                  }
                ],
                "parentId": "yenicheri-1",
                "order": 0
              },
              {
                "id": "yenicheri-3",
                "name": "Cận Vệ",
                "nameKr": "전문가",
                "icon": "⚔️",
                "levelReq": 110,
                "branch": "main",
                "description": "Hoán cốt thoát thai: Ma giáo (3 skills)",
                "skills": [
                  {
                    "id": "강시연성",
                    "name": "강시연성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "강시연성"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "마령장",
                    "name": "마령장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "마령장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 순간적인 타격을 입힌다."
                      }
                    ]
                  }
                ],
                "parentId": "yenicheri-2",
                "order": 0
              },
              {
                "id": "yenicheri-4",
                "name": "Nguyên Linh",
                "nameKr": "달인",
                "icon": "⚔️",
                "levelReq": 130,
                "branch": "main",
                "description": "Hóa cảnh: Ma giáo (3 skills)",
                "skills": [
                  {
                    "id": "황제거포",
                    "name": "황제거포",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_48.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_12.gif",
                    "description": [
                      {
                        "이름": "황제거포"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "곤포"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "황제의 권위를 상징하는 거포를 소환하여 발사한다. 거포는 그 자체만으로도 훌륭한 무기다."
                      }
                    ]
                  },
                  {
                    "id": "사슬폭검",
                    "name": "사슬폭검",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_49.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_13.gif",
                    "description": [
                      {
                        "이름": "사슬폭검"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "검"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사슬검을 난폭하게 휘둘러 범위 안의 모든 것을 멸절시킨다."
                      }
                    ]
                  },
                  {
                    "id": "지진폭",
                    "name": "지진폭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_50.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/yeni2_14.gif",
                    "description": [
                      {
                        "이름": "지진폭"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "진정한 대지의 분노, 지진폭. 땅 속 깊숙한 곳의 지맥을 건드려 강력한 폭발을 유도한다."
                      }
                    ]
                  }
                ],
                "parentId": "yenicheri-3",
                "order": 0
              }
            ]
          }
        },
        {
          "id": "magi",
          "name": "Ma Pháp",
          "nameKr": "마기",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_magi.jpg",
          "type": "",
          "description": "Sử dụng trượng và quạt làm vũ khí chủ yếu, Mượn sức mạnh của linh hồn và quỷ linh để đánh bại nhiều kẻ thù, Là pháp sư chuyên về chiến đấu với sự trợ giúp của các linh hồn và quái vật.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job07.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "magi-1",
                "name": "Ma Pháp",
                "nameKr": "초보자",
                "icon": "🎩",
                "levelReq": 1,
                "branch": "main",
                "description": "Ma Giáo (31 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "귀화무기",
                    "name": "귀화무기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_01_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀화무기"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기를 끌어올려 무기에 집중한다. 일반공격만 강화되며 무공에는 적용되지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "사마충천",
                    "name": "사마충천",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma1_01i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "사마충천"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "선 무기를 장착했을 경우 마법공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "마혈금장",
                    "name": "마혈금장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma1_02i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "마혈금장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "장 무기를 장착했을 경우 마법공격력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "마화촉살",
                    "name": "마화촉살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon280.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s280_1.jpg",
                    "description": [
                      {
                        "이름": "마화촉살"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면의 일정거리에 있는 적을 불화살로 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "빙백결근",
                    "name": "빙백결근",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon270.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s270_1.jpg",
                    "description": [
                      {
                        "이름": "빙백결근"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "전면에 있는 적을 얼음의 구형체로 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "결빙원초",
                    "name": "결빙원초",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon290.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s290_1.jpg",
                    "description": [
                      {
                        "이름": "결빙원초"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공기중의 수분을 얼린 후 떨어뜨려 다수의 적에게 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "광흑시안",
                    "name": "광흑시안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon300.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s300_1.jpg",
                    "description": [
                      {
                        "이름": "광흑시안"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암흑의 기운을 날려 강한 공격과 함께 높은 확률로 적의 시야를 가린다."
                      }
                    ]
                  },
                  {
                    "id": "풍추퇴격",
                    "name": "풍추퇴격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon310.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s310_1.jpg",
                    "description": [
                      {
                        "이름": "풍추퇴격"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "바람의 기운을 날려 적에게 타격을 입히고 높은 확률로 일정거리 밖으로 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "시공환",
                    "name": "시공환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon320.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s320_1.jpg",
                    "description": [
                      {
                        "이름": "시공환"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "현재 지역에서 임의의 위치로 이동한다.(시전하는 동안 데미지 입지 않음)"
                      }
                    ]
                  },
                  {
                    "id": "구호격방",
                    "name": "구호격방",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon330.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s330_1.jpg",
                    "description": [
                      {
                        "이름": "구호격방"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 속해 있는 무리원과 함께 방어력이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "승각혈섭",
                    "name": "승각혈섭",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon340.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s340_1.jpg",
                    "description": [
                      {
                        "이름": "승각혈섭"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회복무공으로 귀력을 소모해 체력을 회복시킨다."
                      }
                    ]
                  },
                  {
                    "id": "귀마신공",
                    "name": "귀마신공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10311i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10311.jpg",
                    "description": [
                      {
                        "이름": "귀마신공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "귀력으로 자신을 보호하는 막을 형성한다. 시전 실패 확률이 있으며 재시전시간이 길다."
                      }
                    ]
                  },
                  {
                    "id": "폭열공",
                    "name": "폭열공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10312i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10312.jpg",
                    "description": [
                      {
                        "이름": "폭열공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축시킨 대지의 기운을 3개의 순차적인 폭발로 일으켜 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]상기혈",
                    "name": "[太]상기혈",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13301.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13301.gif",
                    "description": [
                      {
                        "이름": "[太]상기혈"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "기의 운용을 촉발시켜 확률적으로 치명타 피해를 입힌다.(PvP 적용 불가)"
                      }
                    ]
                  },
                  {
                    "id": "[太]마화촉살",
                    "name": "[太]마화촉살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13302.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13302.gif",
                    "description": [
                      {
                        "이름": "[太]마화촉살"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "양의 기운을 끌어올려 극온의 불의 창을 만들어 날린다. 일정 확률로 화염속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]빙백결근",
                    "name": "[太]빙백결근",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13303.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13303.gif",
                    "description": [
                      {
                        "이름": "[太]빙백결근"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "음의 기운을 얼음의 창으로 형상화하여 적을 공격한다. 일정확률로 결빙 속성이 발동된다."
                      }
                    ]
                  },
                  {
                    "id": "[太]구호격방",
                    "name": "[太]구호격방",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13304.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13304.gif",
                    "description": [
                      {
                        "이름": "[太]구호격방"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신이 속해 있는 무리원과 함께 방어력과 상태이상 저항력이 상승한다.(무사의 호신강기와 중복불가)"
                      }
                    ]
                  },
                  {
                    "id": "[太]풍추퇴격",
                    "name": "[太]풍추퇴격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13306.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13306.gif",
                    "description": [
                      {
                        "이름": "[太]풍추퇴격"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "휘몰아치는 광풍을 날려 타격을 입히며 높은 확률로 상대를 밀어낸다."
                      }
                    ]
                  },
                  {
                    "id": "[太]결빙원초",
                    "name": "[太]결빙원초",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13307.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13307.gif",
                    "description": [
                      {
                        "이름": "[太]결빙원초"
                      },
                      {
                        "공력": "89"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공기중에 극냉의 얼음결정을 만들어 다수의 적에게 내려꽂아 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]광흑시안",
                    "name": "[太]광흑시안",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13308.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13308.gif",
                    "description": [
                      {
                        "이름": "[太]광흑시안"
                      },
                      {
                        "공력": "95"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "칠흑의 음기를 날려 강한 공격과 함께 높은 확률로 적의 시야를 가린다."
                      }
                    ]
                  },
                  {
                    "id": "[太]시공환",
                    "name": "[太]시공환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13309.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13309.gif",
                    "description": [
                      {
                        "이름": "[太]시공환"
                      },
                      {
                        "공력": "101"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "현재 지역에서 임의의 위치로 이동하며 짧은 시간동안 받는 물리 피해를 감소시킨다.(시전하는동안 데미지 입지 않음)"
                      }
                    ]
                  },
                  {
                    "id": "[太]귀마신공",
                    "name": "[太]귀마신공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13310.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13310.gif",
                    "description": [
                      {
                        "이름": "[太]귀마신공"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "귀력으로 자신을 보호하며 상대를 밀어내는 막을 형성한다. 시전 실패 확률이 있으며 재시전시간이 길다."
                      }
                    ]
                  },
                  {
                    "id": "[太]폭열공",
                    "name": "[太]폭열공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13311.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13311.gif",
                    "description": [
                      {
                        "이름": "[太]폭열공"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "응축시킨 강력한 대지의 기운을 3개의 순차적인 폭발로 일으켜 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "묵룡장",
                    "name": "묵룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05i.jpg",
                    "description": [
                      {
                        "이름": "묵룡장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "능연각",
                    "name": "능연각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "능연각"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "흡성대법",
                    "name": "흡성대법",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03i.jpg",
                    "description": [
                      {
                        "이름": "흡성대법"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "멸천장",
                    "name": "멸천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04i.jpg",
                    "description": [
                      {
                        "이름": "멸천장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "magi-2",
                "name": "Ma Pháp",
                "nameKr": "숙련자",
                "icon": "🎩",
                "levelReq": 60,
                "branch": "main",
                "description": "Ma giáo (14 skills)",
                "skills": [
                  {
                    "id": "반혈승체",
                    "name": "반혈승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "반혈승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 거꾸로 돌려 체력을 증진시키는 마공, 체력의 최대값이 상승한다. 명교무공."
                      }
                    ]
                  },
                  {
                    "id": "역혈기공",
                    "name": "역혈기공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "역혈기공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 막고 응축하여 귀력을 상승시키는 무공, 귀력의 최대값이 상승한다. 명교무공"
                      }
                    ]
                  },
                  {
                    "id": "화령폭열",
                    "name": "화령폭열",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_601.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_601.gif",
                    "description": [
                      {
                        "이름": "화령폭열"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "화령이 소환되어 적을 향해 돌진한 후 폭발한다."
                      }
                    ]
                  },
                  {
                    "id": "낭아풍각",
                    "name": "낭아풍각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_602.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_602.gif",
                    "description": [
                      {
                        "이름": "낭아풍각"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대늑대인간의 앞발을 소환하여 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "사신강림",
                    "name": "사신강림",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_603.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_603.gif",
                    "description": [
                      {
                        "이름": "사신강림"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사신을 강림 시켜 공격력을 증가 시킨다."
                      }
                    ]
                  },
                  {
                    "id": "마기유격",
                    "name": "마기유격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_66.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_66.gif",
                    "description": [
                      {
                        "이름": "마기유격"
                      },
                      {
                        "공력": "66"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "점프하면서 칼날웨이브가 나타난다."
                      }
                    ]
                  },
                  {
                    "id": "점귀노도",
                    "name": "점귀노도",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_731.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_731.gif",
                    "description": [
                      {
                        "이름": "점귀노도"
                      },
                      {
                        "공력": "73"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "찐득찐득한 액체 괴물이 바닥에서 나타나 전방의 적을 덮친다."
                      }
                    ]
                  },
                  {
                    "id": "사석탄",
                    "name": "사석탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_732.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_732.gif",
                    "description": [
                      {
                        "이름": "사석탄"
                      },
                      {
                        "공력": "73"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "메두사의 뱀이 소환되어 전방의 적을 관통 공격하고 관통된 적은 일정 확률로 석화상태가 된다."
                      }
                    ]
                  },
                  {
                    "id": "마기장력",
                    "name": "마기장력",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_84.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_84.gif",
                    "description": [
                      {
                        "이름": "마기장력"
                      },
                      {
                        "공력": "84"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "마기령이 나타나 적을 공격한 후 그 위치에서 마기 소용돌이가 발생하여 앞으로 나아간며 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "거암지권",
                    "name": "거암지권",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_911.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_911.gif",
                    "description": [
                      {
                        "이름": "거암지권"
                      },
                      {
                        "공력": "91"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대 골렘의 주먹이 소환되어 적을 공격하고 지나간다."
                      }
                    ]
                  },
                  {
                    "id": "흡혈귀천",
                    "name": "흡혈귀천",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_912.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_912.gif",
                    "description": [
                      {
                        "이름": "흡혈귀천"
                      },
                      {
                        "공력": "91"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "박쥐떼를 소환하여 타겟팅 된 적을 향해 돌진한다. 데미지의 일부를 HP로 흡수한다."
                      }
                    ]
                  },
                  {
                    "id": "마령소환",
                    "name": "마령소환",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_97.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_97.gif",
                    "description": [
                      {
                        "이름": "마령소환"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "주변에 유령을 소환한다. 유령이 적과 충돌하면 폭발하며 데미지를 입히고 데미지의 일정량을 SP로 흡수한다."
                      }
                    ]
                  },
                  {
                    "id": "지견수퇴",
                    "name": "지견수퇴",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_1041.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_1041.gif",
                    "description": [
                      {
                        "이름": "지견수퇴"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "케르베로스가 나타나 적을 물어뜯는다."
                      }
                    ]
                  },
                  {
                    "id": "우각지탄",
                    "name": "우각지탄",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_1042.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma2_1042.gif",
                    "description": [
                      {
                        "이름": "우각지탄"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "미노타우르스가 나타나 돌진한다."
                      }
                    ]
                  }
                ],
                "parentId": "magi-1",
                "order": 0
              },
              {
                "id": "magi-3",
                "name": "Ma Pháp",
                "nameKr": "전문가",
                "icon": "🎩",
                "levelReq": 110,
                "branch": "main",
                "description": "Hoán cốt thoát thai: Ma giáo (3 skills)",
                "skills": [
                  {
                    "id": "강시연성",
                    "name": "강시연성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "강시연성"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "마령장",
                    "name": "마령장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02i.jpg",
                    "description": [
                      {
                        "이름": "마령장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 순간적인 타격을 입힌다."
                      }
                    ]
                  }
                ],
                "parentId": "magi-2",
                "order": 0
              },
              {
                "id": "magi-4",
                "name": "Linh Thiên",
                "nameKr": "달인",
                "icon": "🎩",
                "levelReq": 130,
                "branch": "main",
                "description": "Hóa cảnh: Ma giáo (5 skills)",
                "skills": [
                  {
                    "id": "교리심취",
                    "name": "교리심취",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130i.jpg",
                    "description": [
                      {
                        "이름": "교리심취"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다. (사용 중 다른 행동 시 자동 해제, 무공 등급 당 분노MAX치, 분노회복량 증가)"
                      }
                    ]
                  },
                  {
                    "id": "거도장력",
                    "name": "거도장력",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma4_130.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma4_133.gif",
                    "description": [
                      {
                        "이름": "거도장력"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "장"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대도깨비의 손을 소환하여 적을 짓누른다"
                      }
                    ]
                  },
                  {
                    "id": "혈옥수축",
                    "name": "혈옥수축",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma4_136.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ma4_136.gif",
                    "description": [
                      {
                        "이름": "혈옥수축"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "선"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "혈옥수를 소환하여 혈옥수의 가시로 전방의 적을 공격하고 뒤로 물러나게 한다."
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "천수백열장",
                    "name": "천수백열장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_76.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "천수백열장"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "천수요화를 소환하여 공격한다."
                      }
                    ]
                  }
                ],
                "parentId": "magi-3",
                "order": 0
              }
            ]
          }
        },
        {
          "id": "asasin",
          "name": "Sát Thủ",
          "nameKr": "아사신",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_assassin02.jpg",
          "type": "",
          "description": "Sử dụng luân và dao làm vũ khí chủ yếu, Với các chiêu thức nhanh chóng và mạnh mẽ, Là sát thủ chuyên biệt trong PVP, thành thạo các kỹ năng ám sát.",
          "image": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2//information/basic/tab_job08.gif",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "asasin-1",
                "name": "Sát Thủ",
                "nameKr": "초보자",
                "icon": "🗡️",
                "levelReq": 1,
                "branch": "main",
                "description": "Ma giáo (31 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "귀화무기",
                    "name": "귀화무기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_01_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀화무기"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기를 끌어올려 무기에 집중한다. 일반공격만 강화되며 무공에는 적용되지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "대막혈조",
                    "name": "대막혈조",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass1_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "대막혈조"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "조 무기 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "영세전륜",
                    "name": "영세전륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "영세전륜"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "륜 무기 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "용화각진",
                    "name": "용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon180.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s180_1.jpg",
                    "description": [
                      {
                        "이름": "용화각진"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "손톱의 검기로 바람을 찢는 날카로운 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "철포극침",
                    "name": "철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_23.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10404.jpg",
                    "description": [
                      {
                        "이름": "철포극침"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "륜의 회전력을 이용해 날카로운 기를 횡으로 수차례 긋는다."
                      }
                    ]
                  },
                  {
                    "id": "뇌진격동",
                    "name": "뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon200.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s200_1.jpg",
                    "description": [
                      {
                        "이름": "뇌진격동"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근해 기습공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천류선마",
                    "name": "천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_21.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10406.jpg",
                    "description": [
                      {
                        "이름": "천류선마"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "해독술",
                    "name": "해독술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon220.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s220_1.jpg",
                    "description": [
                      {
                        "이름": "해독술"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "중독에 걸렸을 경우 해돌할 수 있으며 무공의 수치에 따라 맹독도 채독할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "진공탄강",
                    "name": "진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10408.jpg",
                    "description": [
                      {
                        "이름": "진공탄강"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 정지되며 강력한 방어력으로 기본공격만 가능하다. 재시전 시 유지상태 해제 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "은둔술",
                    "name": "은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon230.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s230_1.jpg",
                    "description": [
                      {
                        "이름": "은둔술"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "회격피벽",
                    "name": "회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon240.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s240_1.jpg",
                    "description": [
                      {
                        "이름": "회격피벽"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "풍운뇌격",
                    "name": "풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10211i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10211_1.jpg",
                    "description": [
                      {
                        "이름": "풍운뇌격"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "분광무흔",
                    "name": "분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412.jpg",
                    "description": [
                      {
                        "이름": "분광무흔"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회전력을 극대화시킨 륜의 칼날로 전방의 적을 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]파해술",
                    "name": "[太]파해술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13201.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13201.gif",
                    "description": [
                      {
                        "이름": "[太]파해술"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 약점을 파해하여 확률적으로 치명타 피해를 입힌다. 단, 사람에게는 통하지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]용화각진",
                    "name": "[太]용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13203.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13202.gif",
                    "description": [
                      {
                        "이름": "[太]용화각진"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용의 발톱과 같은 날카로운 공격을 2회 가한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]철포극침",
                    "name": "[太]철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13403.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13403.gif",
                    "description": [
                      {
                        "이름": "[太]철포극침"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜을 횡으로 3회 연속으로 휘두른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]회격피벽",
                    "name": "[太]회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13204.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13204.gif",
                    "description": [
                      {
                        "이름": "[太]회격피벽"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원이 일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]뇌진격동",
                    "name": "[太]뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.gif",
                    "description": [
                      {
                        "이름": "[太]뇌진격동"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근 해 기습공격을 가하고 번개를 불러내 추가 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]천류선마",
                    "name": "[太]천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.gif",
                    "description": [
                      {
                        "이름": "[太]천류선마"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 커다란 2개의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]진공탄강",
                    "name": "[太]진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.gif",
                    "description": [
                      {
                        "이름": "[太]진공탄강"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강기로 몸을 감싸 공격 당할 시 확률적으로 늘어난 무적시간을 가진다. 단 무공이 유지되는 동안은 달릴 수 없다."
                      }
                    ]
                  },
                  {
                    "id": "[太]풍운뇌격",
                    "name": "[太]풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13209.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13209.gif",
                    "description": [
                      {
                        "이름": "[太]풍운뇌격"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강하게 연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "[太]분광무흔",
                    "name": "[太]분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13410_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13410.gif",
                    "description": [
                      {
                        "이름": "[太]분광무흔"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 차륜을 형성하여 천천히 전진시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]은둔술",
                    "name": "[太]은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13211.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13211.gif",
                    "description": [
                      {
                        "이름": "[太]은둔술"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다. 추가로 은둔 동안 피해가 감소된다."
                      }
                    ]
                  },
                  {
                    "id": "묵룡장",
                    "name": "묵룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05i.jpg",
                    "description": [
                      {
                        "이름": "묵룡장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "능연각",
                    "name": "능연각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "능연각"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "흡성대법",
                    "name": "흡성대법",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03i.jpg",
                    "description": [
                      {
                        "이름": "흡성대법"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "멸천장",
                    "name": "멸천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04i.jpg",
                    "description": [
                      {
                        "이름": "멸천장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "asasin-2",
                "name": "Sát Thủ",
                "nameKr": "숙련자",
                "icon": "🗡️",
                "levelReq": 60,
                "branch": "main",
                "description": "Ma Giáo (13 skills)",
                "skills": [
                  {
                    "id": "반혈승체",
                    "name": "반혈승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "반혈승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 거꾸로 돌려 체력을 증진시키는 마공, 체력의 최대값이 상승한다. 명교무공."
                      }
                    ]
                  },
                  {
                    "id": "역혈기공",
                    "name": "역혈기공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "역혈기공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 막고 응축하여 귀력을 상승시키는 무공, 귀력의 최대값이 상승한다. 명교무공"
                      }
                    ]
                  },
                  {
                    "id": "분영잔살",
                    "name": "분영잔살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_601.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_601.gif",
                    "description": [
                      {
                        "이름": "분영잔살"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "좌, 우로 그림자처럼 검은 분신들이 쏘아져나가 적을 타격한다"
                      }
                    ]
                  },
                  {
                    "id": "사선행륜",
                    "name": "사선행륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_602.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_602.gif",
                    "description": [
                      {
                        "이름": "사선행륜"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "갑작스럽게 나타난 두개의 륜이 죽음의 호선을 그린다."
                      }
                    ]
                  },
                  {
                    "id": "영왕축수",
                    "name": "영왕축수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_69.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_69.gif",
                    "description": [
                      {
                        "이름": "영왕축수"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "영왕의 축복을 받아 속성 공격을 받으면 속성을 무시하며, 피해를 입을 때마다 상대에게 피해를 반사한다.(일부 속성 제외)"
                      }
                    ]
                  },
                  {
                    "id": "묵뢰흑신",
                    "name": "묵뢰흑신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_761.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_761.gif",
                    "description": [
                      {
                        "이름": "묵뢰흑신"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "검은 낙뢰를 머금은 손으로 베고 찔러, 적들을 섬멸한다."
                      }
                    ]
                  },
                  {
                    "id": "쌍마환참",
                    "name": "쌍마환참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_762.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_762.gif",
                    "description": [
                      {
                        "이름": "쌍마환참"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "시전자의 공격과 함께 죽음의 그림자가 목표를 덮치며 총 3차례 배어낸다."
                      }
                    ]
                  },
                  {
                    "id": "흑사질독",
                    "name": "흑사질독",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_83.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_83.gif",
                    "description": [
                      {
                        "이름": "흑사질독"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암흑의 기운으로 몸을 둘러싸고 모든 독에 면역이 되며 동시에 모든 공격에 확률적으로 흑사독을 전염시킨다."
                      }
                    ]
                  },
                  {
                    "id": "역풍난마",
                    "name": "역풍난마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_901.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_901.gif",
                    "description": [
                      {
                        "이름": "역풍난마"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "역병의 기운을 품은 칼날의 질풍이 3차례 휘몰아 친다."
                      }
                    ]
                  },
                  {
                    "id": "금마광륜",
                    "name": "금마광륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_902.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_902.gif",
                    "description": [
                      {
                        "이름": "금마광륜"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "황금빛 륜과 함께 하늘로 떠오르는 순간 모래를 머금은 용권풍이 적들을 몰아 친다."
                      }
                    ]
                  },
                  {
                    "id": "천근광뢰",
                    "name": "천근광뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_97.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_97.gif",
                    "description": [
                      {
                        "이름": "천근광뢰"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘로 뛰어 올라 적의 시선을 빼앗고서는 어느샌가 적의 곁에 나타나 숨통을 끊는다."
                      }
                    ]
                  },
                  {
                    "id": "절명위일",
                    "name": "절명위일",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1041.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1041.gif",
                    "description": [
                      {
                        "이름": "절명위일"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사신 이펙트가 소환되고 사신의 낫과도 같은 이펙트가 발생."
                      }
                    ]
                  },
                  {
                    "id": "사신윤무",
                    "name": "사신윤무",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1042.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1042.gif",
                    "description": [
                      {
                        "이름": "사신윤무"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "소환된 사신이 죽음의 낫으로 전방을 두 차례 거칠게 베어낸다."
                      }
                    ]
                  }
                ],
                "parentId": "asasin-1",
                "order": 0
              },
              {
                "id": "asasin-3",
                "name": "Sát Thủ",
                "nameKr": "전문가",
                "icon": "🗡️",
                "levelReq": 110,
                "branch": "main",
                "description": "Hoán cốt thoát thai: Ma giáo (3 skills)",
                "skills": [
                  {
                    "id": "강시연성",
                    "name": "강시연성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "강시연성"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "마령장",
                    "name": "마령장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02i.jpg",
                    "description": [
                      {
                        "이름": "마령장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 순간적인 타격을 입힌다."
                      }
                    ]
                  }
                ],
                "parentId": "asasin-2",
                "order": 0
              },
              {
                "id": "asasin-4",
                "name": "Sát Linh",
                "nameKr": "달인",
                "icon": "🗡️",
                "levelReq": 130,
                "branch": "main",
                "description": "Hóa cảnh: Ma giáo (5 skills)",
                "skills": [
                  {
                    "id": "교리심취",
                    "name": "교리심취",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130i.jpg",
                    "description": [
                      {
                        "이름": "교리심취"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다. (사용 중 다른 행동 시 자동 해제, 무공 등급 당 분노MAX치, 분노회복량 증가)"
                      }
                    ]
                  },
                  {
                    "id": "암향표",
                    "name": "암향표",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_133.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_133.gif",
                    "description": [
                      {
                        "이름": "암향표"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "섬전과 같은 분신을 쏘아내어 주변을 휩쓴다. (확률적으로 암흑 속성 발동)"
                      }
                    ]
                  },
                  {
                    "id": "섬진투",
                    "name": "섬진투",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_136.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_136.gif",
                    "description": [
                      {
                        "이름": "섬진투"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "수많은 분신들이 어둠속에서 4차례 공격한다. (확률적으로 혼란 속성 발동)"
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "분독쇄신",
                    "name": "분독쇄신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_78.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "분독쇄신"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "아사신의 형제를 소환하여 독을 뿌린다."
                      }
                    ]
                  }
                ],
                "parentId": "asasin-3",
                "order": 0
              }
            ]
          }
        },
        {
          "id": "class-1767729505108-mnh2bbzkp",
          "name": "Cuồng Chiến",
          "nameKr": "아사신",
          "icon": "https://i.ibb.co/tTwy6xrM/bg1-wrap.jpg",
          "type": "",
          "description": "Sử dụng búa (rìu)  và chùy (vũ khí nặng) làm vũ khí, Là chiến binh được tạo ra từ các thí nghiệm của giáo phái.",
          "image": "",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "job-1767729505108-i8h2vf8qp",
                "name": "Cuồng Chiến",
                "nameKr": "초보자",
                "icon": "🔨",
                "levelReq": 1,
                "branch": "main",
                "description": "Ma giáo (31 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "귀화무기",
                    "name": "귀화무기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_01_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀화무기"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기를 끌어올려 무기에 집중한다. 일반공격만 강화되며 무공에는 적용되지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "대막혈조",
                    "name": "대막혈조",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass1_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "대막혈조"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "조 무기 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "영세전륜",
                    "name": "영세전륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "영세전륜"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "륜 무기 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "용화각진",
                    "name": "용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon180.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s180_1.jpg",
                    "description": [
                      {
                        "이름": "용화각진"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "손톱의 검기로 바람을 찢는 날카로운 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "철포극침",
                    "name": "철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_23.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10404.jpg",
                    "description": [
                      {
                        "이름": "철포극침"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "륜의 회전력을 이용해 날카로운 기를 횡으로 수차례 긋는다."
                      }
                    ]
                  },
                  {
                    "id": "뇌진격동",
                    "name": "뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon200.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s200_1.jpg",
                    "description": [
                      {
                        "이름": "뇌진격동"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근해 기습공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천류선마",
                    "name": "천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_21.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10406.jpg",
                    "description": [
                      {
                        "이름": "천류선마"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "해독술",
                    "name": "해독술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon220.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s220_1.jpg",
                    "description": [
                      {
                        "이름": "해독술"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "중독에 걸렸을 경우 해돌할 수 있으며 무공의 수치에 따라 맹독도 채독할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "진공탄강",
                    "name": "진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10408.jpg",
                    "description": [
                      {
                        "이름": "진공탄강"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 정지되며 강력한 방어력으로 기본공격만 가능하다. 재시전 시 유지상태 해제 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "은둔술",
                    "name": "은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon230.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s230_1.jpg",
                    "description": [
                      {
                        "이름": "은둔술"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "회격피벽",
                    "name": "회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon240.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s240_1.jpg",
                    "description": [
                      {
                        "이름": "회격피벽"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "풍운뇌격",
                    "name": "풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10211i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10211_1.jpg",
                    "description": [
                      {
                        "이름": "풍운뇌격"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "분광무흔",
                    "name": "분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412.jpg",
                    "description": [
                      {
                        "이름": "분광무흔"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회전력을 극대화시킨 륜의 칼날로 전방의 적을 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]파해술",
                    "name": "[太]파해술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13201.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13201.gif",
                    "description": [
                      {
                        "이름": "[太]파해술"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 약점을 파해하여 확률적으로 치명타 피해를 입힌다. 단, 사람에게는 통하지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]용화각진",
                    "name": "[太]용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13203.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13202.gif",
                    "description": [
                      {
                        "이름": "[太]용화각진"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용의 발톱과 같은 날카로운 공격을 2회 가한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]철포극침",
                    "name": "[太]철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13403.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13403.gif",
                    "description": [
                      {
                        "이름": "[太]철포극침"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜을 횡으로 3회 연속으로 휘두른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]회격피벽",
                    "name": "[太]회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13204.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13204.gif",
                    "description": [
                      {
                        "이름": "[太]회격피벽"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원이 일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]뇌진격동",
                    "name": "[太]뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.gif",
                    "description": [
                      {
                        "이름": "[太]뇌진격동"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근 해 기습공격을 가하고 번개를 불러내 추가 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]천류선마",
                    "name": "[太]천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.gif",
                    "description": [
                      {
                        "이름": "[太]천류선마"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 커다란 2개의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]진공탄강",
                    "name": "[太]진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.gif",
                    "description": [
                      {
                        "이름": "[太]진공탄강"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강기로 몸을 감싸 공격 당할 시 확률적으로 늘어난 무적시간을 가진다. 단 무공이 유지되는 동안은 달릴 수 없다."
                      }
                    ]
                  },
                  {
                    "id": "[太]풍운뇌격",
                    "name": "[太]풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13209.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13209.gif",
                    "description": [
                      {
                        "이름": "[太]풍운뇌격"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강하게 연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "[太]분광무흔",
                    "name": "[太]분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13410_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13410.gif",
                    "description": [
                      {
                        "이름": "[太]분광무흔"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 차륜을 형성하여 천천히 전진시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]은둔술",
                    "name": "[太]은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13211.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13211.gif",
                    "description": [
                      {
                        "이름": "[太]은둔술"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다. 추가로 은둔 동안 피해가 감소된다."
                      }
                    ]
                  },
                  {
                    "id": "묵룡장",
                    "name": "묵룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05i.jpg",
                    "description": [
                      {
                        "이름": "묵룡장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "능연각",
                    "name": "능연각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "능연각"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "흡성대법",
                    "name": "흡성대법",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03i.jpg",
                    "description": [
                      {
                        "이름": "흡성대법"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "멸천장",
                    "name": "멸천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04i.jpg",
                    "description": [
                      {
                        "이름": "멸천장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "job-1767729505108-7uomtqf8x",
                "name": "Cuồng Chiến",
                "nameKr": "숙련자",
                "icon": "🔨",
                "levelReq": 60,
                "branch": "main",
                "description": "Ma Giáo (13 skills)",
                "skills": [
                  {
                    "id": "반혈승체",
                    "name": "반혈승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "반혈승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 거꾸로 돌려 체력을 증진시키는 마공, 체력의 최대값이 상승한다. 명교무공."
                      }
                    ]
                  },
                  {
                    "id": "역혈기공",
                    "name": "역혈기공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "역혈기공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 막고 응축하여 귀력을 상승시키는 무공, 귀력의 최대값이 상승한다. 명교무공"
                      }
                    ]
                  },
                  {
                    "id": "분영잔살",
                    "name": "분영잔살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_601.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_601.gif",
                    "description": [
                      {
                        "이름": "분영잔살"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "좌, 우로 그림자처럼 검은 분신들이 쏘아져나가 적을 타격한다"
                      }
                    ]
                  },
                  {
                    "id": "사선행륜",
                    "name": "사선행륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_602.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_602.gif",
                    "description": [
                      {
                        "이름": "사선행륜"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "갑작스럽게 나타난 두개의 륜이 죽음의 호선을 그린다."
                      }
                    ]
                  },
                  {
                    "id": "영왕축수",
                    "name": "영왕축수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_69.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_69.gif",
                    "description": [
                      {
                        "이름": "영왕축수"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "영왕의 축복을 받아 속성 공격을 받으면 속성을 무시하며, 피해를 입을 때마다 상대에게 피해를 반사한다.(일부 속성 제외)"
                      }
                    ]
                  },
                  {
                    "id": "묵뢰흑신",
                    "name": "묵뢰흑신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_761.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_761.gif",
                    "description": [
                      {
                        "이름": "묵뢰흑신"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "검은 낙뢰를 머금은 손으로 베고 찔러, 적들을 섬멸한다."
                      }
                    ]
                  },
                  {
                    "id": "쌍마환참",
                    "name": "쌍마환참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_762.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_762.gif",
                    "description": [
                      {
                        "이름": "쌍마환참"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "시전자의 공격과 함께 죽음의 그림자가 목표를 덮치며 총 3차례 배어낸다."
                      }
                    ]
                  },
                  {
                    "id": "흑사질독",
                    "name": "흑사질독",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_83.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_83.gif",
                    "description": [
                      {
                        "이름": "흑사질독"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암흑의 기운으로 몸을 둘러싸고 모든 독에 면역이 되며 동시에 모든 공격에 확률적으로 흑사독을 전염시킨다."
                      }
                    ]
                  },
                  {
                    "id": "역풍난마",
                    "name": "역풍난마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_901.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_901.gif",
                    "description": [
                      {
                        "이름": "역풍난마"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "역병의 기운을 품은 칼날의 질풍이 3차례 휘몰아 친다."
                      }
                    ]
                  },
                  {
                    "id": "금마광륜",
                    "name": "금마광륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_902.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_902.gif",
                    "description": [
                      {
                        "이름": "금마광륜"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "황금빛 륜과 함께 하늘로 떠오르는 순간 모래를 머금은 용권풍이 적들을 몰아 친다."
                      }
                    ]
                  },
                  {
                    "id": "천근광뢰",
                    "name": "천근광뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_97.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_97.gif",
                    "description": [
                      {
                        "이름": "천근광뢰"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘로 뛰어 올라 적의 시선을 빼앗고서는 어느샌가 적의 곁에 나타나 숨통을 끊는다."
                      }
                    ]
                  },
                  {
                    "id": "절명위일",
                    "name": "절명위일",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1041.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1041.gif",
                    "description": [
                      {
                        "이름": "절명위일"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사신 이펙트가 소환되고 사신의 낫과도 같은 이펙트가 발생."
                      }
                    ]
                  },
                  {
                    "id": "사신윤무",
                    "name": "사신윤무",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1042.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1042.gif",
                    "description": [
                      {
                        "이름": "사신윤무"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "소환된 사신이 죽음의 낫으로 전방을 두 차례 거칠게 베어낸다."
                      }
                    ]
                  }
                ],
                "parentId": "job-1767729505108-i8h2vf8qp",
                "order": 0
              },
              {
                "id": "job-1767729505108-8lb4189qg",
                "name": "Cuồng Chiến",
                "nameKr": "전문가",
                "icon": "🔨",
                "levelReq": 110,
                "branch": "main",
                "description": "Hoán cốt thoát thai: Ma giáo (3 skills)",
                "skills": [
                  {
                    "id": "강시연성",
                    "name": "강시연성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "강시연성"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "마령장",
                    "name": "마령장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02i.jpg",
                    "description": [
                      {
                        "이름": "마령장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 순간적인 타격을 입힌다."
                      }
                    ]
                  }
                ],
                "parentId": "job-1767729505108-7uomtqf8x",
                "order": 0
              },
              {
                "id": "job-1767729505108-z23xng08x",
                "name": "Huyết Linh",
                "nameKr": "달인",
                "icon": "🔨",
                "levelReq": 130,
                "branch": "main",
                "description": "Hóa cảnh: Ma giáo (5 skills)",
                "skills": [
                  {
                    "id": "교리심취",
                    "name": "교리심취",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130i.jpg",
                    "description": [
                      {
                        "이름": "교리심취"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다. (사용 중 다른 행동 시 자동 해제, 무공 등급 당 분노MAX치, 분노회복량 증가)"
                      }
                    ]
                  },
                  {
                    "id": "암향표",
                    "name": "암향표",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_133.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_133.gif",
                    "description": [
                      {
                        "이름": "암향표"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "섬전과 같은 분신을 쏘아내어 주변을 휩쓴다. (확률적으로 암흑 속성 발동)"
                      }
                    ]
                  },
                  {
                    "id": "섬진투",
                    "name": "섬진투",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_136.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_136.gif",
                    "description": [
                      {
                        "이름": "섬진투"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "수많은 분신들이 어둠속에서 4차례 공격한다. (확률적으로 혼란 속성 발동)"
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "분독쇄신",
                    "name": "분독쇄신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_78.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "분독쇄신"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "아사신의 형제를 소환하여 독을 뿌린다."
                      }
                    ]
                  }
                ],
                "parentId": "job-1767729505108-8lb4189qg",
                "order": 0
              }
            ]
          }
        },
        {
          "id": "class-1767729660738-zfzme6ru5",
          "name": "Cận Vệ",
          "nameKr": "",
          "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_v2/information/basic/img_assassin02.jpg",
          "type": "",
          "description": "Thành thạo sử dụng đao và ám khí, Là thành viên của đội quân tinh nhuệ trực thuộc Sultan, với khả năng chiến đấu đơn lẻ và thực hiện các nhiệm vụ đặc biệt",
          "image": "",
          "careerPath": {
            "branching": true,
            "jobs": [
              {
                "id": "job-1767729660738-vz1da91ho",
                "name": "Sát Thủ",
                "nameKr": "초보자",
                "icon": "🗡️",
                "levelReq": 1,
                "branch": "main",
                "description": "Ma giáo (31 skills)",
                "skills": [
                  {
                    "id": "경공",
                    "name": "경공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon10.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10_1.jpg",
                    "description": [
                      {
                        "이름": "경공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "빠르게 이동이 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "허공답보",
                    "name": "허공답보",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s20_1.jpg",
                    "description": [
                      {
                        "이름": "허공답보"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "높은 곳으로 뛰어오를 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "운기조식",
                    "name": "운기조식",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon30.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s30_1.jpg",
                    "description": [
                      {
                        "이름": "운기조식"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "장풍",
                    "name": "장풍",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon40.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s40_1.jpg",
                    "description": [
                      {
                        "이름": "장풍"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "귀화무기",
                    "name": "귀화무기",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_01_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "귀화무기"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기를 끌어올려 무기에 집중한다. 일반공격만 강화되며 무공에는 적용되지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "대막혈조",
                    "name": "대막혈조",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass1_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "대막혈조"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "조 무기 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "영세전륜",
                    "name": "영세전륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "영세전륜"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "륜 무기 장착했을 경우 공격력이 자동 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "용화각진",
                    "name": "용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon180.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s180_1.jpg",
                    "description": [
                      {
                        "이름": "용화각진"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "손톱의 검기로 바람을 찢는 날카로운 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "철포극침",
                    "name": "철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_23.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10404.jpg",
                    "description": [
                      {
                        "이름": "철포극침"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "륜의 회전력을 이용해 날카로운 기를 횡으로 수차례 긋는다."
                      }
                    ]
                  },
                  {
                    "id": "뇌진격동",
                    "name": "뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon200.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s200_1.jpg",
                    "description": [
                      {
                        "이름": "뇌진격동"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근해 기습공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "천류선마",
                    "name": "천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_21.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10406.jpg",
                    "description": [
                      {
                        "이름": "천류선마"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "해독술",
                    "name": "해독술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon220.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s220_1.jpg",
                    "description": [
                      {
                        "이름": "해독술"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "중독에 걸렸을 경우 해돌할 수 있으며 무공의 수치에 따라 맹독도 채독할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "진공탄강",
                    "name": "진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/p_20.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10408.jpg",
                    "description": [
                      {
                        "이름": "진공탄강"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정시간 동안 정지되며 강력한 방어력으로 기본공격만 가능하다. 재시전 시 유지상태 해제 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "은둔술",
                    "name": "은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon230.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s230_1.jpg",
                    "description": [
                      {
                        "이름": "은둔술"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "회격피벽",
                    "name": "회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon240.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s240_1.jpg",
                    "description": [
                      {
                        "이름": "회격피벽"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "풍운뇌격",
                    "name": "풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10211i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s10211_1.jpg",
                    "description": [
                      {
                        "이름": "풍운뇌격"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "분광무흔",
                    "name": "분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412i.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/10412.jpg",
                    "description": [
                      {
                        "이름": "분광무흔"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "회전력을 극대화시킨 륜의 칼날로 전방의 적을 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]파해술",
                    "name": "[太]파해술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13201.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13201.gif",
                    "description": [
                      {
                        "이름": "[太]파해술"
                      },
                      {
                        "공력": "65"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "상대의 약점을 파해하여 확률적으로 치명타 피해를 입힌다. 단, 사람에게는 통하지 않는다."
                      }
                    ]
                  },
                  {
                    "id": "[太]용화각진",
                    "name": "[太]용화각진",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13203.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13202.gif",
                    "description": [
                      {
                        "이름": "[太]용화각진"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용의 발톱과 같은 날카로운 공격을 2회 가한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]철포극침",
                    "name": "[太]철포극침",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13403.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13403.gif",
                    "description": [
                      {
                        "이름": "[太]철포극침"
                      },
                      {
                        "공력": "72"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜을 횡으로 3회 연속으로 휘두른다."
                      }
                    ]
                  },
                  {
                    "id": "[太]회격피벽",
                    "name": "[太]회격피벽",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13204.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13204.gif",
                    "description": [
                      {
                        "이름": "[太]회격피벽"
                      },
                      {
                        "공력": "79"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신과 무리원이 일정 시간 동안 공격을 회피할 확률이 상승한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]뇌진격동",
                    "name": "[太]뇌진격동",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13206.gif",
                    "description": [
                      {
                        "이름": "[太]뇌진격동"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "번개와 같은 극도의 민첩함으로 접근 해 기습공격을 가하고 번개를 불러내 추가 타격을 입힌다."
                      }
                    ]
                  },
                  {
                    "id": "[太]천류선마",
                    "name": "[太]천류선마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13407.gif",
                    "description": [
                      {
                        "이름": "[太]천류선마"
                      },
                      {
                        "공력": "86"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "맹렬히 회전하는 륜 형태의 커다란 2개의 기를 전방으로 던져 공격한다."
                      }
                    ]
                  },
                  {
                    "id": "[太]진공탄강",
                    "name": "[太]진공탄강",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/s13408.gif",
                    "description": [
                      {
                        "이름": "[太]진공탄강"
                      },
                      {
                        "공력": "93"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강기로 몸을 감싸 공격 당할 시 확률적으로 늘어난 무적시간을 가진다. 단 무공이 유지되는 동안은 달릴 수 없다."
                      }
                    ]
                  },
                  {
                    "id": "[太]풍운뇌격",
                    "name": "[太]풍운뇌격",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13209.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13209.gif",
                    "description": [
                      {
                        "이름": "[太]풍운뇌격"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강하게 연속으로 할퀴고 찌른 후 재빠르게 뒤로 빠진다."
                      }
                    ]
                  },
                  {
                    "id": "[太]분광무흔",
                    "name": "[太]분광무흔",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13410_1.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13410.gif",
                    "description": [
                      {
                        "이름": "[太]분광무흔"
                      },
                      {
                        "공력": "100"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "거대한 차륜을 형성하여 천천히 전진시킨다."
                      }
                    ]
                  },
                  {
                    "id": "[太]은둔술",
                    "name": "[太]은둔술",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon13211.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/skill13211.gif",
                    "description": [
                      {
                        "이름": "[太]은둔술"
                      },
                      {
                        "공력": "107"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자신의 몸을 숨긴채 이동할 수 있다. 추가로 은둔 동안 피해가 감소된다."
                      }
                    ]
                  },
                  {
                    "id": "묵룡장",
                    "name": "묵룡장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_05i.jpg",
                    "description": [
                      {
                        "이름": "묵룡장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "용 모양의 장풍으로 원거리 공격을 가한다."
                      }
                    ]
                  },
                  {
                    "id": "능연각",
                    "name": "능연각",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/S0304.jpg",
                    "description": [
                      {
                        "이름": "능연각"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "공중에서 한번 더 도약을 할 수 있으며 달인의 경지에 이르면 공격도 가능하다."
                      }
                    ]
                  },
                  {
                    "id": "흡성대법",
                    "name": "흡성대법",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_03i.jpg",
                    "description": [
                      {
                        "이름": "흡성대법"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "자연의 기운을 끌어 모아 체력과 귀력을 회복한다."
                      }
                    ]
                  },
                  {
                    "id": "멸천장",
                    "name": "멸천장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all1_04i.jpg",
                    "description": [
                      {
                        "이름": "멸천장"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘의 기운으로 상대방의 개인버프무공을 해제 시킨다."
                      }
                    ]
                  }
                ],
                "parentId": null,
                "order": 0
              },
              {
                "id": "job-1767729660738-k1hqc8qkn",
                "name": "Sát Thủ",
                "nameKr": "숙련자",
                "icon": "🗡️",
                "levelReq": 60,
                "branch": "main",
                "description": "Ma Giáo (13 skills)",
                "skills": [
                  {
                    "id": "반혈승체",
                    "name": "반혈승체",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "반혈승체"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 거꾸로 돌려 체력을 증진시키는 마공, 체력의 최대값이 상승한다. 명교무공."
                      }
                    ]
                  },
                  {
                    "id": "역혈기공",
                    "name": "역혈기공",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all2_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "역혈기공"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "진기의 흐름을 막고 응축하여 귀력을 상승시키는 무공, 귀력의 최대값이 상승한다. 명교무공"
                      }
                    ]
                  },
                  {
                    "id": "분영잔살",
                    "name": "분영잔살",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_601.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_601.gif",
                    "description": [
                      {
                        "이름": "분영잔살"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "좌, 우로 그림자처럼 검은 분신들이 쏘아져나가 적을 타격한다"
                      }
                    ]
                  },
                  {
                    "id": "사선행륜",
                    "name": "사선행륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_602.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_602.gif",
                    "description": [
                      {
                        "이름": "사선행륜"
                      },
                      {
                        "공력": "60"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "갑작스럽게 나타난 두개의 륜이 죽음의 호선을 그린다."
                      }
                    ]
                  },
                  {
                    "id": "영왕축수",
                    "name": "영왕축수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_69.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_69.gif",
                    "description": [
                      {
                        "이름": "영왕축수"
                      },
                      {
                        "공력": "69"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "영왕의 축복을 받아 속성 공격을 받으면 속성을 무시하며, 피해를 입을 때마다 상대에게 피해를 반사한다.(일부 속성 제외)"
                      }
                    ]
                  },
                  {
                    "id": "묵뢰흑신",
                    "name": "묵뢰흑신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_761.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_761.gif",
                    "description": [
                      {
                        "이름": "묵뢰흑신"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "검은 낙뢰를 머금은 손으로 베고 찔러, 적들을 섬멸한다."
                      }
                    ]
                  },
                  {
                    "id": "쌍마환참",
                    "name": "쌍마환참",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_762.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_762.gif",
                    "description": [
                      {
                        "이름": "쌍마환참"
                      },
                      {
                        "공력": "76"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "시전자의 공격과 함께 죽음의 그림자가 목표를 덮치며 총 3차례 배어낸다."
                      }
                    ]
                  },
                  {
                    "id": "흑사질독",
                    "name": "흑사질독",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_83.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_83.gif",
                    "description": [
                      {
                        "이름": "흑사질독"
                      },
                      {
                        "공력": "83"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "암흑의 기운으로 몸을 둘러싸고 모든 독에 면역이 되며 동시에 모든 공격에 확률적으로 흑사독을 전염시킨다."
                      }
                    ]
                  },
                  {
                    "id": "역풍난마",
                    "name": "역풍난마",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_901.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_901.gif",
                    "description": [
                      {
                        "이름": "역풍난마"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "역병의 기운을 품은 칼날의 질풍이 3차례 휘몰아 친다."
                      }
                    ]
                  },
                  {
                    "id": "금마광륜",
                    "name": "금마광륜",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_902.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_902.gif",
                    "description": [
                      {
                        "이름": "금마광륜"
                      },
                      {
                        "공력": "90"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "황금빛 륜과 함께 하늘로 떠오르는 순간 모래를 머금은 용권풍이 적들을 몰아 친다."
                      }
                    ]
                  },
                  {
                    "id": "천근광뢰",
                    "name": "천근광뢰",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_97.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_97.gif",
                    "description": [
                      {
                        "이름": "천근광뢰"
                      },
                      {
                        "공력": "97"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "하늘로 뛰어 올라 적의 시선을 빼앗고서는 어느샌가 적의 곁에 나타나 숨통을 끊는다."
                      }
                    ]
                  },
                  {
                    "id": "절명위일",
                    "name": "절명위일",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1041.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1041.gif",
                    "description": [
                      {
                        "이름": "절명위일"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "사신 이펙트가 소환되고 사신의 낫과도 같은 이펙트가 발생."
                      }
                    ]
                  },
                  {
                    "id": "사신윤무",
                    "name": "사신윤무",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1042.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass2_1042.gif",
                    "description": [
                      {
                        "이름": "사신윤무"
                      },
                      {
                        "공력": "104"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "소환된 사신이 죽음의 낫으로 전방을 두 차례 거칠게 베어낸다."
                      }
                    ]
                  }
                ],
                "parentId": "job-1767729660738-vz1da91ho",
                "order": 0
              },
              {
                "id": "job-1767729660738-bsty8jv8k",
                "name": "Sát Thủ",
                "nameKr": "전문가",
                "icon": "🗡️",
                "levelReq": 110,
                "branch": "main",
                "description": "Hoán cốt thoát thai: Ma giáo (3 skills)",
                "skills": [
                  {
                    "id": "강시연성",
                    "name": "강시연성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_01.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "강시연성"
                      },
                      {
                        "공력": "115"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "자신의 몸을 기로 감싸 돌처럼 단단하게 만든다."
                      }
                    ]
                  },
                  {
                    "id": "무력답수",
                    "name": "무력답수",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/sicon41104.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg.jpg",
                    "description": [
                      {
                        "이름": "무력답수"
                      },
                      {
                        "공력": "120"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "내공[Passive]"
                      },
                      {
                        "내용": "허공답보 후 일반공격 및 무공을 펼칠 수 있다."
                      }
                    ]
                  },
                  {
                    "id": "마령장",
                    "name": "마령장",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all3_02i.jpg",
                    "description": [
                      {
                        "이름": "마령장"
                      },
                      {
                        "공력": "125"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "강력한 기를 용의 형상으로 승화시켜 순간적인 타격을 입힌다."
                      }
                    ]
                  }
                ],
                "parentId": "job-1767729660738-k1hqc8qkn",
                "order": 0
              },
              {
                "id": "job-1767729660738-rqyateaya",
                "name": "Sát Linh",
                "nameKr": "달인",
                "icon": "🗡️",
                "levelReq": 130,
                "branch": "main",
                "description": "Hóa cảnh: Ma giáo (5 skills)",
                "skills": [
                  {
                    "id": "교리심취",
                    "name": "교리심취",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/all4_130i.jpg",
                    "description": [
                      {
                        "이름": "교리심취"
                      },
                      {
                        "공력": "130"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "내면의 기를 끌어올려 분노로 승화시킨다. (사용 중 다른 행동 시 자동 해제, 무공 등급 당 분노MAX치, 분노회복량 증가)"
                      }
                    ]
                  },
                  {
                    "id": "암향표",
                    "name": "암향표",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_133.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_133.gif",
                    "description": [
                      {
                        "이름": "암향표"
                      },
                      {
                        "공력": "133"
                      },
                      {
                        "무기종류": "륜"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "섬전과 같은 분신을 쏘아내어 주변을 휩쓴다. (확률적으로 암흑 속성 발동)"
                      }
                    ]
                  },
                  {
                    "id": "섬진투",
                    "name": "섬진투",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_136.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/ass4_136.gif",
                    "description": [
                      {
                        "이름": "섬진투"
                      },
                      {
                        "공력": "136"
                      },
                      {
                        "무기종류": "조"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "수많은 분신들이 어둠속에서 4차례 공격한다. (확률적으로 혼란 속성 발동)"
                      }
                    ]
                  },
                  {
                    "id": "태화각성",
                    "name": "태화각성",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_51.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "태화각성"
                      },
                      {
                        "공력": "140"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "태화노군으로 각성하여 공격력이 상승하지만 체력과 방어력이 급감한다."
                      }
                    ]
                  },
                  {
                    "id": "분독쇄신",
                    "name": "분독쇄신",
                    "icon": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/gh_home_skill_78.jpg",
                    "animation": "https://mgameimage.gscdn.com/mgamezzang/games/hon_cms/military/noimg2.jpg",
                    "description": [
                      {
                        "이름": "분독쇄신"
                      },
                      {
                        "공력": "143"
                      },
                      {
                        "무기종류": "공용"
                      },
                      {
                        "계열": "외공[Active]"
                      },
                      {
                        "내용": "아사신의 형제를 소환하여 독을 뿌린다."
                      }
                    ]
                  }
                ],
                "parentId": "job-1767729660738-bsty8jv8k",
                "order": 0
              }
            ]
          }
        }
      ]
    }
  ],
  "app": {
    "title": "SSO Skill Previewer - VI",
    "copyright": "© 2026"
  },
  "ui": {
    "skillTypes": {
      "active": {
        "label": "Active"
      },
      "passive": {
        "label": "Passive"
      },
      "buff": {
        "label": "Buff"
      }
    }
  }
};

console.log('Game data (vi) loaded via script tag');
