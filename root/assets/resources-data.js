// Resources: world prefab listings for the Resources page (resources.html).
// Read from the Prefab Generation scene on 30 December 2026: the building
// blocks (PhiberBuildingGen.BuildingBlocks) and the set and prop blocks
// (PhiberBuildingGen.OtherBlocks) in Assets/Editor/PhiberBuildingGen.cs.
// Each block listing has shots from the scene and every building prefab in
// the block. Sizes are active renderer bounds in meters (width x height x
// depth). The shots live in assets/img/resources/. Keep the blocks, prefab
// names and sizes in step with the scene.
window.AVBV_RESOURCES = {
  "version": "pass 1",
  "title": "World resources",
  "intro": "World building blocks for Phiber Wire: the building prefabs and set pieces we build the cities from. Every listing shows the prefab in the Unity Prefab Generation scene from several angles, with its size and the scene block it belongs to.",
  "note": "Sizes are active renderer bounds from the Prefab Generation scene, in meters (width x height x depth). The shots are renders of the same scene.",
  "blocks": [
    {
      "id": "start-set",
      "name": "Start Set",
      "tag": "Hand-built · Building Maker Toolset kit",
      "line": "Buildings - Start Set · our own street blocks",
      "lead": "Five street buildings built with the Building Maker Toolset kit. Four are the earlier start-set blocks; _B5 is the new five-storey apartment block, shown in place in the close-up.",
      "scene": "Buildings - Start Set",
      "count": 5,
      "shots": [
        {
          "src": "./assets/img/resources/start-set-closeup.jpg",
          "alt": "Close-up of the Start Set block in the Prefab Generation scene: _B5 in place beside _B4",
          "caption": "Close-up · _B5 in place beside _B4"
        },
        {
          "src": "./assets/img/resources/b5-front.jpg",
          "alt": "_B5 front view: red-brick ground floor with a double glass entrance and cream upper floors",
          "caption": "_B5 · front · double glass entrance"
        },
        {
          "src": "./assets/img/resources/b5-angle.jpg",
          "alt": "_B5 from a higher three-quarter angle: roof cornice, roof bulkhead and side windows",
          "caption": "_B5 · three-quarter angle"
        },
        {
          "src": "./assets/img/resources/b1.jpg",
          "alt": "_B1 start-set block in the Unity scene",
          "caption": "_B1 · start-set block"
        },
        {
          "src": "./assets/img/resources/b2.jpg",
          "alt": "B2 start-set block in the Unity scene",
          "caption": "B2 · start-set block"
        },
        {
          "src": "./assets/img/resources/b3.jpg",
          "alt": "_B3 start-set block in the Unity scene",
          "caption": "_B3 · start-set block"
        },
        {
          "src": "./assets/img/resources/b4.jpg",
          "alt": "_B4 start-set block in the Unity scene",
          "caption": "_B4 · start-set block"
        }
      ],
      "prefabs": [
        {
          "name": "_B1",
          "size": "23.4 x 8.1 x 23 m",
          "note": "Earlier start-set block. Building Maker Toolset kit pieces."
        },
        {
          "name": "B2",
          "size": "17.5 x 4.8 x 24.1 m",
          "note": "Earlier start-set block. Building Maker Toolset kit pieces."
        },
        {
          "name": "_B3",
          "size": "18.4 x 10.6 x 19 m",
          "note": "Earlier start-set block. L-corner kit layout with interior pieces."
        },
        {
          "name": "_B4",
          "size": "18.4 x 7.2 x 15.4 m",
          "note": "Earlier start-set block. Building Maker Toolset kit pieces."
        },
        {
          "name": "_B5",
          "size": "20.8 x 19.4 x 15.4 m",
          "note": "New five-storey apartment block. Red-brick ground floor, cream upper floors, double glass entrance, roof cornice, downpipe, air conditioners and fuse boxes."
        }
      ]
    },
    {
      "id": "skyscrapers",
      "name": "Skyscrapers",
      "tag": "Office towers · business core",
      "line": "Buildings - Skyscrapers · the tall corporate pair",
      "lead": "Two tall office towers for the business core: the Atlanta corporate office and the Singapore skyscraper.",
      "scene": "Buildings - Skyscrapers",
      "count": 2,
      "shots": [
        {
          "src": "./assets/img/resources/skyscrapers-atlanta.jpg",
          "alt": "Atlanta corporate office tower in the Prefab Generation scene",
          "caption": "Atlanta corporate office · from the front"
        },
        {
          "src": "./assets/img/resources/skyscrapers-singapore.jpg",
          "alt": "Singapore skyscraper in the Prefab Generation scene",
          "caption": "Singapore skyscraper · three-quarter angle"
        }
      ],
      "prefabs": [
        {
          "name": "Atlanta_Corporate_Office",
          "size": "60.8 x 212.1 x 96.9 m"
        },
        {
          "name": "Singapore_Skyscraper",
          "size": "59.3 x 105.8 x 56.4 m"
        }
      ]
    },
    {
      "id": "towers",
      "name": "Towers",
      "tag": "Mid-rise and high-rise city blocks",
      "line": "Buildings - Towers · Block Editor pack",
      "lead": "Nine city blocks from the Block Editor pack: a corner shop, a liquor store and seven towers (PH_Tower_01 to PH_Tower_07).",
      "scene": "Buildings - Towers",
      "count": 9,
      "shots": [
        {
          "src": "./assets/img/resources/towers-01.jpg",
          "alt": "PH_Tower_01 in the Towers row of the Prefab Generation scene",
          "caption": "PH_Tower_01 · from the front"
        },
        {
          "src": "./assets/img/resources/towers-07.jpg",
          "alt": "PH_Tower_07 in the Towers row of the Prefab Generation scene",
          "caption": "PH_Tower_07 · three-quarter angle"
        }
      ],
      "prefabs": [
        {
          "name": "PH_Building_CornerShop",
          "size": "7.1 x 3.2 x 2.5 m"
        },
        {
          "name": "PH_Building_LiquorStore",
          "size": "11.3 x 5.6 x 17 m"
        },
        {
          "name": "PH_Tower_01",
          "size": "36.6 x 163.3 x 27.4 m"
        },
        {
          "name": "PH_Tower_02",
          "size": "49.7 x 127.9 x 49.7 m"
        },
        {
          "name": "PH_Tower_03",
          "size": "44.6 x 97.4 x 38 m"
        },
        {
          "name": "PH_Tower_04",
          "size": "38.4 x 132.6 x 38.1 m"
        },
        {
          "name": "PH_Tower_05",
          "size": "42.8 x 260.2 x 42.8 m"
        },
        {
          "name": "PH_Tower_06",
          "size": "42.5 x 103.4 x 51.3 m"
        },
        {
          "name": "PH_Tower_07",
          "size": "23.7 x 55.7 x 27.7 m"
        }
      ]
    },
    {
      "id": "skyline",
      "name": "Skyline",
      "tag": "Backdrop stock · far horizon",
      "line": "Buildings - Skyline · night skyline packs",
      "lead": "Twenty background buildings for the far edge of the craters: Asian skyline block groups, night-lit towers and the low-poly night city skyline.",
      "scene": "Buildings - Skyline",
      "count": 20,
      "shots": [
        {
          "src": "./assets/img/resources/skyline-asian.jpg",
          "alt": "Asian skyline background buildings in the Prefab Generation scene",
          "caption": "Asian skyline · background buildings"
        },
        {
          "src": "./assets/img/resources/skyline-night.jpg",
          "alt": "Low-poly night city skyline in the Prefab Generation scene",
          "caption": "Night city skyline · low-poly group"
        }
      ],
      "prefabs": [
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1",
          "size": "89.9 x 182.4 x 37.7 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_001",
          "size": "36.6 x 163.3 x 27.4 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_002",
          "size": "49.7 x 127.9 x 49.7 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_003",
          "size": "44.6 x 97.4 x 38 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_004",
          "size": "63.8 x 123.7 x 25.5 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_005",
          "size": "27.2 x 90.1 x 29.6 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_006",
          "size": "38.4 x 132.6 x 38.1 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_007",
          "size": "56 x 150.5 x 44.4 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_008",
          "size": "42.8 x 260.2 x 42.8 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDINGS_1_009",
          "size": "61.5 x 300.5 x 46.5 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2",
          "size": "65 x 235.6 x 92.6 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_001",
          "size": "42.5 x 103.4 x 51.3 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_002",
          "size": "80.5 x 71.9 x 25.3 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_003",
          "size": "38.7 x 75.9 x 20.7 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_004",
          "size": "38 x 66.3 x 78 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_005",
          "size": "74.5 x 95 x 25.4 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_006",
          "size": "23.7 x 55.7 x 27.7 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_007",
          "size": "56.1 x 192.5 x 52.1 m"
        },
        {
          "name": "SM_Asian_Skyline_BACKGROUND_BUILDING_2_008",
          "size": "44.9 x 180.6 x 44.8 m"
        },
        {
          "name": "SM_Night_City_Skyline",
          "size": "35.3 x 14.8 x 31.2 m"
        }
      ]
    },
    {
      "id": "abandoned-district",
      "name": "Abandoned District",
      "tag": "Ruined shells · dead zones",
      "line": "Buildings - Abandoned District · LeartesStudios pack",
      "lead": "Twenty-one ruined buildings from the Abandoned District pack: broken shells, gutted floors and collapsed frames for the dead zones.",
      "scene": "Buildings - Abandoned District",
      "count": 21,
      "shots": [
        {
          "src": "./assets/img/resources/abandoned-02.jpg",
          "alt": "PF_Building2 ruined building shell in the Prefab Generation scene",
          "caption": "PF_Building2 · ruined shell"
        },
        {
          "src": "./assets/img/resources/abandoned-06.jpg",
          "alt": "PF_Building6 ruined building shell in the Prefab Generation scene",
          "caption": "PF_Building6 · gutted floors"
        }
      ],
      "prefabs": [
        {
          "name": "PF_Building1",
          "size": "29.3 x 47.5 x 18.5 m"
        },
        {
          "name": "PF_Building2",
          "size": "35 x 54.3 x 24.3 m"
        },
        {
          "name": "PF_Building3",
          "size": "40.7 x 41.5 x 24 m"
        },
        {
          "name": "PF_Building4",
          "size": "31.8 x 41.5 x 31.1 m"
        },
        {
          "name": "PF_Building5",
          "size": "44.3 x 36.3 x 16 m"
        },
        {
          "name": "PF_Building6",
          "size": "56.7 x 29.6 x 23.9 m"
        },
        {
          "name": "PF_Building7",
          "size": "46.1 x 79.7 x 52.8 m"
        },
        {
          "name": "PF_Building8",
          "size": "14 x 35.5 x 57.1 m"
        },
        {
          "name": "PF_Building9",
          "size": "42.3 x 94.2 x 49.1 m"
        },
        {
          "name": "PF_Building10",
          "size": "48.6 x 45 x 54.8 m"
        },
        {
          "name": "PF_Building11",
          "size": "31.7 x 38.5 x 31.1 m"
        },
        {
          "name": "PF_Building12",
          "size": "33.7 x 46.6 x 26.6 m"
        },
        {
          "name": "PF_Building13",
          "size": "32.6 x 49 x 42.2 m"
        },
        {
          "name": "PF_Building14",
          "size": "13.4 x 35.4 x 56.8 m"
        },
        {
          "name": "PF_Building15",
          "size": "33.8 x 44.4 x 38.8 m"
        },
        {
          "name": "PF_Building16",
          "size": "20.3 x 31.1 x 32.7 m"
        },
        {
          "name": "PF_Building17",
          "size": "48.7 x 51.5 x 57 m"
        },
        {
          "name": "PF_Building18",
          "size": "35.4 x 55 x 28.9 m"
        },
        {
          "name": "PF_Building19",
          "size": "63.2 x 46 x 47 m"
        },
        {
          "name": "PF_Building20",
          "size": "64.6 x 26.9 x 33.7 m"
        },
        {
          "name": "PF_Building21",
          "size": "72 x 37.8 x 14.3 m"
        }
      ]
    },
    {
      "id": "industrial-set",
      "name": "Industrial Set",
      "tag": "Brick workshops · warehouses",
      "line": "Buildings - Industrial Set · Modular Industrial Set",
      "lead": "Seven modular industrial buildings from the Modular Industrial Set composite pack: brick workshops, warehouses and sheds.",
      "scene": "Buildings - Industrial Set",
      "count": 7,
      "shots": [
        {
          "src": "./assets/img/resources/industrial-00.jpg",
          "alt": "Example_Building_00 brick industrial building in the Prefab Generation scene",
          "caption": "Example_Building_00 · brick workshop"
        },
        {
          "src": "./assets/img/resources/industrial-01.jpg",
          "alt": "Example_Building_01 industrial building in the Prefab Generation scene",
          "caption": "Example_Building_01 · workshop and yard"
        }
      ],
      "prefabs": [
        {
          "name": "Example_Building_00",
          "size": "20 x 8.7 x 15 m"
        },
        {
          "name": "Example_Building_01",
          "size": "25 x 10.9 x 25 m"
        },
        {
          "name": "Example_Building_02",
          "size": "30 x 9 x 15 m"
        },
        {
          "name": "Example_Building_03",
          "size": "20 x 8.6 x 10 m"
        },
        {
          "name": "Example_Building_04",
          "size": "15 x 9 x 15 m"
        },
        {
          "name": "Example_Building_05",
          "size": "25.1 x 17.3 x 35 m"
        },
        {
          "name": "Example_Building_06",
          "size": "40 x 6.1 x 25 m"
        }
      ]
    },
    {
      "id": "urban-district",
      "name": "Urban District",
      "tag": "Old workshops · working streets",
      "line": "Buildings - Urban District · Urban District pack",
      "lead": "Six weathered old workshops from the Urban District pack for the working streets of the cities.",
      "scene": "Buildings - Urban District",
      "count": 6,
      "shots": [
        {
          "src": "./assets/img/resources/urban-00.jpg",
          "alt": "sm_OldWorkshop_01_01 in the Prefab Generation scene",
          "caption": "sm_OldWorkshop_01_01 · long brick workshop"
        },
        {
          "src": "./assets/img/resources/urban-02.jpg",
          "alt": "sm_OldWorkshop_01_02 in the Prefab Generation scene",
          "caption": "sm_OldWorkshop_01_02 · corner workshop"
        }
      ],
      "prefabs": [
        {
          "name": "sm_OldWorkshop_01_01",
          "size": "10.6 x 6.4 x 23.4 m"
        },
        {
          "name": "sm_OldWorkshop_01_01_1",
          "size": "10.6 x 6.4 x 23.4 m"
        },
        {
          "name": "sm_OldWorkshop_01_02",
          "size": "9.3 x 6.3 x 11.9 m"
        },
        {
          "name": "sm_OldWorkshop_01_04",
          "size": "7.6 x 4.1 x 12.5 m"
        },
        {
          "name": "sm_OldWorkshop_01_05",
          "size": "10.5 x 6.4 x 23.2 m"
        },
        {
          "name": "sm_OldWorkshop_01_06",
          "size": "5.3 x 3.4 x 11.7 m"
        }
      ]
    },
    {
      "id": "military-airport",
      "name": "Military Airport",
      "tag": "Hangar and gate house",
      "line": "Buildings - Military Airport · FreshCan3D pack",
      "lead": "The airport building and its gate house from the Military Airport pack.",
      "scene": "Buildings - Military Airport",
      "count": 2,
      "shots": [
        {
          "src": "./assets/img/resources/military-hangar.jpg",
          "alt": "SM_Building_01 airport building in the Prefab Generation scene",
          "caption": "SM_Building_01 · airport building"
        },
        {
          "src": "./assets/img/resources/military-gate.jpg",
          "alt": "SM_Gate_Building gate house in the Prefab Generation scene",
          "caption": "SM_Gate_Building · gate house"
        }
      ],
      "prefabs": [
        {
          "name": "SM_Building_01",
          "size": "19.7 x 4.7 x 6.1 m"
        },
        {
          "name": "SM_Gate_Building",
          "size": "5.4 x 3.6 x 5.4 m"
        }
      ]
    },
    {
      "id": "cyberpunk",
      "name": "Cyberpunk",
      "tag": "Dense blocks · pipe runs",
      "line": "Buildings - Cyberpunk · LeartesStudios pack",
      "lead": "Two dense cyberpunk blocks (SM_Build01 and SM_Build03) with pipe runs, dark cladding and green-lit ground floors.",
      "scene": "Buildings - Cyberpunk",
      "count": 2,
      "shots": [
        {
          "src": "./assets/img/resources/cyberpunk-01.jpg",
          "alt": "SM_Build01 cyberpunk block in the Prefab Generation scene",
          "caption": "SM_Build01 · dark corner block"
        },
        {
          "src": "./assets/img/resources/cyberpunk-03.jpg",
          "alt": "SM_Build03 cyberpunk block in the Prefab Generation scene",
          "caption": "SM_Build03 · slim facade block"
        }
      ],
      "prefabs": [
        {
          "name": "SM_Build01",
          "size": "30.5 x 21.9 x 9.5 m"
        },
        {
          "name": "SM_Build03",
          "size": "1.8 x 18.6 x 15.1 m"
        }
      ]
    },
    {
      "id": "import",
      "name": "Import",
      "tag": "Imported towers · brick and concrete",
      "line": "Buildings - Import · imported models",
      "lead": "Two imported towers: the brick and steel Building and the concrete Brutalist_Building.",
      "scene": "Buildings - Import",
      "count": 2,
      "shots": [
        {
          "src": "./assets/img/resources/import-building.jpg",
          "alt": "Building imported tower in the Prefab Generation scene",
          "caption": "Building · brick and steel tower"
        },
        {
          "src": "./assets/img/resources/import-brutalist.jpg",
          "alt": "Brutalist_Building imported model in the Prefab Generation scene",
          "caption": "Brutalist_Building · concrete model"
        }
      ],
      "prefabs": [
        {
          "name": "Building",
          "size": "11.4 x 21.4 x 6.4 m"
        },
        {
          "name": "Brutalist_Building",
          "size": "15.4 x 11.4 x 15.4 m"
        }
      ]
    },
    {
      "id": "background-blocks",
      "name": "Background Blocks",
      "tag": "Distant filler · horizon",
      "line": "Buildings - Background Blocks · distant city pieces",
      "lead": "Four distant filler blocks for the horizon: three distant buildings and BG_Building.",
      "scene": "Buildings - Background Blocks",
      "count": 4,
      "shots": [
        {
          "src": "./assets/img/resources/background-bg.jpg",
          "alt": "BG_Building in the Prefab Generation scene",
          "caption": "BG_Building · pale tower block"
        },
        {
          "src": "./assets/img/resources/background-distant.jpg",
          "alt": "Distant_Building in the Prefab Generation scene",
          "caption": "Distant_Building · night-lit tower"
        }
      ],
      "prefabs": [
        {
          "name": "Distant_Building",
          "size": "20 x 40 x 20 m"
        },
        {
          "name": "Distant_Building_B",
          "size": "20 x 40 x 20 m"
        },
        {
          "name": "Distant_Building_C",
          "size": "20 x 40 x 20 m"
        },
        {
          "name": "BG_Building",
          "size": "28.1 x 77.7 x 28.1 m"
        }
      ]
    }
  ],
  "sets": [
    {
      "name": "Grid Core - Towers",
      "count": 52,
      "names": [
        "BP_cellreceiver-1_2",
        "BP_cellreceiver-1C2",
        "BP_cellreceiver-1C3",
        "BP_cellreceiver-1C4",
        "BP_cellreceiver-1C5",
        "BP_cellreceiver-1C6",
        "BP_cellreceiver-1C_2",
        "BP_cellreceiver-2",
        "BP_cellreceiver-3",
        "BP_cellreceiver-4",
        "BP_cellreceiver-5",
        "BP_cellreceiver-6",
        "BP_celltower-1B_2",
        "BP_celltower-2B_2",
        "BP_celltower-4B_2",
        "BP_celltower-5B_2",
        "BP_SatDish-4_2",
        "BP_SatDish-5_2",
        "BP_SatDish-5B_2",
        "BP_SatDish-5C_2",
        "sm_controlboxes_56",
        "sm_controlboxes_71",
        "sm_controlboxes_86",
        "sm_controlboxes_100",
        "sm_controlboxes_111",
        "sm_controlboxes_137",
        "sm_ladder_88",
        "sm_receiver_group-1_58",
        "sm_receiver_group-1_73",
        "sm_receiver_group-1_90",
        "sm_receiver_group-2_60",
        "sm_receiver_group-2_75",
        "sm_receiver_group-3_62",
        "sm_receiver_group-3_77",
        "sm_receiver_group_102",
        "sm_receiver_group_113",
        "sm_satdishes_139",
        "sm_satdishes_bottom_124",
        "sm_satdishes_short_145",
        "sm_satdishes_short_149",
        "sm_satdishes_top-2_122",
        "sm_towerpole-2_79",
        "sm_towerpole-3_92",
        "sm_towerpole-4_104",
        "sm_towerpole-5_115",
        "sm_towerpole_64",
        "sm_tvtower-1_120",
        "sm_tvtower-1_short_143",
        "sm_tvtower_135",
        "sm_tvtower_short_151",
        "sm_wires_94",
        "sm_wires_106"
      ]
    },
    {
      "name": "Grid Core - Pieces",
      "count": 59,
      "names": [
        "sm_Angle_Bracket-1",
        "sm_Angle_Bracket-2",
        "sm_bolt-1",
        "sm_C_Beam-1",
        "sm_C_Beam-1B",
        "sm_C_Beam-1C",
        "sm_ConcreteBase",
        "sm_Connector-1",
        "sm_Connector-2",
        "sm_floor-1",
        "sm_fuse-1",
        "sm_fuse-2",
        "sm_girder-1",
        "sm_girder-2",
        "sm_girder-3",
        "sm_H_Beam-1",
        "sm_H_Beam-1B",
        "sm_H_Beam-1C",
        "sm_insulator-1",
        "sm_insulator-2",
        "sm_insulator-3",
        "sm_L_Beam-1",
        "sm_L_Beam-1B",
        "sm_L_Beam-1C",
        "sm_L_Beam-3",
        "sm_L_Beam-3B",
        "sm_L_Beam-3C",
        "sm_L_Support-2",
        "sm_L_Support",
        "sm_ladder-1",
        "sm_ladder-2",
        "sm_platform",
        "sm_platform_beam",
        "sm_platform_floor-1",
        "sm_platform_floor-2",
        "sm_SquareBeam-1",
        "sm_SquareBeam-1B",
        "sm_SquareBeam-1C",
        "sm_stairs-1",
        "sm_stairs-2",
        "sm_support_angle-1",
        "sm_SupportPlate-1",
        "sm_SupportPlate-1B",
        "sm_SupportPlate-2",
        "sm_SupportPlate-2B",
        "sm_SupportPlate-3",
        "sm_SupportPlate-3B",
        "sm_SupportPlate-4",
        "sm_SupportPlate-4B",
        "sm_SupportPlate-5",
        "sm_SupportPlate-5B",
        "sm_SupportPlate-6",
        "sm_SupportPlate-6B",
        "sm_SupportPlate-7",
        "sm_SupportPlate-7B",
        "sm_SupportPlate-8",
        "sm_SupportPlate-8B",
        "sm_SupportPlate-9",
        "sm_SupportPlate-9B"
      ]
    },
    {
      "name": "Grid Core - Substation",
      "count": 33,
      "names": [
        "Generator_1",
        "Generator_2",
        "Generator_2B",
        "Generator_3",
        "Generator_4",
        "Generator_5",
        "Generator_5B",
        "Generator_6",
        "Generator_6B",
        "Generator_7",
        "Generator_8",
        "Generator_9",
        "dual_rods_large",
        "dual_rods_small",
        "dual_poles-2",
        "dual_poles-2_curve",
        "dual_poles_1_curve",
        "dual_poles_1_connector",
        "dual_poles_14",
        "cable_1",
        "Generator_5_cable",
        "generator_4_wires",
        "wires_1",
        "wires_2",
        "wires_3",
        "wires_4",
        "wires_5",
        "wires_6",
        "wires_7",
        "wires_8",
        "wires_9",
        "ChainlinkFence",
        "GROUND"
      ]
    },
    {
      "name": "Scaffolding - Pieces",
      "count": 11,
      "names": [
        "Scaffolding_Piece_Plain",
        "Scaffolding_Piece_Red",
        "Scaffolding_Piece_Yellow",
        "Scaffolding_Stairs",
        "Scaffolding_Stairs_Wide",
        "Tarp_1",
        "Tarp_2",
        "Tarp_3",
        "Tarp_4",
        "WoodPlank_Wide",
        "WoodPlank_Narrow"
      ]
    },
    {
      "name": "Street Props - Pieces",
      "count": 25,
      "names": [
        "BikeRack-1",
        "Bikerack-2",
        "BusBench-1",
        "BusBench-2",
        "BusStop-1",
        "BusStop-2",
        "fire_hydrant",
        "LampPost-1",
        "LampPost-2",
        "newspaperbox-1",
        "newspaperbox-2",
        "newspaperbox-3",
        "parking_meter-1",
        "parkingmeter-2",
        "power_box-1",
        "power_pole",
        "powerbox-2",
        "powerbox-3",
        "sm_sign_pole-1",
        "sm_sign_pole-2",
        "sm_sign_pole-3",
        "sm_sign_pole-4",
        "sm_trash-4",
        "sm_trash-4B",
        "sm_trash-4C"
      ]
    },
    {
      "name": "Fuse Boxes - Pieces",
      "count": 14,
      "names": [
        "FuseBox01_URP",
        "FuseBox02_URP",
        "FuseBox03_URP",
        "FuseBox04_URP",
        "FuseBox05_URP",
        "FuseBox06_URP",
        "FuseBox07_URP",
        "FuseBox08_URP",
        "FuseBox09_URP",
        "FuseBox10_URP",
        "FuseBox11_URP",
        "FuseBox12_URP",
        "FuseBox13_URP",
        "FuseBox14_URP"
      ]
    },
    {
      "name": "Utility Props - Pieces",
      "count": 12,
      "names": [
        "SM_AirCond01",
        "SM_AirCond02",
        "SM_AirCooler",
        "SM_CentrifugalFan",
        "SM_Chiller",
        "SM_GasCylinder",
        "SM_GasTank",
        "SM_RoofFan",
        "SM_Ventilation",
        "SM_WallConditioner",
        "SM_WaterTank",
        "SM_Waterfilter"
      ]
    },
    {
      "name": "Industrial Equipment - Pieces",
      "count": 25,
      "names": [
        "SM_BenchGrinder",
        "SM_CarCraneBlue",
        "SM_CarCraneRed",
        "SM_CarCraneYellow",
        "SM_Chainsaw",
        "SM_Compressor",
        "SM_Crane01",
        "SM_Crane02",
        "SM_DrillPress",
        "SM_DrumTruck",
        "SM_GardenTractor",
        "SM_Generator",
        "SM_JibCrane",
        "SM_Mixer01",
        "SM_Mixer02",
        "SM_PalletJack",
        "SM_PalletTruck",
        "SM_ScissorLift01",
        "SM_ScissorLift02",
        "SM_ScissorLift03",
        "SM_Spotlight",
        "SM_Theodolite",
        "SM_TowerLight",
        "SM_Wheelbarrow01",
        "SM_Wheelbarrow02"
      ]
    },
    {
      "name": "Industrial Set - Electric Poles",
      "count": 6,
      "names": [
        "Props_00_Electric_Pole_00",
        "Props_00_Electric_Pole_01",
        "Props_00_Electric_Pole_02",
        "Props_00_Electric_Pole_03",
        "Props_00_Electric_Pole_04",
        "Props_00_Electric_Pole_05"
      ]
    },
    {
      "name": "Industrial Set - Fuse Boxes",
      "count": 8,
      "names": [
        "Props_00_FuseBox_00",
        "Props_00_FuseBox_00_Door",
        "Props_00_FuseBox_01",
        "Props_00_FuseBox_01_Door",
        "Props_00_FuseBox_02",
        "Props_00_FuseBox_02_Door",
        "Props_00_FuseBox_03",
        "Props_00_FuseBox_03_Door"
      ]
    },
    {
      "name": "Industrial Set - Lamps",
      "count": 9,
      "names": [
        "Props_00_Lamp_00",
        "Props_00_Lamp_01",
        "Props_00_Lamp_02",
        "Props_00_Lamp_Bind_00",
        "Props_00_Lamp_Glass_00",
        "Props_00_Lamp_Glass_01",
        "Props_00_Lamp_Glass_02",
        "Props_00_Lamp_Pole_00",
        "Props_00_Lamp_Pole_01"
      ]
    },
    {
      "name": "Industrial Set - Manholes",
      "count": 3,
      "names": [
        "Props_00_Manhole_00",
        "Props_00_Manhole_02",
        "Props_00_Manhole_03"
      ]
    },
    {
      "name": "Industrial Set - Tubes",
      "count": 26,
      "names": [
        "Downpipe_00",
        "Downpipe_01",
        "Downpipe_02",
        "Downpipe_03",
        "Downpipe_04",
        "Pipe_Metal_I_00",
        "Pipe_Metal_I_01",
        "Pipe_Metal_I_02 1",
        "Pipe_Metal_Joint_00",
        "Pipe_Metal_Joint_01",
        "Pipe_Metal_Joint_02",
        "Pipe_Metal_L_00",
        "Pipe_Metal_L_01",
        "Pipe_Metal_L_02",
        "Pipe_Metal_T_00",
        "Pipe_Metal_T_01",
        "Pipe_Metal_T_02",
        "Pipe_Metal_X_00",
        "Pipe_Metal_X_01",
        "Pipe_Metal_X_02",
        "Pipe_Metal_i_00 1",
        "Pipe_Metal_i_01 1",
        "Pipe_Metal_i_02",
        "Pipe_Valve_00",
        "Pipe_Valve_01",
        "Pipe_Valve_02"
      ]
    },
    {
      "name": "Industrial Set - Vents",
      "count": 7,
      "names": [
        "Vent_Metal_01_I_00",
        "Vent_Metal_01_Joint_00",
        "Vent_Metal_01_L_00",
        "Vent_Metal_01_Roof_00",
        "Vent_Metal_01_T_00",
        "Vent_Metal_01_Vertical_00",
        "Vent_Metal_01_X_00"
      ]
    },
    {
      "name": "Industrial Set - Signs",
      "count": 3,
      "names": [
        "Sign_Foundation_00",
        "Sign_Foundation_01",
        "Sign_Foundation_02"
      ]
    },
    {
      "name": "Subway - Electrical Equipment",
      "count": 94,
      "names": [
        "SM_Control_panel1",
        "SM_Control_panel2",
        "SM_Control_panel3",
        "SM_Control_panel4",
        "SM_Control_panel5",
        "SM_Electrical_Panel_10_gray",
        "SM_Electrical_Panel_10_orange",
        "SM_Electrical_Panel_11_gray",
        "SM_Electrical_Panel_11_orange",
        "SM_Electrical_Panel_1_gray",
        "SM_Electrical_Panel_1_green",
        "SM_Electrical_Panel_1_orange",
        "SM_Electrical_Panel_1_red",
        "SM_Electrical_Panel_2_gray",
        "SM_Electrical_Panel_2_green",
        "SM_Electrical_Panel_2_orange",
        "SM_Electrical_Panel_2_red",
        "SM_Electrical_Panel_3_gray",
        "SM_Electrical_Panel_3_green",
        "SM_Electrical_Panel_3_orange",
        "SM_Electrical_Panel_3_red",
        "SM_Electrical_Panel_4_gray",
        "SM_Electrical_Panel_4_green",
        "SM_Electrical_Panel_4_orange",
        "SM_Electrical_Panel_4_red",
        "SM_Electrical_Panel_5_gray",
        "SM_Electrical_Panel_5_orange",
        "SM_Electrical_Panel_6_gray",
        "SM_Electrical_Panel_6_orange",
        "SM_Electrical_Panel_7_gray",
        "SM_Electrical_Panel_7_orange",
        "SM_Electrical_Panel_8_gray",
        "SM_Electrical_Panel_8_orange",
        "SM_Electrical_Panel_9_gray",
        "SM_Electrical_Panel_9_orange",
        "SM_Electrical_panel_monitor",
        "SM_Electro_panel_open_1_blue",
        "SM_Electro_panel_open_1_door_blue",
        "SM_Electro_panel_open_1_door_gray",
        "SM_Electro_panel_open_1_door_green",
        "SM_Electro_panel_open_1_door_orange",
        "SM_Electro_panel_open_1_gray",
        "SM_Electro_panel_open_1_green",
        "SM_Electro_panel_open_1_no_blue",
        "SM_Electro_panel_open_1_no_gray",
        "SM_Electro_panel_open_1_no_green",
        "SM_Electro_panel_open_1_no_orange",
        "SM_Electro_panel_open_1_orange",
        "SM_Electro_panel_open_2_blue",
        "SM_Electro_panel_open_2_door_blue",
        "SM_Electro_panel_open_2_door_gray",
        "SM_Electro_panel_open_2_door_green",
        "SM_Electro_panel_open_2_door_orange",
        "SM_Electro_panel_open_2_gray",
        "SM_Electro_panel_open_2_green",
        "SM_Electro_panel_open_2_orange",
        "SM_Electro_panel_open_3_blue",
        "SM_Electro_panel_open_3_door_blue",
        "SM_Electro_panel_open_3_door_gray",
        "SM_Electro_panel_open_3_door_green",
        "SM_Electro_panel_open_3_door_orange",
        "SM_Electro_panel_open_3_gray",
        "SM_Electro_panel_open_3_green",
        "SM_Electro_panel_open_3_orange",
        "SM_Electro_panel_open_element_1",
        "SM_Electro_panel_open_element_2",
        "SM_Electro_panel_open_element_3",
        "SM_Electro_panel_open_element_4",
        "SM_Electro_panel_open_element_5",
        "SM_Electro_panel_open_element_6",
        "SM_Electro_panel_open_element_7",
        "SM_disel_generator",
        "SM_disel_generator_element",
        "SM_disel_generator_floor",
        "SM_disel_generator_full",
        "SM_disel_generator_tube",
        "SM_disel_generator_vent_1",
        "SM_fan",
        "SM_fan_2",
        "SM_fan_2_door",
        "SM_light_lamp_1",
        "SM_light_lamp_2",
        "SM_light_lamp_3",
        "SM_light_lamp_4",
        "SM_light_lamp_galogen_1",
        "SM_light_lamp_galogen_1_big",
        "SM_light_lamp_galogen_2",
        "SM_light_lamp_galogen_2_big",
        "SM_light_lamp_wall_1",
        "SM_light_lamp_wall_2",
        "SM_light_lamp_wall_3",
        "SM_light_on_off",
        "SM_light_razetka",
        "SM_pump"
      ]
    },
    {
      "name": "Subway - Supports",
      "count": 16,
      "names": [
        "SM_lattice",
        "SM_metal_fencing",
        "SM_metall_support_1",
        "SM_metall_support_10",
        "SM_metall_support_2",
        "SM_metall_support_3",
        "SM_metall_support_4",
        "SM_metall_support_5",
        "SM_metall_support_6",
        "SM_metall_support_7",
        "SM_metall_support_8",
        "SM_metall_support_9",
        "SM_support_concrete",
        "SM_support_concrete_elements_1",
        "SM_support_concrete_elements_2",
        "SM_wood_board"
      ]
    },
    {
      "name": "Subway - Wires",
      "count": 23,
      "names": [
        "SM_Wire_tunnel_1",
        "SM_Wire_tunnel_2",
        "SM_Wire_tunnel_3",
        "SM_Wire_tunnel_4_vent",
        "SM_Wire_tunnel_5",
        "SM_Wire_tunnel_5_vent",
        "SM_Wire_tunnel_6",
        "SM_Wire_tunnel_6_box",
        "SM_Wire_tunnel_6_box_2",
        "SM_Wire_tunnel_box_3",
        "SM_plug",
        "SM_wire_modular_1",
        "SM_wire_modular_2",
        "SM_wire_modular_3",
        "SM_wire_modular_4",
        "SM_wire_modular_6",
        "SM_wire_modular_7",
        "SM_wire_modular_8",
        "SM_wire_modular_9",
        "SM_wire_support_2",
        "SM_wire_support_3_elements_1",
        "SM_wire_support_3_elements_2",
        "SM_wire_support_3_elements_3"
      ]
    },
    {
      "name": "Subway - Vents and Cisterns",
      "count": 22,
      "names": [
        "SM_cistern_big_cistern",
        "SM_cistern_big_cistern_blue",
        "SM_tube_1",
        "SM_tube_1_Red",
        "SM_tube_2",
        "SM_tube_2_Red",
        "SM_tube_3",
        "SM_tube_support_1",
        "SM_tube_support_2",
        "SM_tunnel_vent_tube",
        "SM_vent_1",
        "SM_vent_10",
        "SM_vent_11",
        "SM_vent_12",
        "SM_vent_2",
        "SM_vent_3",
        "SM_vent_4",
        "SM_vent_5",
        "SM_vent_6",
        "SM_vent_7",
        "SM_vent_8",
        "SM_vent_9"
      ]
    },
    {
      "name": "Subway - Pipes Blue",
      "count": 20,
      "names": [
        "SM_pipe_10_Blue",
        "SM_pipe_11_Blue",
        "SM_pipe_12_Blue",
        "SM_pipe_13_Blue",
        "SM_pipe_14_Blue",
        "SM_pipe_15_Blue",
        "SM_pipe_16_Blue",
        "SM_pipe_17_Blue",
        "SM_pipe_18_Blue",
        "SM_pipe_19_Blue",
        "SM_pipe_1_Blue",
        "SM_pipe_20_Blue",
        "SM_pipe_2_Blue",
        "SM_pipe_3_Blue",
        "SM_pipe_4_Blue",
        "SM_pipe_5_Blue",
        "SM_pipe_6_Blue",
        "SM_pipe_7_Blue",
        "SM_pipe_8_Blue",
        "SM_pipe_9_Blue"
      ]
    },
    {
      "name": "Subway - Pipes Green",
      "count": 20,
      "names": [
        "SM_pipe_10_Green",
        "SM_pipe_11_Green",
        "SM_pipe_12_Green",
        "SM_pipe_13_Green",
        "SM_pipe_14_Green",
        "SM_pipe_15_Green",
        "SM_pipe_16_Green",
        "SM_pipe_17_Green",
        "SM_pipe_18_Green",
        "SM_pipe_19_Green",
        "SM_pipe_1_Green",
        "SM_pipe_20_Green",
        "SM_pipe_2_Green",
        "SM_pipe_3_Green",
        "SM_pipe_4_Green",
        "SM_pipe_5_Green",
        "SM_pipe_6_Green",
        "SM_pipe_7_Green",
        "SM_pipe_8_Green",
        "SM_pipe_9_Green"
      ]
    },
    {
      "name": "Subway - Pipes New",
      "count": 20,
      "names": [
        "SM_pipe_1",
        "SM_pipe_10",
        "SM_pipe_11",
        "SM_pipe_12",
        "SM_pipe_13",
        "SM_pipe_14",
        "SM_pipe_15",
        "SM_pipe_16",
        "SM_pipe_17",
        "SM_pipe_18",
        "SM_pipe_19",
        "SM_pipe_2",
        "SM_pipe_20",
        "SM_pipe_3",
        "SM_pipe_4",
        "SM_pipe_5",
        "SM_pipe_6",
        "SM_pipe_7",
        "SM_pipe_8",
        "SM_pipe_9"
      ]
    },
    {
      "name": "Subway - Pipes Old",
      "count": 20,
      "names": [
        "SM_pipe_10_Old",
        "SM_pipe_11_Old",
        "SM_pipe_12_Old",
        "SM_pipe_13_Old",
        "SM_pipe_14_Old",
        "SM_pipe_15_Old",
        "SM_pipe_16_Old",
        "SM_pipe_17_Old",
        "SM_pipe_18_Old",
        "SM_pipe_19_Old",
        "SM_pipe_1_Old",
        "SM_pipe_20_Old",
        "SM_pipe_2_Old",
        "SM_pipe_3_Old",
        "SM_pipe_4_Old",
        "SM_pipe_5_Old",
        "SM_pipe_6_Old",
        "SM_pipe_7_Old",
        "SM_pipe_8_Old",
        "SM_pipe_9_Old"
      ]
    },
    {
      "name": "Subway - Pipes Red",
      "count": 20,
      "names": [
        "SM_pipe_10_Red",
        "SM_pipe_11_Red",
        "SM_pipe_12_Red",
        "SM_pipe_13_Red",
        "SM_pipe_14_Red",
        "SM_pipe_15_Red",
        "SM_pipe_16_Red",
        "SM_pipe_17_Red",
        "SM_pipe_18_Red",
        "SM_pipe_19_Red",
        "SM_pipe_1_Red",
        "SM_pipe_20_Red",
        "SM_pipe_2_Red",
        "SM_pipe_3_Red",
        "SM_pipe_4_Red",
        "SM_pipe_5_Red",
        "SM_pipe_6_Red",
        "SM_pipe_7_Red",
        "SM_pipe_8_Red",
        "SM_pipe_9_Red"
      ]
    },
    {
      "name": "Subway - Pipes Rusty 1",
      "count": 20,
      "names": [
        "SM_pipe_10_Rusty",
        "SM_pipe_11_Rusty",
        "SM_pipe_12_Rusty",
        "SM_pipe_13_Rusty",
        "SM_pipe_14_Rusty",
        "SM_pipe_15_Rusty",
        "SM_pipe_16_Rusty",
        "SM_pipe_17_Rusty",
        "SM_pipe_18_Rusty",
        "SM_pipe_19_Rusty",
        "SM_pipe_1_Rusty",
        "SM_pipe_20_Rusty",
        "SM_pipe_2_Rusty",
        "SM_pipe_3_Rusty",
        "SM_pipe_4_Rusty",
        "SM_pipe_5_Rusty",
        "SM_pipe_6_Rusty",
        "SM_pipe_7_Rusty",
        "SM_pipe_8_Rusty",
        "SM_pipe_9_Rusty"
      ]
    },
    {
      "name": "Subway - Pipes Rusty 2",
      "count": 20,
      "names": [
        "SM_pipe_10_Rusty_2",
        "SM_pipe_11_Rusty_2",
        "SM_pipe_12_Rusty_2",
        "SM_pipe_13_Rusty_2",
        "SM_pipe_14_Rusty_2",
        "SM_pipe_15_Rusty_2",
        "SM_pipe_16_Rusty_2",
        "SM_pipe_17_Rusty_2",
        "SM_pipe_18_Rusty_2",
        "SM_pipe_19_Rusty_2",
        "SM_pipe_1_Rusty_2",
        "SM_pipe_20_Rusty_2",
        "SM_pipe_2_Rusty_2",
        "SM_pipe_3_Rusty_2",
        "SM_pipe_4_Rusty_2",
        "SM_pipe_5_Rusty_2",
        "SM_pipe_6_Rusty_2",
        "SM_pipe_7_Rusty_2",
        "SM_pipe_8_Rusty_2",
        "SM_pipe_9_Rusty_2"
      ]
    },
    {
      "name": "Subway - Pipes Yellow",
      "count": 20,
      "names": [
        "SM_pipe_10_yellow",
        "SM_pipe_11_yellow",
        "SM_pipe_12_yellow",
        "SM_pipe_13_yellow",
        "SM_pipe_14_yellow",
        "SM_pipe_15_yellow",
        "SM_pipe_16_yellow",
        "SM_pipe_17_yellow",
        "SM_pipe_18_yellow",
        "SM_pipe_19_yellow",
        "SM_pipe_1_yellow",
        "SM_pipe_20_yellow",
        "SM_pipe_2_yellow",
        "SM_pipe_3_yellow",
        "SM_pipe_4_yellow",
        "SM_pipe_5_yellow",
        "SM_pipe_6_yellow",
        "SM_pipe_7_yellow",
        "SM_pipe_8_yellow",
        "SM_pipe_9_yellow"
      ]
    },
    {
      "name": "Fences - Stone",
      "count": 6,
      "names": [
        "StoneFence_Post_LOD0",
        "StoneFence_Post_LOD1",
        "StoneFence_Post_LOD2",
        "StoneFence_Wall_LOD0",
        "StoneFence_Wall_LOD1",
        "StoneFence_Wall_LOD2"
      ]
    },
    {
      "name": "Fences - Chainlink Barbed",
      "count": 7,
      "names": [
        "chainlink_barbwire-1",
        "chainlink_barbwire-2",
        "chainlink_barbwire-3",
        "chainlink_group-1",
        "chainlink_group-2",
        "chainlink_group-3",
        "chainlink_single"
      ]
    },
    {
      "name": "Fences - Modular System",
      "count": 12,
      "names": [
        "double_gate_V1_PREFAB",
        "double_gate_V3_PREFAB",
        "post_V1C_PREFAB",
        "post_V1E_PREFAB",
        "post_V1M_PREFAB",
        "post_V3C_PREFAB",
        "post_V3E_PREFAB",
        "post_V3M_PREFAB",
        "sectionB_V1_PREFAB",
        "sectionB_V3_PREFAB",
        "single_gate_V1_PREFAB",
        "single_gate_V3_PREFAB"
      ]
    },
    {
      "name": "Fences - Abandoned Props",
      "count": 2,
      "names": [
        "SM_Fence Variant",
        "SM_FenceBase Variant"
      ]
    },
    {
      "name": "Fences - Studio",
      "count": 1,
      "names": [
        "Fence"
      ]
    },
    {
      "name": "Fences - Subway Vent",
      "count": 1,
      "names": [
        "SM_tunnel_vent_fence"
      ]
    },
    {
      "name": "Fences - Military Airport",
      "count": 8,
      "names": [
        "SM_Fence_1",
        "SM_Fence_2",
        "SM_Fence_3_Pole",
        "SM_Fence_4",
        "SM_Fence_5_Gate",
        "SM_Fence_6",
        "SM_Fence_7",
        "SM_Fence_8"
      ]
    },
    {
      "name": "Fences - Wire Fence",
      "count": 10,
      "names": [
        "SM_WireFence_A",
        "SM_WireFence_A_1",
        "SM_WireFence_B",
        "SM_WireFence_B_1",
        "SM_WireFence_C",
        "SM_WireFence_C_1",
        "SM_WireFence_D",
        "SM_WireFence_D_1",
        "SM_WireFence_Pole01",
        "SM_WireFence_Pole02"
      ]
    },
    {
      "name": "Fences - NYC Chainfence",
      "count": 1,
      "names": [
        "SM_Chainfence"
      ]
    },
    {
      "name": "Fences - Alley Chainlink",
      "count": 9,
      "names": [
        "Fence_MetalChainlink_1x",
        "Fence_MetalChainlink_1x_tile",
        "Fence_MetalChainlink_2x",
        "Fence_MetalChainlink_2x_tile",
        "Fence_MetalChainlink_3x",
        "Fence_MetalChainlink_3x_tile",
        "WallFence_A_4x",
        "WallFence_A_Pilar",
        "WallFence_A_Tile_4x"
      ]
    },
    {
      "name": "Fences - Urban District",
      "count": 12,
      "names": [
        "sm_ConcreteFence_01_01",
        "sm_ConcreteFence_01_02",
        "sm_ConcreteFence_01_03",
        "sm_ConcreteFence_01_04",
        "sm_ConcreteFence_01_05",
        "sm_ConcreteFence_01_06",
        "sm_ConcreteFence_01_07",
        "sm_ConcreteFence_01_08",
        "sm_Fence_01_01",
        "sm_Fence_01_02",
        "sm_Fence_01_03",
        "sm_Fence_01_04"
      ]
    },
    {
      "name": "Fences - Industrial Metal",
      "count": 16,
      "names": [
        "Fences_Metal_00",
        "Fences_Metal_01",
        "Fences_Metal_02",
        "Fences_Metal_03",
        "Fences_Metal_04",
        "Fences_Metal_05",
        "Fences_Metal_06",
        "Fences_Metal_07",
        "Fences_Metal_08",
        "Fences_Metal_09",
        "Fences_Metal_10",
        "Fences_Metal_11",
        "Fences_Metal_12",
        "Fences_Metal_13",
        "Fences_Metal_14",
        "Fences_Metal_15"
      ]
    },
    {
      "name": "Fences - Industrial Panels",
      "count": 10,
      "names": [
        "Fences_Plane_00",
        "Fences_Plane_01",
        "Fences_Plane_02",
        "Fences_Plane_03",
        "Fences_Plane_04",
        "Fences_Plane_05",
        "Fences_Plane_06",
        "Fences_Plane_07",
        "Fences_Plane_08",
        "Fences_Plane_09"
      ]
    },
    {
      "name": "Fences - Industrial Storage",
      "count": 14,
      "names": [
        "Fences_Crossbar_00",
        "Fences_Crossbar_01",
        "Fences_Crossbar_02",
        "Fences_Crossbar_03",
        "Fences_Pole_00",
        "Fences_Pole_01",
        "Fences_Pole_02",
        "Fences_Storage_00",
        "Fences_Storage_01",
        "Fences_Storage_02",
        "Fences_Storage_03",
        "Fences_Storage_04",
        "Fences_Storage_05",
        "Fences_Storage_06"
      ]
    },
    {
      "name": "Electronics - Computers",
      "count": 34,
      "names": [
        "Office_PC",
        "Gaming_Laptop_17",
        "Laptop_14",
        "Dirty_SciFi_Laptop",
        "Osborne_1",
        "Mini_Computer",
        "Mini_PC",
        "Cyberdeck_Computer",
        "SciFi_Computer_Terminal",
        "SciFi_Computer",
        "Commodore_Amiga_500",
        "Toshiba_Satellite_T1960",
        "CommandCenter_Computer",
        "CommandCenter_Laptop",
        "Apartment_Laptop",
        "Studio_Black_Laptop",
        "Studio_Laptop_Green",
        "LX_Laptop_Simple",
        "LX_Laptop_With_Hinges",
        "LX_Laptop_With_Bezel",
        "LX_Laptop_With_Bezel_Hinges",
        "LX_Laptop_Custom_Colors",
        "LX_Laptop_Showcase",
        "LX_Laptop_Simple_Backlight",
        "LX_Laptop_Hinges_Backlight",
        "LX_Laptop_Bezel_Backlight",
        "LX_Laptop_Custom_Backlight",
        "Office_Laptop_A",
        "Office_Laptop_B",
        "Office_Keyboard",
        "Office_Mouse",
        "Apartment_Keyboard",
        "Apartment_Mouse",
        "CommandCenter_Keyboard"
      ]
    },
    {
      "name": "Electronics - Handhelds",
      "count": 14,
      "names": [
        "NaviPhone",
        "Handheld_Gaming_PC",
        "Touchscreen_Walkie_Talkie",
        "PDA",
        "Portable_Metal_Detector",
        "Portable_Terminal",
        "AI_Data_Scanner",
        "PSVita_Cartridge",
        "Skipper_Neo",
        "SciFi_Lab_Machine",
        "Companion_Phone",
        "Apartment_Smartphone",
        "Slums_Game_Console",
        "Slums_Controller"
      ]
    },
    {
      "name": "Electronics - Screens and TVs",
      "count": 19,
      "names": [
        "Projector_Screen",
        "Office_Monitor_A",
        "Office_Monitor_B",
        "Office_Monitor_Mounted_A",
        "Office_Monitor_Mounted_B",
        "Office_Tablescreen_A",
        "Office_Tablescreen_B",
        "Office_Tablescreen_C",
        "Office_Tablescreen_D",
        "Office_Tablescreen_E",
        "Bunker_TV",
        "CommandCenter_Monitor",
        "CommandCenter_Monitor_02",
        "CommandCenter_Projector",
        "CommandCenter_Projector_Screen",
        "CommandCenter_TV",
        "Apartment_Monitor",
        "Slums_TV",
        "Microfiche_Reader"
      ]
    },
    {
      "name": "Electronics - Audio and Cameras",
      "count": 9,
      "names": [
        "Vintage_Polaroid_Camera",
        "Sketchfab_Camera",
        "Camera_Roll_Film",
        "Studio_Camera",
        "Studio_Microphone",
        "CommandCenter_Radio",
        "CommandCenter_Radiophone_01",
        "CommandCenter_Radiophone_02",
        "Slums_Radio"
      ]
    },
    {
      "name": "Electronics - Phones and Payments",
      "count": 8,
      "names": [
        "Office_Phone",
        "Public_Phone_Booth",
        "Slums_Phonebooth",
        "Phone_Kiosk_01",
        "Phone_Kiosk_02",
        "ATM",
        "Vandalized_ATM",
        "Payment_Terminal"
      ]
    },
    {
      "name": "Electronics - Servers and Network",
      "count": 12,
      "names": [
        "Server_Mainframe",
        "Server_Rack",
        "Server_Cabinet",
        "Router_With_Antennas",
        "USB_WiFi_Adapter",
        "Roof_TV_Antenna",
        "Satellite_LNB",
        "Comms_Radio_Room",
        "Slums_TV_Antenna_01",
        "Slums_TV_Antenna_02",
        "Slums_TV_Antenna_03",
        "CommandCenter_Server"
      ]
    },
    {
      "name": "Electronics - Data Storage",
      "count": 12,
      "names": [
        "MicroSD_Card",
        "SD_Card",
        "USB_Flash_Drive",
        "USB_Type_C_Cable",
        "SSD_M2",
        "SSD_SATA",
        "RAM_DDR4",
        "RAM_DDR4_Heatsink",
        "PSX_CD_R_Disk",
        "CD_Disc",
        "CommandCenter_Hard_Drive",
        "CommandCenter_Hard_Drive_Case"
      ]
    },
    {
      "name": "Electronics - Components and Parts",
      "count": 3,
      "names": [
        "Free_Electronic_Parts",
        "Computer_Parts",
        "LCD_Module"
      ]
    },
    {
      "name": "Electronics - Security and Medical",
      "count": 4,
      "names": [
        "Hacker_Spy_Cam",
        "XRay_Viewer",
        "Military_Security_Camera",
        "Military_Post_Camera"
      ]
    }
  ]
};
