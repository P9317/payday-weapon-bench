const WEAPON_DATA = Object.freeze({
    "A114": {
        "traits": [
            "Weapon.Trait.Tactical"
        ],
        "displayName": "SA A144",
        "class": "Marksman",
        "category": "Marksman",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 128
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 92,
                    "distance": 1500
                },
                {
                    "damage": 88,
                    "distance": 3000
                },
                {
                    "damage": 80,
                    "distance": 5000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2.5,
                    "distance": 2000
                },
                {
                    "multiplier": 2.2,
                    "distance": 3000
                }
            ],
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 3,
                "max": 4
            },
            "armorPenetration": 3,
            "roundsPerMinute": 450
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.15,
            "resetTime": 0.25,
            "cap": 1,
            "stanceMultipliers": {
                "standMove": {
                    "start": 1.5,
                    "cap": 1.5,
                    "increment": 1.5
                },
                "crouch": {
                    "start": 0.5,
                    "cap": 0.5,
                    "increment": 0.5
                },
                "crouchMove": {
                    "start": 0.75,
                    "cap": 0.75,
                    "increment": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "start": 0.25,
                    "cap": 0.25,
                    "increment": 0.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 75,
                "recoverSpeed": 28,
                "recoverWaitTime": 0.12,
                "recoilPattern": [
                    {
                        "x": 0.14,
                        "y": 2.52
                    },
                    {
                        "x": -0.07,
                        "y": 4.83
                    },
                    {
                        "x": 0.21000001,
                        "y": 6.7200003
                    },
                    {
                        "x": 0.48999998,
                        "y": 7.5809994
                    },
                    {
                        "x": 0.56,
                        "y": 10.29
                    },
                    {
                        "x": 0.77,
                        "y": 12.180001
                    },
                    {
                        "x": 0.56,
                        "y": 13.65
                    },
                    {
                        "x": 0.73499995,
                        "y": 15.330001
                    },
                    {
                        "x": 0.525,
                        "y": 16.590002
                    },
                    {
                        "x": 0.595,
                        "y": 18.689999
                    },
                    {
                        "x": 0.35,
                        "y": 19.319998
                    },
                    {
                        "x": 0.21000001,
                        "y": 21.630001
                    },
                    {
                        "x": -0.035,
                        "y": 21
                    },
                    {
                        "x": -0.175,
                        "y": 22.68
                    },
                    {
                        "x": -0.385,
                        "y": 22.47
                    },
                    {
                        "x": -0.385,
                        "y": 24.989998
                    },
                    {
                        "x": -0.63,
                        "y": 25.199999
                    },
                    {
                        "x": -0.63,
                        "y": 26.669998
                    },
                    {
                        "x": -0.77,
                        "y": 28.769999
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 10,
                "initialNum": 0
            },
            "gunKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 25,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalBottom": {
                    "max": 0.1
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "A114_Barrel_Default",
                "uniqueParts": [
                    "A114_Barrel_Ranged",
                    "A114_Barrel_CQC"
                ]
            },
            "bolt": {
                "defaultPart": "A114_Bolt_Default",
                "uniqueParts": []
            },
            "upperReceiver": {
                "defaultPart": "A114_Body_UpperReceiver",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "A114_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "A114_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "A114_Mag_Default",
                "uniqueParts": [
                    "A114_Mag_Extended",
                    "A114_Mag_Quick"
                ]
            },
            "rearSight": {
                "defaultPart": "A114_RearSight_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "A114_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer",
                    "BarrelExt_Torque",
                    "BarrelExt_Ridged"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic",
                    "Sight_Fluted",
                    "Sight_Primed",
                    "Sight_AlphaWolf"
                ]
            },
            "ammo": {
                "defaultPart": "A114_Ammo_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "A114_SightMount_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "A114_Body_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "A114_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "stock": {
                "defaultPart": "A114_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "stockMount": {
                "defaultPart": "A114_StockMount_Default",
                "uniqueParts": []
            },
            "trigger": {
                "defaultPart": "A114_Trigger_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_EdgeCrit",
                    "Perk_Bleed",
                    "Perk_Sharpshooter",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_ChainReact"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.3333335,
        "reloadEmptyTime": 2.6666665
    },
    "ATK7": {
        "traits": [
            "Weapon.Trait.Versatile"
        ],
        "displayName": "ATK-7",
        "class": "SMG",
        "category": "SMG",
        "dlc": "2",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary_00010-DLCHEIST0002.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 107,
                    "distance": 1000
                },
                {
                    "damage": 79.2,
                    "distance": 1500
                },
                {
                    "damage": 38,
                    "distance": 4000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.7,
                    "distance": 1000
                },
                {
                    "multiplier": 1.25,
                    "distance": 2500
                },
                {
                    "multiplier": 1,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 7,
                "max": 9
            },
            "fireType": "Auto",
            "armorPenetration": 1.15,
            "roundsPerMinute": 800
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.2,
            "resetTime": 0.3,
            "decayRate": 0,
            "cap": 4,
            "stanceMultipliers": {
                "stand": {},
                "standMove": {
                    "start": 3,
                    "cap": 3,
                    "increment": 3
                },
                "crouch": {
                    "start": 0.25,
                    "cap": 0.5,
                    "increment": 0.5
                },
                "crouchMove": {
                    "start": 0.5,
                    "cap": 0.75,
                    "increment": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 35,
                "recoverWaitTime": 0.05,
                "recoilPattern": [
                    {
                        "x": 0.09,
                        "y": 0.09
                    },
                    {
                        "x": -0.058,
                        "y": 0.35
                    },
                    {
                        "x": -0.006,
                        "y": 0.72
                    },
                    {
                        "x": 0.167,
                        "y": 0.99
                    },
                    {
                        "x": 0.187,
                        "y": 1.44
                    },
                    {
                        "x": 0.425,
                        "y": 1.647
                    },
                    {
                        "x": 0.447,
                        "y": 1.89
                    },
                    {
                        "x": 0.26,
                        "y": 2.16
                    },
                    {
                        "x": 0.174,
                        "y": 2.43
                    },
                    {
                        "x": 0.382,
                        "y": 2.79
                    },
                    {
                        "x": 0.689,
                        "y": 2.925
                    },
                    {
                        "x": 0.78,
                        "y": 3.24
                    },
                    {
                        "x": 0.961,
                        "y": 3.6
                    },
                    {
                        "x": 1.253,
                        "y": 3.87
                    },
                    {
                        "x": 1.389,
                        "y": 4.23
                    },
                    {
                        "x": 1.382,
                        "y": 4.5
                    }
                ],
                "resetTime": 0.25,
                "loopStart": 8,
                "initialNum": 2,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.3
                },
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalMultiplier": {
                    "start": 0.25,
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "barrelExtension": {
                "defaultPart": "ATK7_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "barrel": {
                "defaultPart": "ATK7_Barrel_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "ATK7_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "ATK7_ChargingHandle_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "ATK7_Mag_Default",
                "uniqueParts": [
                    "ATK7_Mag_Extended",
                    "ATK7_Mag_Quick",
                    "ATK7_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "ATK7_Stock_Default",
                "uniqueParts": [
                    "ATK7_Stock_HollowFrame",
                    "ATK7_Stock_RubberFramed"
                ]
            },
            "rearSight": {
                "defaultPart": "ATK7_RearSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_9mm",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "ATK7_Bolt",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "ATK7_Grip_Default",
                "uniqueParts": [
                    "ATK7_Grip_Contoured",
                    "ATK7_Grip_Tac",
                    "ATK7_Grip_SmoothFluted"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "foreGrip": {
                "defaultPart": "ATK7_ForeGrip_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "ATK7_SightMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.1666665,
        "reloadEmptyTime": 2.3333335
    },
    "Atlantis": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Atlantis S90",
        "class": "SMG",
        "category": "SMG",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "T_UI_Icon_WeaponData_SMG_Atlantis.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 74,
                    "distance": 1000
                },
                {
                    "damage": 53,
                    "distance": 2000
                },
                {
                    "damage": 31,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.8,
                    "distance": 2000
                },
                {
                    "multiplier": 1.35,
                    "distance": 4000
                },
                {
                    "multiplier": 1.15,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 50,
            "ammoInventory": 250,
            "ammoInventoryMax": 450,
            "ammoPickup": {
                "min": 6,
                "max": 12
            },
            "fireType": "Auto",
            "armorPenetration": 2,
            "roundsPerMinute": 950
        },
        "spreadData": {
            "increase": 0.33,
            "resetTime": 0.3,
            "decayRate": 0,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {},
                "standMove": {
                    "spread": 1.2,
                    "start": 1.15,
                    "cap": 1.05,
                    "increment": 1.1
                },
                "crouch": {
                    "spread": 0.5,
                    "cap": 1.75
                },
                "crouchMove": {
                    "spread": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.15,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.15,
                        "y": 0.1
                    },
                    {
                        "x": 0.2,
                        "y": 0.7
                    },
                    {
                        "x": 0.25,
                        "y": 1.2
                    },
                    {
                        "x": 0.3,
                        "y": 1.5
                    },
                    {
                        "x": 0.25,
                        "y": 1.765
                    },
                    {
                        "x": 0.45,
                        "y": 2
                    },
                    {
                        "x": 0.8,
                        "y": 2.35
                    },
                    {
                        "x": 1,
                        "y": 2.75
                    },
                    {
                        "x": 0.9,
                        "y": 3
                    },
                    {
                        "x": 1.1,
                        "y": 3.33
                    },
                    {
                        "x": 1.3,
                        "y": 3.7
                    },
                    {
                        "x": 1,
                        "y": 4.3
                    },
                    {
                        "x": 0.9,
                        "y": 4.5
                    },
                    {
                        "x": 0.65,
                        "y": 5
                    },
                    {
                        "x": 0.4,
                        "y": 5.4
                    },
                    {
                        "x": 0.25,
                        "y": 5.8
                    },
                    {
                        "x": 0.3,
                        "y": 6.5
                    },
                    {
                        "x": 0.5,
                        "y": 7
                    },
                    {
                        "x": 0.8,
                        "y": 7.7
                    },
                    {
                        "x": 0.75,
                        "y": 8.2
                    },
                    {
                        "x": 0.65,
                        "y": 8.6
                    },
                    {
                        "x": 0.9,
                        "y": 9
                    },
                    {
                        "x": 1.2,
                        "y": 9.2
                    },
                    {
                        "x": 1,
                        "y": 10
                    },
                    {
                        "x": 0.8,
                        "y": 10.6
                    },
                    {
                        "x": 1.1,
                        "y": 11
                    },
                    {
                        "x": 1.5,
                        "y": 11.5
                    },
                    {
                        "x": 1.2,
                        "y": 12.1
                    },
                    {
                        "x": 0.85,
                        "y": 12.5
                    },
                    {
                        "x": 0.7,
                        "y": 13.1
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 20,
                "initialNum": 5,
                "hipfireMultiplier": 1.75
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 2.5,
                "verticalTop": {
                    "min": 0.05,
                    "max": 0.15
                },
                "verticalBottom": {
                    "min": 0.075,
                    "max": 0.15
                },
                "verticalMultiplier": {
                    "start": 0
                },
                "horizontalRight": {
                    "min": 0.15,
                    "max": 0.75
                },
                "horizontalLeft": {
                    "min": 0.15,
                    "max": 0.75
                },
                "horizontalMultiplier": {
                    "start": 0,
                    "threshold": 1.35
                }
            }
        },
        "modularConfiguration": {
            "body": {
                "defaultPart": "Atlantis_Body_Standard",
                "uniqueParts": []
            },
            "barrel": {
                "defaultPart": "Atlantis_Barrel_Standard",
                "uniqueParts": [
                    "Atlantis_Barrel_Short",
                    "Atlantis_Barrel_Long"
                ]
            },
            "barrelExtension": {
                "defaultPart": "Atlantis_BarrelExtension_Standard",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "mag": {
                "defaultPart": "Atlantis_Mag_Standard",
                "uniqueParts": [
                    "Atlantis_Mag_Quick",
                    "Atlantis_Mag_Compact"
                ]
            },
            "chargingHandle": {
                "defaultPart": "Atlantis_Charginghandle_Standard",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": "Atlantis_RearSight_Standard",
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS",
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "grip": {
                "defaultPart": "Atlantis_Grip_Standard",
                "uniqueParts": [
                    "Atlantis_Grip_Friction",
                    "Atlantis_Grip_Grained",
                    "Atlantis_Grip_Ribbed"
                ]
            },
            "stock": {
                "defaultPart": "Atlantis_Stock_Standard",
                "uniqueParts": [
                    "Atlantis_Stock_Sling",
                    "Atlantis_Stock_Padded",
                    "Atlantis_Stock_Extended"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass"
                ]
            },
            "sightMount": {
                "defaultPart": "Atlantis_SightMount_Standard",
                "uniqueParts": []
            }
        },
        "equipTime": 0.37497592,
        "unequipTime": 0.56665,
        "sprintExitTime": 0.19951761,
        "reloadTime": 2.1270938,
        "reloadEmptyTime": 2.6657174
    },
    "Bison": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "Sforza Bison",
        "class": "Revolver",
        "category": "Revolver",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 512,
                "y": 256
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 155.6,
                    "distance": 200
                },
                {
                    "damage": 155.6,
                    "distance": 1000
                },
                {
                    "damage": 81,
                    "distance": 1500
                },
                {
                    "damage": 58,
                    "distance": 2000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 6,
                    "distance": 1000
                },
                {
                    "multiplier": 4.2,
                    "distance": 1500
                },
                {
                    "multiplier": 3,
                    "distance": 2000
                }
            ],
            "ammoLoaded": 6,
            "ammoInventory": 48,
            "ammoInventoryMax": 60,
            "ammoPickup": {
                "min": 2,
                "max": 4
            },
            "armorPenetration": 4,
            "roundsPerMinute": 400
        },
        "spreadData": {
            "start": 0.1,
            "increase": 0.6,
            "decayRate": 0,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "cap": 1.25
                },
                "standMove": {
                    "spread": 1.5,
                    "start": 1.25
                },
                "crouch": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0.25
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 25,
                "recoverSpeed": 17,
                "recoverWaitTime": 0.3,
                "recoilPattern": [
                    {
                        "x": -0.3,
                        "y": 1.2
                    },
                    {
                        "x": 1,
                        "y": 2.5
                    },
                    {
                        "x": -0.6,
                        "y": 4.5
                    },
                    {
                        "x": 0.3,
                        "y": 5.8
                    },
                    {
                        "x": -2.4,
                        "y": 7.2
                    },
                    {
                        "x": -1.5,
                        "y": 9.6
                    },
                    {
                        "x": -3,
                        "y": 10.4
                    },
                    {
                        "x": -1.5,
                        "y": 11.8
                    },
                    {
                        "x": -2.3,
                        "y": 13.832
                    }
                ],
                "resetTime": 0.14,
                "loopStart": 6,
                "initialNum": 0,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 100,
                "recoverSpeed": 50,
                "verticalTop": {
                    "max": 0.3
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Bison_Barrel_Default",
                "uniqueParts": [
                    "Bison_Barrel_Ranged",
                    "Bison_Barrel_CQC"
                ]
            },
            "bolt": {
                "defaultPart": "Bison_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Bison_Body_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Bison_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Bison_Mag_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "Bison_RearSight_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_357magnum",
                "uniqueParts": []
            },
            "firepin": {
                "defaultPart": "Bison_FirePin_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Bison_Grip_Default",
                "uniqueParts": [
                    "Bison_Grip_Tac",
                    "Bison_Grip_Hardwood",
                    "Bison_Grip_Biofit"
                ]
            },
            "magRelease": {
                "defaultPart": "Bison_MagRelease_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "Bison_SightMount_Default",
                "uniqueParts": []
            },
            "speedloader": {
                "defaultPart": "Bison_Speedloader_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_BruteCompensator"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Final",
                    "Perk_Assassin",
                    "Perk_Bulky",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_Trickshot",
                    "Perk_Sharpshooter"
                ]
            }
        },
        "equipTime": 0.5,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.29999998,
        "reloadTime": 3.1666665,
        "reloadEmptyTime": 3.1666665
    },
    "CAR4": {
        "traits": [
            "Weapon.Trait.Versatile"
        ],
        "displayName": "CAR-4",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 90,
                    "distance": 1500
                },
                {
                    "damage": 87,
                    "distance": 2500
                },
                {
                    "damage": 80,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3.7,
                    "distance": 1500
                },
                {
                    "multiplier": 2.96,
                    "distance": 2500
                },
                {
                    "multiplier": 2.59,
                    "distance": 3500
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 6,
                "max": 8
            },
            "fireType": "Auto",
            "armorPenetration": 2.8,
            "roundsPerMinute": 720
        },
        "spreadData": {
            "start": 0.2,
            "increase": 0.35,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "start": 4,
                    "cap": 2
                },
                "standMove": {
                    "spread": 1.5,
                    "start": 4,
                    "cap": 3
                },
                "crouch": {
                    "spread": 0.5,
                    "start": 0.33
                },
                "crouchMove": {
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.15,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 30,
                "recoverSpeed": 20,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": -0.05,
                        "y": 0.2
                    },
                    {
                        "x": 0.1,
                        "y": 0.7
                    },
                    {
                        "x": 0.05,
                        "y": 1.3
                    },
                    {
                        "x": 0.2,
                        "y": 1.8
                    },
                    {
                        "x": -0.15,
                        "y": 2.1
                    },
                    {
                        "x": 0.05,
                        "y": 2.7
                    },
                    {
                        "x": -0.35,
                        "y": 2.8
                    },
                    {
                        "x": -0.55,
                        "y": 3.2
                    },
                    {
                        "x": -0.85,
                        "y": 2.9
                    },
                    {
                        "x": -1.1,
                        "y": 3.4
                    },
                    {
                        "x": -1.5,
                        "y": 3.5
                    },
                    {
                        "x": -1.3,
                        "y": 4
                    },
                    {
                        "x": -1.55,
                        "y": 4.4
                    },
                    {
                        "x": -1.7,
                        "y": 4.9
                    },
                    {
                        "x": -1.45,
                        "y": 5.3
                    },
                    {
                        "x": -1.7,
                        "y": 5.7
                    },
                    {
                        "x": -2,
                        "y": 5.8
                    },
                    {
                        "x": -1.85,
                        "y": 6.4
                    },
                    {
                        "x": -2.2,
                        "y": 6.7
                    },
                    {
                        "x": -2.05,
                        "y": 7.3
                    }
                ],
                "resetTime": 0.25,
                "loopStart": 13,
                "hipfireMultiplier": 2.2
            },
            "gunKick": {
                "deflectSpeed": 8.5,
                "recoverSpeed": 6,
                "verticalTop": {
                    "min": 0.04,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.04,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalMultiplier": {
                    "start": 0.45,
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "CAR4_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "CAR4_Barrel_Default",
                "uniqueParts": [
                    "CAR4_Barrel_CQC",
                    "CAR4_Barrel_Ranged"
                ]
            },
            "body": {
                "defaultPart": "CAR4_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "CAR4_Bolt_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "CAR4_ChargingHandle_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "CAR4_Foregrip_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "CAR4_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "mag": {
                "defaultPart": "CAR4_Mag_Default",
                "uniqueParts": [
                    "CAR4_Mag_Quick",
                    "CAR4_Mag_Extended",
                    "CAR4_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "CAR4_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "CAR4_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "CAR4_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "CAR4_Ammo_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "CAR4_StockMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter",
                    "Perk_LuckyShot",
                    "Perk_Threat",
                    "Perk_Veteran",
                    "Perk_Nomad"
                ]
            },
            "tech": {
                "defaultPart": null,
                "uniqueParts": []
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.3333333,
        "reloadEmptyTime": 2.6666667
    },
    "Castigo44": {
        "traits": [
            "Weapon.Trait.Cannon"
        ],
        "displayName": "J&M Castigo 44",
        "class": "Revolver",
        "category": "Revolver",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 384
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 160.1,
                    "distance": 1500
                },
                {
                    "damage": 102,
                    "distance": 2000
                },
                {
                    "damage": 77,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 5,
                    "distance": 1500
                },
                {
                    "multiplier": 4,
                    "distance": 2000
                },
                {
                    "multiplier": 3,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 6,
            "ammoInventory": 48,
            "ammoInventoryMax": 60,
            "ammoPickup": {
                "min": 2,
                "max": 3
            },
            "armorPenetration": 3,
            "roundsPerMinute": 300
        },
        "spreadData": {
            "start": 0.1,
            "increase": 0.3,
            "decayRate": 0,
            "cap": 3,
            "stanceMultipliers": {
                "standMove": {
                    "spread": 1.5
                },
                "crouch": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0.25
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 37.5,
                "recoverSpeed": 25,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": 0.626484,
                        "y": 0.569531
                    },
                    {
                        "x": 0.474609,
                        "y": 1.51875
                    },
                    {
                        "x": 0.189844,
                        "y": 3.739922
                    },
                    {
                        "x": -0.664453,
                        "y": 5.695312
                    },
                    {
                        "x": -0.037969,
                        "y": 7.59375
                    },
                    {
                        "x": 0.930234,
                        "y": 9.757969
                    },
                    {
                        "x": 0.721406,
                        "y": 12.11203
                    },
                    {
                        "x": 0.284766,
                        "y": 13.668749
                    },
                    {
                        "x": -0.873281,
                        "y": 15.1875
                    },
                    {
                        "x": -0.30375,
                        "y": 17.01
                    },
                    {
                        "x": 0.170859,
                        "y": 18.680624
                    },
                    {
                        "x": -0.284766,
                        "y": 20.579062
                    },
                    {
                        "x": -0.056953,
                        "y": 22.572424
                    },
                    {
                        "x": 0.265781,
                        "y": 24.489841
                    },
                    {
                        "x": -0.075937,
                        "y": 26.027578
                    },
                    {
                        "x": -0.398672,
                        "y": 27.603281
                    },
                    {
                        "x": 0.284766,
                        "y": 29.463753
                    },
                    {
                        "x": 0.816328,
                        "y": 31.001484
                    },
                    {
                        "x": -0.322734,
                        "y": 33.37453
                    },
                    {
                        "x": -0.094922,
                        "y": 35.064137
                    }
                ],
                "resetTime": 0.15,
                "hipfireMultiplier": 1.2
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {
                    "max": 0.3
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Castigo44_Barrel_Default",
                "uniqueParts": [
                    "Castigo44_Barrel_Ranged",
                    "Castigo44_Barrel_CQC",
                    "Castigo44_Barrel_Tac"
                ]
            },
            "bolt": {
                "defaultPart": "Castigo44_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Castigo44_Body_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Castigo44_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Castigo44_Mag_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "Castigo44_RearSight_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_44magnum",
                "uniqueParts": []
            },
            "speedloader": {
                "defaultPart": "Castigo44_Speedloader_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Castigo44_Grip_Default",
                "uniqueParts": [
                    "Castigo44_Grip_Biofit",
                    "Castigo44_Grip_Tac",
                    "Castigo44_Grip_Hardwood"
                ]
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_BruteCompensator"
                ]
            },
            "sightMount": {
                "defaultPart": "Castigo44_SightMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Final",
                    "Perk_Assassin",
                    "Perk_Bulky",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_Trickshot",
                    "Perk_PinPuller",
                    "Perk_Numbskull"
                ]
            }
        },
        "equipTime": 0.466667,
        "unequipTime": 0.56666666,
        "sprintExitTime": 0.29999998,
        "reloadTime": 2.4999998,
        "reloadEmptyTime": 2.4999998
    },
    "Commando": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Ziv Commando",
        "class": "SMG",
        "category": "SMG",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 512,
                "y": 384
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 81,
                    "distance": 1000
                },
                {
                    "damage": 55.2,
                    "distance": 2000
                },
                {
                    "damage": 42,
                    "distance": 3000
                },
                {
                    "damage": 36,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.7,
                    "distance": 1000
                },
                {
                    "multiplier": 1.3,
                    "distance": 2500
                },
                {
                    "multiplier": 1.15,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 8
            },
            "fireType": "Auto",
            "armorPenetration": 0.9,
            "roundsPerMinute": 1100
        },
        "spreadData": {
            "start": 0.2,
            "increase": 0.1,
            "resetTime": 0.2,
            "cap": 1,
            "stanceMultipliers": {
                "stand": {
                    "start": 4,
                    "cap": 2,
                    "increment": 1.5
                },
                "standMove": {
                    "spread": 1.5,
                    "start": 4,
                    "cap": 3,
                    "increment": 1.5
                },
                "crouch": {
                    "spread": 0.5,
                    "start": 0.33
                },
                "crouchMove": {
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.25,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 35,
                "recoverSpeed": 25,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": -0.1,
                        "y": 0.1
                    },
                    {
                        "x": 0,
                        "y": 0.43
                    },
                    {
                        "x": -0.25,
                        "y": 0.55
                    },
                    {
                        "x": -0.35,
                        "y": 0.91
                    },
                    {
                        "x": -0.65,
                        "y": 1
                    },
                    {
                        "x": -0.5,
                        "y": 1.39
                    },
                    {
                        "x": -0.2,
                        "y": 1.5
                    },
                    {
                        "x": -0.1,
                        "y": 1.9
                    },
                    {
                        "x": 0.15,
                        "y": 2.4
                    },
                    {
                        "x": 0.45,
                        "y": 2.25
                    },
                    {
                        "x": 0.55,
                        "y": 2.59
                    },
                    {
                        "x": 0.8,
                        "y": 2.8
                    },
                    {
                        "x": 0.65,
                        "y": 3.3
                    },
                    {
                        "x": 0.55,
                        "y": 3.7
                    },
                    {
                        "x": 0.3,
                        "y": 3.6
                    },
                    {
                        "x": 0.25,
                        "y": 4
                    },
                    {
                        "x": 0.05,
                        "y": 4.2
                    },
                    {
                        "x": 0.2,
                        "y": 4.4
                    },
                    {
                        "x": 0,
                        "y": 4.7
                    },
                    {
                        "x": 0.1,
                        "y": 5
                    }
                ],
                "resetTime": 0.15,
                "loopStart": 14,
                "hipfireMultiplier": 1.7
            },
            "gunKick": {
                "deflectSpeed": 12,
                "recoverSpeed": 8,
                "verticalTop": {
                    "min": 0.06,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.06,
                    "max": 0.3
                },
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalMultiplier": {
                    "start": 0.12,
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "barrel": {
                "defaultPart": "Commando_Barrel_Default",
                "uniqueParts": []
            },
            "lowerReceiver": {
                "defaultPart": "Commando_Body_LowerReceiver_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "Commando_ChargingHandle_Default",
                "uniqueParts": []
            },
            "upperReceiver": {
                "defaultPart": "Commando_Body_UpperReceiver_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Commando_Mag_Default",
                "uniqueParts": [
                    "Commando_Mag_Extended",
                    "Commando_Mag_Compact",
                    "Commando_Mag_Quick"
                ]
            },
            "stock": {
                "defaultPart": "Commando_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "Commando_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Commando_FrontSight_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "Commando_SightMount_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "Commando_StockMount_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide"
                ]
            },
            "ammo": {
                "defaultPart": "Commando_Ammo_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass",
                    "Perk_Slap"
                ]
            }
        },
        "equipTime": 0.16666666,
        "unequipTime": 0.33333334,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.5000001,
        "reloadEmptyTime": 1.8333334
    },
    "Compact7": {
        "traits": [
            "Weapon.Trait.Tactical"
        ],
        "displayName": "SG Compact-7",
        "class": "SMG",
        "category": "SMG",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 768,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 80,
                    "distance": 1500
                },
                {
                    "damage": 59.2,
                    "distance": 2000
                },
                {
                    "damage": 38,
                    "distance": 4000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.9,
                    "distance": 1500
                },
                {
                    "multiplier": 1.4,
                    "distance": 2500
                },
                {
                    "multiplier": 1,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8
            },
            "fireType": "Auto",
            "armorPenetration": 1.4,
            "roundsPerMinute": 960
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.35,
            "resetTime": 0.3,
            "decayRate": 0.3,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "start": 3,
                    "cap": 2,
                    "increment": 1.5
                },
                "standMove": {
                    "spread": 1.45,
                    "start": 3,
                    "cap": 3,
                    "increment": 1.5
                },
                "crouch": {
                    "spread": 0.45,
                    "start": 0.3,
                    "cap": 2
                },
                "crouchMove": {
                    "spread": 0.95,
                    "start": 0.3,
                    "cap": 2
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.25,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 20,
                "recoverSpeed": 5,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.1,
                        "y": 0.1
                    },
                    {
                        "x": 0.3,
                        "y": 0.389
                    },
                    {
                        "x": 0.25,
                        "y": 0.8
                    },
                    {
                        "x": 0.5,
                        "y": 1.1
                    },
                    {
                        "x": 0.65,
                        "y": 1.6
                    },
                    {
                        "x": 1,
                        "y": 1.6
                    },
                    {
                        "x": 1.1,
                        "y": 2.1
                    },
                    {
                        "x": 1.35,
                        "y": 2.4
                    },
                    {
                        "x": 1.05,
                        "y": 2.7
                    },
                    {
                        "x": 1.2,
                        "y": 3.1
                    },
                    {
                        "x": 0.9,
                        "y": 3.25
                    },
                    {
                        "x": 0.6,
                        "y": 3.6
                    },
                    {
                        "x": 0.6,
                        "y": 4
                    },
                    {
                        "x": 0.8,
                        "y": 4.3
                    },
                    {
                        "x": 0.7,
                        "y": 4.7
                    },
                    {
                        "x": 1.05,
                        "y": 5
                    },
                    {
                        "x": 1.35,
                        "y": 5.4
                    },
                    {
                        "x": 1.1,
                        "y": 5.8
                    },
                    {
                        "x": 1.4,
                        "y": 6.2
                    },
                    {
                        "x": 1.2,
                        "y": 6.7
                    }
                ],
                "resetTime": 0.25,
                "loopStart": 12,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "recoverSpeed": 7,
                "verticalTop": {
                    "min": 0.06,
                    "max": 0.45
                },
                "verticalBottom": {
                    "min": 0.04,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalMultiplier": {
                    "start": 0.25,
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "barrelExtension": {
                "defaultPart": "Compact7_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "barrel": {
                "defaultPart": "Compact7_Barrel_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Compact7_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "Compact7_ChargingHandle_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "Compact7_Foregrip_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Compact7_Mag_Default",
                "uniqueParts": [
                    "Compact7_Mag_Extended",
                    "Compact7_Mag_Quick",
                    "Compact7_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "Compact7_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "Compact7_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Compact7_FrontSight_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "Compact7_StockMount_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide"
                ]
            },
            "ammo": {
                "defaultPart": "Compact7_Ammo_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass",
                    "Perk_Bite"
                ]
            }
        },
        "equipTime": 0.26666665,
        "unequipTime": 0.43333334,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.9000001,
        "reloadEmptyTime": 1.9945579
    },
    "Dual_Atlantis": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Dual Atlantis",
        "class": "SMG",
        "category": "Dual",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "T_UI_Icon_Preset_Dual_Atlantis_Chulak.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 54.85,
                    "distance": 1000
                },
                {
                    "damage": 45,
                    "distance": 2000
                },
                {
                    "damage": 31,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.65,
                    "distance": 2000
                },
                {
                    "multiplier": 1.35,
                    "distance": 4000
                },
                {
                    "multiplier": 1.15,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 100,
            "ammoInventory": 200,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 15
            },
            "fireType": "Auto",
            "armorPenetration": 2,
            "roundsPerMinute": 950
        },
        "spreadData": {
            "start": 2,
            "increase": 0.33,
            "decayRate": 0,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {},
                "standMove": {
                    "spread": 1.2,
                    "start": 1.15,
                    "cap": 1.05,
                    "increment": 1.1
                },
                "crouch": {
                    "spread": 0.5,
                    "cap": 1.75
                },
                "crouchMove": {
                    "spread": 0.75
                },
                "target": {
                    "spread": 0.15,
                    "cap": 1.5
                },
                "targetMove": {
                    "spread": 0.25,
                    "cap": 1.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.075,
                        "y": 0.05
                    },
                    {
                        "x": 0.1,
                        "y": 0.35
                    },
                    {
                        "x": 0.125,
                        "y": 0.6
                    },
                    {
                        "x": 0.15,
                        "y": 0.75
                    },
                    {
                        "x": 0.125,
                        "y": 0.8825
                    },
                    {
                        "x": 0.225,
                        "y": 1
                    },
                    {
                        "x": 0.4,
                        "y": 1.175
                    },
                    {
                        "x": 0.5,
                        "y": 1.375
                    },
                    {
                        "x": 0.45,
                        "y": 1.5
                    },
                    {
                        "x": 0.55,
                        "y": 1.665
                    },
                    {
                        "x": 0.65,
                        "y": 1.85
                    },
                    {
                        "x": 0.5,
                        "y": 2.15
                    },
                    {
                        "x": 0.45,
                        "y": 2.25
                    },
                    {
                        "x": 0.325,
                        "y": 2.5
                    },
                    {
                        "x": 0.2,
                        "y": 2.7
                    },
                    {
                        "x": 0.125,
                        "y": 2.9
                    },
                    {
                        "x": 0.15,
                        "y": 3.25
                    },
                    {
                        "x": 0.25,
                        "y": 3.5
                    },
                    {
                        "x": 0.4,
                        "y": 3.85
                    },
                    {
                        "x": 0.375,
                        "y": 4.1
                    },
                    {
                        "x": 0.325,
                        "y": 4.3
                    },
                    {
                        "x": 0.45,
                        "y": 4.5
                    },
                    {
                        "x": 0.6,
                        "y": 4.6
                    },
                    {
                        "x": 0.5,
                        "y": 5
                    },
                    {
                        "x": 0.4,
                        "y": 5.3
                    },
                    {
                        "x": 0.55,
                        "y": 5.5
                    },
                    {
                        "x": 0.75,
                        "y": 5.75
                    },
                    {
                        "x": 0.6,
                        "y": 6.05
                    },
                    {
                        "x": 0.425,
                        "y": 6.25
                    },
                    {
                        "x": 0.35,
                        "y": 6.55
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 20,
                "initialNum": 5,
                "hipfireMultiplier": 1.75
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 2.5,
                "verticalTop": {
                    "min": 0.05,
                    "max": 0.15
                },
                "verticalBottom": {
                    "min": 0.075,
                    "max": 0.15
                },
                "verticalMultiplier": {
                    "start": 0
                },
                "horizontalRight": {
                    "min": 0.15,
                    "max": 0.75
                },
                "horizontalLeft": {
                    "min": 0.15,
                    "max": 0.75
                },
                "horizontalMultiplier": {
                    "start": 0,
                    "threshold": 1.35
                }
            }
        },
        "modularConfiguration": {
            "body": {
                "defaultPart": "Atlantis_Body_Standard",
                "uniqueParts": []
            },
            "barrel": {
                "defaultPart": "Atlantis_Barrel_Standard",
                "uniqueParts": [
                    "Atlantis_Barrel_Short",
                    "Atlantis_Barrel_Long"
                ]
            },
            "barrelExtension": {
                "defaultPart": "Atlantis_BarrelExtension_Standard",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "mag": {
                "defaultPart": "Dual_Atlantis_Mag_Standard",
                "uniqueParts": [
                    "Dual_Atlantis_Mag_Quick",
                    "Dual_Atlantis_Mag_Compact"
                ]
            },
            "chargingHandle": {
                "defaultPart": "Atlantis_Charginghandle_Standard",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": "Atlantis_RearSight_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Atlantis_Grip_Standard",
                "uniqueParts": [
                    "Atlantis_Grip_Friction",
                    "Atlantis_Grip_Grained",
                    "Atlantis_Grip_Ribbed"
                ]
            },
            "stock": {
                "defaultPart": "Atlantis_Stock_Standard",
                "uniqueParts": [
                    "Atlantis_Stock_Sling",
                    "Atlantis_Stock_Padded",
                    "Atlantis_Stock_Extended"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass",
                    "Perk_Chulak"
                ]
            }
        },
        "equipTime": 0.9,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.28401795,
        "reloadTime": 4.3333335,
        "reloadEmptyTime": 4.6890492
    },
    "FIK22": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "FIK 22 TLR",
        "class": "Marksman",
        "category": "Marksman",
        "dlc": "1",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 896
            },
            "source": "SS_UI_Weapon_Presets.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 54,
                    "distance": 2000
                },
                {
                    "damage": 39,
                    "distance": 2500
                },
                {
                    "damage": 36,
                    "distance": 3000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4.8,
                    "distance": 2500
                },
                {
                    "multiplier": 4.2,
                    "distance": 3000
                },
                {
                    "multiplier": 3.2,
                    "distance": 3000
                }
            ],
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "max": 7
            },
            "armorPenetration": 1.5,
            "roundsPerMinute": 900
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.15,
            "resetTime": 0.25,
            "cap": 1,
            "stanceMultipliers": {
                "standMove": {
                    "start": 1.5,
                    "cap": 1.5,
                    "increment": 1.5
                },
                "crouch": {
                    "start": 0.5,
                    "cap": 0.5,
                    "increment": 0.5
                },
                "crouchMove": {
                    "start": 0.75,
                    "cap": 0.75,
                    "increment": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "start": 0.25,
                    "cap": 0.25,
                    "increment": 0.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 25,
                "recoverWaitTime": 0.12,
                "recoilPattern": [
                    {
                        "x": 0.027697,
                        "y": 0.289967
                    },
                    {
                        "x": 0.044309,
                        "y": 0.6
                    },
                    {
                        "x": 0.052616,
                        "y": 1.2
                    },
                    {
                        "x": 0.160595,
                        "y": 2
                    },
                    {
                        "x": 0.351635,
                        "y": 4.084026
                    },
                    {
                        "x": 0.484533,
                        "y": 5.728118
                    },
                    {
                        "x": 0.509451,
                        "y": 7.214121
                    },
                    {
                        "x": 0.409778,
                        "y": 8.383949
                    },
                    {
                        "x": 0.50212,
                        "y": 9.713091
                    },
                    {
                        "x": 0.4158,
                        "y": 10.511424
                    },
                    {
                        "x": 0.35124,
                        "y": 11.841985
                    },
                    {
                        "x": 0.2772,
                        "y": 12.241155
                    },
                    {
                        "x": 0.16632,
                        "y": 13.70477
                    },
                    {
                        "x": -0.02772,
                        "y": 13.3056
                    },
                    {
                        "x": -0.1386,
                        "y": 14.370049
                    },
                    {
                        "x": -0.30492,
                        "y": 14.236992
                    },
                    {
                        "x": -0.35492,
                        "y": 15.296641
                    },
                    {
                        "x": -0.49896,
                        "y": 15.966721
                    },
                    {
                        "x": -0.49896,
                        "y": 16.898113
                    },
                    {
                        "x": -0.60984,
                        "y": 18.228676
                    }
                ],
                "resetTime": 0.18,
                "loopStart": 10,
                "initialNum": 0,
                "hipfireMultiplier": 1.25
            },
            "gunKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalBottom": {
                    "max": 0.1
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "FIK22_Barrel_Default",
                "uniqueParts": [
                    "FIK22_Barrel_Ranged",
                    "FIK22_Barrel_CQC"
                ]
            },
            "body": {
                "defaultPart": "FIK22_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "FIK22_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "FIK22_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "FIK22_Mag_Default",
                "uniqueParts": [
                    "FIK22_Mag_Extended",
                    "FIK22_Mag_Compact",
                    "FIK22_Mag_Quick"
                ]
            },
            "rearSight": {
                "defaultPart": "FIK22_RearSight_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "FIK22_BarrelExt_MuzzleBreak",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "ammo": {
                "defaultPart": "FIK22_Ammo_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "FIK22_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "foreGrip": {
                "defaultPart": "FIK22_ForeGrip_Default",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "FIK22_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "stockMount": {
                "defaultPart": "FIK22_StockMount_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_EdgeCrit",
                    "Perk_Bleed",
                    "Perk_Sharpshooter",
                    "Perk_Glass",
                    "Perk_Critter"
                ]
            }
        },
        "equipTime": 0.26666665,
        "unequipTime": 0.43333334,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.333333,
        "reloadEmptyTime": 2.666667
    },
    "GarstiniViper": {
        "traits": [
            "Weapon.Trait.Cannon"
        ],
        "displayName": "Garstini Viper .50AE",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": "4",
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 0
            },
            "source": "SS_UI_Weapons_00080-DLC0004.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 137,
                    "distance": 1500
                },
                {
                    "damage": 119,
                    "distance": 2000
                },
                {
                    "damage": 80,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4,
                    "distance": 1500
                },
                {
                    "multiplier": 3,
                    "distance": 2000
                },
                {
                    "multiplier": 2.5,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 7,
            "ammoInventory": 56,
            "ammoInventoryMax": 70,
            "ammoPickup": {
                "min": 1,
                "max": 2
            },
            "armorPenetration": 5,
            "roundsPerMinute": 275
        },
        "spreadData": {
            "stanceMultipliers": {
                "standMove": {
                    "spread": 1.5
                },
                "crouch": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 25,
                "recoverSpeed": 20,
                "recoverWaitTime": 0.15,
                "recoilPattern": [
                    {
                        "x": -0.3,
                        "y": 1.2
                    },
                    {
                        "x": 1,
                        "y": 2.5
                    },
                    {
                        "x": -0.6,
                        "y": 4.5
                    },
                    {
                        "x": 0.3,
                        "y": 5.8
                    },
                    {
                        "x": -2.4,
                        "y": 7.2
                    },
                    {
                        "x": -1.5,
                        "y": 9.6
                    },
                    {
                        "x": -3,
                        "y": 10.4
                    },
                    {
                        "x": -1.5,
                        "y": 11.8
                    },
                    {
                        "x": -2.3,
                        "y": 13.832
                    }
                ],
                "resetTime": 0.14,
                "loopStart": 6,
                "initialNum": 0,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 100,
                "recoverSpeed": 50,
                "verticalTop": {
                    "max": 10
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "GarstiniViper_Barrel_GarstiniViper_Barrel_Standard",
                "uniqueParts": [
                    "GarstiniViper_Barrel_GarstiniViper_Barrel_Extended",
                    "GarstiniViper_Barrel_GarstiniViper_Barrel_Fluted",
                    "GarstiniViper_Barrel_GarstiniViper_Barrel_Ported",
                    "GarstiniViper_Barrel_GarstiniViper_Barrel_Supressed"
                ]
            },
            "body": {
                "defaultPart": "GarstiniViper_Body_GarstiniViper_Body_Standard",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "GarstiniViper_Bolt_GarstiniViper_Bolt_Hammer_Standard",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "GarstiniViper_ChargingHandle_GarstiniViper_ChargingHandle_Standard",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "GarstiniViper_FrontSight_Standard",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "GarstiniViper_RearSight_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "GarstiniViper_Grip_GarstiniViper_Grip_Standard",
                "uniqueParts": [
                    "GarstiniViper_Grip_GarstiniViper_Grip_Ergonomic",
                    "GarstiniViper_Grip_GarstiniViper_Grip_Wood"
                ]
            },
            "mag": {
                "defaultPart": "GarstiniViper_Mag_GarstiniViper_Mag_Standard",
                "uniqueParts": [
                    "GarstiniViper_Mag_GarstiniViper_Mag_extended"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "sightMount": {
                "defaultPart": "GarstiniViper_SightMount",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_50AE",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.5,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.29999998,
        "reloadTime": 2.1000001,
        "reloadEmptyTime": 2.5000002
    },
    "Grimshot": {
        "traits": [
            "Weapon.Trait.Versatile"
        ],
        "displayName": "Dual Grimshot",
        "class": "Shotgun",
        "category": "Dual",
        "dlc": "8",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 128
            },
            "source": "SS_UI_Inventory_00252-Western_Weapons.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 57,
                    "distance": 1500
                },
                {
                    "damage": 33.4,
                    "distance": 3500
                },
                {
                    "damage": 25,
                    "distance": 5000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 2000
                },
                {
                    "multiplier": 1.2,
                    "distance": 3000
                }
            ],
            "ammoInventory": 72,
            "ammoInventoryMax": 96,
            "ammoPickup": {
                "min": 2,
                "max": 3
            },
            "fireType": "Pump",
            "projectilesPerFiredRound": 6,
            "roundsPerMinute": 200
        },
        "spreadData": {
            "start": 0.66,
            "increase": 0.25,
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 45,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": 1.3,
                        "y": 3
                    },
                    {
                        "x": 2.4,
                        "y": 6.5
                    },
                    {
                        "x": 1,
                        "y": 8.7
                    },
                    {
                        "x": 0.48,
                        "y": 11
                    },
                    {
                        "x": -1,
                        "y": 13
                    },
                    {
                        "x": 0.3,
                        "y": 15.5
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 1,
                "initialNum": 1,
                "hipfireMultiplier": 1.2
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 1,
                    "max": 1.5
                },
                "verticalBottom": {
                    "min": 0.02,
                    "max": 0.1
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Grimshot_Barrel_Default",
                "uniqueParts": [
                    "Grimshot_Barrel_Medium",
                    "Grimshot_Barrel_Octagon",
                    "Grimshot_Barrel_Small"
                ]
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "chargingHandle": {
                "defaultPart": "Grimshot_ChargingHandle_Default",
                "uniqueParts": [
                    "Grimshot_ChargingHandle_Swift",
                    "Grimshot_ChargingHandle_Stable"
                ]
            },
            "grip": {
                "defaultPart": "Grimshot_Grip_Default",
                "uniqueParts": [
                    "Grimshot_Grip_Birdhead",
                    "Grimshot_Grip_Ranger"
                ]
            },
            "body": {
                "defaultPart": "Grimshot_Body_Default",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_12gauge",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "Grimshot_SightMount_Rail",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper"
                ]
            }
        },
        "equipTime": 0.9,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.73333335,
        "reloadTime": 4.633333,
        "reloadEmptyTime": 4.633333
    },
    "Julius": {
        "traits": [
            "Weapon.Trait.Versatile"
        ],
        "displayName": "Skogskrigare AG-9",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": "6",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary_00120-Primary002.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 100,
                    "distance": 1500
                },
                {
                    "damage": 92,
                    "distance": 3500
                },
                {
                    "damage": 75,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4.15,
                    "distance": 1000
                },
                {
                    "multiplier": 3.4,
                    "distance": 3000
                },
                {
                    "multiplier": 3,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 360,
            "ammoPickup": {
                "max": 9
            },
            "fireType": "Auto",
            "armorPenetration": 1,
            "roundsPerMinute": 650
        },
        "spreadData": {
            "start": 0.2,
            "increase": 0.3,
            "decayRate": 6,
            "cap": 2.5,
            "stanceMultipliers": {
                "stand": {
                    "start": 4,
                    "cap": 2
                },
                "standMove": {
                    "spread": 1.5,
                    "start": 4,
                    "cap": 3
                },
                "crouch": {
                    "spread": 0.5,
                    "start": 0.33
                },
                "crouchMove": {
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.15,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0,
                        "y": 0
                    },
                    {
                        "x": 0.107,
                        "y": 0.311
                    },
                    {
                        "x": 0.19,
                        "y": 0.6
                    },
                    {
                        "x": -0.104,
                        "y": 1.337
                    },
                    {
                        "x": -0.286,
                        "y": 2.05
                    },
                    {
                        "x": -0.615,
                        "y": 2.413
                    },
                    {
                        "x": -0.999,
                        "y": 3.18
                    },
                    {
                        "x": -0.757,
                        "y": 4.301
                    },
                    {
                        "x": -1.071,
                        "y": 4.452
                    },
                    {
                        "x": -0.993,
                        "y": 5.184
                    },
                    {
                        "x": -0.604,
                        "y": 6
                    },
                    {
                        "x": -0.019,
                        "y": 5.965
                    },
                    {
                        "x": 0.826,
                        "y": 6.102
                    },
                    {
                        "x": 0.972,
                        "y": 6.84
                    },
                    {
                        "x": 1.344,
                        "y": 7.02
                    },
                    {
                        "x": 1.43,
                        "y": 6.572
                    },
                    {
                        "x": 1.728,
                        "y": 7.497
                    },
                    {
                        "x": 1.701,
                        "y": 7.37
                    },
                    {
                        "x": 2.071,
                        "y": 7.28
                    },
                    {
                        "x": 2.26,
                        "y": 8.687
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 12,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.5,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.075,
                    "max": 0.175
                },
                "horizontalLeft": {
                    "min": 0.075,
                    "max": 0.175
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "max": 2,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Julius_Barrel_Standard",
                "uniqueParts": [
                    "Julius_Barrel_Ranged",
                    "Julius_Barrel_Ultralight"
                ]
            },
            "barrelExtension": {
                "defaultPart": "Julius_BarrelExtension_Standard",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "body": {
                "defaultPart": "Julius_Body_Standard",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Julius_Bolt_Standard",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "Julius_ChargingHandle_Standard",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "Julius_ForeGrip_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Julius_Grip_Standard",
                "uniqueParts": [
                    "Julius_Grip_Grained",
                    "Julius_Grip_Saw",
                    "Julius_Grip_Wrapped"
                ]
            },
            "mag": {
                "defaultPart": "Julius_Mag_Standard",
                "uniqueParts": [
                    "Julius_Mag_Compact",
                    "Julius_Mag_Quick",
                    "Julius_Mag_Extended"
                ]
            },
            "frontSight": {
                "defaultPart": "Julius_FrontSight_Standard",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "Julius_SightMount_Standard",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "Julius_Stock_Standard",
                "uniqueParts": [
                    "Julius_Stock_Albert",
                    "Julius_Stock_Reinforced",
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "stockAdapter": {
                "defaultPart": "Julius_StockAdapter_Standard",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "Julius_StockMount_Standard",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "Julius_VerticalGrip_Standard",
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "rearSight": {
                "defaultPart": "Julius_RearSight_Standard",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_5_56_Nato",
                "uniqueParts": []
            },
            "aux00": {
                "defaultPart": "Julius_Charm_Sling",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.5480955,
        "reloadEmptyTime": 3.4298456
    },
    "Justicar": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Justicar",
        "class": "Shotgun",
        "category": "Revolver",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsSecondary_00110-DLCWEAP0002.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 40,
                    "distance": 1300
                },
                {
                    "damage": 27,
                    "distance": 2000
                },
                {
                    "damage": 22,
                    "distance": 3000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 1300
                },
                {
                    "multiplier": 1.4,
                    "distance": 2100
                },
                {
                    "multiplier": 1,
                    "distance": 2900
                }
            ],
            "ammoLoaded": 5,
            "ammoInventory": 25,
            "ammoInventoryMax": 35,
            "ammoPickup": {
                "min": 1,
                "max": 1
            },
            "projectilesPerFiredRound": 8,
            "roundsPerMinute": 500
        },
        "spreadData": {
            "start": 0.66,
            "resetTime": 0.35,
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 75,
                "recoverSpeed": 22,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": -0.5,
                        "y": 3
                    },
                    {
                        "x": 1.5,
                        "y": 6
                    },
                    {
                        "x": 0.375,
                        "y": 9
                    },
                    {
                        "x": -0.75,
                        "y": 12
                    }
                ],
                "resetTime": 1.5,
                "initialNum": 0,
                "hipfireMultiplier": 2
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Justicar_Barrel_Default",
                "uniqueParts": [
                    "Justicar_Barrel_Short",
                    "Justicar_Barrel_Long",
                    "Justicar_Barrel_Extended"
                ]
            },
            "body": {
                "defaultPart": "Justicar_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Justicar_Bolt_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Justicar_FrontSight_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "Justicar_RearSight_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Justicar_Grip_Default",
                "uniqueParts": [
                    "Justicar_Grip_Tactical",
                    "Justicar_Grip_Wood",
                    "Justicar_Grip_WoodAgain"
                ]
            },
            "speedloader": {
                "defaultPart": "Justicar_Speedloader_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Justicar_Mag_Default",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_410Bore",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "trigger": {
                "defaultPart": null,
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper",
                    "Perk_Rapido"
                ]
            }
        },
        "equipTime": 0.39999998,
        "unequipTime": 0.56666666,
        "sprintExitTime": 0.29999998,
        "reloadTime": 2.6666665,
        "reloadEmptyTime": 2.6666665
    },
    "KU59": {
        "traits": [
            "Weapon.Trait.Bruiser"
        ],
        "displayName": "KU-59",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 512,
                "y": 128
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 120,
                    "distance": 1000
                },
                {
                    "damage": 100,
                    "distance": 3000
                },
                {
                    "damage": 90,
                    "distance": 5000
                },
                {
                    "damage": 80,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3.5,
                    "distance": 2000
                },
                {
                    "multiplier": 2.45,
                    "distance": 3000
                },
                {
                    "multiplier": 2.1,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 4,
                "max": 6
            },
            "fireType": "Auto",
            "armorPenetration": 1.75
        },
        "spreadData": {
            "start": 0.25,
            "resetTime": 0.45,
            "decayRate": 0.45,
            "cap": 3.5,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.15,
                    "start": 4,
                    "cap": 2,
                    "increment": 1.2
                },
                "standMove": {
                    "spread": 1.35,
                    "start": 3.5,
                    "cap": 3,
                    "increment": 1.2
                },
                "crouch": {
                    "spread": 0.65,
                    "start": 0.33
                },
                "crouchMove": {
                    "spread": 1.15,
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.2,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 45,
                "recoverSpeed": 17,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": -0.1,
                        "y": 0.2
                    },
                    {
                        "x": -0.3,
                        "y": 0.7
                    },
                    {
                        "x": -0.2,
                        "y": 1.25
                    },
                    {
                        "x": 0.05,
                        "y": 2.2
                    },
                    {
                        "x": 0.4,
                        "y": 2.8
                    },
                    {
                        "x": 1,
                        "y": 3.3
                    },
                    {
                        "x": 0.8,
                        "y": 4
                    },
                    {
                        "x": 1.15,
                        "y": 4.7
                    },
                    {
                        "x": 1.5,
                        "y": 5.2
                    },
                    {
                        "x": 1,
                        "y": 5.7
                    },
                    {
                        "x": 1.4,
                        "y": 6.2
                    },
                    {
                        "x": 0.85,
                        "y": 6.6
                    },
                    {
                        "x": 1.2,
                        "y": 7.4
                    },
                    {
                        "x": 1.5,
                        "y": 6.9
                    },
                    {
                        "x": 2,
                        "y": 7.1
                    },
                    {
                        "x": 1.8,
                        "y": 8
                    },
                    {
                        "x": 2.3,
                        "y": 7.5
                    },
                    {
                        "x": 2.4,
                        "y": 8.5
                    },
                    {
                        "x": 2.9,
                        "y": 7.9
                    },
                    {
                        "x": 3.1,
                        "y": 9.1
                    },
                    {
                        "x": 3.5,
                        "y": 9.2
                    }
                ],
                "resetTime": 0.35,
                "loopStart": 14,
                "hipfireMultiplier": 1.7
            },
            "gunKick": {
                "deflectSpeed": 12,
                "recoverSpeed": 6,
                "verticalTop": {
                    "min": 0.06,
                    "max": 0.4
                },
                "verticalBottom": {
                    "min": 0.04,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.6,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalMultiplier": {
                    "start": 0.55,
                    "max": 1.75,
                    "threshold": 1.5
                }
            }
        },
        "modularConfiguration": {
            "barrelExtension": {
                "defaultPart": "KU59_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "KU59_Barrel_Default",
                "uniqueParts": [
                    "KU59_Barrel_Rail",
                    "KU59_Barrel_TradGrip"
                ]
            },
            "body": {
                "defaultPart": "KU59_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "KU59_ChargingHandle_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "KU59_StockMount_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "KU59_Grip_Default",
                "uniqueParts": [
                    "KU59_Grip_Biofit",
                    "KU59_Grip_Tac",
                    "KU59_Grip_Perforated",
                    "Grip_Revenant"
                ]
            },
            "mag": {
                "defaultPart": "KU59_Mag_Default",
                "uniqueParts": [
                    "KU59_Mag_Quick",
                    "KU59_Mag_Extended",
                    "KU59_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "KU59_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "KU59_RearSight_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "KU59_SightMount_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "KU59_Ammo_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter",
                    "Perk_Trip"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.3333335,
        "reloadEmptyTime": 2.8350124
    },
    "M7P": {
        "traits": [
            "Weapon.Trait.Tactical"
        ],
        "displayName": "M7 Pursuivant",
        "class": "Shotgun",
        "category": "Shotgun",
        "dlc": "3",
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 0
            },
            "source": "SS_UI_Weapons_00030-DLC0003.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 35,
                    "distance": 1000
                },
                {
                    "damage": 22,
                    "distance": 2000
                },
                {
                    "damage": 18,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.5,
                    "distance": 1000
                },
                {
                    "multiplier": 1.25,
                    "distance": 2000
                },
                {
                    "multiplier": 1.1,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            },
            "fireType": "Burst",
            "timeBetweenBursts": 0.175,
            "projectilesPerFiredRound": 8,
            "roundsPerMinute": 450
        },
        "spreadData": {
            "increase": 0.133333,
            "resetTime": 0.25,
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 125,
                "recoverSpeed": 50,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": -0.122,
                        "y": 1.5
                    },
                    {
                        "x": -0.136,
                        "y": 2.5
                    },
                    {
                        "x": 0.654,
                        "y": 3.5
                    },
                    {
                        "x": 1.05,
                        "y": 4.5
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 1,
                "initialNum": 1,
                "hipfireMultiplier": 2.1
            },
            "gunKick": {
                "verticalTop": {},
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {},
                "horizontalLeft": {},
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "M7P_Barrel_Default",
                "uniqueParts": [
                    "M7P_Barrel_CQC",
                    "M7P_Barrel_Ranged"
                ]
            },
            "rearSight": {
                "defaultPart": "M7P_RearSight_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "M7P_Body_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "M7P_Foregrip_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "M7P_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "M7P_Mag_Default",
                "uniqueParts": [
                    "M7P_Mag_Extended",
                    "M7P_Mag_Compact",
                    "M7P_Mag_Quick"
                ]
            },
            "stock": {
                "defaultPart": "M7P_Stock_Default",
                "uniqueParts": [
                    "M7P_Stock_Bolstered"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "ammo": {
                "defaultPart": "M7P_Ammo_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "M7P_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "chargingHandle": {
                "defaultPart": "M7P_ChargingHandle_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "M7P_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "bolt": {
                "defaultPart": "M7P_Bolt_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.3999999,
        "reloadEmptyTime": 2.6666667
    },
    "Mosconi12C": {
        "traits": [
            "Weapon.Trait.Bruiser"
        ],
        "displayName": "Mosconi 12 Classic",
        "class": "Shotgun",
        "category": "Shotgun",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 768,
                "y": 128
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 74,
                    "distance": 1500
                },
                {
                    "damage": 42,
                    "distance": 2000
                },
                {
                    "damage": 30,
                    "distance": 3000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3,
                    "distance": 1500
                },
                {
                    "multiplier": 2.1,
                    "distance": 2000
                },
                {
                    "multiplier": 1.1,
                    "distance": 3000
                }
            ],
            "ammoLoaded": 2,
            "ammoInventory": 32,
            "ammoInventoryMax": 40,
            "ammoPickup": {
                "min": 1,
                "max": 2
            },
            "projectilesPerFiredRound": 10,
            "maximumPenetrationCount": 2,
            "roundsPerMinute": 400
        },
        "spreadData": {
            "start": 0.66,
            "resetTime": 0.25,
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 150,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": 3.2,
                        "y": 4.8
                    },
                    {
                        "x": 2.4,
                        "y": 8
                    },
                    {
                        "x": -0.8,
                        "y": 11.2
                    },
                    {
                        "x": 0.48,
                        "y": 14.400001
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 1,
                "initialNum": 1,
                "hipfireMultiplier": 1.8
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 1,
                    "max": 1.5
                },
                "verticalBottom": {
                    "min": 0.02,
                    "max": 0.1
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Mosconi12C_Barrel_Default",
                "uniqueParts": [
                    "Mosconi12C_Barrel_CQC",
                    "Mosconi12C_Barrel_Ranged"
                ]
            },
            "foreGrip": {
                "defaultPart": "Mosconi12C_Foregrip_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Mosconi12C_Body_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Mosconi12C_FrontSight_Default",
                "uniqueParts": []
            },
            "magRelease": {
                "defaultPart": "Mosconi12C_MagRelease_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "Mosconi12C_RearSight_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_Tagged",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_12gauge",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "Mosconi12C_SightMount_Rail",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "Mosconi12C_Stock_Default",
                "uniqueParts": [
                    "Mosconi12C_Stock_CQC",
                    "Mosconi12C_Stock_Padded",
                    "Mosconi12C_Stock_Fortified"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper",
                    "Perk_Final",
                    "Perk_Glass"
                ]
            }
        },
        "equipTime": 0.41715267,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.3333333,
        "reloadEmptyTime": 1.9999999
    },
    "NWB9": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Northwest B-9",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 768,
                "y": 384
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 70,
                    "distance": 2000
                },
                {
                    "damage": 65,
                    "distance": 3000
                },
                {
                    "damage": 62,
                    "distance": 4000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4,
                    "distance": 2000
                },
                {
                    "multiplier": 3,
                    "distance": 2500
                },
                {
                    "multiplier": 2.5,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 7,
                "max": 9
            },
            "fireType": "Auto",
            "armorPenetration": 2.2,
            "roundsPerMinute": 750
        },
        "spreadData": {
            "start": 0.2,
            "increase": 0.25,
            "resetTime": 0.35,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "start": 4,
                    "cap": 2,
                    "increment": 1.5
                },
                "standMove": {
                    "spread": 1.5,
                    "start": 4,
                    "cap": 3,
                    "increment": 1.5
                },
                "crouch": {
                    "spread": 0.5,
                    "start": 0.33
                },
                "crouchMove": {
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.25,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 25,
                "recoverSpeed": 15,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0,
                        "y": 0.2
                    },
                    {
                        "x": 0.1,
                        "y": 0.5
                    },
                    {
                        "x": 0,
                        "y": 0.8
                    },
                    {
                        "x": -0.1,
                        "y": 1.3
                    },
                    {
                        "x": -0.25,
                        "y": 1.6
                    },
                    {
                        "x": -0.45,
                        "y": 1.96
                    },
                    {
                        "x": -0.6,
                        "y": 2.32
                    },
                    {
                        "x": -0.9,
                        "y": 2.68
                    },
                    {
                        "x": -1.1,
                        "y": 3.04
                    },
                    {
                        "x": -0.8,
                        "y": 3.4
                    },
                    {
                        "x": -1.1,
                        "y": 3.76
                    },
                    {
                        "x": -0.8,
                        "y": 4.12
                    },
                    {
                        "x": -1,
                        "y": 4.48
                    },
                    {
                        "x": -0.8,
                        "y": 4.84
                    },
                    {
                        "x": -0.5,
                        "y": 5.2
                    },
                    {
                        "x": -0.7,
                        "y": 5.56
                    },
                    {
                        "x": -0.5,
                        "y": 5.92
                    },
                    {
                        "x": -0.25,
                        "y": 6.28
                    },
                    {
                        "x": -0.5,
                        "y": 6.64
                    },
                    {
                        "x": -0.2,
                        "y": 7
                    }
                ],
                "resetTime": 0.15,
                "loopStart": 11,
                "hipfireMultiplier": 2.2
            },
            "gunKick": {
                "deflectSpeed": 5,
                "recoverSpeed": 2,
                "verticalTop": {
                    "min": 0.2,
                    "max": 0.5
                },
                "verticalBottom": {},
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalMultiplier": {
                    "start": 0.45,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "NWB9_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "NWB9_Barrel_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "NWB9_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "NWB9_Bolt_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "NWB9_ChargingHandle_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "NWB9_Foregrip_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "NWB9_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "mag": {
                "defaultPart": "NWB9_Mag_Default",
                "uniqueParts": [
                    "NWB9_Mag_Quick",
                    "NWB9_Mag_Extended",
                    "NWB9_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "NWB9_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "NWB9_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "NWB9_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "NWB9_Ammo_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "NWB9_StockMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter",
                    "Perk_Vampire"
                ]
            }
        },
        "equipTime": 0.26666665,
        "unequipTime": 0.43333334,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.8333334,
        "reloadEmptyTime": 2.1666665
    },
    "Osiris": {
        "traits": [
            "Weapon.Trait.Cannon"
        ],
        "displayName": "Gila LRR",
        "class": "Marksman",
        "category": "Marksman",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 0
            },
            "source": "SS_UI_Weapons_00253-Ghost.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 450,
                    "distance": 3000
                },
                {
                    "damage": 430,
                    "distance": 1000000000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 1000000
                }
            ],
            "ammoLoaded": 5,
            "ammoInventory": 40,
            "ammoInventoryMax": 50,
            "ammoPickup": {
                "min": 1,
                "max": 2
            },
            "fireType": "Bolt",
            "maximumPenetrationCount": 2,
            "armorPenetration": 7,
            "roundsPerMinute": 45
        },
        "spreadData": {
            "start": 2,
            "increase": 2.5,
            "resetTime": 1.45,
            "decayRate": 0,
            "cap": 7.5,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2
                },
                "crouch": {
                    "spread": 0.5
                },
                "crouchMove": {},
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.05
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 80,
                "recoverSpeed": 12,
                "recoverWaitTime": 0.15,
                "recoilPattern": [
                    {
                        "x": 1,
                        "y": 3
                    }
                ],
                "resetTime": 1,
                "hipfireMultiplier": 2.1
            },
            "gunKick": {
                "deflectSpeed": 5,
                "recoverSpeed": 4,
                "verticalTop": {},
                "verticalBottom": {},
                "verticalMultiplier": {
                    "start": 0.4,
                    "threshold": 2
                },
                "horizontalRight": {},
                "horizontalLeft": {},
                "horizontalMultiplier": {
                    "start": 0.4,
                    "threshold": 2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": "Sight_Long6X",
                "uniqueParts": [
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic",
                    "Sight_Fluted",
                    "Sight_Primed",
                    "Sight_AlphaWolf"
                ]
            },
            "barrel": {
                "defaultPart": "Osiris_Barrel_Standard",
                "uniqueParts": [
                    "Osiris_Barrel_Short",
                    "Osiris_Barrel_Long"
                ]
            },
            "body": {
                "defaultPart": "Osiris_Body_Standard",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Osiris_Bolt_Standard",
                "uniqueParts": []
            },
            "firepin": {
                "defaultPart": "Osiris_FirePin_Standard",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Osiris_Mag_Standard",
                "uniqueParts": [
                    "Osiris_Mag_Short",
                    "Osiris_Mag_Extended"
                ]
            },
            "stockMount": {
                "defaultPart": "Osiris_StockMount_Standard",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "Osiris_Stock_Standard",
                "uniqueParts": [
                    "Osiris_Stock_Slim",
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "ammo": {
                "defaultPart": "Osiris_Ammo_Standard",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "Osiris_BarrelExtension_Standard",
                "uniqueParts": [
                    "BarrelExt_Torque",
                    "BarrelExt_Ridged",
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "foreGrip": {
                "defaultPart": "Osiris_ForeGrip_Standard",
                "uniqueParts": [
                    "Osiris_ForeGrip_Vented",
                    "Osiris_ForeGrip_Slitted"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop",
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide"
                ]
            },
            "grip": {
                "defaultPart": "Osiris_Grip_Standard",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_EdgeCrit",
                    "Perk_Bleed",
                    "Perk_Sharpshooter",
                    "Perk_Glass",
                    "Perk_Critter"
                ]
            }
        },
        "equipTime": 0.41715267,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.20330821,
        "reloadTime": 2.4999998,
        "reloadEmptyTime": 2.9999998
    },
    "Outlaw": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Dual Outlaw",
        "class": "Revolver",
        "category": "Dual",
        "dlc": "8",
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 128
            },
            "source": "SS_UI_Inventory_00252-Western_Weapons.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 125,
                    "distance": 1500
                },
                {
                    "damage": 100,
                    "distance": 2500
                },
                {
                    "damage": 80,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 1500
                },
                {
                    "multiplier": 1.5,
                    "distance": 5000
                },
                {
                    "multiplier": 1.25,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 12,
            "ammoInventory": 72,
            "ammoInventoryMax": 72,
            "ammoPickup": {
                "min": 3,
                "max": 5
            },
            "armorPenetration": 2,
            "roundsPerMinute": 500
        },
        "spreadData": {
            "start": 0.3,
            "increase": 0.2,
            "decayRate": 0,
            "cap": 3,
            "stanceMultipliers": {
                "standMove": {
                    "spread": 1.5
                },
                "crouch": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0.25
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 30,
                "recoverSpeed": 20,
                "recoverWaitTime": 0.2,
                "recoilPattern": [
                    {
                        "x": 0.4385388,
                        "y": 0.39867172
                    },
                    {
                        "x": 0.33222628,
                        "y": 1.0631249
                    },
                    {
                        "x": 0.13289079,
                        "y": 2.6179454
                    },
                    {
                        "x": -0.46511713,
                        "y": 3.9867184
                    },
                    {
                        "x": -0.0265783,
                        "y": 5.3156247
                    },
                    {
                        "x": 0.6511638,
                        "y": 6.8305783
                    },
                    {
                        "x": 0.5049842,
                        "y": 8.478421
                    },
                    {
                        "x": 0.19933619,
                        "y": 9.568124
                    },
                    {
                        "x": -0.6112967,
                        "y": 10.631249
                    },
                    {
                        "x": -0.212625,
                        "y": 11.907
                    },
                    {
                        "x": 0.119601294,
                        "y": 13.076437
                    },
                    {
                        "x": -0.19933619,
                        "y": 14.405343
                    },
                    {
                        "x": -0.0398671,
                        "y": 15.800696
                    },
                    {
                        "x": 0.18604669,
                        "y": 17.142889
                    },
                    {
                        "x": -0.053155903,
                        "y": 18.219305
                    },
                    {
                        "x": -0.2790704,
                        "y": 19.322296
                    },
                    {
                        "x": 0.19933619,
                        "y": 20.624626
                    },
                    {
                        "x": 0.5714296,
                        "y": 21.701038
                    },
                    {
                        "x": -0.2259138,
                        "y": 23.362171
                    },
                    {
                        "x": -0.066445395,
                        "y": 24.544895
                    }
                ],
                "resetTime": 0.15,
                "hipfireMultiplier": 1.6
            },
            "gunKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 30,
                "verticalTop": {
                    "max": 0.3
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.4
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.4
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Outlaw_Barrel_Default",
                "uniqueParts": [
                    "Outlaw_Barrel_Long",
                    "Outlaw_Barrel_Small"
                ]
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_BruteCompensator"
                ]
            },
            "bolt": {
                "defaultPart": "Outlaw_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Outlaw_Body_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Outlaw_Mag_Default",
                "uniqueParts": [
                    "Outlaw_Mag_Brute",
                    "Outlaw_Mag_Engraved",
                    "Outlaw_Mag_Unfluted"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_44_SW",
                "uniqueParts": []
            },
            "speedloader": {
                "defaultPart": "Outlaw_Speedloader_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Outlaw_Grip_Default",
                "uniqueParts": [
                    "Outlaw_Grip_Ivory",
                    "Outlaw_Grip_Tactical",
                    "Outlaw_Grip_Timber"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Final",
                    "Perk_Assassin",
                    "Perk_Bulky",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_Trickshot"
                ]
            }
        },
        "equipTime": 0.466667,
        "unequipTime": 0.56665,
        "sprintExitTime": 0.12640484,
        "reloadTime": 2.4999998,
        "reloadEmptyTime": 2.4999998
    },
    "PC9": {
        "traits": [
            "Weapon.Trait.CQC"
        ],
        "displayName": "FIK PC9",
        "class": "SMG",
        "category": "SMG",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 768,
                "y": 256
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 88,
                    "distance": 1000
                },
                {
                    "damage": 65.21,
                    "distance": 2000
                },
                {
                    "damage": 35,
                    "distance": 4000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 1000
                },
                {
                    "multiplier": 1.3,
                    "distance": 1500
                },
                {
                    "multiplier": 1,
                    "distance": 3500
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 11
            },
            "fireType": "Auto",
            "armorPenetration": 1.3,
            "roundsPerMinute": 860
        },
        "spreadData": {
            "start": 0.15,
            "increase": 0.2,
            "resetTime": 0.2,
            "decayRate": 0.3,
            "cap": 2,
            "stanceMultipliers": {
                "stand": {
                    "start": 3,
                    "cap": 2,
                    "increment": 1.25
                },
                "standMove": {
                    "spread": 1.35,
                    "start": 3,
                    "cap": 2,
                    "increment": 1.25
                },
                "crouch": {
                    "spread": 0.35,
                    "start": 0.3,
                    "cap": 2,
                    "increment": 1.25
                },
                "crouchMove": {
                    "spread": 0.85,
                    "start": 0.3,
                    "cap": 2,
                    "increment": 1.25
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.15,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 35,
                "recoverSpeed": 20,
                "recoverWaitTime": 0.065,
                "recoilPattern": [
                    {
                        "x": 0.05,
                        "y": 0.1
                    },
                    {
                        "x": -0.1,
                        "y": 0.6
                    },
                    {
                        "x": 0.1,
                        "y": 0.8
                    },
                    {
                        "x": -0.1,
                        "y": 1
                    },
                    {
                        "x": -0.15,
                        "y": 1.3
                    },
                    {
                        "x": -0.05,
                        "y": 1.6
                    },
                    {
                        "x": -0.3,
                        "y": 1.75
                    },
                    {
                        "x": -0.6,
                        "y": 2.1
                    },
                    {
                        "x": -0.9,
                        "y": 2
                    },
                    {
                        "x": -1.25,
                        "y": 2.3
                    },
                    {
                        "x": -0.95,
                        "y": 2.6
                    },
                    {
                        "x": -1.1,
                        "y": 3.05
                    },
                    {
                        "x": -0.8,
                        "y": 3.25
                    },
                    {
                        "x": -0.5,
                        "y": 3.6
                    },
                    {
                        "x": -0.75,
                        "y": 3.85
                    },
                    {
                        "x": -0.7,
                        "y": 4.3
                    },
                    {
                        "x": -0.95,
                        "y": 4.4
                    },
                    {
                        "x": -1.2,
                        "y": 4.8
                    },
                    {
                        "x": -1,
                        "y": 5
                    },
                    {
                        "x": -1.3,
                        "y": 5.4
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 13,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 12,
                "recoverSpeed": 8,
                "verticalTop": {
                    "min": 0.03,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.03,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.25,
                    "max": 0.55
                },
                "horizontalLeft": {
                    "min": 0.25,
                    "max": 0.55
                },
                "horizontalMultiplier": {
                    "start": 0.25,
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "PC9_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "barrel": {
                "defaultPart": "PC9_Barrel_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "PC9_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "PC9_ChargingHandle_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "PC9_Foregrip_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "PC9_Mag_Default",
                "uniqueParts": [
                    "PC9_Mag_Extended",
                    "PC9_Mag_Compact",
                    "PC9_Mag_Quick"
                ]
            },
            "stock": {
                "defaultPart": "PC9_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "PC9_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "PC9_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "grip": {
                "defaultPart": "PC9_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "ammo": {
                "defaultPart": "PC9_Ammo_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "PC9_StockMount_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "PC9_Bolt_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass",
                    "Perk_LeadFed"
                ]
            }
        },
        "equipTime": 0.26666665,
        "unequipTime": 0.43333334,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.8333334,
        "reloadEmptyTime": 2.1666667
    },
    "PD5": {
        "traits": [
            "Weapon.Trait.Versatile"
        ],
        "displayName": "Picchio Duro 5",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": "3",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 128
            },
            "source": "SS_UI_Weapons_00030-DLC0003.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 76.6,
                    "distance": 1000
                },
                {
                    "damage": 39,
                    "distance": 1500
                },
                {
                    "damage": 28,
                    "distance": 2000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3,
                    "distance": 1000
                },
                {
                    "multiplier": 2.1,
                    "distance": 1500
                },
                {
                    "multiplier": 1.5,
                    "distance": 2000
                }
            ],
            "ammoLoaded": 15,
            "ammoInventory": 120,
            "ammoInventoryMax": 150,
            "ammoPickup": {
                "max": 7
            },
            "fireType": "Burst",
            "timeBetweenBursts": 0.1,
            "armorPenetration": 1.3,
            "roundsPerMinute": 800
        },
        "spreadData": {
            "increase": 0.3,
            "decayRate": 0,
            "cap": 4,
            "stanceMultipliers": {
                "stand": {
                    "spread": 0.5
                },
                "standMove": {
                    "spread": 0.75
                },
                "crouch": {
                    "spread": 0.25
                },
                "crouchMove": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0.1
                },
                "targetMove": {
                    "spread": 0.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 20,
                "recoverSpeed": 17,
                "recoverWaitTime": 0.08,
                "recoilPattern": [
                    {
                        "x": 0.15,
                        "y": 0.03
                    },
                    {
                        "x": 0.27,
                        "y": 0.312
                    },
                    {
                        "x": 0.345,
                        "y": 0.804
                    },
                    {
                        "x": 0.308,
                        "y": 1.578
                    },
                    {
                        "x": 0.15,
                        "y": 1.944
                    },
                    {
                        "x": -0.053,
                        "y": 2.544
                    },
                    {
                        "x": 0.128,
                        "y": 2.97
                    },
                    {
                        "x": 0.375,
                        "y": 3.6
                    },
                    {
                        "x": 0.39,
                        "y": 4.308
                    },
                    {
                        "x": 0.315,
                        "y": 4.818
                    },
                    {
                        "x": 0.128,
                        "y": 5.082
                    },
                    {
                        "x": -0.075,
                        "y": 5.778
                    },
                    {
                        "x": 0.255,
                        "y": 6.126
                    },
                    {
                        "x": 0.18,
                        "y": 6.744
                    },
                    {
                        "x": 0,
                        "y": 7.2
                    },
                    {
                        "x": -0.24,
                        "y": 7.944
                    },
                    {
                        "x": -0.098,
                        "y": 8.844
                    }
                ],
                "resetTime": 0.25,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 7,
                "recoverSpeed": 3,
                "verticalTop": {
                    "max": 0.22
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.22,
                    "max": 0.64
                },
                "horizontalLeft": {
                    "min": 0.22,
                    "max": 0.64
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "PD5_Barrel_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "PD5_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "PD5_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "PD5_ChargingHandle_Default",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": null,
                "uniqueParts": [
                    "PD5_Stock_Combat"
                ]
            },
            "mag": {
                "defaultPart": "PD5_Mag_Default",
                "uniqueParts": [
                    "PD5_Mag_Extended",
                    "PD5_Mag_Quick"
                ]
            },
            "verticalGrip": {
                "defaultPart": "PD5_VertGrip_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "PD5_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "PD5_Ammo_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "PD5_Grip_Default",
                "uniqueParts": [
                    "PD5_Grip_Tac",
                    "PD5_Grip_Premier"
                ]
            },
            "sightMount": {
                "defaultPart": "PD5_SightMount_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "PD5_RearSight_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "PD5_StockMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.16666666,
        "unequipTime": 0.33333334,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.5000001,
        "reloadEmptyTime": 1.8333334
    },
    "PFLK": {
        "traits": [
            "Weapon.Trait.Bruiser"
        ],
        "displayName": "Zokas-17",
        "class": "LMG",
        "category": "LMG",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary_00120-Primary001.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 110,
                    "distance": 1500
                },
                {
                    "damage": 90.6,
                    "distance": 2500
                },
                {
                    "damage": 66,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 1500
                },
                {
                    "multiplier": 1.6,
                    "distance": 3000
                },
                {
                    "multiplier": 1.2,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 95,
            "ammoInventory": 285,
            "ammoInventoryMax": 380,
            "ammoPickup": {
                "min": 6,
                "max": 9
            },
            "fireType": "Auto",
            "armorPenetration": 1,
            "roundsPerMinute": 650
        },
        "spreadData": {
            "start": 0.2,
            "increase": 0.3,
            "resetTime": 0.42,
            "decayRate": 10.4,
            "cap": 3.5,
            "stanceMultipliers": {
                "stand": {
                    "start": 4,
                    "cap": 2,
                    "increment": 1.2
                },
                "standMove": {
                    "spread": 1.35,
                    "start": 3.5,
                    "cap": 3,
                    "increment": 1.2
                },
                "crouch": {
                    "spread": 0.65,
                    "start": 0.33
                },
                "crouchMove": {
                    "spread": 1.15,
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.2,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 45,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.0070261233,
                        "y": -0.13489331
                    },
                    {
                        "x": -0.028603315,
                        "y": 0.9459408
                    },
                    {
                        "x": -0.0811848,
                        "y": 2.0866358
                    },
                    {
                        "x": -0.11354261,
                        "y": 2.847098
                    },
                    {
                        "x": -0.0811848,
                        "y": 4.24128
                    },
                    {
                        "x": -0.06500588,
                        "y": 5.635463
                    },
                    {
                        "x": -0.04478222,
                        "y": 7.0296464
                    },
                    {
                        "x": 0.007799191,
                        "y": 7.663361
                    },
                    {
                        "x": 0.052291222,
                        "y": 9.4377775
                    },
                    {
                        "x": 0.04824646,
                        "y": 11.465676
                    },
                    {
                        "x": 0.104872644,
                        "y": 11.845909
                    },
                    {
                        "x": 0.1250963,
                        "y": 13.240089
                    },
                    {
                        "x": 0.17363295,
                        "y": 13.747063
                    },
                    {
                        "x": 0.14936459,
                        "y": 15.141248
                    },
                    {
                        "x": 0.09678318,
                        "y": 15.648221
                    },
                    {
                        "x": 0.036112312,
                        "y": 15.774964
                    },
                    {
                        "x": 0.007799191,
                        "y": 17.676123
                    },
                    {
                        "x": -0.040737536,
                        "y": 18.690073
                    },
                    {
                        "x": -0.052871674,
                        "y": 19.71797
                    },
                    {
                        "x": -0.08522949,
                        "y": 21.252851
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 16,
                "hipfireMultiplier": 1.7
            },
            "gunKick": {
                "deflectSpeed": 12,
                "recoverSpeed": 6,
                "verticalTop": {
                    "min": 0.06,
                    "max": 0.4
                },
                "verticalBottom": {
                    "min": 0.04,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.6,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.9
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.9
                },
                "horizontalMultiplier": {
                    "start": 0.33,
                    "max": 1.75,
                    "threshold": 1.5
                }
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "PFLK_Barrel_Standard",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "PFLK_Bolt_Standard",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "PFLK_ForeGrip_Standard",
                "uniqueParts": [
                    "PFLK_ForeGrip_Sport_Alt",
                    "PFLK_ForeGrip_Sport_Naked"
                ]
            },
            "frontSight": {
                "defaultPart": "PFLK_FrontSight_Standard",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "PFLK_Mag_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "PFLK_Grip_Standard",
                "uniqueParts": [
                    "KU59_Grip_Biofit",
                    "KU59_Grip_Tac",
                    "KU59_Grip_Perforated",
                    "Grip_Revenant"
                ]
            },
            "barrelExtension": {
                "defaultPart": "PFLK_BarrelExtension_Standard",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "stock": {
                "defaultPart": "PFLK_Stock_Standard",
                "uniqueParts": [
                    "PFLK_Stock_Robust",
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "PFLK_RearSight_Standard",
                "uniqueParts": []
            },
            "receiver": {
                "defaultPart": "PFLK_Receiver_Standard",
                "uniqueParts": []
            },
            "stockAdapter": {
                "defaultPart": "PFLK_StockAdapter_Standard",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "PFLK_Ammo_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_ChainReact",
                    "Perk_Threat",
                    "Perk_Glass",
                    "Perk_WestWood"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.8417866,
        "reloadEmptyTime": 4.3477507
    },
    "Pilum": {
        "traits": [
            "Weapon.Trait.Tactical"
        ],
        "displayName": "Pilum MPAR",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_Weapons_00253-Ghost.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 95,
                    "distance": 2000
                },
                {
                    "damage": 88,
                    "distance": 5000
                },
                {
                    "damage": 80,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3.5,
                    "distance": 1500
                },
                {
                    "multiplier": 3.25,
                    "distance": 3500
                },
                {
                    "multiplier": 2.25,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 20,
            "ammoInventory": 180,
            "ammoInventoryMax": 240,
            "ammoPickup": {
                "max": 9
            },
            "fireType": "Auto",
            "armorPenetration": 2.5,
            "roundsPerMinute": 700
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.35,
            "decayRate": 6,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "start": 4,
                    "cap": 2
                },
                "standMove": {
                    "spread": 1.5,
                    "start": 4,
                    "cap": 3
                },
                "crouch": {
                    "spread": 0.5,
                    "start": 0.33
                },
                "crouchMove": {
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.15,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 15,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": 0.2,
                        "y": 0.45
                    },
                    {
                        "x": 0.3,
                        "y": 0.7
                    },
                    {
                        "x": 0.1,
                        "y": 1
                    },
                    {
                        "x": 0.3,
                        "y": 1.4
                    },
                    {
                        "x": 0.6,
                        "y": 1.9
                    },
                    {
                        "x": -0.2,
                        "y": 2.9
                    },
                    {
                        "x": -0.6,
                        "y": 3.5
                    },
                    {
                        "x": -0.9,
                        "y": 4.2
                    },
                    {
                        "x": -0.9,
                        "y": 5.3
                    },
                    {
                        "x": -0.5,
                        "y": 6.5
                    },
                    {
                        "x": -0.6,
                        "y": 7.4
                    },
                    {
                        "x": -0.8,
                        "y": 8.6
                    },
                    {
                        "x": -1.2,
                        "y": 9.8
                    },
                    {
                        "x": -1.8,
                        "y": 10.5
                    },
                    {
                        "x": -2,
                        "y": 11.1
                    },
                    {
                        "x": -1.5,
                        "y": 12.3
                    },
                    {
                        "x": -2.8,
                        "y": 13.5
                    },
                    {
                        "x": -1.5,
                        "y": 14.6
                    },
                    {
                        "x": -2.8,
                        "y": 15.3
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 14,
                "initialNum": 4,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.15,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "max": 3,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Pilum_Barrel_Standard",
                "uniqueParts": [
                    "Pilum_Barrel_Short",
                    "Pilum_Barrel_Long"
                ]
            },
            "barrelExtension": {
                "defaultPart": "Pilum_BarrelExtension_Standard",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "body": {
                "defaultPart": "Pilum_Body_Standard",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Pilum_Bolt_Standard",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "Pilum_ChargingHandle_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Pilum_Grip_Standard",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "mag": {
                "defaultPart": "Pilum_Mag_Standard",
                "uniqueParts": [
                    "Pilum_Mag_Short",
                    "Pilum_Mag_Extended",
                    "Pilum_Mag_Quick"
                ]
            },
            "stock": {
                "defaultPart": "Pilum_Stock_Standard",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "stockAdapter": {
                "defaultPart": "Pilum_StockAdapter_Standard",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "Pilum_StockMount_Standard",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic",
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_277_Fury",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter"
                ]
            },
            "rearSight": {
                "defaultPart": "MX63_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "MX63_FrontSight_Default",
                "uniqueParts": []
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.69998336,
        "sprintExitTime": 0.19951761,
        "reloadTime": 2.8333333,
        "reloadEmptyTime": 3.411479
    },
    "Pocket": {
        "traits": [
            "Weapon.Trait.CQC"
        ],
        "displayName": "Locomotive 12G",
        "class": "Shotgun",
        "category": "Shotgun",
        "dlc": "7",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsSecondary_WPN_SECO_Pocket.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 55,
                    "distance": 1000
                },
                {
                    "damage": 45,
                    "distance": 1500
                },
                {
                    "damage": 16,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3,
                    "distance": 1000
                },
                {
                    "multiplier": 2,
                    "distance": 1500
                },
                {
                    "multiplier": 1.75,
                    "distance": 2000
                },
                {
                    "multiplier": 1.1,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 3,
            "ammoInventory": 24,
            "ammoInventoryMax": 31,
            "ammoPickup": {
                "min": 1,
                "max": 2
            },
            "fireType": "Pump",
            "projectilesPerFiredRound": 10,
            "roundsPerMinute": 100
        },
        "spreadData": {
            "start": 1.65,
            "increase": 0.45,
            "resetTime": 0.65,
            "decayRate": 0,
            "cap": 4,
            "stanceMultipliers": {
                "stand": {
                    "spread": 2.1
                },
                "standMove": {
                    "spread": 2.1
                },
                "crouch": {
                    "spread": 1.85
                },
                "crouchMove": {
                    "spread": 1.85
                },
                "target": {
                    "spread": 1.75
                },
                "targetMove": {
                    "spread": 1.75
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 90,
                "recoverSpeed": 32.5,
                "recoverWaitTime": 0.32,
                "recoilPattern": [
                    {
                        "x": 2.2,
                        "y": 4
                    },
                    {
                        "x": 1.4,
                        "y": 8
                    },
                    {
                        "x": 2.6,
                        "y": 10.4
                    },
                    {
                        "x": 3.3,
                        "y": 12
                    }
                ],
                "resetTime": 0.7,
                "loopStart": 2,
                "initialNum": 2,
                "hipfireMultiplier": 1.65
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {},
                "verticalBottom": {},
                "verticalMultiplier": {
                    "start": 2,
                    "max": 2
                },
                "horizontalRight": {},
                "horizontalLeft": {},
                "horizontalMultiplier": {
                    "start": 2,
                    "max": 2
                }
            }
        },
        "modularConfiguration": {
            "body": {
                "defaultPart": "Pocket_Body_Standard",
                "uniqueParts": []
            },
            "barrel": {
                "defaultPart": "Pocket_Barrel_Standard",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Pocket_Bolt_Standard",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "Pocket_ChargingHandle_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Pocket_StockAdapter_Standard",
                "uniqueParts": [
                    "Pocket_StockAdapter_Light",
                    "Pocket_StockAdapter_Molded",
                    "Pocket_StockAdapter_Raised"
                ]
            },
            "mag": {
                "defaultPart": "Pocket_Mag_Standard",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "verticalGrip": {
                "defaultPart": "Pocket_VerticalGrip_Standard",
                "uniqueParts": [
                    "Pocket_VerticalGrip_Biofit",
                    "Pocket_VerticalGrip_Skeletal",
                    "Pocket_VerticalGrip_Slim"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_12gauge",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.56665,
        "sprintExitTime": 0.19951761,
        "reloadTime": 1.0738385,
        "reloadEmptyTime": 1.4414768
    },
    "R880": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "Reinfeld 880",
        "class": "Shotgun",
        "category": "Shotgun",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 48,
                    "distance": 1500
                },
                {
                    "damage": 24,
                    "distance": 2500
                },
                {
                    "damage": 20,
                    "distance": 3000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2.2,
                    "distance": 1500
                },
                {
                    "multiplier": 1.32,
                    "distance": 2500
                },
                {
                    "multiplier": 1.1,
                    "distance": 3000
                }
            ],
            "ammoLoaded": 7,
            "ammoInventory": 56,
            "ammoInventoryMax": 70,
            "ammoPickup": {
                "min": 2,
                "max": 4
            },
            "fireType": "Pump",
            "projectilesPerFiredRound": 10,
            "maximumPenetrationCount": 1,
            "roundsPerMinute": 75
        },
        "spreadData": {
            "resetTime": 0.3,
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 75,
                "recoverSpeed": 40,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": 0,
                        "y": 3
                    },
                    {
                        "x": 1.5,
                        "y": 6
                    },
                    {
                        "x": 0.375,
                        "y": 9
                    },
                    {
                        "x": -0.75,
                        "y": 12
                    }
                ],
                "resetTime": 1,
                "initialNum": 0,
                "hipfireMultiplier": 2
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "R880_Barrel_Default",
                "uniqueParts": [
                    "R880_Barrel_CQC",
                    "R880_Barrel_Ranged",
                    "R880_Barrel_Comp"
                ]
            },
            "bolt": {
                "defaultPart": "R880_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "R880_Body_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "R880_Foregrip_Default",
                "uniqueParts": [
                    "R880_Foregrip_Biofit",
                    "R880_Foregrip_Tactical"
                ]
            },
            "frontSight": {
                "defaultPart": "R880_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "R880_Mag_Default",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "R880_Stock_Default",
                "uniqueParts": [
                    "R880_Stock_CQC",
                    "R880_Stock_Padded",
                    "R880_Stock_Fortified"
                ]
            },
            "sightMount": {
                "defaultPart": "R880_SightMount_Rail",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_Tagged",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "ammo": {
                "defaultPart": "R880_Ammo_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper",
                    "Perk_Bulky"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.3666668,
        "reloadEmptyTime": 1.8333334
    },
    "R900S": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "Reinfeld 900S",
        "class": "Marksman",
        "category": "Marksman",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 512,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 280,
                    "distance": 3000
                },
                {
                    "damage": 270,
                    "distance": 4000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 4000
                }
            ],
            "ammoLoaded": 5,
            "ammoInventory": 40,
            "ammoInventoryMax": 50,
            "ammoPickup": {
                "min": 1,
                "max": 2
            },
            "fireType": "Bolt",
            "maximumPenetrationCount": 2,
            "armorPenetration": 7,
            "roundsPerMinute": 100
        },
        "spreadData": {
            "start": 3,
            "increase": 2,
            "resetTime": 1.2,
            "cap": 10,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2
                },
                "crouch": {
                    "spread": 0.5
                },
                "crouchMove": {},
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.05
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 35,
                "recoverSpeed": 12,
                "recoverWaitTime": 0.15,
                "recoilPattern": [
                    {
                        "x": 1,
                        "y": 2.5
                    }
                ],
                "resetTime": 0.3,
                "hipfireMultiplier": 1.6
            },
            "gunKick": {
                "deflectSpeed": 5,
                "recoverSpeed": 4,
                "verticalTop": {},
                "verticalBottom": {},
                "verticalMultiplier": {
                    "start": 0.4,
                    "threshold": 2
                },
                "horizontalRight": {},
                "horizontalLeft": {},
                "horizontalMultiplier": {
                    "start": 0.4,
                    "threshold": 2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": "Sight_Long6X",
                "uniqueParts": [
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic",
                    "Sight_Fluted",
                    "Sight_Primed",
                    "Sight_AlphaWolf"
                ]
            },
            "barrel": {
                "defaultPart": "R900S_Barrel_Default",
                "uniqueParts": [
                    "R900S_Barrel_Ranged",
                    "R900S_Barrel_CQC"
                ]
            },
            "body": {
                "defaultPart": "R900S_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "R900S_Bolt_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "R900S_ChargingHandle_Default",
                "uniqueParts": []
            },
            "firepin": {
                "defaultPart": "R900S_FirePin_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "R900S_Mag_Default",
                "uniqueParts": [
                    "R900S_Mag_Extended"
                ]
            },
            "magRelease": {
                "defaultPart": "R900S_MagRelease_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "R900S_SightMount_Rail",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "R900S_Stock_Default",
                "uniqueParts": [
                    "R900S_Stock_HardWood",
                    "R900S_Stock_Lightweight"
                ]
            },
            "ammo": {
                "defaultPart": "R900S_Ammo_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer",
                    "BarrelExt_Torque",
                    "BarrelExt_Ridged"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_EdgeCrit",
                    "Perk_Bleed",
                    "Perk_Sharpshooter",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_Quickshot",
                    "Perk_Sabot"
                ]
            }
        },
        "equipTime": 0.41715267,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.4999998,
        "reloadEmptyTime": 2.9999998
    },
    "RG5": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "Adelig RG5",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": "2",
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary_00010-DLCHEIST0002.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 105,
                    "distance": 2000
                },
                {
                    "damage": 100,
                    "distance": 5000
                },
                {
                    "damage": 95,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4.2,
                    "distance": 2500
                },
                {
                    "multiplier": 4,
                    "distance": 3500
                },
                {
                    "multiplier": 3.8,
                    "distance": 4500
                }
            ],
            "ammoLoaded": 20,
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 3,
                "max": 4
            },
            "fireType": "Auto",
            "armorPenetration": 2
        },
        "spreadData": {
            "start": 0.5,
            "increase": 0.45,
            "resetTime": 0.2,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {},
                "standMove": {
                    "start": 1.5,
                    "cap": 1.5,
                    "increment": 1.5
                },
                "crouch": {
                    "start": 0.5,
                    "cap": 0.5,
                    "increment": 0.5
                },
                "crouchMove": {
                    "start": 0.75,
                    "cap": 0.75,
                    "increment": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "start": 0.25,
                    "cap": 0.25,
                    "increment": 0.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": -0.0375,
                        "y": 0.075
                    },
                    {
                        "x": 0.075,
                        "y": 0.2625
                    },
                    {
                        "x": 0.0375,
                        "y": 0.4875
                    },
                    {
                        "x": 0.15,
                        "y": 0.675
                    },
                    {
                        "x": -0.112500004,
                        "y": 0.7875
                    },
                    {
                        "x": 0.0375,
                        "y": 1.0125
                    },
                    {
                        "x": -0.2625,
                        "y": 1.5
                    },
                    {
                        "x": -0.41250002,
                        "y": 2
                    },
                    {
                        "x": -0.63750005,
                        "y": 2.33
                    },
                    {
                        "x": -0.82500005,
                        "y": 2.55
                    },
                    {
                        "x": -1.125,
                        "y": 3.0625
                    },
                    {
                        "x": -0.97499996,
                        "y": 4.375
                    },
                    {
                        "x": -1.1624999,
                        "y": 4.8125
                    },
                    {
                        "x": -1.2750001,
                        "y": 5.359375
                    },
                    {
                        "x": -1.0875001,
                        "y": 6.625
                    },
                    {
                        "x": -1.2750001,
                        "y": 7.125166
                    },
                    {
                        "x": -1.5,
                        "y": 8.7
                    },
                    {
                        "x": -1.3875,
                        "y": 9.6
                    },
                    {
                        "x": -1.6500001,
                        "y": 10.05
                    },
                    {
                        "x": -1.5374999,
                        "y": 10.95
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 12,
                "initialNum": 0,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "RG5_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "RG5_Barrel_Default",
                "uniqueParts": [
                    "RG5_Barrel_CQC",
                    "RG5_Barrel_Ranged"
                ]
            },
            "body": {
                "defaultPart": "RG5_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "RG5_Bolt_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "RG5_Foregrip_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "RG5_Grip_Default",
                "uniqueParts": [
                    "RG5_Grip_Contoured",
                    "RG5_Grip_SmoothFluted",
                    "RG5_Grip_Tac"
                ]
            },
            "mag": {
                "defaultPart": "RG5_Mag_Default",
                "uniqueParts": [
                    "RG5_Mag_Quick",
                    "RG5_Mag_Extended",
                    "RG5_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "RG5_Stock_Default",
                "uniqueParts": [
                    "RG5_Stock_Light",
                    "RG5_Stock_HQ",
                    "RG5_Stock_TQ"
                ]
            },
            "rearSight": {
                "defaultPart": "RG5_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "RG5_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "RG5_Ammo_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "RG5_StockMount_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "RG5_SightMount_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "RG5_ChargingHandle_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.6666665,
        "reloadEmptyTime": 2.8333333
    },
    "S40": {
        "traits": [
            "Weapon.Trait.Tactical"
        ],
        "displayName": "Signature 40",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 384
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 98,
                    "distance": 1500
                },
                {
                    "damage": 70,
                    "distance": 2000
                },
                {
                    "damage": 42,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3,
                    "distance": 1500
                },
                {
                    "multiplier": 2.6,
                    "distance": 2000
                },
                {
                    "multiplier": 1.8,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 4,
                "max": 6
            },
            "armorPenetration": 1.6,
            "roundsPerMinute": 450
        },
        "spreadData": {
            "start": 0.2,
            "resetTime": 0.5,
            "decayRate": 0,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2
                },
                "crouch": {
                    "spread": 1.25
                },
                "crouchMove": {
                    "spread": 1.75
                },
                "target": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 20,
                "recoverSpeed": 17,
                "recoverWaitTime": 0.12,
                "recoilPattern": [
                    {
                        "x": 0.33,
                        "y": 0.3
                    },
                    {
                        "x": 0.25,
                        "y": 0.8
                    },
                    {
                        "x": 0.1,
                        "y": 1.97
                    },
                    {
                        "x": -0.35,
                        "y": 3
                    },
                    {
                        "x": -0.02,
                        "y": 4
                    },
                    {
                        "x": 0.49,
                        "y": 5.14
                    },
                    {
                        "x": 0.38,
                        "y": 6.38
                    },
                    {
                        "x": 0.15,
                        "y": 7.2
                    },
                    {
                        "x": -0.46,
                        "y": 8
                    },
                    {
                        "x": -0.16,
                        "y": 8.96
                    },
                    {
                        "x": 0.09,
                        "y": 9.84
                    },
                    {
                        "x": -0.15,
                        "y": 10.84
                    },
                    {
                        "x": -0.03,
                        "y": 11.89
                    },
                    {
                        "x": 0.14,
                        "y": 12.9
                    },
                    {
                        "x": -0.04,
                        "y": 13.71
                    },
                    {
                        "x": -0.21,
                        "y": 14.54
                    },
                    {
                        "x": 0.15,
                        "y": 15.52
                    },
                    {
                        "x": 0.43,
                        "y": 16.33
                    },
                    {
                        "x": -0.17,
                        "y": 17.58
                    },
                    {
                        "x": -0.05,
                        "y": 18.47
                    }
                ],
                "resetTime": 0.4,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 9,
                "recoverSpeed": 5,
                "verticalTop": {
                    "max": 0.2
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.7
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.7
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "S40_Barrel_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "S40_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "S40_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "S40_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "S40_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "S40_Mag_Default",
                "uniqueParts": [
                    "S40_Mag_Extended",
                    "S40_Mag_Quick"
                ]
            },
            "rearSight": {
                "defaultPart": "S40_RearSight_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "S40_Ammo_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "S40_SightMount_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "S40_Grip_Default",
                "uniqueParts": [
                    "S40_Grip_Hardwood",
                    "S40_Grip_Embossed",
                    "S40_Grip_Tac"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Resilient",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.26666665,
        "unequipTime": 0.4,
        "sprintExitTime": 0.29999998,
        "reloadTime": 1.3333333,
        "reloadEmptyTime": 1.8333333
    },
    "S403": {
        "traits": [
            "Weapon.Trait.Versatile"
        ],
        "displayName": "Signature 403",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 512,
                "y": 512
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 80,
                    "distance": 1500
                },
                {
                    "damage": 59,
                    "distance": 2000
                },
                {
                    "damage": 38,
                    "distance": 2600
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4.2,
                    "distance": 1500
                },
                {
                    "multiplier": 3.7,
                    "distance": 2000
                },
                {
                    "multiplier": 2.8,
                    "distance": 2600
                }
            ],
            "ammoLoaded": 17,
            "ammoInventory": 136,
            "ammoInventoryMax": 170,
            "ammoPickup": {
                "min": 4,
                "max": 7
            },
            "armorPenetration": 1.6,
            "roundsPerMinute": 375
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.5,
            "decayRate": 0,
            "cap": 4,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2
                },
                "crouch": {
                    "spread": 1.25
                },
                "crouchMove": {
                    "spread": 1.75
                },
                "target": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 22,
                "recoverSpeed": 15,
                "recoverWaitTime": 0.18,
                "recoilPattern": [
                    {
                        "x": -0.05,
                        "y": 0.1
                    },
                    {
                        "x": -0.2,
                        "y": 0.8
                    },
                    {
                        "x": -0.4,
                        "y": 1.6
                    },
                    {
                        "x": 0,
                        "y": 2.3
                    },
                    {
                        "x": 0.3,
                        "y": 3
                    },
                    {
                        "x": 0.5,
                        "y": 4.14
                    },
                    {
                        "x": 0.55,
                        "y": 5.38
                    },
                    {
                        "x": 0.4,
                        "y": 6.2
                    },
                    {
                        "x": 0.1,
                        "y": 7
                    },
                    {
                        "x": 0,
                        "y": 7.96
                    },
                    {
                        "x": -0.2,
                        "y": 9
                    },
                    {
                        "x": 0.4,
                        "y": 9.8
                    },
                    {
                        "x": 0.35,
                        "y": 10.89
                    },
                    {
                        "x": 0.2,
                        "y": 11.9
                    },
                    {
                        "x": 0,
                        "y": 12.71
                    },
                    {
                        "x": -0.2,
                        "y": 13.54
                    },
                    {
                        "x": -0.25,
                        "y": 14.52
                    },
                    {
                        "x": -0.3,
                        "y": 15.33
                    },
                    {
                        "x": -0.25,
                        "y": 16.58
                    },
                    {
                        "x": -0.1,
                        "y": 17.47
                    }
                ],
                "resetTime": 0.2,
                "initialNum": 2,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 9,
                "recoverSpeed": 5,
                "verticalTop": {
                    "max": 0.3
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "S403_Barrel_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": null,
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "S403_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "S403_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "S403_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "S403_Mag_Default",
                "uniqueParts": [
                    "S403_Mag_Extended",
                    "S403_Mag_Quick"
                ]
            },
            "rearSight": {
                "defaultPart": "S403_RearSight_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "S403_Ammo_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "S403_SightMount_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": null,
                "uniqueParts": [
                    "S403_Grip_Friction",
                    "S403_Grip_Ribbed",
                    "S403_Grip_Grained"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Baba",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.26666665,
        "unequipTime": 0.4,
        "sprintExitTime": 0.29999998,
        "reloadTime": 1.3333334,
        "reloadEmptyTime": 1.8333334
    },
    "SE5": {
        "traits": [
            "Weapon.Trait.CQC"
        ],
        "displayName": "Jackknife SE5",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": "4",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 128
            },
            "source": "SS_UI_Weapons_00080-DLC0004.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 100.6,
                    "distance": 1000
                },
                {
                    "damage": 52,
                    "distance": 1500
                },
                {
                    "damage": 37,
                    "distance": 2000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3,
                    "distance": 1000
                },
                {
                    "multiplier": 2.1,
                    "distance": 1500
                },
                {
                    "multiplier": 1.5,
                    "distance": 2000
                }
            ],
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 3,
                "max": 4
            },
            "armorPenetration": 1.4,
            "roundsPerMinute": 400
        },
        "spreadData": {
            "start": 0.7,
            "resetTime": 0.3,
            "cap": 4,
            "stanceMultipliers": {
                "standMove": {
                    "spread": 1.5
                },
                "crouch": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 25,
                "recoverSpeed": 15,
                "recoverWaitTime": 0.15,
                "recoilPattern": [
                    {
                        "x": -0.075,
                        "y": 1.05
                    },
                    {
                        "x": -0.22500001,
                        "y": 2.6999998
                    },
                    {
                        "x": -0.45000002,
                        "y": 2.775
                    },
                    {
                        "x": -0.75,
                        "y": 4.125
                    },
                    {
                        "x": -0.525,
                        "y": 4.6499996
                    },
                    {
                        "x": -0.97499996,
                        "y": 5.7
                    },
                    {
                        "x": -0.75,
                        "y": 6.75
                    },
                    {
                        "x": -0.90000004,
                        "y": 7.7999997
                    },
                    {
                        "x": -0.7125,
                        "y": 8.85
                    },
                    {
                        "x": -1.05,
                        "y": 9.674999
                    },
                    {
                        "x": -1.05,
                        "y": 10.875
                    },
                    {
                        "x": -0.90000004,
                        "y": 11.625
                    },
                    {
                        "x": -1.2,
                        "y": 12.900001
                    },
                    {
                        "x": -0.90000004,
                        "y": 13.950001
                    },
                    {
                        "x": -1.05,
                        "y": 15
                    },
                    {
                        "x": -0.75,
                        "y": 15.900001
                    },
                    {
                        "x": -1.05,
                        "y": 16.95
                    },
                    {
                        "x": -0.86249995,
                        "y": 18.3
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 6,
                "initialNum": 2,
                "hipfireMultiplier": 1.3
            },
            "gunKick": {
                "deflectSpeed": 7,
                "recoverSpeed": 2.5,
                "verticalTop": {
                    "min": 0.2,
                    "max": 0.6
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "SE5_Barrel_Standard",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "SE5_Body_standard",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "SE5_ChargingHandle_standard",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "SE5_FrontSight_Standard",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "SE5_RearSight_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "SE5_Grip_Standard",
                "uniqueParts": [
                    "SE5_Grip_Ergonomic",
                    "SE5_Grip_Simple",
                    "SE5_Grip_Tactical"
                ]
            },
            "mag": {
                "defaultPart": "SE5_Mag_Standard",
                "uniqueParts": [
                    "SE5_Mag_Extended",
                    "SE5_Mag_quickpull"
                ]
            },
            "sightMount": {
                "defaultPart": "SE5_SightMount_Standard",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_9mm",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "SE5_Sight_Custom",
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.33333334,
        "unequipTime": 0.46666667,
        "sprintExitTime": 0.29999998,
        "reloadTime": 1.3999999,
        "reloadEmptyTime": 1.7
    },
    "SPM11": {
        "traits": [
            "Weapon.Trait.Bruiser"
        ],
        "displayName": "SP Model 11",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 512
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 116.1,
                    "distance": 1500
                },
                {
                    "damage": 80,
                    "distance": 2000
                },
                {
                    "damage": 60,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 5,
                    "distance": 1500
                },
                {
                    "multiplier": 4,
                    "distance": 2000
                },
                {
                    "multiplier": 3,
                    "distance": 2500
                }
            ],
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 3,
                "max": 4
            },
            "armorPenetration": 2.1,
            "roundsPerMinute": 350
        },
        "spreadData": {
            "start": 0.35,
            "increase": 0.55,
            "resetTime": 0.5,
            "decayRate": 0,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2
                },
                "crouch": {
                    "spread": 1.25
                },
                "crouchMove": {
                    "spread": 1.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 18,
                "recoverSpeed": 13,
                "recoverWaitTime": 0.25,
                "recoilPattern": [
                    {
                        "x": -0.1,
                        "y": 1.4
                    },
                    {
                        "x": -0.3,
                        "y": 3.6
                    },
                    {
                        "x": -0.6,
                        "y": 3.7
                    },
                    {
                        "x": -1,
                        "y": 5.5
                    },
                    {
                        "x": -0.7,
                        "y": 6.2
                    },
                    {
                        "x": -1.3,
                        "y": 7.6
                    },
                    {
                        "x": -1,
                        "y": 9
                    },
                    {
                        "x": -1.2,
                        "y": 10.4
                    },
                    {
                        "x": -0.95,
                        "y": 11.8
                    },
                    {
                        "x": -1.4,
                        "y": 12.9
                    },
                    {
                        "x": -1.4,
                        "y": 14.5
                    },
                    {
                        "x": -1.2,
                        "y": 15.5
                    },
                    {
                        "x": -1.6,
                        "y": 17.2
                    },
                    {
                        "x": -1.2,
                        "y": 18.6
                    },
                    {
                        "x": -1.4,
                        "y": 20
                    },
                    {
                        "x": -1,
                        "y": 21.2
                    },
                    {
                        "x": -1.4,
                        "y": 22.6
                    },
                    {
                        "x": -1.15,
                        "y": 24.4
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 6,
                "initialNum": 2,
                "hipfireMultiplier": 1.3
            },
            "gunKick": {
                "deflectSpeed": 7,
                "recoverSpeed": 2.5,
                "verticalTop": {
                    "min": 0.2,
                    "max": 0.6
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.8
                },
                "horizontalMultiplier": {
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "SPM11_Barrel_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "SPM11_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "SPM11_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "SPM11_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "SPM11_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "SPM11_Mag_Default",
                "uniqueParts": [
                    "SPM11_Mag_Extended",
                    "SPM11_Mag_Quick"
                ]
            },
            "rearSight": {
                "defaultPart": "SPM11_RearSight_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "SPM11_Ammo_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "SPM11_SightMount_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "SPM11_Grip_Default",
                "uniqueParts": [
                    "SPM11_Grip_Checkered",
                    "SPM11_Grip_Embossed",
                    "SPM11_Grip_Tac"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Superstar",
                    "Perk_EdgeCrit",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.39999998,
        "unequipTime": 0.56666666,
        "sprintExitTime": 0.29999998,
        "reloadTime": 1.6666667,
        "reloadEmptyTime": 2.1666667
    },
    "Spearfish": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "Spearfish 1895",
        "class": "Marksman",
        "category": "Marksman",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsPrimary_00170-Weapon3_Spearfish.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 100,
                    "distance": 2000
                },
                {
                    "damage": 95,
                    "distance": 3000
                },
                {
                    "damage": 90,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3,
                    "distance": 2000
                },
                {
                    "multiplier": 2.8,
                    "distance": 2500
                },
                {
                    "multiplier": 2.2,
                    "distance": 3000
                }
            ],
            "ammoLoaded": 8,
            "ammoInventory": 40,
            "ammoInventoryMax": 56,
            "ammoPickup": {
                "min": 2,
                "max": 3
            },
            "fireType": "Bolt",
            "maximumPenetrationCount": 1,
            "armorPenetration": 2.6
        },
        "spreadData": {
            "start": 0.4,
            "resetTime": 0.8,
            "decayRate": 2.5,
            "cap": 4.2,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2.5,
                    "cap": 3
                },
                "crouch": {
                    "spread": 0.5
                },
                "crouchMove": {
                    "start": 0.75,
                    "cap": 1.5
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.25,
                    "start": 0.4,
                    "cap": 0.4,
                    "increment": 0.4
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 45,
                "recoverSpeed": 17,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": -0.024132,
                        "y": 0.75
                    },
                    {
                        "x": -0.322645,
                        "y": 1.50968
                    },
                    {
                        "x": -0.355813,
                        "y": 2.424788
                    },
                    {
                        "x": -0.621158,
                        "y": 3.688509
                    },
                    {
                        "x": -0.007548,
                        "y": 4.342157
                    },
                    {
                        "x": 0.539725,
                        "y": 3.775662
                    },
                    {
                        "x": 0.556309,
                        "y": 2.991283
                    },
                    {
                        "x": 0.829442,
                        "y": 5.542065
                    },
                    {
                        "x": -0.007913,
                        "y": 6.55299
                    },
                    {
                        "x": -0.528431,
                        "y": 7.682847
                    }
                ],
                "resetTime": 0.3,
                "loopStart": 6,
                "hipfireMultiplier": 1.7
            },
            "gunKick": {
                "deflectSpeed": 12,
                "recoverSpeed": 6,
                "verticalTop": {
                    "min": 0.06,
                    "max": 0.4
                },
                "verticalBottom": {
                    "min": 0.04,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.6,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalLeft": {
                    "min": 0.3,
                    "max": 0.6
                },
                "horizontalMultiplier": {
                    "start": 0.55,
                    "max": 1.75,
                    "threshold": 1.5
                }
            }
        },
        "modularConfiguration": {
            "body": {
                "defaultPart": "Spearfish_Body_Default",
                "uniqueParts": []
            },
            "barrel": {
                "defaultPart": "Spearfish_Barrel_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Spearfish_Bolt_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "Spearfish_ForeGrip_Default",
                "uniqueParts": [
                    "Spearfish_ForeGrip_Slitted",
                    "Spearfish_ForeGrip_Vented"
                ]
            },
            "stock": {
                "defaultPart": "Spearfish_Stock_Default",
                "uniqueParts": [
                    "Spearfish_Stock_CQC",
                    "Spearfish_Stock_Padded",
                    "Spearfish_Stock_Supported"
                ]
            },
            "frontSight": {
                "defaultPart": "Spearfish_FrontSight_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "Spearfish_RearSight_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": null,
                "uniqueParts": [
                    "Spearfish_Grip_Artisan",
                    "Spearfish_Grip_Knotted"
                ]
            },
            "ammo": {
                "defaultPart": "Spearfish_Ammo_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "Spearfish_BarrelExtension_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer",
                    "BarrelExt_Torque",
                    "BarrelExt_Ridged"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_EdgeCrit",
                    "Perk_Bleed",
                    "Perk_Sharpshooter",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_Lawman"
                ]
            }
        },
        "equipTime": 0.41715267,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.5999999,
        "reloadEmptyTime": 2.5000002
    },
    "Stryk7": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "Stryk 7",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 256
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 60.6,
                    "distance": 1500
                },
                {
                    "damage": 30,
                    "distance": 2000
                },
                {
                    "damage": 22,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 3.6,
                    "distance": 1500
                },
                {
                    "multiplier": 2.5,
                    "distance": 2000
                },
                {
                    "multiplier": 1.7,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 17,
            "ammoInventory": 136,
            "ammoInventoryMax": 170,
            "ammoPickup": {
                "max": 7
            },
            "armorPenetration": 1.8,
            "roundsPerMinute": 450
        },
        "spreadData": {
            "start": 0.15,
            "increase": 0.3,
            "decayRate": 0,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.5
                },
                "standMove": {
                    "spread": 2
                },
                "crouch": {
                    "spread": 1.25
                },
                "crouchMove": {
                    "spread": 1.75
                },
                "target": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 20,
                "recoverSpeed": 17,
                "recoverWaitTime": 0.08,
                "recoilPattern": [
                    {
                        "x": 0.2,
                        "y": 0.05
                    },
                    {
                        "x": 0.36,
                        "y": 0.52
                    },
                    {
                        "x": 0.46,
                        "y": 1.34
                    },
                    {
                        "x": 0.41,
                        "y": 2.63
                    },
                    {
                        "x": 0.2,
                        "y": 3.24
                    },
                    {
                        "x": -0.07,
                        "y": 4.24
                    },
                    {
                        "x": 0.17,
                        "y": 4.95
                    },
                    {
                        "x": 0.5,
                        "y": 6
                    },
                    {
                        "x": 0.52,
                        "y": 7.18
                    },
                    {
                        "x": 0.42,
                        "y": 8.03
                    },
                    {
                        "x": 0.17,
                        "y": 8.47
                    },
                    {
                        "x": -0.1,
                        "y": 9.63
                    },
                    {
                        "x": 0.34,
                        "y": 10.21
                    },
                    {
                        "x": 0.24,
                        "y": 11.24
                    },
                    {
                        "x": 0,
                        "y": 12
                    },
                    {
                        "x": -0.32,
                        "y": 13.24
                    },
                    {
                        "x": -0.13,
                        "y": 14.74
                    }
                ],
                "resetTime": 0.25,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 7,
                "recoverSpeed": 3,
                "verticalTop": {
                    "max": 0.3
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.6
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.6
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Stryk7_Barrel_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "Stryk7_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Stryk7_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "Stryk7_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Stryk7_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Stryk7_Mag_Default",
                "uniqueParts": [
                    "Stryk7_Mag_Extended",
                    "Stryk7_Mag_Quick"
                ]
            },
            "rearSight": {
                "defaultPart": "Stryk7_RearSight_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "Stryk7_Ammo_Default",
                "uniqueParts": []
            },
            "sightMount": {
                "defaultPart": "Stryk7_SightMount_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": null,
                "uniqueParts": [
                    "Stryk7_Grip_Ribbed",
                    "Stryk7_Grip_Friction",
                    "Stryk7_Grip_Grained"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Bleed",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.16666666,
        "unequipTime": 0.3,
        "sprintExitTime": 0.29999998,
        "reloadTime": 1.3333335,
        "reloadEmptyTime": 1.5333333
    },
    "T32": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Tribune 32",
        "class": "Pistol",
        "category": "Pistol",
        "dlc": "3",
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 128
            },
            "source": "SS_UI_Weapons_00030-DLC0003.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 49.3,
                    "distance": 300
                },
                {
                    "damage": 49.3,
                    "distance": 1000
                },
                {
                    "damage": 30,
                    "distance": 1500
                },
                {
                    "damage": 22,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2.5,
                    "distance": 1000
                },
                {
                    "multiplier": 1.75,
                    "distance": 1500
                },
                {
                    "multiplier": 1.25,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 33,
            "ammoInventory": 264,
            "ammoInventoryMax": 330,
            "ammoPickup": {
                "min": 9,
                "max": 11
            },
            "fireType": "Auto",
            "armorPenetration": 1.3,
            "roundsPerMinute": 900
        },
        "spreadData": {
            "resetTime": 0.25,
            "cap": 4,
            "stanceMultipliers": {
                "standMove": {
                    "spread": 1.5
                },
                "crouch": {
                    "spread": 0.5
                },
                "target": {
                    "spread": 0.25
                },
                "targetMove": {
                    "spread": 0.5
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "recoverSpeed": 50,
                "recoilPattern": [
                    {
                        "x": 0.1875,
                        "y": 0.15
                    },
                    {
                        "x": 0.3,
                        "y": 0.41250002
                    },
                    {
                        "x": 0.525,
                        "y": 0.7125
                    },
                    {
                        "x": 0.82500005,
                        "y": 0.75
                    },
                    {
                        "x": 0.9375,
                        "y": 1.2
                    },
                    {
                        "x": 1.2,
                        "y": 1.2750001
                    },
                    {
                        "x": 1.05,
                        "y": 1.7249999
                    },
                    {
                        "x": 1.3499999,
                        "y": 1.9124999
                    },
                    {
                        "x": 1.2,
                        "y": 2.25
                    },
                    {
                        "x": 1.03125,
                        "y": 2.53125
                    },
                    {
                        "x": 0.76874995,
                        "y": 2.625
                    },
                    {
                        "x": 0.6,
                        "y": 2.9250002
                    },
                    {
                        "x": 0.90000004,
                        "y": 3.0749998
                    },
                    {
                        "x": 0.7125,
                        "y": 3.375
                    },
                    {
                        "x": 0.78749996,
                        "y": 3.75
                    },
                    {
                        "x": 0.525,
                        "y": 3.8625002
                    },
                    {
                        "x": 0.7125,
                        "y": 4.125
                    },
                    {
                        "x": 0.91875005,
                        "y": 4.3500004
                    },
                    {
                        "x": 0.97499996,
                        "y": 4.7625
                    },
                    {
                        "x": 0.7125,
                        "y": 4.875
                    },
                    {
                        "x": 0.90000004,
                        "y": 5.25
                    }
                ],
                "resetTime": 0.25,
                "loopStart": 12,
                "hipfireMultiplier": 2.1
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.12,
                    "max": 0.6
                },
                "verticalBottom": {
                    "min": 0.08,
                    "max": 0.2
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.4,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.4,
                    "max": 0.8
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "threshold": 1.6
                }
            }
        },
        "modularConfiguration": {
            "ammo": {
                "defaultPart": "T32_Ammo_Default",
                "uniqueParts": []
            },
            "barrel": {
                "defaultPart": "T32_Barrel_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "T32_BarrelExtension_Default",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "body": {
                "defaultPart": "T32_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "T32_Bolt_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "T32_ChargingHandle_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "T32_FrontSight_Default",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "T32_RearSight_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "T32_Grip_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "T32_Mag_Default",
                "uniqueParts": [
                    "T32_Mag_Extended",
                    "T32_Mag_Compact",
                    "T32_Mag_QuickPull"
                ]
            },
            "sightMount": {
                "defaultPart": "T32_SightMount_Default",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "T32_Stock_NoStock",
                "uniqueParts": [
                    "T32_Stock_Underline",
                    "T32_Stock_Overline"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "stockMount": {
                "defaultPart": "T32_StockMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_PinPuller",
                    "Perk_Glass",
                    "Perk_Runner",
                    "Perk_Slap",
                    "Perk_Fool",
                    "Perk_Bounty"
                ]
            }
        },
        "equipTime": 0.16666666,
        "unequipTime": 0.33333334,
        "sprintExitTime": 0.19951761,
        "reloadTime": 1.8386574,
        "reloadEmptyTime": 1.9999999
    },
    "TAS12": {
        "traits": [
            "Weapon.Trait.Bruiser"
        ],
        "displayName": "TAS-12",
        "class": "Shotgun",
        "category": "Shotgun",
        "dlc": "4",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_Weapons_00080-DLC0004.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 76,
                    "distance": 1000
                },
                {
                    "damage": 22,
                    "distance": 2000
                },
                {
                    "damage": 18,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2,
                    "distance": 1000
                },
                {
                    "multiplier": 1.1,
                    "distance": 2000
                }
            ],
            "ammoLoaded": 7,
            "ammoInventory": 56,
            "ammoInventoryMax": 70,
            "ammoPickup": {
                "min": 2,
                "max": 3
            },
            "fireType": "Pump",
            "projectilesPerFiredRound": 10,
            "maximumPenetrationCount": 1,
            "roundsPerMinute": 65
        },
        "spreadData": {
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 150,
                "recoverSpeed": 50,
                "recoverWaitTime": 0.1,
                "recoilPattern": [
                    {
                        "x": 2.133,
                        "y": 4.8
                    },
                    {
                        "x": -0.279,
                        "y": 8
                    },
                    {
                        "x": 0.163,
                        "y": 11.2
                    },
                    {
                        "x": -0.856,
                        "y": 14.4
                    }
                ],
                "resetTime": 2,
                "initialNum": 0,
                "hipfireMultiplier": 2.1
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {},
                "verticalBottom": {},
                "verticalMultiplier": {
                    "start": 2,
                    "max": 2
                },
                "horizontalRight": {},
                "horizontalLeft": {},
                "horizontalMultiplier": {
                    "start": 2,
                    "max": 2
                }
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "TAS12_Barrel_TAS12_Barrel_Standard",
                "uniqueParts": [
                    "TAS12_Barrel_TAS12_Barrel_Short"
                ]
            },
            "barrelExtension": {
                "defaultPart": "TAS12_BarrelExtension_TAS12_Barrel_Extension",
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "body": {
                "defaultPart": "TAS12_Body_TAS12_Body_Receiver",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_12gauge",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "TAS12_Bolt_TAS12_Bolt_Standard",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "TAS12_ChargingHandle_TAS12_ChargingHandle",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "TAS12_FrontSight_TAS12_FrontSight_Standard",
                "uniqueParts": []
            },
            "rearSight": {
                "defaultPart": "TAS12_RearSight_TAS12_RearSight_Standard",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "TAS12_Grip_TAS12_Grip_Standard",
                "uniqueParts": [
                    "TAS12_Grip_TAS12_Grip_Ergonomic",
                    "TAS12_Grip_TAS12_Grip_Rubber",
                    "TAS12_Grip_TAS12_Grip_Tactical"
                ]
            },
            "sightMount": {
                "defaultPart": "TAS12_SightMount_TAS12_SightMount",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "TAS12_Stock_TAS12_Stock_Standard",
                "uniqueParts": [
                    "TAS12_Stock_TAS12_Stock_Fixed",
                    "TAS12_Stock_TAS12_Stock_Foldable"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.5000001,
        "reloadEmptyTime": 2.3333335
    },
    "VF7S": {
        "traits": [
            "Weapon.Trait.Precision"
        ],
        "displayName": "VF-7S",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": null,
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 512
            },
            "source": "SS_UI_WeaponsPrimary.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 130,
                    "distance": 1500
                },
                {
                    "damage": 120,
                    "distance": 2500
                },
                {
                    "damage": 110,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4.6,
                    "distance": 1500
                },
                {
                    "multiplier": 4.1,
                    "distance": 2500
                },
                {
                    "multiplier": 3.4,
                    "distance": 3500
                }
            ],
            "ammoLoaded": 20,
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 4,
                "max": 5
            },
            "fireType": "Auto",
            "armorPenetration": 2.5,
            "roundsPerMinute": 550
        },
        "spreadData": {
            "start": 0.3,
            "increase": 0.45,
            "resetTime": 0.5,
            "decayRate": 0.5,
            "cap": 2,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.25,
                    "start": 3.5,
                    "cap": 2.1,
                    "increment": 1.3
                },
                "standMove": {
                    "spread": 1.45,
                    "start": 3.75,
                    "cap": 3,
                    "increment": 1.3
                },
                "crouch": {
                    "spread": 0.75,
                    "start": 0.33
                },
                "crouchMove": {
                    "spread": 1.25,
                    "start": 0.33
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.3,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 10,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.5,
                        "y": 0.4
                    },
                    {
                        "x": 0.8,
                        "y": 1.1
                    },
                    {
                        "x": 1.4,
                        "y": 1.9
                    },
                    {
                        "x": 2.2,
                        "y": 2
                    },
                    {
                        "x": 2.5,
                        "y": 3.2
                    },
                    {
                        "x": 3.2,
                        "y": 3.4
                    },
                    {
                        "x": 2.8,
                        "y": 4.6
                    },
                    {
                        "x": 3.6,
                        "y": 5.1
                    },
                    {
                        "x": 3.2,
                        "y": 6
                    },
                    {
                        "x": 2.75,
                        "y": 6.75
                    },
                    {
                        "x": 2.05,
                        "y": 7
                    },
                    {
                        "x": 1.6,
                        "y": 7.8
                    },
                    {
                        "x": 2.4,
                        "y": 8.2
                    },
                    {
                        "x": 1.9,
                        "y": 9
                    },
                    {
                        "x": 2.1,
                        "y": 10
                    },
                    {
                        "x": 1.4,
                        "y": 10.3
                    },
                    {
                        "x": 1.9,
                        "y": 11
                    },
                    {
                        "x": 2.45,
                        "y": 11.6
                    },
                    {
                        "x": 2.6,
                        "y": 12.7
                    },
                    {
                        "x": 1.9,
                        "y": 13
                    },
                    {
                        "x": 2.4,
                        "y": 14
                    }
                ],
                "resetTime": 0.25,
                "loopStart": 12,
                "hipfireMultiplier": 2.1
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.12,
                    "max": 0.6
                },
                "verticalBottom": {
                    "min": 0.08,
                    "max": 0.2
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.4,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.4,
                    "max": 0.8
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "max": 2.25,
                    "threshold": 1.6
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "VF7S_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "VF7S_Barrel_Default",
                "uniqueParts": [
                    "VF7S_Barrel_CQC",
                    "VF7S_Barrel_Ranged"
                ]
            },
            "body": {
                "defaultPart": "VF7S_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "VF7S_Bolt_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "VF7S_Foregrip_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "VF7S_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "mag": {
                "defaultPart": "VF7S_Mag_Default",
                "uniqueParts": [
                    "VF7S_Mag_Quick",
                    "VF7S_Mag_Extended",
                    "VF7S_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "VF7S_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "VF7S_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "VF7S_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "VF7S_Ammo_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "VF7S_StockMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter",
                    "Perk_RushSlide"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.8333335,
        "reloadEmptyTime": 3.1666665
    },
    "WAR45": {
        "traits": [
            "Weapon.Trait.Bruiser"
        ],
        "displayName": "WAR-45",
        "class": "SMG",
        "category": "SMG",
        "dlc": "1",
        "displayIcon": {
            "offset": {
                "x": 768,
                "y": 768
            },
            "source": "SS_UI_Weapon_Presets.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 117,
                    "distance": 1500
                },
                {
                    "damage": 86.4,
                    "distance": 2000
                },
                {
                    "damage": 51,
                    "distance": 3000
                },
                {
                    "damage": 43,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2.1,
                    "distance": 1500
                },
                {
                    "multiplier": 1.2,
                    "distance": 2500
                },
                {
                    "multiplier": 1,
                    "distance": 3500
                }
            ],
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "max": 7
            },
            "fireType": "Auto",
            "armorPenetration": 0.9,
            "roundsPerMinute": 650
        },
        "spreadData": {
            "start": 0.25,
            "increase": 0.25,
            "resetTime": 0.3,
            "decayRate": 0.3,
            "cap": 3,
            "stanceMultipliers": {
                "stand": {
                    "start": 3,
                    "cap": 2,
                    "increment": 1.5
                },
                "standMove": {
                    "spread": 1.45,
                    "start": 3,
                    "cap": 3,
                    "increment": 1.5
                },
                "crouch": {
                    "spread": 0.45,
                    "start": 0.3,
                    "cap": 2
                },
                "crouchMove": {
                    "spread": 0.95,
                    "start": 0.3,
                    "cap": 2
                },
                "target": {
                    "spread": 0,
                    "start": 0.33
                },
                "targetMove": {
                    "spread": 0.25,
                    "start": 0.33
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 40,
                "recoverSpeed": 35,
                "recoverWaitTime": 0.05,
                "recoilPattern": [
                    {
                        "x": 0.12,
                        "y": 0.12
                    },
                    {
                        "x": 0.25,
                        "y": 0.4668
                    },
                    {
                        "x": 0.3,
                        "y": 0.96
                    },
                    {
                        "x": 0.6,
                        "y": 1.32
                    },
                    {
                        "x": 0.78,
                        "y": 1.92
                    },
                    {
                        "x": 1.2,
                        "y": 1.92
                    },
                    {
                        "x": 1.32,
                        "y": 2.52
                    },
                    {
                        "x": 1.42,
                        "y": 2.88
                    },
                    {
                        "x": 1.26,
                        "y": 3.24
                    },
                    {
                        "x": 1.2,
                        "y": 3.72
                    },
                    {
                        "x": 1.08,
                        "y": 3.9
                    },
                    {
                        "x": 0.72,
                        "y": 4.32
                    },
                    {
                        "x": 0.72,
                        "y": 4.8
                    },
                    {
                        "x": 0.8,
                        "y": 5.16
                    },
                    {
                        "x": 0.84,
                        "y": 5.64
                    },
                    {
                        "x": 1.26,
                        "y": 6
                    }
                ],
                "resetTime": 0.25,
                "loopStart": 8,
                "initialNum": 2,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 0.06,
                    "max": 0.45
                },
                "verticalBottom": {
                    "min": 0.04,
                    "max": 0.1
                },
                "verticalMultiplier": {
                    "start": 0.4
                },
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.5
                },
                "horizontalMultiplier": {
                    "start": 0.25,
                    "max": 1.5,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "barrelExtension": {
                "defaultPart": "WAR45_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "barrel": {
                "defaultPart": "WAR45_Barrel_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "WAR45_Body_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "WAR45_ChargingHandle_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "WAR45_Mag_Default",
                "uniqueParts": [
                    "WAR45_Mag_Extended",
                    "WAR45_Mag_Quick",
                    "WAR45_Mag_Compact"
                ]
            },
            "stock": {
                "defaultPart": "WAR45_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "WAR45_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "WAR45_FrontSight_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "WAR45_StockMount_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "WAR45_Ammo_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "WAR45_Bolt",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "WAR45_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass",
                    "Perk_Smith"
                ]
            }
        },
        "equipTime": 0.40000004,
        "unequipTime": 0.53333336,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.1666667,
        "reloadEmptyTime": 2.5000002
    },
    "Yates": {
        "traits": [
            "Weapon.Trait.CQC"
        ],
        "displayName": "Russell JB-9",
        "class": "SMG",
        "category": "Pistol",
        "dlc": "6",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_WeaponsSecondary_WPN_SECO_Yates.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 48.2,
                    "distance": 1000
                },
                {
                    "damage": 25,
                    "distance": 1500
                },
                {
                    "damage": 18,
                    "distance": 2500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 5,
                    "distance": 1000
                },
                {
                    "multiplier": 2.5,
                    "distance": 1500
                },
                {
                    "multiplier": 1.5,
                    "distance": 2500
                }
            ],
            "ammoLoaded": 32,
            "ammoInventory": 192,
            "ammoInventoryMax": 320,
            "ammoPickup": {
                "min": 5,
                "max": 10
            },
            "fireType": "Auto",
            "roundsPerMinute": 1200
        },
        "spreadData": {
            "increase": 0.25,
            "cap": 8,
            "stanceMultipliers": {
                "crouch": {
                    "start": 0.6,
                    "increment": 0.8
                },
                "crouchMove": {
                    "start": 0.6,
                    "increment": 0.8
                },
                "target": {
                    "start": 0.6,
                    "increment": 0.5
                },
                "targetMove": {
                    "start": 0.6,
                    "increment": 0.7
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 25,
                "recoverSpeed": 55,
                "recoilPattern": [
                    {
                        "x": 0.019371986,
                        "y": 0.08312702
                    },
                    {
                        "x": -0.53801143,
                        "y": 1.157407
                    },
                    {
                        "x": 0.29806423,
                        "y": 2.3084207
                    },
                    {
                        "x": -0.5937499,
                        "y": 3.3826988
                    },
                    {
                        "x": -0.09210491,
                        "y": 4.5337143
                    },
                    {
                        "x": -0.8724421,
                        "y": 5.37779
                    },
                    {
                        "x": -0.31505764,
                        "y": 6.6822724
                    },
                    {
                        "x": -1.3183486,
                        "y": 7.6030836
                    },
                    {
                        "x": -0.37079608,
                        "y": 8.600628
                    },
                    {
                        "x": -0.9281806,
                        "y": 9.598173
                    },
                    {
                        "x": 0.40954113,
                        "y": 10.212049
                    },
                    {
                        "x": -0.37079608,
                        "y": 10.902655
                    },
                    {
                        "x": 0.29806423,
                        "y": 11.746733
                    },
                    {
                        "x": -0.7052268,
                        "y": 12.514075
                    },
                    {
                        "x": 0.29806423,
                        "y": 11.746733
                    },
                    {
                        "x": -0.42653453,
                        "y": 13.588355
                    },
                    {
                        "x": -1.2626102,
                        "y": 13.434886
                    },
                    {
                        "x": -1.5970409,
                        "y": 14.509166
                    },
                    {
                        "x": -2.1544242,
                        "y": 14.202229
                    },
                    {
                        "x": -2.377378,
                        "y": 15.353242
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 12,
                "initialNum": 0,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 20,
                "recoverSpeed": 15,
                "verticalTop": {
                    "min": 0.005,
                    "max": 0.01
                },
                "verticalBottom": {
                    "min": 0.005,
                    "max": 0.01
                },
                "verticalMultiplier": {
                    "max": 5
                },
                "horizontalRight": {
                    "min": 0.15,
                    "max": 0.5
                },
                "horizontalLeft": {
                    "min": 0.15,
                    "max": 0.5
                },
                "horizontalMultiplier": {
                    "max": 2.5,
                    "threshold": 1.5
                }
            }
        },
        "modularConfiguration": {
            "body": {
                "defaultPart": "Yates_Body_Standard",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Yates_Mag_Standard",
                "uniqueParts": [
                    "Yates_Mag_Short",
                    "Yates_Mag_Extended",
                    "Yates_Mag_Speedpull"
                ]
            },
            "chargingHandle": {
                "defaultPart": "Yates_ChargingHandle_Standard",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "Yates_StockMount_Standard",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "Yates_VerticalGrip_Polymer",
                    "Yates_VerticalGrip_Tommy",
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide"
                ]
            },
            "stock": {
                "defaultPart": null,
                "uniqueParts": [
                    "Yates_Stock_Frame",
                    "Yates_Stock_Retracted"
                ]
            },
            "barrelExtension": {
                "defaultPart": "Yates_BarrelExtension_Standard",
                "uniqueParts": [
                    "Yates_BarrelExtension_Suppressor",
                    "BarrelExt_SnubSilencer",
                    "BarrelExt_ObeliskSilencer",
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_WhisperWrap",
                    "BarrelExt_IDM2",
                    "BarrelExt_CratedMuzzle"
                ]
            },
            "barrel": {
                "defaultPart": "Yates_Barrel_Standard",
                "uniqueParts": [
                    "Yates_Barrel_Medium",
                    "Yates_Barrel_Long"
                ]
            },
            "sightMount": {
                "defaultPart": "Yates_SightMount_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "rearSight": {
                "defaultPart": "Yates_RearSight_Default",
                "uniqueParts": []
            },
            "ammo": {
                "defaultPart": "Ammo_9mm",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Vampire",
                    "Perk_Runner",
                    "Perk_Glass"
                ]
            }
        },
        "equipTime": 0.16666666,
        "unequipTime": 0.33333334,
        "sprintExitTime": 0.19951761,
        "reloadTime": 2.0327303,
        "reloadEmptyTime": 2.8289037
    },
    "bullkick500": {
        "traits": [
            "Weapon.Trait.Cannon"
        ],
        "displayName": "Bullkick 500",
        "class": "Revolver",
        "category": "Revolver",
        "dlc": "2",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 128
            },
            "source": "SS_UI_WeaponsPrimary_00010-DLCHEIST0002.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 319,
                    "distance": 1000
                },
                {
                    "damage": 205,
                    "distance": 2500
                },
                {
                    "damage": 145,
                    "distance": 10000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 5,
                    "distance": 1500
                },
                {
                    "multiplier": 4.5,
                    "distance": 2000
                },
                {
                    "multiplier": 3.5,
                    "distance": 10000
                }
            ],
            "ammoLoaded": 5,
            "ammoInventory": 40,
            "ammoInventoryMax": 50,
            "ammoPickup": {
                "min": 1,
                "max": 2
            },
            "armorPenetration": 6,
            "roundsPerMinute": 100
        },
        "spreadData": {
            "start": 2,
            "increase": 0.85,
            "resetTime": 0.65,
            "decayRate": 0,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {
                    "spread": 1.2,
                    "cap": 4,
                    "increment": 0.85
                },
                "standMove": {
                    "spread": 2,
                    "cap": 5
                },
                "crouch": {
                    "cap": 3.5,
                    "increment": 0.6
                },
                "crouchMove": {
                    "spread": 1.4,
                    "cap": 4,
                    "increment": 0.7
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "spread": 0.1
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "recoverSpeed": 25,
                "recoverWaitTime": 0.25,
                "recoilPattern": [
                    {
                        "x": -0.62175,
                        "y": 4.5
                    },
                    {
                        "x": 0.9,
                        "y": 9.375
                    },
                    {
                        "x": -0.75,
                        "y": 16.875
                    },
                    {
                        "x": 2.25,
                        "y": 21.75
                    },
                    {
                        "x": -1.2,
                        "y": 27
                    },
                    {
                        "x": 1.5,
                        "y": 36
                    },
                    {
                        "x": 0,
                        "y": 39
                    }
                ],
                "resetTime": 1.3,
                "loopStart": 4,
                "initialNum": 0,
                "hipfireMultiplier": 1.1
            },
            "gunKick": {
                "deflectSpeed": 100,
                "recoverSpeed": 50,
                "verticalTop": {
                    "max": 1
                },
                "verticalBottom": {},
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.8
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "Bullkick500_Barrel_Default",
                "uniqueParts": [
                    "Bullkick500_Barrel_Ranged",
                    "Bullkick500_Barrel_CQC",
                    "Bullkick500_Barrel_Tactical"
                ]
            },
            "bolt": {
                "defaultPart": "Bullkick500_Bolt_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "Bullkick500_Body_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "Bullkick500_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "Bullkick500_Mag_Default",
                "uniqueParts": [
                    "Bullkick500_Mag_Unfluted"
                ]
            },
            "rearSight": {
                "defaultPart": "Bullkick500_RearSight_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_Tactical",
                    "Sight_Slate",
                    "Sight_Box",
                    "Sight_LED",
                    "Sight_Snapshot",
                    "Sight_LucidRDS"
                ]
            },
            "ammo": {
                "defaultPart": "Ammo_500Magnum",
                "uniqueParts": []
            },
            "speedloader": {
                "defaultPart": "Bullkick500_Speedloader_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "Bullkick500_Grip_Default",
                "uniqueParts": [
                    "Bullkick500_Grip_Biofit",
                    "Bullkick500_Grip_Tac",
                    "Bullkick500_Grip_Hardwood"
                ]
            },
            "barrelExtension": {
                "defaultPart": null,
                "uniqueParts": [
                    "BarrelExt_CompactComp",
                    "BarrelExt_SkeletonizedComp",
                    "BarrelExt_PartedComp",
                    "BarrelExt_BruteCompensator"
                ]
            },
            "sightMount": {
                "defaultPart": "Bullkick500_SightMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Final",
                    "Perk_Assassin",
                    "Perk_Bulky",
                    "Perk_Glass",
                    "Perk_Critter",
                    "Perk_Trickshot",
                    "Perk_Wolves"
                ]
            }
        },
        "equipTime": 0.5,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.29999998,
        "reloadTime": 2.8333333,
        "reloadEmptyTime": 2.8333333
    },
    "chs3": {
        "traits": [
            "Weapon.Trait.Tactical"
        ],
        "displayName": "Chanit S3",
        "class": "Assault Rifle",
        "category": "AssaultRifle",
        "dlc": "3",
        "displayIcon": {
            "offset": {
                "x": 0,
                "y": 0
            },
            "source": "SS_UI_Weapons_00030-DLC0003.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 87,
                    "distance": 1500
                },
                {
                    "damage": 82,
                    "distance": 2500
                },
                {
                    "damage": 70,
                    "distance": 3500
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 4.3,
                    "distance": 1500
                },
                {
                    "multiplier": 3.655,
                    "distance": 2500
                },
                {
                    "multiplier": 3,
                    "distance": 3500
                }
            ],
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "max": 7
            },
            "fireType": "Burst",
            "timeBetweenBursts": 0.2,
            "armorPenetration": 2.8,
            "roundsPerMinute": 1000
        },
        "spreadData": {
            "start": 0.5,
            "increase": 0.45,
            "resetTime": 0.2,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {},
                "standMove": {
                    "start": 1.5,
                    "cap": 1.5,
                    "increment": 1.5
                },
                "crouch": {
                    "start": 0.5,
                    "cap": 0.5,
                    "increment": 0.5
                },
                "crouchMove": {
                    "start": 0.75,
                    "cap": 0.75,
                    "increment": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "start": 0.25,
                    "cap": 0.25,
                    "increment": 0.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.115,
                        "y": 0.075
                    },
                    {
                        "x": 0.129,
                        "y": 0.263
                    },
                    {
                        "x": 0.086,
                        "y": 0.488
                    },
                    {
                        "x": -0.04,
                        "y": 0.675
                    },
                    {
                        "x": -0.024,
                        "y": 0.788
                    },
                    {
                        "x": -0.038,
                        "y": 1.013
                    },
                    {
                        "x": -0.184,
                        "y": 1.5
                    },
                    {
                        "x": -0.326,
                        "y": 2
                    },
                    {
                        "x": -0.195,
                        "y": 2.33
                    },
                    {
                        "x": -0.392,
                        "y": 2.55
                    },
                    {
                        "x": -0.46,
                        "y": 3.063
                    },
                    {
                        "x": -0.62,
                        "y": 4.375
                    },
                    {
                        "x": -0.442,
                        "y": 4.746
                    },
                    {
                        "x": -0.875,
                        "y": 5.359
                    },
                    {
                        "x": -0.789,
                        "y": 6.625
                    },
                    {
                        "x": -0.809,
                        "y": 7.125
                    },
                    {
                        "x": -0.388,
                        "y": 8.7
                    },
                    {
                        "x": -0.589,
                        "y": 9.6
                    },
                    {
                        "x": -0.264,
                        "y": 10.05
                    },
                    {
                        "x": 0.207,
                        "y": 10.95
                    }
                ],
                "resetTime": 0.5,
                "loopStart": 12,
                "initialNum": 0,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "CHS3_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "CHS3_Barrel_Default",
                "uniqueParts": [
                    "CHS3_Barrel_CQC",
                    "CHS3_Barrel_Ranged"
                ]
            },
            "body": {
                "defaultPart": "CHS3_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "CHS3_Bolt_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "CHS3_Foregrip_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "CHS3_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "mag": {
                "defaultPart": "CHS3_Mag_Default",
                "uniqueParts": [
                    "CHS3_Mag_Quick",
                    "CHS3_Mag_Compact",
                    "CHS3_Mag_Extended"
                ]
            },
            "stock": {
                "defaultPart": "CHS3_Stock_Default",
                "uniqueParts": [
                    "CHS3_Stock_Refined",
                    "CHS3_Stock_Fortified"
                ]
            },
            "rearSight": {
                "defaultPart": "CHS3_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "CHS3_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop",
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide"
                ]
            },
            "ammo": {
                "defaultPart": "CHS3_Ammo_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "CHS3_ChargingHandle_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Sabot",
                    "Perk_LeadFed",
                    "Perk_GritPlate",
                    "Perk_Runner",
                    "Perk_Critter"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.6666665,
        "reloadEmptyTime": 2.8333333
    },
    "fsa12": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "FSA-12G",
        "class": "Shotgun",
        "category": "Shotgun",
        "dlc": "1",
        "displayIcon": {
            "offset": {
                "x": 512,
                "y": 768
            },
            "source": "SS_UI_Weapon_Presets.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 36,
                    "distance": 1500
                },
                {
                    "damage": 21,
                    "distance": 2000
                },
                {
                    "damage": 15,
                    "distance": 3000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 1.75,
                    "distance": 1500
                },
                {
                    "multiplier": 1.225,
                    "distance": 2000
                },
                {
                    "multiplier": 1.1,
                    "distance": 3000
                }
            ],
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 2,
                "max": 4
            },
            "projectilesPerFiredRound": 8,
            "roundsPerMinute": 300
        },
        "spreadData": {
            "increase": 0.2,
            "resetTime": 0.25,
            "stanceMultipliers": {
                "stand": {
                    "spread": 3
                },
                "standMove": {
                    "spread": 3.5
                },
                "crouch": {
                    "spread": 2.5
                },
                "crouchMove": {
                    "spread": 3
                },
                "target": {
                    "spread": 2
                },
                "targetMove": {
                    "spread": 2
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 35,
                "recoverSpeed": 35,
                "recoverWaitTime": 0.15,
                "recoilPattern": [
                    {
                        "x": 0.309,
                        "y": 2
                    },
                    {
                        "x": 0.595,
                        "y": 4
                    },
                    {
                        "x": -0.919,
                        "y": 6
                    },
                    {
                        "x": -0.656,
                        "y": 8
                    },
                    {
                        "x": -0.252,
                        "y": 10
                    },
                    {
                        "x": -0.544,
                        "y": 11
                    },
                    {
                        "x": 0,
                        "y": 12
                    },
                    {
                        "x": 1,
                        "y": 13
                    },
                    {
                        "x": 2,
                        "y": 14
                    }
                ],
                "resetTime": 25,
                "loopStart": 5,
                "initialNum": 0,
                "hipfireMultiplier": 2.3
            },
            "gunKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 35,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.3
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.2
                },
                "verticalMultiplier": {},
                "horizontalRight": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.2,
                    "max": 0.3
                },
                "horizontalMultiplier": {}
            }
        },
        "modularConfiguration": {
            "barrel": {
                "defaultPart": "FSA12_Barrel_Default",
                "uniqueParts": [
                    "FSA12_Barrel_CQC",
                    "FSA12_Barrel_Ranged"
                ]
            },
            "rearSight": {
                "defaultPart": "FSA12_RearSight_Default",
                "uniqueParts": []
            },
            "body": {
                "defaultPart": "FSA12_Body_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "FSA12_Foregrip_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "FSA12_FrontSight_Default",
                "uniqueParts": []
            },
            "mag": {
                "defaultPart": "FSA12_Mag_Default",
                "uniqueParts": [
                    "FSA12_Mag_Extended",
                    "FSA12_Mag_Compact",
                    "FSA12_Mag_Quick"
                ]
            },
            "stock": {
                "defaultPart": "FSA12_Stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "stockMount": {
                "defaultPart": "FSA12_StockMount_Default",
                "uniqueParts": []
            },
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_Tagged",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour"
                ]
            },
            "ammo": {
                "defaultPart": "FSA12_Ammo_Default",
                "uniqueParts": []
            },
            "barrelExtension": {
                "defaultPart": "FSA12_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_12GObelisk",
                    "BarrelExt_SedimentChoke",
                    "BarrelExt_12GVentComp",
                    "BarrelExt_JawChoke",
                    "BarrelExt_Ridgecyl",
                    "BarrelExt_12GCoronetMuzzle",
                    "BarrelExt_SilentKiller",
                    "BarrelExt_Breacher",
                    "BarrelExt_12GTorqued",
                    "BarrelExt_12GGrimCompensator"
                ]
            },
            "chargingHandle": {
                "defaultPart": "FSA12_ChargingHandle_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "FSA12_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_Trip",
                    "Perk_RushSlide",
                    "Perk_Runner",
                    "Perk_Resilient",
                    "Perk_Critter",
                    "Perk_Pelletpopper"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 1.9999999,
        "reloadEmptyTime": 2.3333335
    },
    "mx63": {
        "traits": [
            "Weapon.Trait.Mayhem"
        ],
        "displayName": "Blyspruta MX63",
        "class": "LMG",
        "category": "LMG",
        "dlc": "2",
        "displayIcon": {
            "offset": {
                "x": 256,
                "y": 128
            },
            "source": "SS_UI_WeaponsPrimary_00010-DLCHEIST0002.png"
        },
        "fireData": {
            "damageDistanceArray": [
                {
                    "damage": 101,
                    "distance": 700
                },
                {
                    "damage": 95,
                    "distance": 1000
                },
                {
                    "damage": 90,
                    "distance": 2000
                },
                {
                    "damage": 80,
                    "distance": 5000
                }
            ],
            "criticalDamageMultiplierDistanceArray": [
                {
                    "multiplier": 2.3,
                    "distance": 1000
                },
                {
                    "multiplier": 1.4,
                    "distance": 2000
                },
                {
                    "multiplier": 1,
                    "distance": 3000
                }
            ],
            "ammoLoaded": 100,
            "ammoInventory": 400,
            "ammoInventoryMax": 500,
            "ammoPickup": {
                "min": 7,
                "max": 9
            },
            "fireType": "Auto",
            "armorPenetration": 1.5,
            "roundsPerMinute": 720
        },
        "spreadData": {
            "start": 0.5,
            "increase": 0.45,
            "resetTime": 0.2,
            "cap": 5,
            "stanceMultipliers": {
                "stand": {},
                "standMove": {
                    "start": 1.5,
                    "cap": 1.5,
                    "increment": 1.5
                },
                "crouch": {
                    "start": 0.5,
                    "cap": 0.5,
                    "increment": 0.5
                },
                "crouchMove": {
                    "start": 0.75,
                    "cap": 0.75,
                    "increment": 0.75
                },
                "target": {
                    "spread": 0
                },
                "targetMove": {
                    "start": 0.25,
                    "cap": 0.25,
                    "increment": 0.25
                }
            },
            "radiusMultipliers": {}
        },
        "recoilData": {
            "viewKick": {
                "deflectSpeed": 50,
                "recoverSpeed": 30,
                "recoverWaitTime": 0.075,
                "recoilPattern": [
                    {
                        "x": 0.017638408,
                        "y": 0.3746248
                    },
                    {
                        "x": -0.42788485,
                        "y": 1.0628983
                    },
                    {
                        "x": -0.7816825,
                        "y": 1.6746969
                    },
                    {
                        "x": -0.9127189,
                        "y": 2.4776826
                    },
                    {
                        "x": -1.0044441,
                        "y": 3.1787019
                    },
                    {
                        "x": -1.0961697,
                        "y": 4.0964
                    },
                    {
                        "x": -1.1485841,
                        "y": 4.9886084
                    },
                    {
                        "x": -1.1092734,
                        "y": 5.651391
                    },
                    {
                        "x": -0.9520299,
                        "y": 6.479869
                    },
                    {
                        "x": -0.7947879,
                        "y": 7.1426525
                    },
                    {
                        "x": -0.689959,
                        "y": 7.8819113
                    },
                    {
                        "x": -0.5458191,
                        "y": 8.366253
                    },
                    {
                        "x": -0.24443582,
                        "y": 8.799611
                    },
                    {
                        "x": 0.05694749,
                        "y": 9.334938
                    },
                    {
                        "x": 0.410745,
                        "y": 9.832027
                    },
                    {
                        "x": 0.7645427,
                        "y": 10.329114
                    },
                    {
                        "x": 1.0528224,
                        "y": 11.030134
                    },
                    {
                        "x": 1.1445477,
                        "y": 11.769394
                    },
                    {
                        "x": 1.1707546,
                        "y": 12.534145
                    },
                    {
                        "x": 1.07903,
                        "y": 13.477344
                    },
                    {
                        "x": 0.93489015,
                        "y": 14.573484
                    },
                    {
                        "x": 0.77764696,
                        "y": 15.529424
                    },
                    {
                        "x": 0.47626358,
                        "y": 16.204952
                    },
                    {
                        "x": 0.04384396,
                        "y": 16.867737
                    },
                    {
                        "x": -0.13960646,
                        "y": 17.581507
                    },
                    {
                        "x": -0.4540934,
                        "y": 18.2188
                    },
                    {
                        "x": -0.5720255,
                        "y": 19.047283
                    },
                    {
                        "x": -0.42788553,
                        "y": 19.595352
                    },
                    {
                        "x": -0.15270948,
                        "y": 20.181662
                    },
                    {
                        "x": 0.25350296,
                        "y": 20.780714
                    },
                    {
                        "x": 0.5155755,
                        "y": 21.418005
                    },
                    {
                        "x": 0.5602629,
                        "y": 22.505444
                    },
                    {
                        "x": 0.07551156,
                        "y": 23.681309
                    },
                    {
                        "x": 0.10016039,
                        "y": 24.975986
                    },
                    {
                        "x": -0.047730982,
                        "y": 26.078865
                    },
                    {
                        "x": -0.04773058,
                        "y": 27.253675
                    },
                    {
                        "x": -0.09702784,
                        "y": 28.380527
                    },
                    {
                        "x": 0.10016039,
                        "y": 29.075817
                    },
                    {
                        "x": -0.14632389,
                        "y": 29.938942
                    },
                    {
                        "x": 0.07551277,
                        "y": 31.089771
                    }
                ],
                "resetTime": 0.2,
                "loopStart": 32,
                "initialNum": 0,
                "hipfireMultiplier": 1.5
            },
            "gunKick": {
                "deflectSpeed": 15,
                "recoverSpeed": 7.5,
                "verticalTop": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalBottom": {
                    "min": 0.1,
                    "max": 0.4
                },
                "verticalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                },
                "horizontalRight": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalLeft": {
                    "min": 0.1,
                    "max": 0.3
                },
                "horizontalMultiplier": {
                    "start": 0.3,
                    "max": 1.2,
                    "threshold": 1.2
                }
            }
        },
        "modularConfiguration": {
            "sight": {
                "defaultPart": null,
                "uniqueParts": [
                    "Sight_ClassicRDS",
                    "Sight_Compact",
                    "Sight_Sheath",
                    "Sight_Projection",
                    "Sight_LightHolographic",
                    "Sight_SquareClaim",
                    "Sight_Seymour",
                    "Sight_Lined",
                    "Sight_ViewPoint",
                    "Sight_Tactical",
                    "Sight_Voyeur",
                    "Sight_TargeterOptic",
                    "Sight_LPVO",
                    "Sight_WaywardOptic",
                    "Sight_SlimWaywardOptic"
                ]
            },
            "barrelExtension": {
                "defaultPart": "MX63_BarrelExt_Default",
                "uniqueParts": [
                    "BarrelExt_BeveledSilencer",
                    "BarrelExt_Express",
                    "BarrelExt_HybridMB",
                    "BarrelExt_IndentComp",
                    "BarrelExt_CylindricSilencer",
                    "BarrelExt_PipedSilencer",
                    "BarrelExt_WaywardSilencer",
                    "BarrelExt_WaywardWrapSilencer"
                ]
            },
            "barrel": {
                "defaultPart": "MX63_Barrel_Default",
                "uniqueParts": [
                    "MX63_Barrel_CQC",
                    "MX63_Barrel_Ranged"
                ]
            },
            "body": {
                "defaultPart": "MX63_Body_Default",
                "uniqueParts": []
            },
            "bolt": {
                "defaultPart": "MX63_Bolt_Default",
                "uniqueParts": []
            },
            "foreGrip": {
                "defaultPart": "MX63_Foregrip_Default",
                "uniqueParts": []
            },
            "grip": {
                "defaultPart": "MX63_Grip_Default",
                "uniqueParts": [
                    "Grip_Biofit",
                    "Grip_Tac",
                    "Grip_Perforated"
                ]
            },
            "mag": {
                "defaultPart": "MX63_Mag_Default",
                "uniqueParts": []
            },
            "stock": {
                "defaultPart": "MX63_stock_Default",
                "uniqueParts": [
                    "Stock_PaddedTube",
                    "Stock_TQ",
                    "Stock_LightFrame",
                    "Stock_HQ",
                    "Stock_Minimized"
                ]
            },
            "rearSight": {
                "defaultPart": "MX63_RearSight_Default",
                "uniqueParts": []
            },
            "frontSight": {
                "defaultPart": "MX63_FrontSight_Default",
                "uniqueParts": []
            },
            "verticalGrip": {
                "defaultPart": null,
                "uniqueParts": [
                    "VerticalGrip_Cylinder",
                    "VerticalGrip_AngledGhost",
                    "VerticalGrip_Stub",
                    "VerticalGrip_FlatSide",
                    "VerticalGrip_QuickHold",
                    "VerticalGrip_RiggerHandstop"
                ]
            },
            "ammo": {
                "defaultPart": "MX63_Ammo_Default",
                "uniqueParts": []
            },
            "chargingHandle": {
                "defaultPart": "MX63_ChargingHandle_Default",
                "uniqueParts": []
            },
            "stockMount": {
                "defaultPart": "MX63_StockMount_Default",
                "uniqueParts": []
            },
            "perk1": {
                "defaultPart": null,
                "uniqueParts": [
                    "Perk_ChainReact",
                    "Perk_Threat",
                    "Perk_Glass"
                ]
            }
        },
        "equipTime": 0.46666664,
        "unequipTime": 0.6666667,
        "sprintExitTime": 0.3333333,
        "reloadTime": 2.6666665,
        "reloadEmptyTime": 2.8333333
    }
});