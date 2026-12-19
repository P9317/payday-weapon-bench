const ATTACHMENT_DATA = Object.freeze({
    "A114_Ammo_Default": {},
    "A114_BarrelExt_Default": {},
    "A114_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "A114_Barrel_Default": {},
    "A114_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "A114_Body_Default": {},
    "A114_Body_UpperReceiver": {},
    "A114_Bolt_Default": {},
    "A114_ChargingHandle_Default": {},
    "A114_FrontSight_Default": {},
    "A114_Grip_Default": {},
    "A114_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "A114_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 80,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "A114_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "A114_RearSight_Default": {},
    "A114_SightMount_Default": {},
    "A114_StockMount_Default": {},
    "A114_Stock_Default": {},
    "A114_Trigger_Default": {},
    "ARGES_Ammo_Default": {},
    "ARGES_Barrel_Default": {},
    "ARGES_Body_Default": {},
    "ARGES_Grip_Default": {},
    "ARGES_SpeedLoader_Default": {},
    "ATK7_BarrelExt_Default": {},
    "ATK7_Barrel_Default": {},
    "ATK7_Body_Default": {},
    "ATK7_Bolt": {},
    "ATK7_ChargingHandle_Default": {},
    "ATK7_ForeGrip_Default": {},
    "ATK7_Grip_Contoured": {
        "displayName": "Contoured Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "ATK7_Grip_Default": {},
    "ATK7_Grip_SmoothFluted": {
        "displayName": "Smooth Fluted Grip",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "ATK7_Grip_Tac": {
        "displayName": "Cut-Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "ATK7_Mag_Compact": {
        "displayName": "Compact Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "ATK7_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "ATK7_Mag_Extended": {
        "displayName": "Extended Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 40,
            "ammoInventory": 160,
            "ammoInventoryMax": 240,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "ATK7_Mag_Quick": {
        "displayName": "Quick-Pull Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "ATK7_RearSight_Default": {},
    "ATK7_SightMount_Default": {},
    "ATK7_Stock_Default": {},
    "ATK7_Stock_HollowFrame": {
        "displayName": "Hollow Frame",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "ATK7_Stock_RubberFramed": {
        "displayName": "Rubber Framed Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "Ammo_12gauge": {},
    "Ammo_277_Fury": {},
    "Ammo_357magnum": {},
    "Ammo_40mm": {},
    "Ammo_410Bore": {},
    "Ammo_44_SW": {},
    "Ammo_44magnum": {},
    "Ammo_500Magnum": {},
    "Ammo_50AE": {},
    "Ammo_5_56_Nato": {},
    "Ammo_9mm": {},
    "Arges_Perk_Christine": {
        "displayName": "Killer Motor"
    },
    "Atlantis_BarrelExtension_Standard": {},
    "Atlantis_Barrel_Long": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "Atlantis_Barrel_Short": {
        "displayName": "Ultralight Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Atlantis_Barrel_Standard": {},
    "Atlantis_Body_Standard": {},
    "Atlantis_Charginghandle_Standard": {},
    "Atlantis_Grip_Friction": {
        "displayName": "Friction Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Atlantis_Grip_Grained": {
        "displayName": "Grained Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "Atlantis_Grip_Ribbed": {
        "displayName": "Ribbed Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 20
            },
            {
                "attribute": "VerticalGunkick",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Atlantis_Grip_Standard": {},
    "Atlantis_Mag_Compact": {
        "displayName": "Compact Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 300,
            "ammoInventoryMax": 450,
            "ammoPickup": {
                "min": 6,
                "max": 12
            }
        }
    },
    "Atlantis_Mag_Quick": {
        "displayName": "Quick-Pull Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 50,
            "ammoInventory": 250,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 6,
                "max": 12
            }
        }
    },
    "Atlantis_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 50,
            "ammoInventory": 250,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 6,
                "max": 12
            }
        }
    },
    "Atlantis_RearSight_Standard": {},
    "Atlantis_SightMount_Standard": {
        "displayName": "Sling",
        "attributeModifierMap": [
            {
                "attribute": "EquipPlayRate",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "Atlantis_Stock_Extended": {
        "displayName": "Extended Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 20
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "EquipPlayRate",
                "value": -10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ]
    },
    "Atlantis_Stock_Padded": {
        "displayName": "Padded Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "Atlantis_Stock_Sling": {
        "displayName": "Sling",
        "attributeModifierMap": [
            {
                "attribute": "EquipPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "Atlantis_Stock_Standard": {},
    "BarrelExt_12GCoronetMuzzle": {
        "displayName": "Coronet Muzzle",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 25
            },
            {
                "attribute": "VerticalRecoil",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "BarrelExt_12GGrimCompensator": {
        "displayName": "12G Grim Compensator",
        "attributeModifierMap": [
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "BarrelExt_12GObelisk": {
        "displayName": "12G Obelisk Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "BarrelExt_12GTorqued": {
        "displayName": "Torqued Choke",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "BarrelExt_12GVentComp": {
        "displayName": "12G Vent Compensator",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 20
            },
            {
                "attribute": "VerticalGunkick",
                "value": 5
            },
            {
                "attribute": "OverallSpread",
                "value": -15
            }
        ]
    },
    "BarrelExt_BeveledSilencer": {
        "displayName": "Beveled Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "BarrelExt_Breacher": {
        "displayName": "Breacher Muzzle",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 15
            },
            {
                "attribute": "HorizontalGunkick",
                "value": 10
            },
            {
                "attribute": "EquipPlayRate",
                "value": -10
            },
            {
                "attribute": "ViewKickRecoveryDelay",
                "value": -5
            }
        ]
    },
    "BarrelExt_BruteCompensator": {
        "displayName": "Brute Compensator",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 30
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            },
            {
                "attribute": "SpreadIncrement",
                "value": -5
            }
        ]
    },
    "BarrelExt_CompactComp": {
        "displayName": "Compact Compensator",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -15
            }
        ]
    },
    "BarrelExt_CratedMuzzle": {
        "displayName": "Crated Muzzle",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 25
            },
            {
                "attribute": "VerticalRecoil",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "BarrelExt_CylindricSilencer": {
        "displayName": "Cylindric Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "BarrelExt_Express": {
        "displayName": "Express Muzzle Brake",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalGunkick",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "BarrelExt_HybridMB": {
        "displayName": "Hybrid Muzzle Break",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": 20
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -10
            }
        ]
    },
    "BarrelExt_IDM2": {
        "displayName": "Vent Catch IDM2",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -15
            }
        ]
    },
    "BarrelExt_IndentComp": {
        "displayName": "Indent Compensator",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 25
            },
            {
                "attribute": "VerticalRecoil",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "BarrelExt_JawChoke": {
        "displayName": "12G Jaw Choke",
        "attributeModifierMap": [
            {
                "attribute": "VerticalSpreadRadius",
                "value": 25
            },
            {
                "attribute": "HorizontalSpreadRadius",
                "value": -15
            }
        ]
    },
    "BarrelExt_ObeliskSilencer": {
        "displayName": "Obelisk Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "BarrelExt_PartedComp": {
        "displayName": "Parted Compensator",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "BarrelExt_PipedSilencer": {
        "displayName": "Piped Silencer",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "BarrelExt_Ridgecyl": {
        "displayName": "Ridgecyl Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "BarrelExt_Ridged": {
        "displayName": "Edge Ridged Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "BarrelExt_SedimentChoke": {
        "displayName": "12G Sediment Choke",
        "attributeModifierMap": [
            {
                "attribute": "OverallPelletDeviation",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "BarrelExt_SilentKiller": {
        "displayName": "The Silent Killer",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "BarrelExt_SkeletonizedComp": {
        "displayName": "Skeletonized Compensator",
        "attributeModifierMap": [
            {
                "attribute": "HorizontalRecoil",
                "value": 25
            },
            {
                "attribute": "VerticalRecoil",
                "value": -10
            }
        ]
    },
    "BarrelExt_SnubSilencer": {
        "displayName": "Snub Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "BarrelExt_Torque": {
        "displayName": "Torque Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ]
    },
    "BarrelExt_WaywardSilencer": {
        "displayName": "Wayward Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 25
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -15
            },
            {
                "attribute": "DamageDistance",
                "value": -15
            }
        ]
    },
    "BarrelExt_WaywardWrapSilencer": {
        "displayName": "Wayward Wrap Silencer",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -15
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "BarrelExt_WhisperWrap": {
        "displayName": "Whisper Wrap Silencer",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": -5
            },
            {
                "attribute": "OverallSpread",
                "value": 10
            }
        ]
    },
    "Bison_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            }
        ]
    },
    "Bison_Barrel_Default": {},
    "Bison_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "Bison_Body_Default": {},
    "Bison_Bolt_Default": {},
    "Bison_FirePin_Default": {},
    "Bison_FrontSight_Default": {},
    "Bison_Grip_Biofit": {
        "displayName": "Biofit Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Bison_Grip_Default": {},
    "Bison_Grip_Hardwood": {
        "displayName": "Hardwood Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "Bison_Grip_Tac": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Bison_MagRelease_Default": {},
    "Bison_Mag_Default": {},
    "Bison_RearSight_Default": {},
    "Bison_SightMount_Default": {},
    "Bison_Speedloader_Default": {},
    "Bullkick500_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Bullkick500_Barrel_Default": {},
    "Bullkick500_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "Bullkick500_Barrel_Tactical": {
        "displayName": "Tactical Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "Bullkick500_Body_Default": {},
    "Bullkick500_Bolt_Default": {},
    "Bullkick500_FrontSight_Default": {},
    "Bullkick500_Grip_Biofit": {
        "displayName": "Biofit Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Bullkick500_Grip_Default": {},
    "Bullkick500_Grip_Hardwood": {
        "displayName": "Hardwood Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "Bullkick500_Grip_Tac": {
        "displayName": "Tactical Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Bullkick500_Mag_Default": {},
    "Bullkick500_Mag_Unfluted": {
        "displayName": "Unfluted Cylinder",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallReloadPlayRate",
                "value": -5
            }
        ]
    },
    "Bullkick500_RearSight_Default": {},
    "Bullkick500_SightMount_Default": {},
    "Bullkick500_Speedloader_Default": {},
    "CAR4_Ammo_Default": {},
    "CAR4_BarrelExt_Default": {},
    "CAR4_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "CAR4_Barrel_Default": {},
    "CAR4_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "CAR4_Body_Default": {},
    "CAR4_Bolt_Default": {},
    "CAR4_ChargingHandle_Default": {},
    "CAR4_Foregrip_Default": {},
    "CAR4_FrontSight_Default": {},
    "CAR4_Grip_Default": {},
    "CAR4_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 320,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "CAR4_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "CAR4_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 45,
            "ammoInventory": 180,
            "ammoInventoryMax": 270,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "CAR4_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "CAR4_RearSight_Default": {},
    "CAR4_StockMount_Default": {},
    "CAR4_stock_Default": {},
    "CHS3_Ammo_Default": {},
    "CHS3_BarrelExt_Default": {},
    "CHS3_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "CHS3_Barrel_Default": {},
    "CHS3_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "CHS3_Body_Default": {},
    "CHS3_Bolt_Default": {},
    "CHS3_ChargingHandle_Default": {},
    "CHS3_Foregrip_Default": {},
    "CHS3_FrontSight_Default": {},
    "CHS3_Grip_Default": {},
    "CHS3_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 400,
            "ammoInventoryMax": 500,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "CHS3_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "CHS3_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 42,
            "ammoInventory": 168,
            "ammoInventoryMax": 252,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "CHS3_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "CHS3_RearSight_Default": {},
    "CHS3_Stock_Fortified": {
        "displayName": "Fortified Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "CHS3_Stock_Refined": {
        "displayName": "Refined Stock",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "CHS3_stock_Default": {},
    "Castigo44_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Castigo44_Barrel_Default": {},
    "Castigo44_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "Castigo44_Barrel_Tac": {
        "displayName": "Tac Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "Castigo44_Body_Default": {},
    "Castigo44_Bolt_Default": {},
    "Castigo44_FrontSight_Default": {},
    "Castigo44_Grip_Biofit": {
        "displayName": "Biofit Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Castigo44_Grip_Default": {},
    "Castigo44_Grip_Hardwood": {
        "displayName": "Hardwood Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "Castigo44_Grip_Tac": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Castigo44_Mag_Default": {},
    "Castigo44_RearSight_Default": {},
    "Castigo44_SightMount_Default": {},
    "Castigo44_Speedloader_Default": {},
    "Commando_Ammo_Default": {},
    "Commando_Barrel_Default": {},
    "Commando_Body_LowerReceiver_Default": {},
    "Commando_Body_UpperReceiver_Default": {},
    "Commando_ChargingHandle_Default": {},
    "Commando_FrontSight_Default": {},
    "Commando_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 320,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Commando_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Commando_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 35,
            "ammoInventory": 140,
            "ammoInventoryMax": 210,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Commando_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Commando_RearSight_Default": {},
    "Commando_SightMount_Default": {},
    "Commando_StockMount_Default": {},
    "Commando_Stock_Default": {},
    "Compact7_Ammo_Default": {},
    "Compact7_BarrelExt_Default": {},
    "Compact7_Barrel_Default": {},
    "Compact7_Body_Default": {},
    "Compact7_ChargingHandle_Default": {},
    "Compact7_Foregrip_Default": {},
    "Compact7_FrontSight_Default": {},
    "Compact7_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 320,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Compact7_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Compact7_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 40,
            "ammoInventory": 160,
            "ammoInventoryMax": 240,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Compact7_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "Compact7_RearSight_Default": {},
    "Compact7_StockMount_Default": {},
    "Compact7_Stock_Default": {},
    "Dual_Atlantis_Mag_Compact": {
        "displayName": "Compact Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 50,
            "ammoInventory": 350,
            "ammoInventoryMax": 450,
            "ammoPickup": {
                "min": 8,
                "max": 15
            }
        }
    },
    "Dual_Atlantis_Mag_Quick": {
        "displayName": "Quick-Pull Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 100,
            "ammoInventory": 300,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 8,
                "max": 15
            }
        }
    },
    "Dual_Atlantis_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 100,
            "ammoInventory": 300,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 8,
                "max": 15
            }
        }
    },
    "FIK22_Ammo_Default": {},
    "FIK22_BarrelExt_MuzzleBreak": {},
    "FIK22_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "FIK22_Barrel_Default": {},
    "FIK22_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "FIK22_Body_Default": {},
    "FIK22_ChargingHandle_Default": {},
    "FIK22_ForeGrip_Default": {},
    "FIK22_FrontSight_Default": {},
    "FIK22_Grip_Default": {},
    "FIK22_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "FIK22_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "FIK22_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 35,
            "ammoInventory": 140,
            "ammoInventoryMax": 210,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "FIK22_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "FIK22_RearSight_Default": {},
    "FIK22_StockMount_Default": {},
    "FIK22_Stock_Default": {},
    "FSA12_Ammo_Default": {},
    "FSA12_BarrelExt_Default": {},
    "FSA12_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 15
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "FSA12_Barrel_Default": {},
    "FSA12_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "FSA12_Body_Default": {},
    "FSA12_ChargingHandle_Default": {},
    "FSA12_Foregrip_Default": {},
    "FSA12_FrontSight_Default": {},
    "FSA12_Grip_Default": {},
    "FSA12_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 5,
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "FSA12_Mag_Default": {
        "magazineData": {
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "FSA12_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 60,
            "ammoInventoryMax": 90,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "FSA12_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "FSA12_RearSight_Default": {},
    "FSA12_StockMount_Default": {},
    "FSA12_Stock_Default": {},
    "GarstiniViper_Barrel_GarstiniViper_Barrel_Extended": {
        "displayName": "Lead Reach",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 20
            },
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "GarstiniViper_Barrel_GarstiniViper_Barrel_Fluted": {
        "displayName": "Whittled Fit",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "GarstiniViper_Barrel_GarstiniViper_Barrel_Ported": {
        "displayName": "Force Vent Cut",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "GarstiniViper_Barrel_GarstiniViper_Barrel_Standard": {},
    "GarstiniViper_Barrel_GarstiniViper_Barrel_Supressed": {
        "displayName": "S-Ballers",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "DamageDistance",
                "value": -5
            }
        ]
    },
    "GarstiniViper_Body_GarstiniViper_Body_Standard": {},
    "GarstiniViper_Bolt_GarstiniViper_Bolt_Hammer_Standard": {},
    "GarstiniViper_ChargingHandle_GarstiniViper_ChargingHandle_Standard": {},
    "GarstiniViper_FrontSight_Standard": {},
    "GarstiniViper_Grip_GarstiniViper_Grip_Ergonomic": {
        "displayName": "Coarse Ergo",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "GarstiniViper_Grip_GarstiniViper_Grip_Standard": {},
    "GarstiniViper_Grip_GarstiniViper_Grip_Wood": {
        "displayName": "Redwood Classic",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "GarstiniViper_Mag_GarstiniViper_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 7,
            "ammoInventory": 56,
            "ammoInventoryMax": 70,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "GarstiniViper_Mag_GarstiniViper_Mag_extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoInventory": 40,
            "ammoInventoryMax": 60,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "GarstiniViper_RearSight_Standard": {},
    "GarstiniViper_SightMount": {},
    "Grimshot_Barrel_Default": {
        "magazineData": {
            "ammoInventory": 72,
            "ammoInventoryMax": 96,
            "ammoPickup": {
                "min": 2,
                "max": 3
            }
        }
    },
    "Grimshot_Barrel_Medium": {
        "displayName": "Medium Barrel",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 10
            },
            {
                "attribute": "OverallReloadPlayRate",
                "value": 5
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ],
        "magazineData": {
            "ammoLoaded": 8,
            "ammoInventory": 72,
            "ammoInventoryMax": 96,
            "ammoPickup": {
                "min": 2,
                "max": 3
            }
        }
    },
    "Grimshot_Barrel_Octagon": {
        "displayName": "Octagon Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 5
            },
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoInventory": 72,
            "ammoInventoryMax": 96,
            "ammoPickup": {
                "min": 2,
                "max": 3
            }
        }
    },
    "Grimshot_Barrel_Small": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallSpread",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ],
        "magazineData": {
            "ammoLoaded": 6,
            "ammoInventory": 108,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 3
            }
        }
    },
    "Grimshot_Body_Default": {},
    "Grimshot_ChargingHandle_Default": {},
    "Grimshot_ChargingHandle_Stable": {
        "displayName": "Stable Charging Handle",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 15
            },
            {
                "attribute": "SpreadIncrement",
                "value": 15
            },
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": -25
            }
        ]
    },
    "Grimshot_ChargingHandle_Swift": {
        "displayName": "Swift Charging Handle",
        "attributeModifierMap": [
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": 25
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Grimshot_Grip_Birdhead": {
        "displayName": "Birdhead Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Grimshot_Grip_Default": {},
    "Grimshot_Grip_Ranger": {
        "displayName": "Ranger Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "Grimshot_SightMount_Rail": {},
    "Grip_Biofit": {
        "displayName": "Biofit Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Grip_Perforated": {
        "displayName": "Perforated Grip",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "Grip_Revenant": {
        "displayName": "Revenant Grip",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 20
            },
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            }
        ]
    },
    "Grip_Tac": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "HET5_Ammo_Default": {},
    "HET5_BarrelExt_Default": {},
    "HET5_Barrel_Default": {},
    "HET5_Bipod_Default": {},
    "HET5_Body_LowerReceiver_Default": {},
    "HET5_Body_UpperReceiver": {},
    "HET5_Bolt_Default": {},
    "HET5_ChargingHandle_Default": {},
    "HET5_Foregrip_Default": {},
    "HET5_Grip_Default": {},
    "HET5_Mag_Default": {},
    "HET5_Sight_Default": {
        "targetingData": {
            "targetingMagnification": 2.3,
            "targetingOnTopMagnification": 2.3
        }
    },
    "HET5_Stock_Default": {},
    "Julius_BarrelExtension_Standard": {},
    "Julius_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 30
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "Julius_Barrel_Standard": {},
    "Julius_Barrel_Ultralight": {
        "displayName": "Ultralight Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 30
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            }
        ]
    },
    "Julius_Body_Standard": {},
    "Julius_Bolt_Standard": {},
    "Julius_ChargingHandle_Standard": {},
    "Julius_Charm_Sling": {},
    "Julius_ForeGrip_Standard": {},
    "Julius_FrontSight_Standard": {},
    "Julius_Grip_Grained": {
        "displayName": "Grained Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            }
        ]
    },
    "Julius_Grip_Saw": {
        "displayName": "Lined Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 30
            },
            {
                "attribute": "VerticalGunkick",
                "value": 15
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -15
            }
        ]
    },
    "Julius_Grip_Standard": {},
    "Julius_Grip_Wrapped": {
        "displayName": "Bound Grip",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "GunKickBackDistance",
                "value": -15
            }
        ]
    },
    "Julius_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 400,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 10,
                "max": 12
            }
        }
    },
    "Julius_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 40,
            "ammoInventory": 240,
            "ammoInventoryMax": 360,
            "ammoPickup": {
                "min": 5,
                "max": 9
            }
        }
    },
    "Julius_Mag_Quick": {
        "displayName": "Speed Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 360,
            "ammoPickup": {
                "min": 5,
                "max": 9
            }
        }
    },
    "Julius_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 360,
            "ammoPickup": {
                "min": 5,
                "max": 9
            }
        }
    },
    "Julius_RearSight_Standard": {},
    "Julius_SightMount_Standard": {},
    "Julius_StockAdapter_Standard": {},
    "Julius_StockMount_Standard": {},
    "Julius_Stock_Albert": {
        "displayName": "Campaigner Stock",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 30
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 30
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "HipfireSpread",
                "value": -30
            }
        ]
    },
    "Julius_Stock_Reinforced": {
        "displayName": "Primus Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 30
            },
            {
                "attribute": "OverallGunkick",
                "value": 30
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -30
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -30
            }
        ]
    },
    "Julius_Stock_Standard": {},
    "Julius_VerticalGrip_Standard": {
        "displayName": "AG-9 Cylinder Grip",
        "attributeModifierMap": [
            {
                "attribute": "HipfireSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            }
        ]
    },
    "Justicar_Barrel_Default": {},
    "Justicar_Barrel_Extended": {
        "displayName": "Potshot Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "Justicar_Barrel_Long": {
        "displayName": "Big Game Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Justicar_Barrel_Short": {
        "displayName": "12G Snub Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 15
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "Justicar_Body_Default": {},
    "Justicar_Bolt_Default": {},
    "Justicar_FrontSight_Default": {},
    "Justicar_Grip_Default": {},
    "Justicar_Grip_Tactical": {
        "displayName": "Gorge Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Justicar_Grip_Wood": {
        "displayName": "Greenwood Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "TargetingSpread",
                "value": 10
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "Justicar_Grip_WoodAgain": {
        "displayName": "Bluewood Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Justicar_Mag_Default": {},
    "Justicar_RearSight_Default": {},
    "Justicar_Speedloader_Default": {},
    "KU59_Ammo_Default": {},
    "KU59_BarrelExt_Default": {},
    "KU59_Barrel_Default": {},
    "KU59_Barrel_Rail": {
        "displayName": "Rail Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "KU59_Barrel_TradGrip": {
        "displayName": "Trad Grip Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "KU59_Body_Default": {},
    "KU59_ChargingHandle_Default": {},
    "KU59_Grip_Biofit": {
        "displayName": "Biofit Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "KU59_Grip_Default": {},
    "KU59_Grip_Perforated": {
        "displayName": "Perforated Grip",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "KU59_Grip_Tac": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "KU59_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 320,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 5,
                "max": 6
            }
        }
    },
    "KU59_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 5,
                "max": 6
            }
        }
    },
    "KU59_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 45,
            "ammoInventory": 180,
            "ammoInventoryMax": 270,
            "ammoPickup": {
                "min": 5,
                "max": 6
            }
        }
    },
    "KU59_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 5,
                "max": 6
            }
        }
    },
    "KU59_RearSight_Default": {},
    "KU59_SightMount_Default": {},
    "KU59_StockMount_Default": {},
    "KU59_Stock_Default": {},
    "M7P_Ammo_Default": {},
    "M7P_BarrelExt_Default": {},
    "M7P_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 15
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "M7P_Barrel_Default": {},
    "M7P_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "M7P_Body_Default": {},
    "M7P_Bolt_Default": {},
    "M7P_ChargingHandle_Default": {},
    "M7P_Foregrip_Default": {},
    "M7P_FrontSight_Default": {},
    "M7P_Grip_Default": {},
    "M7P_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 9,
            "ammoInventory": 144,
            "ammoInventoryMax": 180,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "M7P_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "M7P_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 21,
            "ammoInventory": 84,
            "ammoInventoryMax": 126,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "M7P_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "M7P_RearSight_Default": {},
    "M7P_Stock_Bolstered": {
        "displayName": "Bolstered Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "M7P_Stock_Default": {},
    "MX63_Ammo_Default": {},
    "MX63_BarrelExt_Default": {},
    "MX63_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "MX63_Barrel_Default": {},
    "MX63_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "MX63_Body_Default": {},
    "MX63_Bolt_Default": {},
    "MX63_ChargingHandle_Default": {},
    "MX63_Foregrip_Default": {},
    "MX63_FrontSight_Default": {},
    "MX63_Grip_Default": {},
    "MX63_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 100,
            "ammoInventory": 400,
            "ammoInventoryMax": 500,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "MX63_RearSight_Default": {},
    "MX63_StockMount_Default": {},
    "MX63_stock_Default": {},
    "Mamba_Barrel_Default": {},
    "Mamba_Body_Default": {},
    "Mamba_Bolt_Default": {},
    "Mamba_ChargingHandle_Default": {},
    "Mamba_Foregrip_Default": {},
    "Mamba_Grip_Default": {},
    "Mamba_MagRelease_Default": {},
    "Mamba_Mag_Default": {},
    "Mamba_SightMount_Rail": {},
    "Mamba_StockMount_Default": {},
    "Mamba_Stock_Default": {},
    "Mamba_Trigger_Default": {},
    "Mosconi12C_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "Mosconi12C_Barrel_Default": {},
    "Mosconi12C_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Mosconi12C_Body_Default": {},
    "Mosconi12C_Foregrip_Default": {},
    "Mosconi12C_FrontSight_Default": {},
    "Mosconi12C_MagRelease_Default": {},
    "Mosconi12C_RearSight_Default": {},
    "Mosconi12C_SightMount_Rail": {},
    "Mosconi12C_Stock_CQC": {
        "displayName": "CQC",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": 20
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Mosconi12C_Stock_Default": {},
    "Mosconi12C_Stock_Fortified": {
        "displayName": "Fortified",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -5
            }
        ]
    },
    "Mosconi12C_Stock_Padded": {
        "displayName": "Padded",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": -10
            }
        ]
    },
    "NWB9_Ammo_Default": {},
    "NWB9_BarrelExt_Default": {},
    "NWB9_Barrel_Default": {},
    "NWB9_Body_Default": {},
    "NWB9_Bolt_Default": {},
    "NWB9_ChargingHandle_Default": {},
    "NWB9_Foregrip_Default": {},
    "NWB9_FrontSight_Default": {},
    "NWB9_Grip_Default": {},
    "NWB9_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 320,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 8,
                "max": 10
            }
        }
    },
    "NWB9_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 10
            }
        }
    },
    "NWB9_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 45,
            "ammoInventory": 180,
            "ammoInventoryMax": 270,
            "ammoPickup": {
                "min": 8,
                "max": 10
            }
        }
    },
    "NWB9_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 10
            }
        }
    },
    "NWB9_RearSight_Default": {},
    "NWB9_StockMount_Default": {},
    "NWB9_stock_Default": {},
    "Osiris_Ammo_Standard": {},
    "Osiris_BarrelExtension_Standard": {
        "displayName": "Ranged Barrel"
    },
    "Osiris_Barrel_Long": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            },
            {
                "attribute": "InitialRecoil",
                "value": -5
            }
        ]
    },
    "Osiris_Barrel_Short": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Osiris_Barrel_Standard": {},
    "Osiris_Body_Standard": {},
    "Osiris_Bolt_Standard": {},
    "Osiris_FirePin_Standard": {},
    "Osiris_ForeGrip_Slitted": {
        "displayName": "Slitted Rail Guard",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": -20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": 25
            }
        ]
    },
    "Osiris_ForeGrip_Standard": {},
    "Osiris_ForeGrip_Vented": {
        "displayName": "Vented Rail Guard",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 25
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "HipfireSpread",
                "value": -25
            }
        ]
    },
    "Osiris_Grip_Standard": {},
    "Osiris_Mag_Extended": {
        "displayName": "Extended Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -10
            }
        ],
        "magazineData": {
            "ammoLoaded": 8,
            "ammoInventory": 40,
            "ammoInventoryMax": 56,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "Osiris_Mag_Short": {
        "displayName": "Compact Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 5,
            "ammoInventory": 50,
            "ammoInventoryMax": 65,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "Osiris_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 6,
            "ammoInventory": 48,
            "ammoInventoryMax": 60,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "Osiris_StockMount_Standard": {},
    "Osiris_Stock_Slim": {
        "displayName": "Slim Stock",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 25
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            }
        ]
    },
    "Osiris_Stock_Standard": {},
    "Outlaw_Barrel_Default": {},
    "Outlaw_Barrel_Long": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "Outlaw_Barrel_Small": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Outlaw_Body_Default": {},
    "Outlaw_Bolt_Default": {},
    "Outlaw_Grip_Default": {},
    "Outlaw_Grip_Ivory": {
        "displayName": "Biofit Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Outlaw_Grip_Tactical": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Outlaw_Grip_Timber": {
        "displayName": "Hardwood Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "Outlaw_Mag_Brute": {
        "displayName": "Brute Cylinder",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "SpreadIncrement",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Outlaw_Mag_Default": {},
    "Outlaw_Mag_Engraved": {
        "displayName": "Engraved Cylinder",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "SpreadIncrement",
                "value": -10
            }
        ]
    },
    "Outlaw_Mag_Unfluted": {
        "displayName": "Smooth Cylinder",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallReloadPlayRate",
                "value": -5
            }
        ]
    },
    "Outlaw_SightMount_Rail": {},
    "Outlaw_Speedloader_Default": {},
    "PC9_Ammo_Default": {},
    "PC9_BarrelExt_Default": {},
    "PC9_Barrel_Default": {},
    "PC9_Body_Default": {},
    "PC9_Bolt_Default": {},
    "PC9_ChargingHandle_Default": {},
    "PC9_Foregrip_Default": {},
    "PC9_FrontSight_Default": {},
    "PC9_Grip_Default": {},
    "PC9_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 320,
            "ammoInventoryMax": 400,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "PC9_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "PC9_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 35,
            "ammoInventory": 140,
            "ammoInventoryMax": 210,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "PC9_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 8,
                "max": 11
            }
        }
    },
    "PC9_RearSight_Default": {},
    "PC9_StockMount_Default": {},
    "PC9_Stock_Default": {},
    "PD5_Ammo_Default": {},
    "PD5_BarrelExt_Default": {},
    "PD5_Barrel_Default": {},
    "PD5_Body_Default": {},
    "PD5_Bolt_Default": {},
    "PD5_ChargingHandle_Default": {},
    "PD5_Grip_Default": {},
    "PD5_Grip_Premier": {
        "displayName": "Premier Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "PD5_Grip_Tac": {
        "displayName": "Tactical Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "PD5_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 120,
            "ammoInventoryMax": 150,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "PD5_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 120,
            "ammoInventoryMax": 180,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "PD5_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 120,
            "ammoInventoryMax": 150,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "PD5_RearSight_Default": {},
    "PD5_SightMount_Default": {},
    "PD5_StockMount_Default": {},
    "PD5_Stock_Combat": {
        "displayName": "Combat Stock",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "PD5_VertGrip_Default": {},
    "PFLK_Ammo_Default": {},
    "PFLK_BarrelExtension_Standard": {},
    "PFLK_Barrel_Standard": {},
    "PFLK_Bolt_Standard": {},
    "PFLK_ForeGrip_Sport_Alt": {
        "displayName": "Custom Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": 5
            }
        ]
    },
    "PFLK_ForeGrip_Sport_Naked": {
        "displayName": "Optimal Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            }
        ]
    },
    "PFLK_ForeGrip_Standard": {},
    "PFLK_FrontSight_Standard": {},
    "PFLK_Grip_Standard": {},
    "PFLK_Mag_Standard": {},
    "PFLK_RearSight_Standard": {},
    "PFLK_Receiver_Standard": {},
    "PFLK_StockAdapter_Standard": {},
    "PFLK_Stock_Robust": {
        "displayName": "Adaptable Stock",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 20
            },
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -15
            }
        ]
    },
    "PFLK_Stock_Standard": {},
    "Perk_Assassin": {
        "displayName": "Assassin",
        "perkType": "equipped",
        "description": "Shots from this weapon are treated as silent"
    },
    "Perk_Baba": {
        "displayName": "Failure to Stop",
        "perkType": "equipped",
        "description": "Each body shot increases your critical hit modifier by {AdditionalHeadshotMultiplier} until the next critical hit. Reloading or swapping weapons resets this bonus."
    },
    "Perk_Bite": {
        "displayName": "Hot Lead",
        "perkType": "equipped",
        "description": "Whenever you do a critical hit, reduce the weapon's armor penetration by {DecreasedArmorPenetration} of its base (down to {MinArmorPenetration}) but increase damage with {IncreasedDamage} (max {MaxIncreasedDamage}) for {BuffDuration} seconds. Critical hits refresh the timer."
    },
    "Perk_Bleed": {
        "displayName": "Bleed",
        "perkType": "equipped",
        "description": "When you do damage to an enemy with this gun you have {BleedChance} chance to affect them with bleed, causing them to take {BleedDamage} damage every {BleedInterval} seconds for {BleedDuration} seconds."
    },
    "Perk_Bounty": {
        "displayName": "Bounty Hunter",
        "perkType": "equipped",
        "description": "Whenever you kill these marked special enemies with a Handgun, receive a bounty.\n\n<Hostile>Zappers</> restore {AddedTool} tool. <Hostile>Naders</> restore {AddedThrowable} throwable. <Hostile>Techies</> restore <Skill>1</> broken armor plate."
    },
    "Perk_Bulky": {
        "displayName": "Bulky",
        "perkType": "persistent",
        "description": "You carry and start the game with {DecreasedInventoryAmmo} less ammo for your primary and your secondary weapon, but have {DecreasedIncomingArmorDamage} increased armor damage resistance."
    },
    "Perk_ChainReact": {
        "displayName": "Domino Effect",
        "perkType": "equipped",
        "description": "When you kill a specialist with this weapon, it triggers their equipment destruction effect. You are immune to that effect."
    },
    "Perk_Chulak": {
        "displayName": "Weapons Free",
        "perkType": "equipped",
        "description": "Starts at {DecreasedDamage} base damage. For each bullet fired, damage increases by {AdditionalDamage}. This buff disappears after {BuffDuration} seconds if no bullet is fired. When reloading, the damage bonus is converted to a reload speed bonus, then resets."
    },
    "Perk_Critter": {
        "displayName": "Luck of the Draw",
        "perkType": "equipped",
        "description": "Each shot has a {HitChance} chance to do {IncreasedDamage} extra damage."
    },
    "Perk_EdgeCrit": {
        "displayName": "Bleeding Edge",
        "perkType": "persistent",
        "description": "When you kill an enemy with a critical hit, you gain EDGE: deal 10% extra damage for 20s.",
        "persistentDamageEffect": {
            "flatBonus": 0.1
        }
    },
    "Perk_Final": {
        "displayName": "Final Tap",
        "perkType": "equipped",
        "description": "The last shot in the mag deals {IncreasedDamage} additional damage."
    },
    "Perk_Fool": {
        "displayName": "Trigger Happy",
        "perkType": "equipped",
        "description": "For every shot you fire, your damage increases by {IncreasedDamage} until you stop firing."
    },
    "Perk_Glass": {
        "displayName": "Glass Cannon",
        "perkType": "persistent",
        "description": "You deal {IncreasedDamage} additional base damage but take {IncreasedIncomingArmorDamage} increased incoming damage to your armor.",
        "persistentDamageEffect": {
            "flatBonus": 0.15
        }
    },
    "Perk_GritPlate": {
        "displayName": "Battle Grit",
        "perkType": "persistent",
        "description": "When you lose an armor plate, you gain GRIT: take 10% less damage for 20s."
    },
    "Perk_Lawman": {
        "displayName": "Lethal Cadence",
        "perkType": "equipped",
        "description": "After a critical hit, your weapon cycle speed is increased by {IncreasedReloadSpeed}."
    },
    "Perk_LeadFed": {
        "displayName": "Ammo Feed",
        "perkType": "persistent",
        "description": "Whenever you pick up ammo, you gain {IncreasedDamage} increased damage up to maximum {MaxIncreasedDamage}. This effect lasts {DecayDuration} seconds. The timer refreshes on ammo pickup.",
        "persistentDamageEffect": {
            "perAmmoPickup": 0.1,
            "maxBonus": 0.25
        }
    },
    "Perk_LuckyShot": {
        "displayName": "Spray & Pray",
        "perkType": "equipped",
        "description": "Every {WeaponFiredCount}th shot deals critical hit damage."
    },
    "Perk_Nomad": {
        "displayName": "Tap Fire",
        "perkType": "equipped",
        "description": "The first <Skill>3</> shots each time you pull the trigger have their headshot multiplier increased by {AdditionalHeadshotMultiplier}."
    },
    "Perk_Numbskull": {
        "displayName": "Bounce Back",
        "perkType": "equipped",
        "description": "Every critical hit has a {HitChance} chance to deal damage to an enemy within a {WithinRange}m radius."
    },
    "Perk_PelletPopper_Vendor_Permission": {},
    "Perk_Pelletpopper": {
        "displayName": "Double-Cross",
        "perkType": "equipped",
        "description": "The more pellets that hit your target, the higher the damage increase of your next shot, for a maximum {MaxIncreasedDamage} increase. This effect resets after {BuffDuration} seconds."
    },
    "Perk_PinPuller": {
        "displayName": "Pin Puller",
        "perkType": "equipped",
        "description": "When you use a SWAT as a human shield and shove them away, the SWAT’s smoke grenade triggers when they land. Only one grenade per SWAT can be triggered. This ability goes on a cooldown for {Cooldown} seconds."
    },
    "Perk_Quickshot": {
        "displayName": "Quickshot",
        "perkType": "equipped",
        "description": "When you kill an enemy with a critical hit, you don’t have to cycle the weapon to fire the next shot in the magazine. Reload cancels the free cycle."
    },
    "Perk_Rapido": {
        "displayName": "Viper Strike",
        "perkType": "equipped",
        "description": "After reloading, your ADS, reload, and weapon swap speed is increased by {IncreasedEquipSpeed} for {BuffDuration} seconds."
    },
    "Perk_Resilient": {
        "displayName": "Resilient",
        "perkType": "persistent",
        "description": "You take {DecreasedIncomingArmorDamage} less incoming damage to your armor, but deal {DamageReduction} less base damage from all sources.",
        "persistentDamageEffect": {
            "flatBonus": -0.1
        }
    },
    "Perk_Runner": {
        "displayName": "Run & Gun",
        "perkType": "persistent",
        "description": "You can shoot and reload your weapons while sprinting or sliding."
    },
    "Perk_RushSlide": {
        "displayName": "Accelerator",
        "perkType": "persistent",
        "description": "When you slide, you gain RUSH: move 10% faster for 20s."
    },
    "Perk_Sabot": {
        "displayName": "Hard Cast",
        "perkType": "equipped",
        "description": "{ArmorPassthrough} of damage dealt to armor is dealt directly to the enemy's HP."
    },
    "Perk_Sharpshooter": {
        "displayName": "Sharpshooter",
        "perkType": "equipped",
        "description": "Each critical hit increases the damage of the next shot with {IncreasedDamage}. This effect stacks up to a maximum of {MaxIncreasedDamage}. If you miss a shot or hit a body part, the effect ends."
    },
    "Perk_Slap": {
        "displayName": "Haymaker",
        "perkType": "persistent",
        "description": "Meleeing a SWAT or Heavy SWAT allows you to take them as a human shield."
    },
    "Perk_Smith": {
        "displayName": "Midas Touch",
        "perkType": "equipped",
        "description": "For each critical hit, gain {DecreasedArmorPenetration} armor penetration until you reload the weapon (Max: {MaxArmorPenetration}). Each Critical Hit that penetrates armor breaks one armor layer."
    },
    "Perk_Superstar": {
        "displayName": "Target Practice",
        "perkType": "equipped",
        "description": "When you kill an enemy with a critical hit, this weapon deals {IncreasedDamage} extra damage for {DecayDuration} seconds."
    },
    "Perk_Threat": {
        "displayName": "Browbeater",
        "perkType": "persistent",
        "description": "Shooting an unsilenced weapon will shout all civilians down within {WithinRange} meter radius. Civilians are shouted down {IncreasedDuration} longer."
    },
    "Perk_Trichskot_Vendor_Permission": {},
    "Perk_Trickshot": {
        "displayName": "Trickshot",
        "perkType": "equipped",
        "description": "This weapon's swap speed is increased by {IncreasedEquipSpeed}. When you swap to this weapon, it deals {IncreasedDamage} extra damage for {BuffDuration} seconds."
    },
    "Perk_Trip": {
        "displayName": "Knockback",
        "perkType": "equipped",
        "description": "Every shot has {IncreasedHurtStun} higher chance to trigger a Stunning/medium hurt reaction. Every shot has a minimum chance of {MinHurtStun} to trigger a stunning hurt reaction."
    },
    "Perk_Vampire": {
        "displayName": "Vampire",
        "perkType": "equipped",
        "description": "Whenever you deal damage with this weapon you recover {HealPercentage} health. Other damage dealt while holding this weapon will recover {OtherHealPercentage} health, this also gives you Adrenaline."
    },
    "Perk_Veteran": {
        "displayName": "Veteran",
        "perkType": "equipped",
        "description": "When you kill an enemy, you have {PickupChance} chance to immediately add the dropped ammo into the magazine. Excess ammo goes into the ammo inventory."
    },
    "Perk_WestWood": {
        "displayName": "Fog of War",
        "perkType": "equipped",
        "description": "When killing an enemy, other enemies within {WithinRange} meters of that enemy lose {DecreasedAccuracy} accuracy for {DecayDuration}s. This effect stacks to a maximum of {MaxDecreasedAccuracy}."
    },
    "Perk_Wolves": {
        "displayName": "Alpha Wolf",
        "perkType": "equipped",
        "description": "When you kill an enemy, there's a {ConversionChance} chance to convert a non-Special enemy within {WithinRange} meters to fight on your side. Killing a Special enemy will guarantee this effect. You can have up to {MaxConvertedEnemies} converts."
    },
    "Pilum_BarrelExtension_Standard": {},
    "Pilum_Barrel_Long": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "Pilum_Barrel_Short": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "Pilum_Barrel_Standard": {},
    "Pilum_Body_Standard": {},
    "Pilum_Bolt_Standard": {},
    "Pilum_ChargingHandle_Standard": {},
    "Pilum_Grip_Standard": {},
    "Pilum_Mag_Extended": {
        "displayName": "Extended Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 180,
            "ammoInventoryMax": 240,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "Pilum_Mag_Quick": {
        "displayName": "Quick-Pull Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 180,
            "ammoInventoryMax": 240,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "Pilum_Mag_Short": {
        "displayName": "Compact Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 240,
            "ammoInventoryMax": 280,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "Pilum_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 180,
            "ammoInventoryMax": 240,
            "ammoPickup": {
                "min": 6,
                "max": 8
            }
        }
    },
    "Pilum_StockAdapter_Standard": {},
    "Pilum_StockMount_Standard": {},
    "Pilum_Stock_Standard": {},
    "Pocket_Barrel_Standard": {},
    "Pocket_Body_Standard": {},
    "Pocket_Bolt_Standard": {},
    "Pocket_ChargingHandle_Standard": {},
    "Pocket_Mag_Standard": {},
    "Pocket_StockAdapter_Light": {
        "displayName": "Light Grip",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": 25
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Pocket_StockAdapter_Molded": {
        "displayName": "Molded Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": 20
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": -10
            }
        ]
    },
    "Pocket_StockAdapter_Raised": {
        "displayName": "Raised Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -5
            }
        ]
    },
    "Pocket_StockAdapter_Standard": {},
    "Pocket_VerticalGrip_Biofit": {
        "displayName": "Biofit Vertical Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 5
            },
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "Pocket_VerticalGrip_Skeletal": {
        "displayName": "Skeletal Vertical Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": 25
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            },
            {
                "attribute": "SpreadIncrement",
                "value": -10
            }
        ]
    },
    "Pocket_VerticalGrip_Slim": {
        "displayName": "Slim Vertical Grip",
        "attributeModifierMap": [
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ]
    },
    "Pocket_VerticalGrip_Standard": {},
    "R880_Ammo_Default": {},
    "R880_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "R880_Barrel_Comp": {
        "displayName": "Comp Barrel",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -5
            }
        ]
    },
    "R880_Barrel_Default": {},
    "R880_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 10
            },
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "R880_Body_Default": {},
    "R880_Bolt_Default": {},
    "R880_Foregrip_Biofit": {
        "displayName": "Biofit Fore-End",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 10
            },
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": 5
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "R880_Foregrip_Default": {},
    "R880_Foregrip_Tactical": {
        "displayName": "Tactical Fore-End",
        "attributeModifierMap": [
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ]
    },
    "R880_FrontSight_Default": {},
    "R880_Mag_Default": {},
    "R880_SightMount_Rail": {},
    "R880_Stock_CQC": {
        "displayName": "CQC",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": 20
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "R880_Stock_Default": {},
    "R880_Stock_Fortified": {
        "displayName": "Fortified",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -5
            }
        ]
    },
    "R880_Stock_Padded": {
        "displayName": "Padded",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": -10
            }
        ]
    },
    "R900S_Ammo_Default": {},
    "R900S_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "R900S_Barrel_Default": {},
    "R900S_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "R900S_Body_Default": {},
    "R900S_Bolt_Default": {},
    "R900S_ChargingHandle_Default": {},
    "R900S_FirePin_Default": {},
    "R900S_MagRelease_Default": {},
    "R900S_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 5,
            "ammoInventory": 40,
            "ammoInventoryMax": 50,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "R900S_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoInventory": 40,
            "ammoInventoryMax": 60,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "R900S_SightMount_Rail": {},
    "R900S_Stock_Default": {},
    "R900S_Stock_HardWood": {
        "displayName": "Hardwood",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 25
            },
            {
                "attribute": "OverallSpread",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            }
        ]
    },
    "R900S_Stock_Lightweight": {
        "displayName": "Lightweight",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            }
        ]
    },
    "RG5_Ammo_Default": {},
    "RG5_BarrelExt_Default": {},
    "RG5_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "RG5_Barrel_Default": {},
    "RG5_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "RG5_Body_Default": {},
    "RG5_Bolt_Default": {},
    "RG5_ChargingHandle_Default": {},
    "RG5_Foregrip_Default": {},
    "RG5_FrontSight_Default": {},
    "RG5_Grip_Contoured": {
        "displayName": "Contoured Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "RG5_Grip_Default": {},
    "RG5_Grip_SmoothFluted": {
        "displayName": "Smooth Fluted Grip",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "RG5_Grip_Tac": {
        "displayName": "Cut-Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "RG5_Mag_Compact": {
        "displayName": "Compact Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "RG5_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 3,
                "max": 5
            }
        }
    },
    "RG5_Mag_Extended": {
        "displayName": "Extended Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 35,
            "ammoInventory": 140,
            "ammoInventoryMax": 210,
            "ammoPickup": {
                "min": 3,
                "max": 5
            }
        }
    },
    "RG5_Mag_Quick": {
        "displayName": "Quick-Pull Magazine",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 3,
                "max": 5
            }
        }
    },
    "RG5_RearSight_Default": {},
    "RG5_SightMount_Default": {},
    "RG5_StockMount_Default": {},
    "RG5_Stock_HQ": {
        "displayName": "HQ",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "RG5_Stock_Light": {
        "displayName": "Light Frame",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "RG5_Stock_TQ": {
        "displayName": "TQ",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "RG5_stock_Default": {},
    "S403_Ammo_Default": {},
    "S403_Barrel_Default": {},
    "S403_Body_Default": {},
    "S403_ChargingHandle_Default": {},
    "S403_FrontSight_Default": {},
    "S403_Grip_Friction": {
        "displayName": "Friction Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "S403_Grip_Grained": {
        "displayName": "Grained Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "S403_Grip_Ribbed": {
        "displayName": "Ribbed Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 20
            },
            {
                "attribute": "VerticalGunkick",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "S403_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 17,
            "ammoInventory": 136,
            "ammoInventoryMax": 170,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "S403_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 21,
            "ammoInventory": 84,
            "ammoInventoryMax": 126,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "S403_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 17,
            "ammoInventory": 136,
            "ammoInventoryMax": 170,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "S403_RearSight_Default": {},
    "S403_SightMount_Default": {},
    "S40_Ammo_Default": {},
    "S40_Barrel_Default": {},
    "S40_Body_Default": {},
    "S40_Bolt_Default": {},
    "S40_ChargingHandle_Default": {},
    "S40_FrontSight_Default": {},
    "S40_Grip_Default": {},
    "S40_Grip_Embossed": {
        "displayName": "Embossed Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "S40_Grip_Hardwood": {
        "displayName": "Hardwood Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "S40_Grip_Tac": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "S40_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "S40_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 80,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "S40_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 12,
            "ammoInventory": 96,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "S40_RearSight_Default": {},
    "S40_SightMount_Default": {},
    "SE5_Barrel_Standard": {},
    "SE5_Body_standard": {},
    "SE5_ChargingHandle_standard": {},
    "SE5_FrontSight_Standard": {},
    "SE5_Grip_Ergonomic": {
        "displayName": "Sigma Pane",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 20
            },
            {
                "attribute": "VerticalGunkick",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "SE5_Grip_Simple": {
        "displayName": "Strafed Handle",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 5
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "SE5_Grip_Standard": {},
    "SE5_Grip_Tactical": {
        "displayName": "Shock Panel",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "SE5_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 80,
            "ammoInventoryMax": 120,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "SE5_Mag_Standard": {
        "magazineData": {
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "SE5_Mag_quickpull": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 2,
                "max": 4
            }
        }
    },
    "SE5_RearSight_Standard": {},
    "SE5_SightMount_Standard": {},
    "SE5_Sight_Custom": {
        "displayName": "Trench Iron",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ]
    },
    "SPM11_Ammo_Default": {},
    "SPM11_Barrel_Default": {},
    "SPM11_Body_Default": {},
    "SPM11_Bolt_Default": {},
    "SPM11_ChargingHandle_Default": {},
    "SPM11_FrontSight_Default": {},
    "SPM11_Grip_Checkered": {
        "displayName": "Checkered Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "TargetingSpread",
                "value": 10
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "SPM11_Grip_Default": {},
    "SPM11_Grip_Embossed": {
        "displayName": "Embossed Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "SPM11_Grip_Tac": {
        "displayName": "Tac Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "SPM11_Mag_Default": {
        "magazineData": {
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 3,
                "max": 4
            }
        }
    },
    "SPM11_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 18,
            "ammoInventory": 72,
            "ammoInventoryMax": 108,
            "ammoPickup": {
                "min": 3,
                "max": 4
            }
        }
    },
    "SPM11_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoInventory": 80,
            "ammoPickup": {
                "min": 3,
                "max": 4
            }
        }
    },
    "SPM11_RearSight_Default": {},
    "SPM11_SightMount_Default": {},
    "Sight_AlphaWolf": {
        "displayName": "Alpha Scope",
        "attributeModifierMap": [
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 7.5,
            "targetingOnTopMagnification": 6
        }
    },
    "Sight_Box": {
        "displayName": "Box RDS",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15
        }
    },
    "Sight_ClassicRDS": {
        "displayName": "Classic RDS",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15,
            "targetingOnTopMagnification": 1.15
        }
    },
    "Sight_Compact": {
        "displayName": "Compact RDS",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15,
            "targetingOnTopMagnification": 1.15
        }
    },
    "Sight_Fluted": {
        "displayName": "Fluted Marksman Scope",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 20
            },
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -15
            }
        ],
        "targetingData": {
            "targetingMagnification": 5,
            "targetingOnTopMagnification": 6
        }
    },
    "Sight_GL": {
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15,
            "targetingOnTopMagnification": 1.15
        }
    },
    "Sight_LED": {
        "displayName": "LED RDS",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.1
        }
    },
    "Sight_LPVO": {
        "displayName": "Magi Sight",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            }
        ],
        "targetingData": {
            "targetingMagnification": 2,
            "targetingOnTopMagnification": 2
        }
    },
    "Sight_LightHolographic": {
        "displayName": "Light Holographic Sight",
        "attributeModifierMap": [
            {
                "attribute": "InitialRecoil",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -25
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.2,
            "targetingOnTopMagnification": 1.2
        }
    },
    "Sight_Lined": {
        "displayName": "Lined Sight",
        "attributeModifierMap": [
            {
                "attribute": "ScreenShakeAmplitude",
                "value": 5
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.8,
            "targetingOnTopMagnification": 1.15
        }
    },
    "Sight_Long6X": {
        "targetingData": {
            "targetingMagnification": 5,
            "targetingOnTopMagnification": 6
        }
    },
    "Sight_LucidRDS": {
        "displayName": "Lucid RDS",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.1
        }
    },
    "Sight_Primed": {
        "displayName": "Primed Marksman Scope",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ],
        "targetingData": {
            "targetingMagnification": 6,
            "targetingOnTopMagnification": 7
        }
    },
    "Sight_Projection": {
        "displayName": "Projection RDS",
        "attributeModifierMap": [
            {
                "attribute": "InitialRecoil",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.2,
            "targetingOnTopMagnification": 1.2
        }
    },
    "Sight_Seymour": {
        "displayName": "SM-2 Sight",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -15
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15,
            "targetingOnTopMagnification": 1.15
        }
    },
    "Sight_Sheath": {
        "displayName": "Sheath RDS",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15
        }
    },
    "Sight_Slate": {
        "displayName": "Slate RDS",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.1
        }
    },
    "Sight_SlimWaywardOptic": {
        "displayName": "Slim Wayward Optic",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.5,
            "targetingOnTopMagnification": 1.3
        }
    },
    "Sight_Snapshot": {
        "displayName": "Snapshot Clear-Tag",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15,
            "targetingOnTopMagnification": 1.15
        }
    },
    "Sight_SquareClaim": {
        "displayName": "Square Claim",
        "attributeModifierMap": [
            {
                "attribute": "InitialRecoil",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -25
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.2,
            "targetingOnTopMagnification": 1.2
        }
    },
    "Sight_Tactical": {
        "displayName": "Tactical Sight",
        "attributeModifierMap": [
            {
                "attribute": "ScreenShakeAmplitude",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -10
            }
        ],
        "targetingData": {
            "targetingMagnification": 2,
            "targetingOnTopMagnification": 2
        }
    },
    "Sight_Tagged": {
        "displayName": "Tagged Iron Sight",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -5
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.15
        }
    },
    "Sight_TargeterOptic": {
        "displayName": "Targeter Optic",
        "attributeModifierMap": [
            {
                "attribute": "InitialRecoil",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 30
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -30
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.2,
            "targetingOnTopMagnification": 1.2
        }
    },
    "Sight_ViewPoint": {
        "displayName": "Viewpoint Sight",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "ScreenShakeAmplitude",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.3,
            "targetingOnTopMagnification": 1.3
        }
    },
    "Sight_Voyeur": {
        "displayName": "Voyeur Scope",
        "attributeModifierMap": [
            {
                "attribute": "ScreenShakeAmplitude",
                "value": 10
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -10
            }
        ],
        "targetingData": {
            "targetingMagnification": 1.5,
            "targetingOnTopMagnification": 2.3
        }
    },
    "Sight_WaywardOptic": {
        "displayName": "Wayward Optic",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "ScreenShakeAmplitude",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -10
            }
        ],
        "targetingData": {
            "targetingMagnification": 2,
            "targetingOnTopMagnification": 2
        }
    },
    "Spearfish_Ammo_Default": {},
    "Spearfish_BarrelExtension_Default": {},
    "Spearfish_Barrel_Default": {},
    "Spearfish_Body_Default": {},
    "Spearfish_Bolt_Default": {},
    "Spearfish_ForeGrip_Default": {},
    "Spearfish_ForeGrip_Slitted": {
        "displayName": "Slitted Rail Guard",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": -25
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": 25
            },
            {
                "attribute": "TargetingSpread",
                "value": 25
            }
        ]
    },
    "Spearfish_ForeGrip_Vented": {
        "displayName": "Vented Rail Guard",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 25
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -25
            },
            {
                "attribute": "TargetingSpread",
                "value": -25
            }
        ]
    },
    "Spearfish_FrontSight_Default": {},
    "Spearfish_Grip_Artisan": {
        "displayName": "Artisan Grip",
        "attributeModifierMap": [
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 20
            },
            {
                "attribute": "OverallReloadPlayRate",
                "value": 20
            }
        ]
    },
    "Spearfish_Grip_Knotted": {
        "displayName": "Knotted Grip",
        "attributeModifierMap": [
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": 25
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 25
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "Spearfish_RearSight_Default": {},
    "Spearfish_Stock_CQC": {
        "displayName": "CQC Slant Stock",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": 20
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Spearfish_Stock_Default": {},
    "Spearfish_Stock_Padded": {
        "displayName": "Padded Stock",
        "attributeModifierMap": [
            {
                "attribute": "EndCycleReloadPlayRate",
                "value": -10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallRecoil",
                "value": 20
            },
            {
                "attribute": "OverallGunkick",
                "value": 5
            }
        ]
    },
    "Spearfish_Stock_Supported": {
        "displayName": "Supported Stock",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            }
        ],
        "magazineData": {
            "ammoLoaded": 8,
            "ammoInventory": 46,
            "ammoInventoryMax": 62,
            "ammoPickup": {
                "min": 1,
                "max": 2
            }
        }
    },
    "Stock_HQ": {
        "displayName": "HQ",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 5
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "Stock_LightFrame": {
        "displayName": "Light Frame",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            }
        ]
    },
    "Stock_Minimized": {
        "displayName": "Minimized Hook Stock",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 20
            },
            {
                "attribute": "HipfireSpread",
                "value": -20
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            }
        ]
    },
    "Stock_PaddedTube": {
        "displayName": "Padded Tube",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": 25
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "Stock_TQ": {
        "displayName": "TQ",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 15
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "Stryk7_Ammo_Default": {},
    "Stryk7_Barrel_Default": {},
    "Stryk7_Body_Default": {},
    "Stryk7_Bolt_Default": {},
    "Stryk7_ChargingHandle_Default": {},
    "Stryk7_FrontSight_Default": {},
    "Stryk7_Grip_Friction": {
        "displayName": "Friction Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 10
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "Stryk7_Grip_Grained": {
        "displayName": "Grained Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            }
        ]
    },
    "Stryk7_Grip_Ribbed": {
        "displayName": "Ribbed Grip",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 20
            },
            {
                "attribute": "VerticalGunkick",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "Stryk7_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 17,
            "ammoInventory": 136,
            "ammoInventoryMax": 170,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "Stryk7_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 31,
            "ammoInventory": 124,
            "ammoInventoryMax": 186,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "Stryk7_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 17,
            "ammoInventory": 136,
            "ammoInventoryMax": 170,
            "ammoPickup": {
                "min": 5,
                "max": 7
            }
        }
    },
    "Stryk7_RearSight_Default": {},
    "Stryk7_SightMount_Default": {},
    "T32_Ammo_Default": {},
    "T32_BarrelExtension_Default": {},
    "T32_Barrel_Default": {},
    "T32_Body_Default": {},
    "T32_Bolt_Default": {},
    "T32_ChargingHandle_Default": {},
    "T32_FrontSight_Default": {},
    "T32_Grip_Default": {},
    "T32_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 17,
            "ammoInventory": 272,
            "ammoInventoryMax": 340,
            "ammoPickup": {
                "min": 9,
                "max": 11
            }
        }
    },
    "T32_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 33,
            "ammoInventory": 264,
            "ammoInventoryMax": 330,
            "ammoPickup": {
                "min": 9,
                "max": 11
            }
        }
    },
    "T32_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 45,
            "ammoInventory": 180,
            "ammoInventoryMax": 270,
            "ammoPickup": {
                "min": 9,
                "max": 11
            }
        }
    },
    "T32_Mag_QuickPull": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 33,
            "ammoInventory": 264,
            "ammoInventoryMax": 330,
            "ammoPickup": {
                "min": 9,
                "max": 11
            }
        }
    },
    "T32_RearSight_Default": {},
    "T32_SightMount_Default": {},
    "T32_StockMount_Default": {},
    "T32_Stock_NoStock": {},
    "T32_Stock_Overline": {
        "displayName": "Overline Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 20
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -15
            }
        ]
    },
    "T32_Stock_Underline": {
        "displayName": "Underline Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 15
            },
            {
                "attribute": "HipfireSpread",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "TAS12_BarrelExtension_TAS12_Barrel_Extension": {},
    "TAS12_Barrel_TAS12_Barrel_Short": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            },
            {
                "attribute": "ViewKickRecoverySpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -10
            },
            {
                "attribute": "OverallSpread",
                "value": -5
            }
        ]
    },
    "TAS12_Barrel_TAS12_Barrel_Standard": {},
    "TAS12_Body_TAS12_Body_Receiver": {},
    "TAS12_Bolt_TAS12_Bolt_Standard": {},
    "TAS12_ChargingHandle_TAS12_ChargingHandle": {},
    "TAS12_FrontSight_TAS12_FrontSight_Standard": {},
    "TAS12_Grip_TAS12_Grip_Ergonomic": {
        "displayName": "Friction Wrapped",
        "attributeModifierMap": [
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "VerticalGunkick",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    },
    "TAS12_Grip_TAS12_Grip_Rubber": {
        "displayName": "Diamond Friction",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 5
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": -5
            }
        ]
    },
    "TAS12_Grip_TAS12_Grip_Standard": {},
    "TAS12_Grip_TAS12_Grip_Tactical": {
        "displayName": "Patterned Friction",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 5
            },
            {
                "attribute": "HipfireSpread",
                "value": -5
            }
        ]
    },
    "TAS12_RearSight_TAS12_RearSight_Standard": {},
    "TAS12_SightMount_TAS12_SightMount": {},
    "TAS12_Stock_TAS12_Stock_Fixed": {
        "displayName": "Widened Breach Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallRecoil",
                "value": 25
            },
            {
                "attribute": "OverallSpread",
                "value": 15
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -10
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -15
            }
        ]
    },
    "TAS12_Stock_TAS12_Stock_Foldable": {
        "displayName": "Skeleton Folding Stock",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": 25
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": -15
            },
            {
                "attribute": "OverallGunkick",
                "value": -15
            }
        ]
    },
    "TAS12_Stock_TAS12_Stock_Standard": {},
    "Tech_Laser_Wild": {
        "displayName": "Tactical Laser"
    },
    "ThePunch_Body_Default": {},
    "VF7S_Ammo_Default": {},
    "VF7S_BarrelExt_Default": {},
    "VF7S_Barrel_CQC": {
        "displayName": "CQC Barrel",
        "attributeModifierMap": [
            {
                "attribute": "TargetingTransitionTime",
                "value": 10
            },
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "DamageDistance",
                "value": -10
            },
            {
                "attribute": "OverallRecoil",
                "value": -5
            }
        ]
    },
    "VF7S_Barrel_Default": {},
    "VF7S_Barrel_Ranged": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 10
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": -10
            }
        ]
    },
    "VF7S_Body_Default": {},
    "VF7S_Bolt_Default": {},
    "VF7S_Foregrip_Default": {},
    "VF7S_FrontSight_Default": {},
    "VF7S_Grip_Default": {},
    "VF7S_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "VF7S_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "VF7S_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 120,
            "ammoInventoryMax": 180,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "VF7S_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 160,
            "ammoInventoryMax": 200,
            "ammoPickup": {
                "min": 4,
                "max": 6
            }
        }
    },
    "VF7S_RearSight_Default": {},
    "VF7S_StockMount_Default": {},
    "VF7S_stock_Default": {},
    "VerticalGrip_AngledGhost": {
        "displayName": "Angled Ghost Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": 10
            },
            {
                "attribute": "VerticalRecoil",
                "value": -5
            }
        ]
    },
    "VerticalGrip_Cylinder": {
        "displayName": "Cylinder Grip",
        "attributeModifierMap": [
            {
                "attribute": "HipfireSpread",
                "value": 15
            },
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -20
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -10
            }
        ]
    },
    "VerticalGrip_FlatSide": {
        "displayName": "Flat-Side STAB Grip",
        "attributeModifierMap": [
            {
                "attribute": "HipfireSpread",
                "value": 20
            },
            {
                "attribute": "VerticalRecoil",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -25
            }
        ]
    },
    "VerticalGrip_QuickHold": {
        "displayName": "Quick Hold Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 5
            },
            {
                "attribute": "HorizontalRecoil",
                "value": 20
            },
            {
                "attribute": "VerticalRecoil",
                "value": -10
            },
            {
                "attribute": "InitialRecoil",
                "value": -5
            }
        ]
    },
    "VerticalGrip_RiggerHandstop": {
        "displayName": "Rigger Handstop",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "VerticalRecoil",
                "value": 15
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            },
            {
                "attribute": "InitialRecoil",
                "value": -5
            }
        ]
    },
    "VerticalGrip_Stub": {
        "displayName": "Stub Grip",
        "attributeModifierMap": [
            {
                "attribute": "HipfireSpread",
                "value": 5
            },
            {
                "attribute": "VerticalRecoil",
                "value": 10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -5
            }
        ]
    },
    "WAR45_Ammo_Default": {},
    "WAR45_BarrelExt_Default": {},
    "WAR45_Barrel_Default": {},
    "WAR45_Body_Default": {},
    "WAR45_Bolt": {},
    "WAR45_ChargingHandle_Default": {},
    "WAR45_FrontSight_Default": {},
    "WAR45_Grip_Default": {},
    "WAR45_Mag_Compact": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 15,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "WAR45_Mag_Default": {
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "WAR45_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 35,
            "ammoInventory": 140,
            "ammoInventoryMax": 210,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "WAR45_Mag_Quick": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 25,
            "ammoInventory": 200,
            "ammoInventoryMax": 250,
            "ammoPickup": {
                "min": 7,
                "max": 9
            }
        }
    },
    "WAR45_RearSight_Default": {},
    "WAR45_StockMount_Default": {},
    "WAR45_Stock_Default": {},
    "Yates_BarrelExtension_Standard": {},
    "Yates_BarrelExtension_Suppressor": {
        "displayName": "Lo-Pan Suppressor",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": -15
            },
            {
                "attribute": "CriticalDamageMultiplierDistance",
                "value": -5
            }
        ]
    },
    "Yates_Barrel_Long": {
        "displayName": "Extended Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 25
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -20
            },
            {
                "attribute": "TargetingTransitionTime",
                "value": -20
            },
            {
                "attribute": "CriticalDamageMultiplierDistance",
                "value": 25
            }
        ]
    },
    "Yates_Barrel_Medium": {
        "displayName": "Ranged Barrel",
        "attributeModifierMap": [
            {
                "attribute": "DamageDistance",
                "value": 15
            },
            {
                "attribute": "CriticalDamageMultiplierDistance",
                "value": 15
            },
            {
                "attribute": "SprintExitPlayRate",
                "value": -10
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            }
        ]
    },
    "Yates_Barrel_Standard": {},
    "Yates_Body_Standard": {},
    "Yates_ChargingHandle_Standard": {},
    "Yates_Mag_Extended": {
        "displayName": "Extended Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": -15
            }
        ],
        "magazineData": {
            "ammoLoaded": 40,
            "ammoInventory": 200,
            "ammoInventoryMax": 260,
            "ammoPickup": {
                "min": 5,
                "max": 10
            }
        }
    },
    "Yates_Mag_Short": {
        "displayName": "Compact Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 10
            }
        ],
        "magazineData": {
            "ammoLoaded": 20,
            "ammoInventory": 260,
            "ammoInventoryMax": 360,
            "ammoPickup": {
                "min": 5,
                "max": 10
            }
        }
    },
    "Yates_Mag_Speedpull": {
        "displayName": "Quick-Pull Mag",
        "attributeModifierMap": [
            {
                "attribute": "OverallReloadPlayRate",
                "value": 25
            }
        ],
        "magazineData": {
            "ammoLoaded": 30,
            "ammoInventory": 240,
            "ammoInventoryMax": 300,
            "ammoPickup": {
                "min": 5,
                "max": 10
            }
        }
    },
    "Yates_Mag_Standard": {
        "magazineData": {
            "ammoLoaded": 32,
            "ammoInventory": 192,
            "ammoInventoryMax": 320,
            "ammoPickup": {
                "min": 5,
                "max": 10
            }
        }
    },
    "Yates_RearSight_Default": {},
    "Yates_SightMount_Default": {},
    "Yates_StockMount_Standard": {},
    "Yates_Stock_Frame": {
        "displayName": "Qin Frame Stock",
        "attributeModifierMap": [
            {
                "attribute": "OverallGunkick",
                "value": 15
            },
            {
                "attribute": "OverallRecoil",
                "value": 5
            },
            {
                "attribute": "OverallSwapSpeed",
                "value": -10
            }
        ]
    },
    "Yates_Stock_Retracted": {
        "displayName": "Shen Retracted Stock",
        "attributeModifierMap": [
            {
                "attribute": "SprintExitPlayRate",
                "value": -5
            },
            {
                "attribute": "OverallGunkick",
                "value": 10
            }
        ]
    },
    "Yates_VerticalGrip_Polymer": {
        "displayName": "Polymer Vertical Grip",
        "attributeModifierMap": [
            {
                "attribute": "OverallSpread",
                "value": 10
            },
            {
                "attribute": "VerticalRecoil",
                "value": -10
            },
            {
                "attribute": "HorizontalRecoil",
                "value": 20
            }
        ]
    },
    "Yates_VerticalGrip_Tommy": {
        "displayName": "Biofit Vertical Grip",
        "attributeModifierMap": [
            {
                "attribute": "HipfireSpread",
                "value": 30
            },
            {
                "attribute": "VerticalRecoil",
                "value": 20
            },
            {
                "attribute": "HorizontalRecoil",
                "value": -10
            }
        ]
    }
});