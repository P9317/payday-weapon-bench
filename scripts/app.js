
/**
 *
 * @param {string} tag
 * @param {object} attributes
 * @param {Array} children
 * @returns {HTMLElement}
 */
function createElementWithAttributes(tag, attributes, children) {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });
    children?.forEach(child => element.appendChild(child));
    return element;
}

/**
 *
 * @param {number} value
 * @param {number} decimals
 * @returns {number}
 */
function formatNumber(value, decimals = 2) {
    if (typeof value !== 'number' || isNaN(value)) {
        return 0;
    }
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

/**
 * @returns {string|null} 
 */
function getCurrentWeapon() {
    try {
        const weaponInput = document.querySelector('.selectable-weapon input:checked');
        return weaponInput ? weaponInput.value : null;
    } catch (error) {
        console.error('获取当前武器时出错:', error);
        return null;
    }
}

/**
 * @param {HTMLElement} element
 * @param {string|function(): string} tooltipContent
 */
function addTooltipEvents(element, tooltipContent) {
    element.addEventListener('mouseenter', (event) => {
        const rect = event.target.getBoundingClientRect();
        showTooltip(
            rect.left + 'px', 
            rect.top + event.target.clientHeight + 'px', 
            typeof tooltipContent === 'function' ? tooltipContent() : tooltipContent
        );
    });
    element.addEventListener('mouseleave', () => {
        tooltip.style.visibility = 'hidden';
    });
}

/**
 * @param {HTMLElement} element
 * @param {string} key
 * @param {object} variables
 */
function setLocalizationAttributes(element, key, variables = {}) {
    if (!element) {
        console.warn('setLocalizationAttributes: 元素不存在');
        return;
    }
    
    if (typeof key !== 'string' || key.trim() === '') {
        console.warn('setLocalizationAttributes: 本地化键无效');
        return;
    }
    
    element.setAttribute('data-localisation-key', key);
    if (variables && typeof variables === 'object' && Object.keys(variables).length > 0) {
        try {
            element.setAttribute('data-localisation-var', JSON.stringify(variables));
        } catch (error) {
            console.error('setLocalizationAttributes: 序列化变量时出错', error);
        }
    }
}

/**
 */
function updateStatsAfterChange() {
    const currentWeapon = getCurrentWeapon();
    if (currentWeapon) {
        try {
            updateWeaponStats(currentWeapon);
            updateDamageStats(currentWeapon);
        } catch (error) {
            console.error('更新统计数据时出错:', error);
        }
    }
}
/**
 * @param {string} skillName
 * @returns {boolean} - isSkillMastered
 */
function isSkillMastered(skillName) {
    return equippedSkills.includes(skillName) && equippedSkillsMastered.has(skillName);
}

/**
 * @param {string} skillName
 * @returns {boolean} - isSkillEquipped
 */
function isSkillEquipped(skillName) {
    return equippedSkills.includes(skillName);
}

/**
 * 获取技能修饰符，根据是否精通返回相应值
 * @param {string} skillName - 技能名称
 * @param {string} modifierType - 修饰符类型 ('modifier', 'basemodifier', 'masteredmodifier' 等)
 * @returns {number} - 修饰符值
 */
function getSkillModifier(skillName, modifierType = 'modifier') {
    const skill = SKILLS[skillName];
    if (!skill) return 0;

    if (modifierType === 'basemodifier' || modifierType === 'masteredmodifier') {
        return isSkillMastered(skillName)
            ? (skill.masteredmodifier ?? 0)
            : (skill.basemodifier ?? 0);
    }

    return skill[modifierType] ?? 0;
}
function preloadImages(imageUrls) {
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

const SKILL_ICONS_TO_PRELOAD = [
        'images/payday/AR_AR_Proficency.png',
        'images/payday/AR_AR_Proficency_ACED.png',
        'images/payday/AR_Crack_Open.png',
        'images/payday/AR_Crack_Open_ACED.png',
        'images/payday/AR__Hollow_Point_Rounds.png',
        'images/payday/AR__Hollow_Point_Rounds_ACED.png',
        'images/payday/Skills2_Profesional_Sniper_Sniper_Expert.png',
        'images/payday/Skills2_Profesional_Sniper_Sniper_Expert_ACED.png',
        'images/payday/Skills2_Ninja_SMG_SMG_Proficiency.png',
        'images/payday/Skills2_Ninja_SMG_SMG_Proficiency_ACED.png',
        'images/payday/Skills2_Ninja_SMG_Brick_Buster.png',
        'images/payday/Skills2_Ninja_SMG_Brick_Buster_ACED.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Expert.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Expert_ACED.png',
        'images/payday/Skills2_Mechanic_Shotgun_Point_Blank.png',
        'images/payday/Skills2_Mechanic_Shotgun_Point_Blank_ACED.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Obilterator.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Obilterator_ACED.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Expert.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Expert_ACED.png',
        'images/payday/Skills2_Profesional_Ammo_High_Quality_Bag.png',
        'images/payday/Skills2_Profesional_Ammo_High_Quality_Bag_ACED.png',
        'images/payday/Skills2_Hacking_Pistol_Pistol_Exploiter.png',
        'images/payday/Skills2_Hacking_Pistol_Pistol_Exploiter_ACED.png',   
        'images/payday/Skills2_Profesional_Sniper_Graze.png',
        'images/payday/Skills2_Profesional_Sniper_Graze_ACED.png',
        'images/payday/Skills2_Ninja_SMG_SMG_Master.png',
        'images/payday/Skills2_Ninja_SMG_SMG_Master_ACED.png',
        'images/payday/Skills2_Conman_Casing_Hulk_Out.png',
        'images/payday/Skills2_Conman_Casing_Hulk_Out_ACED.png',
        'images/payday/Skills2_Hacking_Flashbang_Flashbang_Master.png',
        'images/payday/Skills2_Hacking_Flashbang_Flashbang_Master_ACED.png',
        'images/payday/Skills2_Mechanic_Shock_Electric_Tenderiser.png',
        'images/payday/Skills2_Mechanic_Shock_Electric_Tenderiser_ACED.png'
        ];

const SKILLS = {
    
////////////////////skill2.0/////////////////////    
    Rifleman: {
        name: 'skills-Rifleman',
        description: 'skills-Rifleman-desc',
        icons: {
            base: 'images/Skills2.0/AR_AR_Proficency.png',
            mastered: 'images/Skills2.0/AR_AR_Proficency_ACED.png',
        },
        iconOffset: {
            x: 192,
            y: 1280,
        },
        modifier: 0.1,
        reloadSpeedModifier: 0.025,
        allowedClasses: ['Assault Rifle','LMG'],
    },
    BreakingPoint: {
        name: 'skills-breaking-point',
        description: 'skills-breaking-point-desc',
        basemodifier: 0.05,
        masteredmodifier: 0.15,
        icons: {
            base: 'images/Skills2.0/AR_Crack_Open.png',
            mastered: 'images/Skills2.0/AR_Crack_Open_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        allowedClasses: ['Assault Rifle','LMG'],
    },
    HollowPointRounds: {
        name: 'skills-HollowPointRounds',
        description: 'skills-HollowPointRounds-desc',
        basemodifier: 0.15,
        masteredmodifier: 0.40,
        icons: {
            base: 'images/Skills2.0/AR__Hollow_Point_Rounds.png',
            mastered: 'images/Skills2.0/AR__Hollow_Point_Rounds_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        allowedClasses: ['Assault Rifle','LMG'],
    },    
    HeadGames: {
        name: 'skills-HeadGames',
        description: 'skills-HeadGames-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Profesional_Sniper_Sniper_Expert.png',
            mastered: 'images/Skills2.0/Skills2_Profesional_Sniper_Sniper_Expert_ACED.png',
        },
        iconOffset: {
            x: 192,
            y: 1280,
        },
        modifier: 0.1,
        allowedClasses: ['Marksman'],
    },
    SkullTrauma:{
        name: 'skills-SkullTrauma',
        description: 'skills-SkullTrauma-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Profesional_Sniper_Graze.png',
            mastered: 'images/Skills2.0/Skills2_Profesional_Sniper_Graze_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        modifier: 0.15,
        reloadSpeedModifier: 0.2,
        allowedClasses: ['Marksman'],
    },
    ArmorPiercing:{
        name: 'skills-ArmorPiercing',
        description: 'skills-ArmorPiercing-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Profesional_Sniper_Piercing_Ammo.png',
            mastered: 'images/Skills2.0/Skills2_Profesional_Sniper_Piercing_Ammo_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        allowedClasses: ['Marksman'],
        directBasiced: true,
    },
    SMGAdept: {
        name: 'skills-SMGAdept',
        description: 'skills-SMGAdept-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Ninja_SMG_SMG_Proficiency.png',
            mastered: 'images/Skills2.0/Skills2_Ninja_SMG_SMG_Proficiency_ACED.png',
        },
        iconOffset: {
            x: 192,
            y: 1280,
        },
        modifier: 0.02,
        allowedClasses: ['SMG'], 
    },
    Cracked: {
        name: 'skills-Cracked',
        description: 'skills-Cracked-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Ninja_SMG_Brick_Buster.png',
            mastered: 'images/Skills2.0/Skills2_Ninja_SMG_Brick_Buster_ACED.png',
        },
        basemodifier: 0.1,
        masteredmodifier: 0.3,
        allowedClasses: ['SMG'],
    },
    SMGenius: {
        name: 'skills-SMGenius',
        description: 'skills-SMGenius-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Ninja_SMG_SMG_Master.png',
            mastered: 'images/Skills2.0/Skills2_Ninja_SMG_SMG_Master_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        modifier: 0.08,
        allowedClasses: ['SMG'],
        baseMaxValue: 5,
        masteredMaxValue: 10,
    },
    CallingShotgun:{
        name: 'skills-CallingShotgun',
        description: 'skills-CallingShotgun-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Mechanic_Shotgun_Shotgun_Expert.png',
            mastered: 'images/Skills2.0/Skills2_Mechanic_Shotgun_Shotgun_Expert_ACED.png',
        },
        iconOffset: {
            x: 192,
            y: 1280,
        },
        modifier: 0.025,
        allowedClasses: ['Shotgun'],
        directBasiced: true,
    },
    PointBlank: {
        name: 'skills-PointBlank',
        description: 'skills-PointBlank-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Mechanic_Shotgun_Point_Blank.png',
            mastered: 'images/Skills2.0/Skills2_Mechanic_Shotgun_Point_Blank_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        distancemodifier:500,
        Mdistancemodifier:300,
        basemodifier: 0.2,
        masteredmodifier: 0.5,
        allowedClasses: ['Shotgun'],
    },
    Annihilation: {
        name: 'skills-Annihilation',
        description: 'skills-Annihilation-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Mechanic_Shotgun_Shotgun_Obilterator.png',
            mastered: 'images/Skills2.0/Skills2_Mechanic_Shotgun_Shotgun_Obilterator_ACED.png',
        },
        iconOffset: {
            x: 320,
            y: 1280,
        },
        basemodifier: 0.04,
        masteredmodifier: 0.1,
        allowedClasses: ['Shotgun'],
    },
    Bullseye:{
        name: 'skills-Bullseye',
        description: 'skills-Bullseye-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Hacking_Pistol_Pistol_Export.png',
            mastered: 'images/Skills2.0/Skills2_Hacking_Pistol_Pistol_Export_ACED.png',
        },
        iconOffset: {
            x: 192,
            y: 1280,
        },
        Unmarkmodifier: 0.045,
        Markmodifier: 0.12,
        directBasiced: true,
        allowedClasses: ['Pistol','Revolver'],
    },
    CheapTrick:{
        name: 'skills-CheapTrick',
        description: 'skills-CheapTrick-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Hacking_Pistol_Pistol_Exploiter.png',
            mastered: 'images/Skills2.0/Skills2_Hacking_Pistol_Pistol_Exploiter_ACED.png',
        },
        modifier: 1.0,
        allowedClasses: ['Pistol','Revolver'],
        directMastered: true,
    },
    Sunburn:{
        name: 'skills-Sunburn',
        description: 'skills-Sunburn-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Hacking_Flashbang_Flashbang_Master.png',
            mastered: 'images/Skills2.0/Skills2_Hacking_Flashbang_Flashbang_Master_ACED.png',
        },
        modifier: 0.1,
        allowedClasses: ['Assault Rifle','Marksman','Shotgun','Pistol','Revolver','SMG','LMG'],
    },
    ElecTenderizer:{
        name: 'skills-ElecTenderizer',
        description: 'skills-ElecTenderizer-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Mechanic_Shock_Electric_Tenderiser.png',
            mastered: 'images/Skills2.0/Skills2_Mechanic_Shock_Electric_Tenderiser_ACED.png',
        },
        basemodifier: 0.1,
        masteredmodifier: 0.25,
        allowedClasses: ['Assault Rifle','Marksman','Shotgun','Pistol','Revolver','SMG','LMG'],
    },
    HighlyConductive: {
        name: 'skills-HighlyConductive',
        description: 'skills-HighlyConductive-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Mechanic_Shock_Armor_Conductor.png',
            mastered: 'images/Skills2.0/Skills2_Mechanic_Shock_Armor_Conductor_ACED.png',
        },
        directBasiced: true,
        allowedClasses: ['Assault Rifle','Marksman','Shotgun','Pistol','Revolver','SMG','LMG'],
    },
    HulkOut:{
        name: 'skills-HulkOut',
        description: 'skills-HulkOut-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Conman_Casing_Hulk_Out.png',
            mastered: 'images/Skills2.0/Skills2_Conman_Casing_Hulk_Out_ACED.png',
        },
        basemodifier: 0.02,
        masteredmodifier: 0.05,
        allowedClasses: ['Assault Rifle','Marksman','Shotgun','Pistol','Revolver','SMG','LMG'],
    },
    BulletFrenzy:{
        name: 'skills-BulletFrenzy',
        description: 'skills-BulletFrenzy-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Profesional_Ammo_High_Grain_Ammo.png',
            mastered: 'images/Skills2.0/Skills2_Profesional_Ammo_High_Grain_Ammo_ACED.png',
        },
        basemodifier: 0.2,
        masteredmodifier: 0.5,
        allowedClasses: ['Assault Rifle','Marksman','Shotgun','Pistol','Revolver','SMG','LMG'],
    },
    PremiumBag: {
        name: 'skills-PremiumBag',
        description: 'skills-PremiumBag-desc',
        icons: {
            base: 'images/Skills2.0/Skills2_Profesional_Ammo_High_Quality_Bag.png',
            mastered: 'images/Skills2.0/Skills2_Profesional_Ammo_High_Quality_Bag_ACED.png',
        },
        iconOffset: {
            x: 192,
            y: 1280,
        },
        modifier: 2,
        allowedClasses: ['Assault Rifle','Marksman','Shotgun','Pistol','Revolver','SMG','LMG'],
        directMastered: true,
    },

};

// minimal skill numeric values (persist across populateSkills calls)
const SKILL_VALUES = {
    // Rifleman adjustable value (1..12)
    Rifleman: 1,
    // HeadGames adjustable value (1..12)
    HeadGames: 1,
    // New counter for percentage display (0..100%)
    HeadGamesPercentage: 0,
    SMGAdept: 1,
    CallingShotgun: 1,
    Bullseye: 1,
    BullseyeMode: 'Unmarkmodifier',
    HighlyConductive: 1,
};

const MAX_SHOCK_GRENADE_HITS = 5;
const TRIGGER_HAPPY_DAMAGE_PER_SHOT = 0.04;
const SPRAY_AND_PRAY_SHOT_INTERVAL = 4;
const TARGET_PRACTICE_DAMAGE_BONUS = 0.25;
const TARGET_PRACTICE_DURATION = 5;
const PELLET_POPPER_MAX_BONUS = 0.5;
const PELLET_POPPER_DURATION = 2;
const HOT_LEAD_MAX_STACKS = 10;
const HOT_LEAD_DAMAGE_PER_STACK = 0.15;
const HOT_LEAD_PENETRATION_LOSS_PER_STACK = 0.1;
const HOT_LEAD_DURATION = 7;
const MIDAS_TOUCH_PENETRATION_PER_CRIT = 0.4;
const MIDAS_TOUCH_MAX_PENETRATION_BONUS = 5;
const MIDAS_TOUCH_MAX_STACKS = Math.ceil(MIDAS_TOUCH_MAX_PENETRATION_BONUS / MIDAS_TOUCH_PENETRATION_PER_CRIT);
let ammoFeedPickups = 0;
let luckOfDrawTriggered = false;
let sharpshooterCrits = 0;
let pelletPopperHits = 0;
let hotLeadBodyStacks = 0;
let midasTouchCrits = 0;
let targetPracticeTriggered = false;

const EDGE_DEPENDENT_SKILLS = [
    'longShot',
    'faceToFace',
    'coupDeGrace',
    'combatMarking',
    'painAsymbolia',
];

const ENEMIES = {
    swat: {
        displayName: 'SWAT',
        health: 250,
        armor: 150,
        armorHardness: 1.5,
        armorLayer: 3,
    },
    heavySwat: {
        displayName: 'Heavy SWAT',
        health: 350,
        armor: 200,
        armorHardness: 1.5,
        armorLayer: 4,
    },
    grenadier: {
        displayName: 'Grenadier',
        health: 500,
        armor: 300,
        armorHardness: 2,
        armorLayer: 4,
    },
    taser: {
        displayName: 'Taser',
        health: 500,
        armor: 100,
        armorHardness: 2,
        armorLayer: 2,
    },
    techies: {
        displayName: 'Techies',
        health: 500,
        armor: 100,
        armorHardness: 2,
        armorLayer: 2,
    },
    shield: {
        displayName: 'Shield',
        health: 250,
        armor: 150,
        armorHardness: 2.5,
        visorArmor: 400,
        visorArmorHardness: 5,
        armorLayer: 3,
    },
    bulldozer: {
        displayName: 'Bulldozer',
        health: 2000,
        armor: 6000,
        armorHardness: 4,
        visorArmor: 5000,
        visorArmorHardness: 42,
        armorLayer: 120,
    },
    sniper: {
        displayName: 'Sniper',
        health: 80,
        armor: 0,
        armorHardness: 0,
        armorLayer: 0,
    },
    cloaker: {
        displayName: 'Cloaker',
        health: 200,
        armor: 0,
        armorHardness: 0,   
        armorLayer: 0,
    },
    drone: {
        displayName: 'Drone',
        // Moon omits InitialHealthV2; 100 preserves the existing Overkill value of 140.
        health: 100,
        armor: 100,
        armorHardness: 2,
        armorLayer: 2,
    },
};

// Each ability data file gives multipliers for difficulty indices 1–3.
// A missing entry keeps the normal value (for example, Dozer armor on Hard).
const ENEMY_DIFFICULTY_MULTIPLIERS = {
    swat: { armor: [1, 1.3, 1.6, 3.2], armorLayer: [1, 1.3, 1.6, 2] },
    heavySwat: { armor: [1, 1.25, 1.5, 2.8], armorLayer: [1, 1.25, 1.5, 1.75] },
    grenadier: { armor: [1, 1.5, 2, 4], armorLayer: [1, 1.5, 2, 2.5] },
    taser: { armor: [1, 1.5, 2, 4], armorLayer: [1, 1.5, 2, 2.5] },
    techies: { armor: [1, 1.5, 2, 4], armorLayer: [1, 1.5, 2, 2.5] },
    shield: { armor: [1, 1.3, 1.6, 3.2], armorLayer: [1, 1.3, 1.6, 2] },
    bulldozer: { armor: [1, 1, 1, 1.6] },
    drone: { armor: [1, 1.5, 2, 4], armorLayer: [1, 1.5, 2, 2.5] },
};

// Visor values are supplied separately for each difficulty by the character assets.
const ENEMY_VISOR_STATS = {
    shield: {
        armor: [100, 150, 200, 400],
        hardness: [2, 3, 4, 5],
    },
    bulldozer: {
        armor: [3000, 3300, 3750, 5000],
        hardness: [30, 33, 37, 42],
    },
};

/**
 * Modify a weapon's stats with magazine data and attribute modifiers
 * from skills and attachments
 *
 * @param {string} weapon Weapon to apply skills and attachments to
 * @param {array} skills Skills to apply to the weapon's stats
 * @param {array} attachments Attachments to apply to the weapon's stats
 * @returns {object} Updated weapon data
 */
function applyLoadout(weapon, skills, attachments) {
    const updatedWeapon = structuredClone(WEAPON_DATA[weapon]);

    const attributeModifiers = {};
    attachments.forEach((attachment) => {
        if (!ATTACHMENT_DATA[attachment]?.attributeModifierMap) return;

        ATTACHMENT_DATA[attachment].attributeModifierMap.forEach((modifier) => {
            return attributeModifiers[modifier.attribute]
                ? (attributeModifiers[modifier.attribute] += modifier.value)
                : (attributeModifiers[modifier.attribute] = modifier.value);
        });
    });

    skills.forEach((skill) => {
        if (!SKILLS[skill]?.attributeModifierMap) return;

        SKILLS[skill].attributeModifierMap.forEach((modifier) => {
            return attributeModifiers[modifier.attribute]
                ? (attributeModifiers[modifier.attribute] += modifier.value)
                : (attributeModifiers[modifier.attribute] = modifier.value);
        });
    });

    const equippedMag =
        ATTACHMENT_DATA[
            attachments.find((attachment) => {
                return ATTACHMENT_DATA[attachment].magazineData;
            })
        ]?.magazineData;

    const fireData = updatedWeapon.fireData;
    if (attachments.includes('Perk_Pelletpopper')) {
        fireData.pelletPopperInitialHits = normalizePelletPopperHits(
            pelletPopperHits, fireData.projectilesPerFiredRound);
    }
    // Double-Cross adds to the base-damage group, before Sunburn's multiplier.
    const pelletPopperDamageScale = isSkillEquipped('Sunburn')
        ? 1 + SKILLS.Sunburn.modifier * (SKILL_VALUES.Sunburn ?? 1) : 1;

    fireData.ammoLoaded = (equippedMag ?? fireData).ammoLoaded ?? 10;
    fireData.finalTapMultiplier = attachments.includes('Perk_Final') ? 4 : 1;
    fireData.ammoInventory = (equippedMag ?? fireData).ammoInventory ?? 100;
    fireData.ammoInventoryMax =
        (equippedMag ?? fireData).ammoInventoryMax ?? 100;
    fireData.ammoPickup = {
        min: (equippedMag ?? fireData).ammoPickup.min ?? 5,
        max: (equippedMag ?? fireData).ammoPickup.max ?? 10,
    };

    const equippedSight =
        ATTACHMENT_DATA[
            attachments.find((attachment) => {
                return ATTACHMENT_DATA[attachment]?.targetingData;
            })
        ];

    let damageModifier = 1,
        rangeModifier = convertAttributeModifier(
            'DamageDistance',
            attributeModifiers['DamageDistance']
        );
        critrangeModifier = convertAttributeModifier(
            'CriticalDamageMultiplierDistance',
            attributeModifiers['CriticalDamageMultiplierDistance']
        );

    // Precision Shot sets the base damage modifier
    // to the current scope's magnification
    if (
        skills.includes('precisionShot') &&
        equippedSight?.targetingData?.targetingMagnification > 4
    )
        damageModifier = equippedSight.targetingData.targetingMagnification;
    const secondaryPerk = getSecondaryDamagePerk(weapon);
    const damagePerks = new Set(attachments);
    if (secondaryPerk) damagePerks.add(secondaryPerk);
    for (const perk of damagePerks) {
        if (ATTACHMENT_DATA[perk]?.perkType !== 'persistent' ||
            !hasPersistentDamageEffect(perk)) continue;
        const effect = ATTACHMENT_DATA[perk].persistentDamageEffect;
        damageModifier += effect.flatBonus ?? 0;
        if (effect.perAmmoPickup) {
            const pickups = Math.max(
                attachments.includes(perk) ? ammoFeedPickups : 0,
                secondaryPerk === perk ? secondaryAmmoFeedPickups : 0
            );
            damageModifier += Math.min(
                effect.maxBonus ?? Infinity,
                Math.max(0, pickups) * effect.perAmmoPickup
            );
        }
    }
//damage increase with Skills
    for (const skill of [
        'edge',
        'coupDeGrace',
        'combatMarking',
        'painAsymbolia',
        'duckAndWeave',
        'CheapTrick',
    ]) {
        if (skills.includes(skill)) damageModifier += SKILLS[skill].modifier;
    }
    if(isSkillMastered('HulkOut')){
        damageModifier += SKILLS.HulkOut.masteredmodifier * (SKILL_VALUES.HulkOut ?? 1);
    }else if(isSkillEquipped('HulkOut')){
        damageModifier += SKILLS.HulkOut.basemodifier * (SKILL_VALUES.HulkOut ?? 1);
    }
    if(isSkillMastered('BulletFrenzy')){
        damageModifier += SKILLS.BulletFrenzy.masteredmodifier;
    }else if(isSkillEquipped('BulletFrenzy')){
        damageModifier += SKILLS.BulletFrenzy.basemodifier;
    }
    if(isSkillEquipped('SMGenius')){
        damageModifier += SKILLS.SMGenius.modifier * (SKILL_VALUES.SMGenius ?? 1);
    }
    if(isSkillEquipped('Annihilation')){
        const AnnihilationModifier = isSkillMastered('Annihilation')
                ? SKILLS['Annihilation'].masteredmodifier
                : SKILLS['Annihilation'].basemodifier;
        const projectiles = fireData.projectilesPerFiredRound ?? 1;
        damageModifier += AnnihilationModifier * (projectiles - 1);
    }
    if(isSkillEquipped('Bullseye')){
        const BullseyeModifier = SKILL_VALUES.Bullseye;
        if(SKILL_VALUES.BullseyeMode === 'Unmarkmodifier')
            damageModifier += BullseyeModifier*(SKILLS['Bullseye'].Unmarkmodifier ?? 0.025);
        else 
            damageModifier += BullseyeModifier*(SKILLS['Bullseye'].Markmodifier ?? 0.1)
    }
    if(isSkillEquipped('Sunburn')){
        damageModifier *= (1+SKILLS['Sunburn'].modifier * (SKILL_VALUES['Sunburn'] ?? 1));
    }
    if(isSkillMastered('ElecTenderizer')){
        damageModifier += SKILLS['ElecTenderizer'].masteredmodifier * (SKILL_VALUES['ElecTenderizer'] ?? 1);
    }else if(isSkillEquipped('ElecTenderizer')){
        damageModifier += SKILLS['ElecTenderizer'].basemodifier * (SKILL_VALUES['ElecTenderizer'] ?? 1);
    }
    if(isSkillMastered('HeadGames')){
        damageModifier += SKILL_VALUES.HeadGamesPercentage/100;
    }
    fireData.damageDistanceArray = fireData.damageDistanceArray.map(
        (damageStep) => {
            const baseDamage = damageStep.damage;
            let damage = baseDamage;
            let pointBlankMultiplier = 1;
            let distance = isSkillMastered('PointBlank')
                ? SKILLS['PointBlank'].Mdistancemodifier
                : SKILLS['PointBlank'].distancemodifier
            // Point Blank multiplies damage within its effective range.
            if (
                isSkillEquipped('PointBlank') &&
                damageStep.distance + rangeModifier <= distance
            ){const pointBlankModifier = isSkillMastered('PointBlank') 
                ? SKILLS['PointBlank'].masteredmodifier 
                : SKILLS['PointBlank'].basemodifier;
                pointBlankMultiplier = 1 + pointBlankModifier;
                damage *= damageModifier * pointBlankMultiplier;
            }else damage *= damageModifier;
            if(isSkillEquipped('CallingShotgun')){
                const CSvalue = SKILL_VALUES.CallingShotgun ?? 1;
                damageStep.distance *= 1+SKILLS['CallingShotgun'].modifier*CSvalue;
            }
            return {
                damage: damage,
                distance: damageStep.distance + rangeModifier,
                ...(fireData.pelletPopperInitialHits != null && {
                    pelletPopperDamagePerBonus: baseDamage * pelletPopperDamageScale * pointBlankMultiplier,
                }),
            };
        }
    )
        .filter((item, index, array) => !array.some(other =>
            other.distance === item.distance && other.damage > item.damage
        ))

        .filter((item, index, array) => {
        // Find all items with the same damage value
        const sameDamageItems = array.filter(x => x.damage === item.damage);
        // If there's only one item with this damage, keep it
        if (sameDamageItems.length === 1) return true;
        // If there are multiple items with this damage, keep the one with the longest distance
        return item.distance === Math.max(...sameDamageItems.map(x => x.distance));
    });

    if (isSkillEquipped('PointBlank')) {
             let distance = isSkillMastered('PointBlank')
                ? SKILLS['PointBlank'].Mdistancemodifier
                : SKILLS['PointBlank'].distancemodifier
            const pointBlankModifier = isSkillMastered('PointBlank') 
                ? SKILLS['PointBlank'].masteredmodifier 
                : SKILLS['PointBlank'].basemodifier;
        if (fireData.damageDistanceArray[0].distance > distance) {
            // Insert Point Blank's effective-range breakpoint at the start.
            fireData.damageDistanceArray.unshift({
                damage:
                    WEAPON_DATA[weapon].fireData.damageDistanceArray[0].damage *
                    (damageModifier * (1 + pointBlankModifier)),
                distance: distance,
                ...(fireData.pelletPopperInitialHits != null && {
                    pelletPopperDamagePerBonus: WEAPON_DATA[weapon].fireData
                        .damageDistanceArray[0].damage * pelletPopperDamageScale * (1 + pointBlankModifier),
                }),
            });
        } else if (fireData.damageDistanceArray[0].distance < distance) {
            // Insert Point Blank's effective-range breakpoint after the first step.
            const damage =
                WEAPON_DATA[weapon].fireData.damageDistanceArray[1].damage *
                (damageModifier * (1 + pointBlankModifier));

            fireData.damageDistanceArray.splice(1, 0, {
                damage: damage,
                distance: distance,
                ...(fireData.pelletPopperInitialHits != null && {
                    pelletPopperDamagePerBonus: WEAPON_DATA[weapon].fireData
                        .damageDistanceArray[1].damage * pelletPopperDamageScale * (1 + pointBlankModifier),
                }),
            });
            
            const uniqueDamageArray = [];
            const damageMap = {};
            
            for (let i = fireData.damageDistanceArray.length - 1; i >= 0; i--) {
                const item = fireData.damageDistanceArray[i];
                const roundedDamage = Math.round(item.damage * 100) / 100; // 四舍五入到小数点后两位
                
                if (!damageMap[roundedDamage] || damageMap[roundedDamage] < item.distance) {
                    damageMap[roundedDamage] = item.distance;
                    uniqueDamageArray.unshift(item);
                }
            }
            
            fireData.damageDistanceArray = uniqueDamageArray;
        }
        
    }
    if (attachments.includes('Perk_Critter') && luckOfDrawTriggered) {
        fireData.damageDistanceArray = fireData.damageDistanceArray.map((step) => ({
            ...step,
            damage: step.damage * 1.5,
        }));
    }
    fireData.sharpshooterInitialStacks = attachments.includes('Perk_Sharpshooter')
        ? Math.min(14, Math.max(0, Math.floor(sharpshooterCrits))) : null;
    if (fireData.sharpshooterInitialStacks > 0) {
        const multiplier = getSharpshooterMultiplier(fireData.sharpshooterInitialStacks);
        fireData.damageDistanceArray = fireData.damageDistanceArray.map((step) => ({
            ...step,
            damage: step.damage * multiplier,
        }));
    }
    fireData.triggerHappyEnabled = attachments.includes('Perk_Fool');
    fireData.sprayAndPrayEnabled = attachments.includes('Perk_LuckyShot');
    fireData.targetPracticeEnabled = attachments.includes('Perk_Superstar');
    fireData.targetPracticeInitiallyActive = fireData.targetPracticeEnabled && targetPracticeTriggered;
    fireData.hotLeadEnabled = attachments.includes('Perk_Bite');
    fireData.hotLeadBaseArmorPenetration = WEAPON_DATA[weapon].fireData.armorPenetration ?? 0;
    fireData.hotLeadBodyStacks = fireData.hotLeadEnabled
        ? normalizeHotLeadStacks(hotLeadBodyStacks) : 0;
    fireData.midasTouchEnabled = attachments.includes('Perk_Smith');
    fireData.midasTouchInitialStacks = fireData.midasTouchEnabled
        ? normalizeMidasTouchStacks(midasTouchCrits) : 0;
    fireData.criticalDamageMultiplierDistanceArray = fireData.criticalDamageMultiplierDistanceArray.map(
        (critStep) => {
            return {
                multiplier: critStep.multiplier,
                distance: critStep.distance + critrangeModifier,
            };
        }
    );
    // Long shot removes distance penalties on critical multipliers
    if (skills.includes('longShot')) {
        fireData.criticalDamageMultiplierDistanceArray = [
            {
                multiplier:
                    fireData.criticalDamageMultiplierDistanceArray[0]
                        .multiplier,
                distance:
                    fireData.criticalDamageMultiplierDistanceArray.reverse()[0]
                        .distance + critrangeModifier,
            },
        ];
    }

    fireData.fireType = fireData.fireType ?? 'Semi';
    fireData.roundsPerMinute = fireData.roundsPerMinute ?? 600;

    fireData.armorPenetration =
        (fireData.armorPenetration ?? 0) +
        convertAttributeModifier(
            'ArmorPenetration',
            attributeModifiers['ArmorPenetration'] ?? 0
        );
    if (weapon == 'MX63') {
        updatedWeapon.reloadTime = 4.4999995;
        updatedWeapon.reloadEmptyTime = 5.166667;
    }
    if (weapon == 'T32') {
        updatedWeapon.reloadTime = 1.4666667;
        updatedWeapon.reloadEmptyTime = 1.9999999;
    }


    if (isSkillEquipped('Rifleman')) {
        const rv = SKILL_VALUES.Rifleman ?? 1;
        fireData.armorPenetration += rv * (SKILLS.Rifleman?.modifier ?? 0.1);
        
        if (isSkillMastered('Rifleman')) {
            const reloadSpeedBonus = (SKILL_VALUES.Rifleman ?? 1) * (SKILLS.Rifleman?.reloadSpeedModifier ?? 0.025); // 将百分比转换为小数
            updatedWeapon.reloadTime /= (1 + reloadSpeedBonus); 
            updatedWeapon.reloadEmptyTime /= (1 + reloadSpeedBonus * 2); 
        }
    }
    if(isSkillMastered('SkullTrauma')){
        updatedWeapon.reloadTime /= (1 + SKILLS.SkullTrauma?.reloadSpeedModifier); // 将百分比转换为小数
        updatedWeapon.reloadEmptyTime /= (1 + SKILLS.SkullTrauma?.reloadSpeedModifier);
    }
    if(isSkillMastered('PremiumBag')){
        fireData.armorPenetration += SKILLS.PremiumBag.modifier ?? 2;
    }

    const viewKick = updatedWeapon.recoilData.viewKick;

    viewKick.initialNum = viewKick.initialNum ?? 3;

    let currentPoint = 0,
        initialRecoilOffsetX = 0,
        initialRecoilOffsetY = 0;

    const horizontalRecoilMultiplier =
        convertAttributeModifier(
            'HorizontalRecoil',
            (attributeModifiers['HorizontalRecoil'] ?? 0) +
                (attributeModifiers['OverallRecoil'] ?? 0)
        ) || 1;
    const verticalRecoilMultiplier =
        convertAttributeModifier(
            'VerticalRecoil',
            (attributeModifiers['VerticalRecoil'] ?? 0) +
                (attributeModifiers['OverallRecoil'] ?? 0)
        ) || 1;
    const initialRecoilMultiplier =
        convertAttributeModifier(
            'InitialRecoil',
            attributeModifiers['InitialRecoil'] ?? 0
        ) || 1;

    viewKick.recoilPattern = viewKick.recoilPattern.map((point) => {
        const pointX = point.x * horizontalRecoilMultiplier;
        const pointY = point.y * verticalRecoilMultiplier;

        if (currentPoint < viewKick.initialNum) {
            const offsetX = pointX * initialRecoilMultiplier;
            initialRecoilOffsetX = offsetX - pointX;

            const offsetY = pointY * initialRecoilMultiplier;
            initialRecoilOffsetY = offsetY - pointY;

            currentPoint++;

            return {
                x: offsetX,
                y: offsetY,
            };
        } else {
            return {
                x: pointX + initialRecoilOffsetX,
                y: pointY + initialRecoilOffsetY,
            };
        }
    });

    viewKick.loopStart = viewKick.loopStart ?? 0;
    viewKick.recoverWaitTime = viewKick.recoverWaitTime ?? 0;
    viewKick.hipfireMultiplier = viewKick.hipfireMultiplier ?? 1;

    const gunKick = updatedWeapon.recoilData.gunKick;

    const horizontalGunkickMultiplier =
        convertAttributeModifier(
            'HorizontalGunkick',
            (attributeModifiers['HorizontalGunkick'] ?? 0) +
                (attributeModifiers['OverallGunkick'] ?? 0)
        ) || 1;
    const verticalGunkickMultiplier =
        convertAttributeModifier(
            'VerticalGunkick',
            (attributeModifiers['VerticalGunkick'] ?? 0) +
                (attributeModifiers['OverallGunkick'] ?? 0)
        ) || 1;

    gunKick.verticalTop = {
        min: gunKick.verticalTop.min * verticalGunkickMultiplier || 0,
        max: gunKick.verticalTop.max * verticalGunkickMultiplier || 0,
    };
    gunKick.verticalBottom = {
        min: gunKick.verticalBottom.min * verticalGunkickMultiplier || 0,
        max: gunKick.verticalBottom.max * verticalGunkickMultiplier || 0,
    };
    gunKick.horizontalRight = {
        min: gunKick.horizontalRight.min * horizontalGunkickMultiplier || 0,
        max: gunKick.horizontalRight.max * horizontalGunkickMultiplier || 0,
    };
    gunKick.horizontalLeft = {
        min: gunKick.horizontalLeft.min * horizontalGunkickMultiplier || 0,
        max: gunKick.horizontalLeft.max * horizontalGunkickMultiplier || 0,
    };
    gunKick.verticalMultiplier = {
        start: gunKick.verticalMultiplier.start ?? 1,
        increment: gunKick.verticalMultiplier.increment ?? 0,
        max: gunKick.verticalMultiplier.max ?? 1,
        threshold: gunKick.verticalMultiplier.threshold ?? 1,
    };
    gunKick.horizontalMultiplier = {
        start: gunKick.horizontalMultiplier.start ?? 1,
        increment: gunKick.horizontalMultiplier.increment ?? 0,
        max: gunKick.horizontalMultiplier.max ?? 1,
        threshold: gunKick.horizontalMultiplier.threshold ?? 1,
    };

    // Bandaid fix for inaccurate reload notify times

    if (attributeModifiers['OverallReloadPlayRate']) {
        updatedWeapon.reloadTime /= convertAttributeModifier(
            'OverallReloadPlayRate',
            attributeModifiers['OverallReloadPlayRate']
        );

        updatedWeapon.reloadEmptyTime /= convertAttributeModifier(
            'OverallReloadPlayRate',
            attributeModifiers['OverallReloadPlayRate']
        );
    }

    if (attributeModifiers['OverallSwapSpeed']) {
        updatedWeapon.equipTime /= convertAttributeModifier(
            'OverallSwapSpeed',
            attributeModifiers['OverallSwapSpeed']
        );

        updatedWeapon.unequipTime /= convertAttributeModifier(
            'OverallSwapSpeed',
            attributeModifiers['OverallSwapSpeed']
        );
    }

    if (attributeModifiers['SprintExitPlayRate'])
        updatedWeapon.sprintExitTime /= convertAttributeModifier(
            'SprintExitPlayRate',
            attributeModifiers['SprintExitPlayRate']
        );

    return updatedWeapon;
}

/**
 * Convert an attribute modifier to a modifier that can be applied to stats
 * based on the attribute's mod data curve
 *
 * @param {string} attribute Attribute to convert
 * @param {number} modifier Attribute modifier
 * @returns {number} Stat modifier
 */
function convertAttributeModifier(attribute, modifier) {
    if (attribute == 'OverallSwapSpeed') attribute = 'EquipPlayRate';

    const attributeModifierCurve = CURVE_DATA[attribute];

    if (modifier == 0 || modifier == undefined) return 0;

    // Get points on the curve preceding and succeeding the attribute modifier

    const preceding = attributeModifierCurve.findLast((i) => {
        return modifier >= i.point;
    });
    const succeeding = attributeModifierCurve.find((i) => {
        return modifier <= i.point;
    });

    if (preceding == succeeding) return preceding.value;

    // Interpolate linearly between the preceding and succeeding points

    const gradient =
        (succeeding.value - preceding.value) /
        (succeeding.point - preceding.point);
    const intercept = preceding.value - gradient * preceding.point;

    return gradient * modifier + intercept;
}

/**
 * Calculate the amount of damage dealt through armour against a specific enemy
 *
 * @param {number} armorPenetration The weapon's armor penetration stat
 * @param {number} armorHardness The enemy's armor hardness stat
 * @returns The weapon's EAP against the enemy
 */
/*function effectiveArmorPenetration(armorPenetration, armorHardness) {
    return Math.max(0, Math.min(1, armorPenetration - armorHardness + 1));
}*/

/**
 * Calculate how many shots it would take to defeat an enemy
 *
 * @param {number} weaponDamage The weapon's current damage
 * @param {number} weaponCritMultiplier The weapon's current crit multiplier

 * @param {number} enemyHealth The enemy's health stat
 * @param {number} enemyArmor The enemy's armor stat
 */
/*function weaponShotsToKill(
    weaponDamage,
    weaponCritMultiplier,
    effectiveArmorPenetration,
    enemyHealth,
    enemyArmor
) {
    if (weaponCritMultiplier < 1) weaponCritMultiplier = 1;

    const critDamage = weaponDamage * weaponCritMultiplier;
    const apDamage = weaponDamage * effectiveArmorPenetration;
    const critApDamage = critDamage * effectiveArmorPenetration;

    const armorDamagePerShot = weaponDamage * (weaponCritMultiplier !== 1 ? armorCritMultiplier : 1);
    const shotsOnArmor = Math.min(
        Math.ceil(enemyArmor / armorDamagePerShot),
        Math.ceil(enemyHealth / critApDamage)
    );

    const remainingHealth = Math.max(
        0,
        Math.floor(enemyHealth - critApDamage * shotsOnArmor)
    );

    const shotsOnHealth = Math.ceil(remainingHealth / critDamage);

    if (weaponCritMultiplier > 1) {
        const overdamage =
            critDamage - (remainingHealth % critDamage || critDamage);
        const replaceableCrits = Math.min(
            shotsOnHealth,
            Math.floor(overdamage / (critDamage - weaponDamage))
        );

        const armorOverdamage =
            overdamage - replaceableCrits * (critDamage - weaponDamage) ||
            critApDamage - (enemyHealth % critApDamage || critApDamage);
        const replaceableArmoredCrits = Math.min(
            shotsOnArmor,
            Math.floor(
                armorOverdamage / (critApDamage - apDamage) || shotsOnArmor
            )
        );

        return {
            armoredCrits: shotsOnArmor - replaceableArmoredCrits,
            armoredNonCrits: replaceableArmoredCrits,
            unarmoredCrits: shotsOnHealth - replaceableCrits,
            unarmoredNonCrits: replaceableCrits,
            totalShots: shotsOnArmor + shotsOnHealth,
        };
    }

    return {
        armoredCrits: 0,
        armoredNonCrits: shotsOnArmor,
        unarmoredCrits: 0,
        unarmoredNonCrits: shotsOnHealth,
        totalShots: shotsOnArmor + shotsOnHealth,
    };
}*/

function weaponShotsToKillByArmorLayer(
    weaponDamage,
    weaponCritMultiplier,
    armorPenetration,
    enemyHealth,
    enemyArmor,
    armorlayer,
    enemyName = ''
) {
    
    if (weaponDamage <= 0) {
        return {
            totalShotsNonCrit: Infinity,
            totalShotsFullCrit: Infinity,
        };
    }
    if(enemyName ==='Bulldozer'&&isSkillEquipped('Sunburn')){
        weaponDamage/=(1+(SKILLS.Sunburn?.modifier ?? 0) * (SKILL_VALUES.Sunburn ?? 1))
    }
    if (enemyName === 'Drone') {
        weaponCritMultiplier = 1;
    }
    armorlayer = Math.max(0, Math.floor(armorlayer || 0));
    const penetrationThreshold = Math.floor(armorPenetration || 0);
    const layersToBreak = Math.max(armorlayer - penetrationThreshold, 0);
    const layerArmorValue = 80;
    const requiredArmorDamage = layerArmorValue * layersToBreak;
    let DamagetoArmor = 0, armorShots = 0, increment = 0, CrackedBonus = 0;
    const hardCastEquipped = equippedAttachments?.includes('Perk_Sabot');
    const hollowPointBonus = isSkillEquipped('HollowPointRounds')
        ? (equippedSkillsMastered?.has('HollowPointRounds')
            ? (SKILLS.HollowPointRounds.masteredmodifier ?? 0.4)
            : (SKILLS.HollowPointRounds.basemodifier ?? 0.15))
        : 0;
    let hardCastHealthDamage = 0;
    let hardCastKillShot = 0;
    let armorDamagePerShot = 0;
    if(weaponCritMultiplier !== 1){
        armorDamagePerShot = weaponDamage+weaponDamage * weaponCritMultiplier*0.54
    }else{
        armorDamagePerShot = weaponDamage
    }
    let DamagePercent = weaponDamage/(weaponDamage+weaponDamage * weaponCritMultiplier*0.54);
    const hgLevel = SKILL_VALUES.HeadGames ?? 1;
    if (weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames')&&isSkillEquipped('SkullTrauma')) {
        armorDamagePerShot *= 1 + (SKILLS.HeadGames?.modifier ?? 0) * hgLevel+(SKILLS.SkullTrauma?.modifier ?? 0.15);
    }else if(weaponCritMultiplier !== 1&&isSkillEquipped('SkullTrauma')){
        armorDamagePerShot *= 1+(SKILLS.SkullTrauma?.modifier ?? 0.15);
    }else if(weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames')){
        armorDamagePerShot *= 1+(SKILLS.HeadGames?.modifier ?? 0) * hgLevel;
    }

    // Hard Cast is calculated from the armor damage actually dealt by each shot.
    // Use the same normalization idea as armor overflow: convert armor-side damage
    // back into equivalent weapon damage, then apply Hard Cast, headshot and
    // Hollow Point health-damage multipliers. SMG Adept / Cracked are applied later
    // and intentionally do not scale Hard Cast.
    const baseArmorDamageForHardCast = weaponCritMultiplier !== 1
        ? weaponDamage + weaponDamage * weaponCritMultiplier * 0.54
        : weaponDamage;
    const hardCastDamagePercent = baseArmorDamageForHardCast > 0
        ? weaponDamage / baseArmorDamageForHardCast
        : 0;
    const hardCastArmorDamagePerFullHit = armorDamagePerShot;
    const getHardCastDamageForArmorHit = (actualArmorDamage) => {
        if (!hardCastEquipped || actualArmorDamage <= 0 || hardCastDamagePercent <= 0) {
            return 0;
        }
        const hardCastSourceDamage = actualArmorDamage * hardCastDamagePercent;
        return hardCastSourceDamage
            * 0.15
            * weaponCritMultiplier
            * (1 + hollowPointBonus);
    };
    /*let armorCritMultiplier = 1;
    const hgLevel = SKILL_VALUES.HeadGames ?? 1;
    if (weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames')&&isSkillEquipped('SkullTrauma')) {
        armorCritMultiplier *= 1 + (SKILLS.HeadGames?.modifier ?? 0) * hgLevel+(SKILLS.SkullTrauma?.modifier ?? 0.15);
    }else if(weaponCritMultiplier !== 1&&isSkillEquipped('SkullTrauma')){
        armorCritMultiplier *= 1+(SKILLS.SkullTrauma?.modifier ?? 0.15);
    }else if(weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames')){
        armorCritMultiplier *= 1+(SKILLS.HeadGames?.modifier ?? 0) * hgLevel;
    }

    // Default armor shots if no BreakingPoint: number of shots needed to do
    // requiredArmorDamage using armorDamagePerShot per shot
    let armorDamagePerShot =0;
    if(weaponCritMultiplier !== 1){
        armorDamagePerShot = weaponDamage * armorCritMultiplier
    }else{
        armorDamagePerShot = weaponDamage
    }*/
    if(isSkillEquipped('SMGAdept')) {
        const smgLevel = SKILL_VALUES.SMGAdept ?? 1;
        armorDamagePerShot *= (1 + (SKILLS.SMGAdept?.modifier ?? 0.02) * smgLevel);
    }
    // BreakingPoint behaviour (new): if equipped, each failed shot that does not
    // satisfy the penetration threshold will increase the weapon's armorPenetration
    // for the *next* shot by a fixed increment (base 0.05, mastered 0.15). We need
    // to simulate shot-by-shot because armor damage may reduce the effective
    // "layer" count (enemy armor divided into equal layers), and the penetration
    // increases only apply to subsequent shots.
    if (isSkillEquipped('BreakingPoint') || isSkillEquipped('Cracked')||isSkillEquipped('ArmorPiercing')) {
        if(isSkillEquipped('BreakingPoint')) {
            increment = equippedSkillsMastered?.has('BreakingPoint')
                ? (SKILLS.BreakingPoint.masteredmodifier ?? 0.15)
                : (SKILLS.BreakingPoint.basemodifier ?? 0.05);
        }

        // If armorlayer or enemyArmor are zero, no need to simulate
        if (armorlayer > 0 && enemyArmor > 0 && weaponDamage > 0) {
            // Preserve initial values
            const initialArmor = enemyArmor;
            const initialLayers = armorlayer;

            // layerValue: how much armor corresponds to one layer
            const layerValue = initialLayers > 0 ? initialArmor / initialLayers : 0;

            let currentArmor = initialArmor;
            let currentPen = armorPenetration ?? 0; // this will accumulate increments
            let currentLayers = initialLayers;
            let shots = 0,previousArmorLayers = currentLayers;
            

            // Simulate shots until either penetration floor reaches remaining
            // layer count (i.e. we can start penetrating), or armor is gone
            while (currentArmor > 0) {
                // If the current floored penetration already is sufficient to
                // bypass the remaining layers, we stop (no more armor shots)
                if (Math.floor(currentPen) >= currentLayers) break;
                previousArmorLayers = currentLayers;

                // This shot hits armor. Hard Cast uses only the armor that this
                // specific shot can actually remove, so the final partial armor hit
                // produces proportionally less Hard Cast damage.
                shots++;
                const hardCastArmorDamageThisShot = Math.min(
                    hardCastArmorDamagePerFullHit,
                    Math.max(0, currentArmor)
                );
                hardCastHealthDamage += getHardCastDamageForArmorHit(
                    hardCastArmorDamageThisShot
                );

                currentArmor -= armorDamagePerShot * (1 + CrackedBonus ?? 0);
                DamagetoArmor += armorDamagePerShot * (1 + CrackedBonus ?? 0);
                if(isSkillEquipped('ArmorPiercing')&&armorDamagePerShot>layerValue&&weaponCritMultiplier !== 1&&armorDamagePerShot<enemyArmor) {
                    currentArmor -= Math.floor(layerValue);
                    if(currentArmor<=0) {
                        currentArmor = 0
                        DamagetoArmor = enemyArmor
                    }else{
                        DamagetoArmor += Math.floor(layerValue)
                    }
                }
                if (hardCastHealthDamage >= enemyHealth) {
                    hardCastKillShot = shots;
                    break;
                }
                // After a shot that did not penetrate, BreakingPoint increases
                // the effective penetration for the *next* shot
                if(isSkillEquipped('BreakingPoint')) {
                    currentPen += Math.max(0, increment);
                }

                // Recompute layers from remaining armor (each layer has size layerValue)
                currentLayers = layerValue > 0 
                    ? Math.max(0, Math.ceil(currentArmor / layerValue)) 
                    : 0;
                if(isSkillEquipped('Cracked')) {
                    if(previousArmorLayers-currentLayers > 0) {
                        CrackedBonus += equippedSkillsMastered?.has('Cracked')
                        ? (SKILLS.Cracked?.masteredmodifier ?? 0.3)
                        : (SKILLS.Cracked?.basemodifier ?? 0.1);
                    }
                }

                // If after the shot the currentPen floored is sufficient, we stop
                if (Math.floor(currentPen) >= currentLayers) break;
                // Otherwise continue; the loop will end when we can penetrate or currentArmor <= 0
            }

            armorShots = shots;
        }
    } else {
        armorShots = requiredArmorDamage > 0 ? Math.ceil(requiredArmorDamage / armorDamagePerShot) : 0;
        DamagetoArmor = armorDamagePerShot * armorShots;

        // Accumulate Hard Cast shot-by-shot. The last armor shot may have less
        // armor available than a full hit, so its Hard Cast damage must be
        // recalculated from the armor actually removed by that shot.
        if (hardCastEquipped && enemyHealth > 0 && armorShots > 0) {
            let remainingArmorForHardCast = Math.max(0, enemyArmor);
            for (
                let shot = 1;
                shot <= armorShots && remainingArmorForHardCast > 0;
                shot++
            ) {
                const hardCastArmorDamageThisShot = Math.min(
                    hardCastArmorDamagePerFullHit,
                    remainingArmorForHardCast
                );
                hardCastHealthDamage += getHardCastDamageForArmorHit(
                    hardCastArmorDamageThisShot
                );

                remainingArmorForHardCast = Math.max(
                    0,
                    remainingArmorForHardCast - armorDamagePerShot
                );

                if (hardCastHealthDamage >= enemyHealth) {
                    hardCastKillShot = shot;
                    break;
                }
            }
        }
    }
    if (hardCastKillShot > 0) {
        return {
            armoredCrits: weaponCritMultiplier !== 1 ? hardCastKillShot : 0,
            armoredNonCrits: weaponCritMultiplier === 1 ? hardCastKillShot : 0,
            unarmoredCrits: 0,
            unarmoredNonCrits: 0,
            totalShots: hardCastKillShot,
        };
    }

    // If BreakingPoint was used we may have computed armorShots using an effective
    // armor-damage-per-shot; calculate overflow using that effective value if present.
    // Compute overflowDamage: only the portion of the last armor-shot that
    // exceeded the remaining armor spills into health. Note: with the
    // BreakingPoint per-shot increment behaviour, the penetration increase
    // applies to the next shot, so overflow only happens if a shot actually
    // reduced armor below zero.
    let overflowDamage = 0;
    if (armorShots > 0 && DamagetoArmor > enemyArmor) {
        // amount of armour actually removed by the shots is armorShots * weaponDamage
        // but the armour that existed to be removed was requiredArmorDamage when there
        // was no per-shot penetration change. To keep consistent, if BreakingPoint
        // was involved and the armour wasn't fully drained, overflow is 0. A simpler
        // and robust rule: overflowDamage equals max(0, armorShots * weaponDamage - requiredArmorDamage)
        // except when BreakingPoint increments allowed early termination without
        // consuming requiredArmorDamage (in which case requiredArmorDamage would be
        // larger than consumed armour) — that makes overflow negative which we clamp to 0.

        overflowDamage = Math.max(0, DamagetoArmor - enemyArmor);
        let baseCritMultiplier = weaponCritMultiplier;
        if (weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames') && isSkillEquipped('SkullTrauma')) {
            baseCritMultiplier /= (1 + (SKILLS.HeadGames?.modifier ?? 0) * hgLevel + (SKILLS.SkullTrauma?.modifier ?? 0.15));
        } else if (weaponCritMultiplier !== 1&&isSkillEquipped('SkullTrauma')) {
            baseCritMultiplier /= (1 + (SKILLS.SkullTrauma?.modifier ?? 0.15));
        } else if (weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames')) {
            baseCritMultiplier /= (1 + (SKILLS.HeadGames?.modifier ?? 0) * hgLevel);
        }
        if (weaponCritMultiplier !== 1&&isSkillEquipped('HeadGames')) {
            overflowDamage *= baseCritMultiplier*DamagePercent;
        }else if(weaponCritMultiplier !== 1&&isSkillEquipped('SkullTrauma')){
            overflowDamage *= baseCritMultiplier*DamagePercent;
        }else{
            overflowDamage *= weaponCritMultiplier*DamagePercent;
        }
    }
    let healthDamage = weaponDamage;
    if (hollowPointBonus > 0) {
        healthDamage *= (1 + hollowPointBonus);
        if (overflowDamage > 0) {
            overflowDamage *= (1 + hollowPointBonus);
        }
    }
    if (isSkillEquipped('Cracked')) {
        healthDamage *= (1 + CrackedBonus ?? 0);
    }
    const remainingHealthAfterOverflow = Math.max(
        0,
        enemyHealth - overflowDamage - hardCastHealthDamage
    );

    const nonCritHealthShots = Math.ceil(remainingHealthAfterOverflow / healthDamage);
    const fullCritHealthShots = Math.ceil(
        remainingHealthAfterOverflow / (healthDamage * weaponCritMultiplier)
    );


    if (weaponCritMultiplier !== 1) {
            return {
            armoredCrits: armorShots,
            armoredNonCrits: 0,
            unarmoredCrits: fullCritHealthShots,
            unarmoredNonCrits: 0,
            totalShots: armorShots + fullCritHealthShots,
            };

    }

    return {
        armoredCrits: 0,
        armoredNonCrits: armorShots,
        unarmoredCrits: 0,
        unarmoredNonCrits: nonCritHealthShots,
        totalShots: armorShots + nonCritHealthShots,
        //totalShotsNonCrit: armorShots + nonCritHealthShots,
        //totalShotsFullCrit: armorShots + fullCritHealthShots,
    };
}

function normalizePelletPopperHits(hits, projectiles = 1) {
    return Math.min(Math.max(1, Math.floor(projectiles)),
        Math.max(0, Math.floor(Number(hits) || 0)));
}

function getPelletPopperBonus(hits, projectiles = 1) {
    return PELLET_POPPER_MAX_BONUS * normalizePelletPopperHits(hits, projectiles) /
        Math.max(1, Math.floor(projectiles));
}

function updatePelletPopperState(hits, projectiles, shotTime) {
    const count = normalizePelletPopperHits(hits, projectiles);
    return { hits: count, expiresAt: count > 0 ? shotTime + PELLET_POPPER_DURATION : 0 };
}

function getSharpshooterMultiplier(stacks) {
    return 1 + Math.min(2, Math.max(0, stacks) * 0.15);
}

function getTriggerHappyMultiplier(stacks) {
    return 1 + Math.max(0, stacks) * TRIGGER_HAPPY_DAMAGE_PER_SHOT;
}

function getTargetPracticeDamageMultiplier(active) {
    return active ? 1 + TARGET_PRACTICE_DAMAGE_BONUS : 1;
}

function isSprayAndPrayActive(fireData, enemy) {
    return !!fireData.sprayAndPrayEnabled && enemy.displayName !== 'Bulldozer';
}

function normalizeHotLeadStacks(stacks) {
    const value = Number(stacks);
    return Number.isFinite(value)
        ? Math.min(HOT_LEAD_MAX_STACKS, Math.max(0, Math.floor(value))) : 0;
}

function getHotLeadDamageMultiplier(stacks) {
    return 1 + normalizeHotLeadStacks(stacks) * HOT_LEAD_DAMAGE_PER_STACK;
}

function getHotLeadArmorPenetration(stacks, basePenetration, configuredPenetration, breakingBonus = 0) {
    const base = Math.max(0, basePenetration);
    const baseMultiplier = Math.max(0,
        1 - normalizeHotLeadStacks(stacks) * HOT_LEAD_PENETRATION_LOSS_PER_STACK);
    // The perk reduces the original base stat; attachment and skill bonuses
    // (including Breaking Point accumulated during this target) stay separate.
    const additionalPenetration = configuredPenetration - base + breakingBonus;
    const penetration = base * baseMultiplier + additionalPenetration;
    // Keep exact integer thresholds from falling below an armor layer because
    // of floating-point noise (for example, 5 * (1 - 6 * 0.1)).
    return Math.max(0, Number(penetration.toFixed(12)));
}

function normalizeMidasTouchStacks(stacks) {
    const value = Number(stacks);
    return Number.isFinite(value)
        ? Math.min(MIDAS_TOUCH_MAX_STACKS, Math.max(0, Math.floor(value))) : 0;
}

function getMidasTouchPenetrationBonus(stacks) {
    return Math.min(MIDAS_TOUCH_MAX_PENETRATION_BONUS,
        normalizeMidasTouchStacks(stacks) * MIDAS_TOUCH_PENETRATION_PER_CRIT);
}

function getDynamicArmorPenetration(fireData, hotLeadStacks, midasStacks, breakingBonus = 0) {
    const configuredPenetration = Number(fireData.armorPenetration ?? 0);
    const penetration = fireData.hotLeadEnabled
        ? getHotLeadArmorPenetration(hotLeadStacks,
            fireData.hotLeadBaseArmorPenetration ?? configuredPenetration,
            configuredPenetration, breakingBonus)
        : configuredPenetration + breakingBonus;
    const midasBonus = fireData.midasTouchEnabled
        ? getMidasTouchPenetrationBonus(midasStacks) : 0;
    return Math.max(0, Number((penetration + midasBonus).toFixed(12)));
}

// Resolve each fired round's critical damage and penetration before its pellets.
// Critical-hit perks update only after that round has finished.
function weaponShotsToKillWithDynamicPenetration(weapon, enemy, headshots, weaponCritMultiplier,
    damageForProjectile, visorDamage) {
    const fireData = weapon.fireData;
    const sprayAndPrayActive = isSprayAndPrayActive(fireData, enemy);
    const projectiles = Math.max(1, Math.floor(fireData.projectilesPerFiredRound ?? 1));
    const naturalCriticalDamage = headshots && enemy.displayName !== 'Drone' && weaponCritMultiplier !== 1;
    if (enemy.displayName === 'Drone' && !sprayAndPrayActive) weaponCritMultiplier = 1;
    let stacks = fireData.hotLeadEnabled ? normalizeHotLeadStacks(fireData.hotLeadBodyStacks) : 0;
    let midasStacks = fireData.midasTouchEnabled ? normalizeMidasTouchStacks(fireData.midasTouchInitialStacks) : 0;
    const magazineSize = Math.max(1, Math.floor(fireData.ammoLoaded ?? 1));
    let expiresAt = stacks > 0 ? HOT_LEAD_DURATION : 0;
    let targetPracticeExpiresAt = fireData.targetPracticeInitiallyActive ? TARGET_PRACTICE_DURATION : 0;
    let rounds = 0, armoredCrits = 0, armoredNonCrits = 0,
        unarmoredCrits = 0, unarmoredNonCrits = 0, visorShots = 0;
    const hasVisor = enemy.displayName === 'Bulldozer' || enemy.displayName === 'Shield';
    const result = () => ({
        armoredCrits, armoredNonCrits, unarmoredCrits, unarmoredNonCrits,
        totalShots: rounds,
        ...(hasVisor && { visorShots,
            nonVisorShots: armoredCrits + armoredNonCrits + unarmoredCrits + unarmoredNonCrits }),
    });
    const impossible = () => {
        rounds = Infinity;
        if (naturalCriticalDamage && !sprayAndPrayActive) unarmoredCrits = Infinity;
        else unarmoredNonCrits = Infinity;
        return result();
    };
    if (!(damageForProjectile(0) > 0)) return impossible();

    const hollowPointBonus = isSkillEquipped('HollowPointRounds')
        ? (isSkillMastered('HollowPointRounds')
            ? (SKILLS.HollowPointRounds.masteredmodifier ?? 0.4)
            : (SKILLS.HollowPointRounds.basemodifier ?? 0.15)) : 0;
    const criticalArmorBonus = 1 + (isSkillEquipped('HeadGames')
            ? (SKILLS.HeadGames?.modifier ?? 0) * (SKILL_VALUES.HeadGames ?? 1) : 0)
            + (isSkillEquipped('SkullTrauma') ? (SKILLS.SkullTrauma?.modifier ?? 0.15) : 0);
    const smgArmorBonus = isSkillEquipped('SMGAdept')
        ? 1 + (SKILLS.SMGAdept?.modifier ?? 0.02) * (SKILL_VALUES.SMGAdept ?? 1) : 1;
    const hardCastEquipped = equippedAttachments.includes('Perk_Sabot');
    const layers = Math.max(0, Math.floor(enemy.armorLayer || 0));
    const layerValue = layers > 0 ? enemy.armor / layers : 0;
    const armorTolerance = Math.max(1, enemy.armor, 80 * layers) * Number.EPSILON * 16;
    const healthTolerance = Math.max(1, enemy.health) * Number.EPSILON * 16;
    const visorTolerance = Math.max(1, enemy.visorArmor ?? 0) * Number.EPSILON * 16;
    const advancedArmor = (fireData.midasTouchEnabled && (naturalCriticalDamage || sprayAndPrayActive)) || isSkillEquipped('BreakingPoint') ||
        isSkillEquipped('Cracked') || isSkillEquipped('ArmorPiercing');
    const penetrationIncrement = isSkillEquipped('BreakingPoint')
        ? (isSkillMastered('BreakingPoint')
            ? (SKILLS.BreakingPoint.masteredmodifier ?? 0.15)
            : (SKILLS.BreakingPoint.basemodifier ?? 0.05)) : 0;
    let remainingHealth = enemy.health, remainingArmor = enemy.armor;
    let remainingLayers = layers, remainingVisor = enemy.visorArmor ?? 0;
    let damageToArmor = 0, processedOverflow = 0, crackedBonus = 0, breakingBonus = 0;
    let sharpStartingStacks = fireData.sharpshooterInitialStacks;
    let sharpStackOffset = 0;
    let mixedSharpStacks = sharpStartingStacks ?? 0;
    let pelletPopperState = updatePelletPopperState(
        fireData.pelletPopperInitialHits ?? 0, projectiles, 0);

    while (remainingHealth > healthTolerance) {
        if (rounds > 0 && rounds % magazineSize === 0) midasStacks = 0;
        const shotTime = timeToKill(weapon, rounds + 1);
        const pelletPopperTolerance = Math.max(1, shotTime, pelletPopperState.expiresAt) * Number.EPSILON * 16;
        const pelletPopperBonus = shotTime < pelletPopperState.expiresAt - pelletPopperTolerance
            ? getPelletPopperBonus(pelletPopperState.hits, projectiles) : 0;
        let pelletPopperRoundHits = 0;
        const timeTolerance = Math.max(1, shotTime, expiresAt) * Number.EPSILON * 16;
        if (stacks > 0 && shotTime >= expiresAt - timeTolerance) stacks = 0;
        const targetPracticeTolerance = Math.max(1, shotTime, targetPracticeExpiresAt) * Number.EPSILON * 16;
        const targetPracticeActive = fireData.targetPracticeEnabled &&
            shotTime < targetPracticeExpiresAt - targetPracticeTolerance;
        const damageMultiplier = (fireData.hotLeadEnabled ? getHotLeadDamageMultiplier(stacks) : 1) *
            getTargetPracticeDamageMultiplier(targetPracticeActive);
        const shotPenetration = getDynamicArmorPenetration(fireData, stacks, midasStacks, breakingBonus);
        const hitsVisor = headshots && remainingVisor > visorTolerance &&
            (enemy.displayName === 'Bulldozer' ||
                (enemy.displayName === 'Shield' && shotPenetration < enemy.visorArmorHardness - 0.99));
        // Count fired rounds across armor, health and reloads; pellets share
        // one trigger. A forced critical hit still follows the selected aim.
        const forcedCritical = sprayAndPrayActive &&
            (rounds + 1) % SPRAY_AND_PRAY_SHOT_INTERVAL === 0;
        const isCriticalDamage = naturalCriticalDamage || forcedCritical;
        const shotCritMultiplier = isCriticalDamage ? weaponCritMultiplier : 1;
        const headshotArmorBonus = isCriticalDamage ? criticalArmorBonus : 1;
        const baseArmorMultiplier = isCriticalDamage ? 1 + shotCritMultiplier * 0.54 : 1;
        let triggeredCritical = false;
        let penetratedCritical = false;

        // Every pellet from this round uses the state before this round. A
        // successful critical round grants one stack only after it is resolved.
        for (let pellet = 0; pellet < projectiles && remainingHealth > healthTolerance; pellet++) {
            const index = rounds * projectiles + pellet;
            let damage = damageForProjectile(index, sharpStartingStacks, sharpStackOffset,
                !(hitsVisor && enemy.displayName === 'Shield'),
                sprayAndPrayActive ? mixedSharpStacks : undefined, pelletPopperBonus) * damageMultiplier;
            if (!(damage > 0)) return impossible();
            pelletPopperRoundHits++;
            if (hitsVisor) {
                remainingVisor -= visorDamage(damage);
                visorShots++;
                if (enemy.displayName === 'Bulldozer') triggeredCritical = true;
                // As in the existing calculator, a visor-breaking round does
                // not also deliver its unused pellets to the enemy's health.
                if (remainingVisor <= visorTolerance) break;
                continue;
            }
            if (enemy.displayName === 'Bulldozer' && isSkillEquipped('Sunburn')) {
                damage /= 1 + (SKILLS.Sunburn?.modifier ?? 0) * (SKILL_VALUES.Sunburn ?? 1);
            }
            const effectivePenetration = getDynamicArmorPenetration(fireData, stacks, midasStacks, breakingBonus);
            const requiredArmorDamage = 80 * Math.max(layers - Math.floor(effectivePenetration), 0);
            const hitsArmor = advancedArmor
                ? layers > 0 && remainingArmor > armorTolerance && Math.floor(effectivePenetration) < remainingLayers
                : damageToArmor < requiredArmorDamage - armorTolerance;

            if (hitsArmor) {
                if (isCriticalDamage) armoredCrits++;
                else armoredNonCrits++;
                const hardCastArmorDamage = damage * baseArmorMultiplier * headshotArmorBonus;
                const armorDamageBeforeCracked = hardCastArmorDamage * smgArmorBonus;
                if (hardCastEquipped) {
                    const actualArmorHit = Math.min(hardCastArmorDamage, Math.max(0, remainingArmor));
                    remainingHealth -= actualArmorHit / baseArmorMultiplier * 0.15 *
                        shotCritMultiplier * (1 + hollowPointBonus);
                }
                const previousLayers = remainingLayers;
                const armorDamage = armorDamageBeforeCracked * (1 + crackedBonus);
                remainingArmor -= armorDamage;
                damageToArmor += armorDamage;
                if (isSkillEquipped('ArmorPiercing') && armorDamageBeforeCracked > layerValue &&
                    isCriticalDamage && armorDamageBeforeCracked < enemy.armor) {
                    remainingArmor -= Math.floor(layerValue);
                    if (remainingArmor <= 0) {
                        remainingArmor = 0;
                        damageToArmor = enemy.armor;
                    } else {
                        damageToArmor += Math.floor(layerValue);
                    }
                }
                const totalOverflow = Math.max(0, damageToArmor - enemy.armor);
                // Retain the existing armor-phase formula for Double-Cross.
                const armorPhaseContinues = advancedArmor
                    ? remainingArmor > armorTolerance &&
                        Math.floor(effectivePenetration + Math.max(0, penetrationIncrement)) <
                        Math.max(0, Math.ceil((remainingArmor - armorTolerance) / layerValue))
                    : damageToArmor < requiredArmorDamage - armorTolerance;
                const deferOverflow = fireData.pelletPopperInitialHits != null && armorPhaseContinues;
                const newOverflow = deferOverflow ? 0 : Math.max(0, totalOverflow - processedOverflow);
                remainingHealth -= newOverflow * shotCritMultiplier / headshotArmorBonus /
                    (1 + shotCritMultiplier * 0.54) * (1 + hollowPointBonus);
                if (!deferOverflow) processedOverflow = Math.max(processedOverflow, totalOverflow);
                breakingBonus += Math.max(0, penetrationIncrement);
                remainingLayers = layerValue > 0
                    ? Math.max(0, Math.ceil((remainingArmor - armorTolerance) / layerValue)) : 0;
                if (isSkillEquipped('Cracked') && previousLayers > remainingLayers) {
                    crackedBonus += isSkillMastered('Cracked')
                        ? (SKILLS.Cracked?.masteredmodifier ?? 0.3)
                        : (SKILLS.Cracked?.basemodifier ?? 0.1);
                }
            } else {
                if (isCriticalDamage) unarmoredCrits++;
                else unarmoredNonCrits++;
                remainingHealth -= damage * shotCritMultiplier *
                    (1 + hollowPointBonus) * (1 + crackedBonus);
                if (isCriticalDamage && remainingArmor > armorTolerance && remainingLayers > 0) {
                    penetratedCritical = true;
                }
            }
            if (isCriticalDamage) triggeredCritical = true;
        }
        rounds++;
        if (fireData.pelletPopperInitialHits != null) {
            // A visor-breaking round still grants the full pellet bonus for the next round.
            pelletPopperState = updatePelletPopperState(
                hitsVisor ? projectiles : pelletPopperRoundHits, projectiles, shotTime);
        }
        if (hitsVisor && enemy.displayName === 'Shield') {
            sharpStartingStacks = 0;
            sharpStackOffset = rounds * projectiles;
        }
        if (sprayAndPrayActive && fireData.sharpshooterInitialStacks != null) {
            mixedSharpStacks = triggeredCritical ? Math.min(14, mixedSharpStacks + 1) : 0;
        }
        if (triggeredCritical) {
            if (fireData.targetPracticeEnabled) {
                targetPracticeExpiresAt = shotTime + TARGET_PRACTICE_DURATION;
            }
            if (fireData.hotLeadEnabled) {
                stacks = Math.min(HOT_LEAD_MAX_STACKS, stacks + 1);
                expiresAt = shotTime + HOT_LEAD_DURATION;
            }
            if (fireData.midasTouchEnabled) {
                midasStacks = Math.min(MIDAS_TOUCH_MAX_STACKS, midasStacks + 1);
            }
        }
        if (fireData.midasTouchEnabled && penetratedCritical) {
            const removedArmor = Math.min(layerValue, Math.max(0, remainingArmor));
            remainingArmor -= removedArmor;
            damageToArmor += removedArmor;
            remainingLayers = Math.max(0, remainingLayers - 1);
            if (isSkillEquipped('Cracked') && removedArmor > armorTolerance) {
                crackedBonus += isSkillMastered('Cracked')
                    ? (SKILLS.Cracked?.masteredmodifier ?? 0.3)
                    : (SKILLS.Cracked?.basemodifier ?? 0.1);
            }
        }
    }
    return result();
}

// Variable-damage counterpart of weaponShotsToKillByArmorLayer. The existing
// armor, overflow and skill formulas are retained, while damage is read anew
// for each projectile. Callers group projectiles into one fired round.
function weaponShotsToKillPerShot(
    damageForProjectile,
    weaponCritMultiplier,
    armorPenetration,
    enemyHealth,
    enemyArmor,
    armorlayer,
    enemyName = ''
) {
    if (enemyName === 'Drone') weaponCritMultiplier = 1;
    const isCritical = weaponCritMultiplier !== 1;
    let armorShots = 0, healthShots = 0;
    const result = () => ({
        armoredCrits: isCritical ? armorShots : 0,
        armoredNonCrits: isCritical ? 0 : armorShots,
        unarmoredCrits: isCritical ? healthShots : 0,
        unarmoredNonCrits: isCritical ? 0 : healthShots,
        totalShots: armorShots + healthShots,
    });
    if (!(damageForProjectile(0) > 0)) {
        healthShots = Infinity;
        return result();
    }

    const hollowPointBonus = isSkillEquipped('HollowPointRounds')
        ? (isSkillMastered('HollowPointRounds')
            ? (SKILLS.HollowPointRounds.masteredmodifier ?? 0.4)
            : (SKILLS.HollowPointRounds.basemodifier ?? 0.15)) : 0;
    const headshotArmorBonus = isCritical
        ? 1 + (isSkillEquipped('HeadGames')
            ? (SKILLS.HeadGames?.modifier ?? 0) * (SKILL_VALUES.HeadGames ?? 1) : 0)
            + (isSkillEquipped('SkullTrauma') ? (SKILLS.SkullTrauma?.modifier ?? 0.15) : 0)
        : 1;
    const baseArmorMultiplier = isCritical ? 1 + weaponCritMultiplier * 0.54 : 1;
    const smgArmorBonus = isSkillEquipped('SMGAdept')
        ? 1 + (SKILLS.SMGAdept?.modifier ?? 0.02) * (SKILL_VALUES.SMGAdept ?? 1) : 1;
    const hardCastEquipped = equippedAttachments.includes('Perk_Sabot');
    const readHit = (index) => {
        let damage = damageForProjectile(index);
        if (enemyName === 'Bulldozer' && isSkillEquipped('Sunburn')) {
            damage /= 1 + (SKILLS.Sunburn?.modifier ?? 0) * (SKILL_VALUES.Sunburn ?? 1);
        }
        const hardCastArmorDamage = damage * baseArmorMultiplier * headshotArmorBonus;
        return { damage, hardCastArmorDamage, armorDamage: hardCastArmorDamage * smgArmorBonus };
    };

    const layers = Math.max(0, Math.floor(armorlayer || 0));
    const requiredArmorDamage = 80 * Math.max(layers - Math.floor(armorPenetration || 0), 0);
    const armorTolerance = Math.max(1, enemyArmor, requiredArmorDamage) * Number.EPSILON * 16;
    const healthTolerance = Math.max(1, enemyHealth) * Number.EPSILON * 16;
    const layerValue = layers > 0 ? enemyArmor / layers : 0;
    const advancedArmor = isSkillEquipped('BreakingPoint') ||
        isSkillEquipped('Cracked') || isSkillEquipped('ArmorPiercing');
    const penetrationIncrement = isSkillEquipped('BreakingPoint')
        ? (isSkillMastered('BreakingPoint')
            ? (SKILLS.BreakingPoint.masteredmodifier ?? 0.15)
            : (SKILLS.BreakingPoint.basemodifier ?? 0.05)) : 0;
    let remainingArmor = enemyArmor, remainingLayers = layers;
    let currentPenetration = armorPenetration ?? 0;
    let damageToArmor = 0, crackedBonus = 0, hardCastHealthDamage = 0;
    const needsArmorHit = () => advancedArmor
        ? layers > 0 && remainingArmor > armorTolerance && Math.floor(currentPenetration) < remainingLayers
        : damageToArmor < requiredArmorDamage - armorTolerance;

    while (needsArmorHit()) {
        const hit = readHit(armorShots);
        armorShots++;
        if (hardCastEquipped) {
            const actualArmorHit = Math.min(hit.hardCastArmorDamage, Math.max(0, remainingArmor));
            hardCastHealthDamage += actualArmorHit / baseArmorMultiplier * 0.15 *
                weaponCritMultiplier * (1 + hollowPointBonus);
        }
        const previousLayers = remainingLayers;
        const armorDamage = hit.armorDamage * (1 + crackedBonus);
        remainingArmor -= armorDamage;
        damageToArmor += armorDamage;
        if (isSkillEquipped('ArmorPiercing') && hit.armorDamage > layerValue &&
            isCritical && hit.armorDamage < enemyArmor) {
            remainingArmor -= Math.floor(layerValue);
            if (remainingArmor <= 0) {
                remainingArmor = 0;
                damageToArmor = enemyArmor;
            } else {
                damageToArmor += Math.floor(layerValue);
            }
        }
        if (hardCastEquipped && hardCastHealthDamage >= enemyHealth - healthTolerance) return result();
        currentPenetration += Math.max(0, penetrationIncrement);
        remainingLayers = layerValue > 0
            ? Math.max(0, Math.ceil((remainingArmor - armorTolerance) / layerValue)) : 0;
        if (isSkillEquipped('Cracked') && previousLayers > remainingLayers) {
            crackedBonus += isSkillMastered('Cracked')
                ? (SKILLS.Cracked?.masteredmodifier ?? 0.3)
                : (SKILLS.Cracked?.basemodifier ?? 0.1);
        }
    }

    // Normalize the last armor hit's overflow using the same factors as the
    // fixed-damage calculator. Cracked's accumulated bonus applies to health.
    let overflowDamage = Math.max(0, damageToArmor - enemyArmor);
    overflowDamage *= weaponCritMultiplier / headshotArmorBonus /
        (1 + weaponCritMultiplier * 0.54) * (1 + hollowPointBonus);
    let remainingHealth = Math.max(0, enemyHealth - hardCastHealthDamage - overflowDamage);
    while (remainingHealth > healthTolerance) {
        const hit = readHit(armorShots + healthShots);
        remainingHealth -= hit.damage * weaponCritMultiplier *
            (1 + hollowPointBonus) * (1 + crackedBonus);
        healthShots++;
    }
    return result();
}

let equippedSkills = [],
    equippedSkillsMastered = new Set(),
    equippedAttachments = [];

const weaponClasses = [
    'Assault Rifle',
    'Marksman',
    'Shotgun',
    'Pistol',
    'Revolver',
    'SMG',
    'LMG',
];

const sortedWeapons = Object.keys(WEAPON_DATA).sort((a, b) => {
    return (
        weaponClasses.indexOf(WEAPON_DATA[a].class) -
            weaponClasses.indexOf(WEAPON_DATA[b].class) ||
        WEAPON_DATA[a].dlc - WEAPON_DATA[b].dlc
    );
});

function isSecondaryWeapon(weaponId) {
    const weapon = WEAPON_DATA[weaponId];
    if (!weapon) return false;
    if (weapon.slot) return weapon.slot === 'secondary';
    if (weapon.category === 'Dual') return false;
    return ['Pistol', 'Revolver'].includes(weapon.class) ||
        weapon.displayIcon?.source?.includes('WeaponsSecondary');
}

function getAvailableWeaponPerks(weaponId) {
    const slot = WEAPON_DATA[weaponId]?.modularConfiguration?.perk1;
    return slot ? [slot.defaultPart, ...(slot.uniqueParts ?? [])].filter(Boolean) : [];
}

function hasPersistentDamageEffect(perk) {
    const effect = ATTACHMENT_DATA[perk]?.persistentDamageEffect;
    return effect && (
        Number.isFinite(effect.flatBonus) ||
        (effect.perAmmoPickup > 0 && Number.isFinite(effect.maxBonus))
    );
}

function getMaxAmmoPickups(perk) {
    const effect = ATTACHMENT_DATA[perk].persistentDamageEffect;
    return Math.ceil(effect.maxBonus / effect.perAmmoPickup);
}

let selectedSecondaryPerk = '';
let secondaryAmmoFeedPickups = 0;

function getEligibleSecondaryPerks() {
    return [...new Set(Object.keys(WEAPON_DATA)
        .filter(isSecondaryWeapon)
        .flatMap(getAvailableWeaponPerks)
        .filter((perk) => ATTACHMENT_DATA[perk]?.perkType === 'persistent' &&
            hasPersistentDamageEffect(perk)))];
}

function getSecondaryDamagePerk(currentWeapon) {
    return !isSecondaryWeapon(currentWeapon) &&
        getEligibleSecondaryPerks().includes(selectedSecondaryPerk)
        ? selectedSecondaryPerk : null;
}

function populateWeaponSelector() {
    const weaponSelector = document.querySelector('#weapon-list');
    const selectableWeaponTemplate = document
        .querySelector('template.selectable-weapon')
        .cloneNode(true);
    document.querySelector('template.selectable-weapon').remove();

    for (const weapon of sortedWeapons) {
        const selectableWeapon = weaponSelector.appendChild(
            document.createElement('div')
        );

        selectableWeapon.innerHTML = selectableWeaponTemplate.innerHTML;
        selectableWeapon.classList = ['selectable-weapon'];
        selectableWeapon.style = `
            --image-x-offset: ${
                WEAPON_DATA[weapon].displayIcon.offset.x * -1
            }px;
            --image-y-offset: ${
                WEAPON_DATA[weapon].displayIcon.offset.y * -1
            }px;
            --image-url: url("images/${
                WEAPON_DATA[weapon].displayIcon.source
            }");
        `;

        const weaponInput = selectableWeapon.children[0];
        const weaponName = selectableWeapon.children[1];
        const weaponDLC = selectableWeapon.children[2];

        const id = weapon.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();

        weaponInput.id = id;
        weaponInput.value = weapon;

        weaponName.innerHTML = WEAPON_DATA[weapon].displayName;
        weaponName.setAttribute('for', id);

        setLocalizationAttributes(
            weaponDLC,
            'dlc-' + WEAPON_DATA[weapon].dlc
        );
        weaponDLC.setAttribute('for', id);

        weaponInput.addEventListener('change', (event) => {
            // Secondary weapon perks are tied to the current primary-weapon loadout.
            // Switching weapons should always unequip them instead of carrying the
            // previous weapon's secondary perk selection into the new loadout.
            selectedSecondaryPerk = '';
            secondaryAmmoFeedPickups = 0;

            populateLoadout(event.target.value);
            updateStatsAfterChange();
        });

        if (weapon == 'CAR4') weaponInput.checked = true;
    }

    populateLoadout('CAR4');
    updateStatsAfterChange();
}

const tooltip = document.querySelector('#tooltip');

function showTooltip(left, top, tooltipBody) {
    tooltip.innerHTML = tooltipBody;

    const desiredLeft = parseFloat(left);
    const desiredTop = parseFloat(top);
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;

    tooltip.style.left = desiredLeft + 'px';
    tooltip.style.top = desiredTop + 'px';
    tooltip.style.visibility = 'hidden';

    const height = tooltip.offsetHeight || 0;
    const margin = 35;
    const adjustedTop = desiredTop + height + margin > viewportHeight 
        ? desiredTop - height - margin 
        : desiredTop;

    tooltip.style.top = adjustedTop + 'px';
    tooltip.style.visibility = 'visible';
}

const skillSelector = document.querySelector(
    '#skill-selector .loadout-category-container'
);
const skillTemplate = document.querySelector('template.skill').cloneNode(true);
document.querySelector('template.skill').remove();

const defaultSkillIcons = 'sydch';
let skillIcons = defaultSkillIcons;
if (localStorage.getItem('icons')) skillIcons = localStorage.getItem('icons');

/**
 * 创建技能数值计数器
 * @param {HTMLElement} selectableSkill - 技能容器元素
 * @param {string} skillName - 技能名称
 * @param {string} counterClass - 计数器CSS类名
 * @param {string} valueClass - 值显示元素CSS类名
 * @param {string} minusClass - 减少按钮CSS类名
 * @param {string} plusClass - 增加按钮CSS类名
 * @param {number} minValue - 最小值
 * @param {number} maxValue - 最大值
 * @param {boolean} hasModeButtons - 是否有模式切换按钮（仅Bullseye）
 */
function updateSMGeniusCounterMaxValue() {
    const smGeniusSkill = document.querySelector('.skill input[value="SMGenius"]');
    if (!smGeniusSkill) return;

    const isMastered = equippedSkillsMastered.has('SMGenius');
    const newMaxValue = isMastered ? SKILLS.SMGenius.masteredMaxValue : SKILLS.SMGenius.baseMaxValue;

    const counter = smGeniusSkill.closest('.skill').querySelector('.SMGenius-counter');
    if (!counter) return;

    const minusBtn = counter.querySelector('.SMGenius-minus');
    const plusBtn = counter.querySelector('.SMGenius-plus');
    const valueSpan = counter.querySelector('.SMGenius-value');

    if (!minusBtn || !plusBtn || !valueSpan) return;

    // Remove existing event listeners to avoid duplication
    const newMinusBtn = minusBtn.cloneNode(true);
    minusBtn.parentNode.replaceChild(newMinusBtn, minusBtn);

    const newPlusBtn = plusBtn.cloneNode(true);
    plusBtn.parentNode.replaceChild(newPlusBtn, plusBtn);

    // Update the plus button click handler with the new max value
    newPlusBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const cur = SKILL_VALUES.SMGenius ?? 1;
        const next = Math.min(newMaxValue, cur + 1);
        SKILL_VALUES.SMGenius = next;
        valueSpan.textContent = next;
        if (equippedSkills.includes('SMGenius')) {
            updateStatsAfterChange();
        }
    });

    // Update the minus button click handler to ensure it doesn't go below 1
    newMinusBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const cur = SKILL_VALUES.SMGenius ?? 1;
        const next = Math.max(1, cur - 1);
        SKILL_VALUES.SMGenius = next;
        valueSpan.textContent = next;
        if (equippedSkills.includes('SMGenius')) {
            updateStatsAfterChange();
        }
    });

    // Ensure current value doesn't exceed the new max value
    const currentValue = SKILL_VALUES.SMGenius ?? 1;
    if (currentValue > newMaxValue) {
        SKILL_VALUES.SMGenius = newMaxValue;
        valueSpan.textContent = newMaxValue;
        if (equippedSkills.includes('SMGenius')) {
            updateStatsAfterChange();
        }
    }
}

function createSkillCounter(selectableSkill, skillName, counterClass, valueClass, minusClass, plusClass, minValue = 1, maxValue = 12, hasModeButtons = false) {
    let counter = selectableSkill.querySelector(`.${counterClass}`);

    if (!counter) {
        counter = document.createElement('div');
        counter.className = counterClass;
        counter.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:4px;margin-top:-3px;width:4.536em;height:1.6em;padding:0 0.15em;box-sizing:border-box;';

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.className = minusClass;
        minus.textContent = '-';
        minus.style.cssText = 'min-width:16px;padding:0;border-radius:3px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:inherit;cursor:pointer;height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:0.9em;line-height:1;';

        const valueSpan = document.createElement('span');
        valueSpan.className = valueClass;
        valueSpan.style.cssText = 'min-width:12px;text-align:center;display:inline-block;font-size:0.85em;line-height:1;';
        valueSpan.textContent = SKILL_VALUES[skillName] ?? 1;

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.className = plusClass;
        plus.textContent = '+';
        plus.style.cssText = 'min-width:16px;padding:0;border-radius:3px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:inherit;cursor:pointer;height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:0.9em;line-height:1;';

        const stopEvent = (ev) => {
            ev.stopPropagation();
        };

        minus.addEventListener('click', (ev) => {
            stopEvent(ev);
            const cur = SKILL_VALUES[skillName] ?? 1;
            const next = Math.max(minValue, cur - 1);
            SKILL_VALUES[skillName] = next;
            valueSpan.textContent = next;
            if (equippedSkills.includes(skillName)) {
                updateStatsAfterChange();
            }
        });

        plus.addEventListener('click', (ev) => {
            stopEvent(ev);
            const cur = SKILL_VALUES[skillName] ?? 1;
            const next = Math.min(maxValue, cur + 1);
            SKILL_VALUES[skillName] = next;
            valueSpan.textContent = next;
            if (equippedSkills.includes(skillName)) {
                updateStatsAfterChange();
            }
        });

        minus.addEventListener('contextmenu', (ev) => ev.stopPropagation());
        plus.addEventListener('contextmenu', (ev) => ev.stopPropagation());

        counter.appendChild(minus);
        counter.appendChild(valueSpan);
        counter.appendChild(plus);

        selectableSkill.appendChild(counter);

        if (hasModeButtons) {
            const buttonContainer = document.createElement('div');
            buttonContainer.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:4px;margin-top:4px;width:4.536em;height:1.6em;padding:0 0.15em;box-sizing:border-box;';
            const unmarkBtn = document.createElement('button');
            unmarkBtn.type = 'button';
            unmarkBtn.className = 'Bullseye-unmark';
            unmarkBtn.textContent = SKILLS.Bullseye.Unmarkmodifier * 100 + '%';
            unmarkBtn.style.cssText = 'flex:1;padding:0;border-radius:3px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:inherit;cursor:pointer;height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:0.8em;line-height:1;';
            const markBtn = document.createElement('button');
            markBtn.type = 'button';
            markBtn.className = 'Bullseye-mark';
            markBtn.textContent = SKILLS.Bullseye.Markmodifier * 100 + '%';
            markBtn.style.cssText = 'flex:1;padding:0;border-radius:3px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:inherit;cursor:pointer;height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:0.8em;line-height:1;';

            const updateButtonStyles = () => {
                if (SKILL_VALUES.BullseyeMode === 'Unmarkmodifier') {
                    unmarkBtn.style.background = 'rgba(255,255,255,0.2)';
                    markBtn.style.background = 'transparent';
                } else {
                    unmarkBtn.style.background = 'transparent';
                    markBtn.style.background = 'rgba(255,255,255,0.2)';
                }
            };

            unmarkBtn.addEventListener('click', (ev) => {
                stopEvent(ev);
                SKILL_VALUES.BullseyeMode = 'Unmarkmodifier';
                updateButtonStyles();
                if (equippedSkills.includes('Bullseye')) {
                    updateStatsAfterChange();
                }
            });

            markBtn.addEventListener('click', (ev) => {
                stopEvent(ev);
                SKILL_VALUES.BullseyeMode = 'Markmodifier';
                updateButtonStyles();
                if (equippedSkills.includes('Bullseye')) {
                    updateStatsAfterChange();
                }
            });

            updateButtonStyles();

            buttonContainer.appendChild(unmarkBtn);
            buttonContainer.appendChild(markBtn);

            selectableSkill.appendChild(buttonContainer);
        }
    } else {
        const valueSpan = counter.querySelector(`.${valueClass}`);
        if (valueSpan) valueSpan.textContent = SKILL_VALUES[skillName] ?? 1;
    }
}

/**
 * 创建百分比计数器（每次增加10%）
 * @param {HTMLElement} selectableSkill - 技能容器元素
 * @param {string} skillName - 技能名称
 * @param {string} counterClass - 计数器CSS类名
 * @param {string} valueClass - 值显示元素CSS类名
 * @param {string} minusClass - 减少按钮CSS类名
 * @param {string} plusClass - 增加按钮CSS类名
 */
function createPercentageCounter(selectableSkill, skillName, counterClass, valueClass, minusClass, plusClass) {
    let counter = selectableSkill.querySelector(`.${counterClass}`);

    if (!counter) {
        counter = document.createElement('div');
        counter.className = counterClass;
        counter.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:2px;margin-top:4px;width:4.536em;height:1.6em;padding:0 0.15em;box-sizing:border-box;';

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.className = minusClass;
        minus.textContent = '-';
        minus.style.cssText = 'min-width:12px;padding:0;border-radius:3px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:inherit;cursor:pointer;height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:0.8em;line-height:1;';

        const valueSpan = document.createElement('span');
        valueSpan.className = valueClass;
        valueSpan.style.cssText = 'min-width:18px;text-align:center;display:inline-block;font-size:0.75em;line-height:1;';
        // Display with % sign
        valueSpan.textContent = (SKILL_VALUES[skillName] ?? 0) + '%';

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.className = plusClass;
        plus.textContent = '+';
        plus.style.cssText = 'min-width:12px;padding:0;border-radius:3px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:inherit;cursor:pointer;height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:0.8em;line-height:1;';

        const stopEvent = (ev) => {
            ev.stopPropagation();
        };

        minus.addEventListener('click', (ev) => {
            stopEvent(ev);
            const cur = SKILL_VALUES[skillName] ?? 0;
            const next = Math.max(0, cur - 7.5);
            SKILL_VALUES[skillName] = next;
            valueSpan.textContent = next + '%';
            if (equippedSkills.includes('HeadGames')) {
                updateStatsAfterChange();
            }
        });

        plus.addEventListener('click', (ev) => {
            stopEvent(ev);
            const cur = SKILL_VALUES[skillName] ?? 0;
            const next = Math.min(75, cur + 7.5);
            SKILL_VALUES[skillName] = next;
            valueSpan.textContent = next + '%';
            if (equippedSkills.includes('HeadGames')) {
                updateStatsAfterChange();
            }
        });

        minus.addEventListener('contextmenu', (ev) => ev.stopPropagation());
        plus.addEventListener('contextmenu', (ev) => ev.stopPropagation());

        counter.appendChild(minus);
        counter.appendChild(valueSpan);
        counter.appendChild(plus);

        selectableSkill.appendChild(counter);
    } else {
        const valueSpan = counter.querySelector(`.${valueClass}`);
        if (valueSpan) valueSpan.textContent = (SKILL_VALUES[skillName] ?? 0) + '%';
    }
}

function populateSkills(weaponClass = 'Assault Rifle') {
    skillSelector.innerHTML = '';

    for (const skill in SKILLS) {
        const selectableSkill = skillSelector.appendChild(
            document.createElement('div')
        );

        selectableSkill.innerHTML = skillTemplate.innerHTML;
        selectableSkill.classList = 'skill';

        const skillInput = selectableSkill.children[0];
        const skillLabel = selectableSkill.children[1];

        const id = skill.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();

        skillInput.id = id;
        skillInput.value = skill;

        if (equippedSkills.includes(skill)) {
            skillInput.checked = true;
            skillInput.dataset.state = equippedSkillsMastered.has(skill) ? '2' : '1';
        } else {
            skillInput.checked = false;
            skillInput.dataset.state = '0';
        }

        const allowed = SKILLS[skill].allowedClasses;
        if (weaponClass && Array.isArray(allowed) && !allowed.includes(weaponClass)) {
            selectableSkill.style.display = 'none';
            skillInput.disabled = true;
            if (skillInput.checked) {
                const idx = equippedSkills.indexOf(skill);
                if (idx > -1) equippedSkills.splice(idx, 1);
                equippedSkillsMastered.delete(skill);
                skillInput.checked = false;
                skillInput.dataset.state = '0';
            }
        } else {
            selectableSkill.style.display = '';
            skillInput.disabled = false;
        }

        // put text into a dedicated span so we don't overwrite the overlay img
        const skillTextSpan = skillLabel.querySelector('.skill-label-text');
        if (skillTextSpan) {
            setLocalizationAttributes(skillTextSpan, SKILLS[skill].name);
            skillTextSpan.innerText = getLocalisation(SKILLS[skill].name);
        } else {
            // fallback if template hasn't been updated
            setLocalizationAttributes(skillLabel, SKILLS[skill].name);
            skillLabel.innerText = getLocalisation(SKILLS[skill].name);
        }
        skillLabel.setAttribute('for', id);

        const iconSpec = SKILLS[skill].icons || (SKILLS[skill].iconBase || SKILLS[skill].iconMastered ? { base: SKILLS[skill].iconBase, mastered: SKILLS[skill].iconMastered } : null);
        if (iconSpec && iconSpec.base) {
            skillLabel.dataset.iconMode = 'single';
            const baseIcon = iconSpec.base.replace('Skills2.0', skillIcons);
            skillLabel.style.setProperty('--image-url', `url("${baseIcon}")`);
            skillLabel.style.setProperty('--image-x-offset', 'center');
            skillLabel.style.setProperty('--image-y-offset', 'center');
            skillLabel.style.setProperty('--image-size', '64px 64px');
            skillLabel.style.setProperty('--image-scale', '80%');
        } else {
            skillLabel.dataset.iconMode = 'pack';
            skillLabel.style = `
                --image-x-offset: ${SKILLS[skill].iconOffset.x * -1}px;
                --image-y-offset: ${SKILLS[skill].iconOffset.y * -1}px;
                --image-url: url("images/${
                    skill == 'edge'
                        ? skillIcons + '-edge.png'
                        : skillIcons + '-skills.png'
                }");
            `;
        }

        if (skillLabel.dataset.iconMode === 'pack') {
            skillLabel.style.setProperty('--image-size', '64px 64px');
        }

        if (skillLabel.dataset.iconMode === 'pack') {
            skillLabel.style.setProperty('--image-scale', '80%');
        }

        skillLabel.style.position = skillLabel.style.position || 'relative';

        // overlay img is now provided in template (no dynamic creation needed)
        const overlay = skillLabel.querySelector('.skill-mastered-overlay');
//skill value span
        if (skill === 'Rifleman') {
            createSkillCounter(selectableSkill, 'Rifleman', 'rifleman-counter', 'rifleman-value', 'rifleman-minus', 'rifleman-plus');
        }
        if (skill === 'HeadGames') {
            createSkillCounter(selectableSkill, 'HeadGames', 'headgames-counter', 'headgames-value', 'headgames-minus', 'headgames-plus');
            // Create percentage counter below HeadGames counter
            createPercentageCounter(selectableSkill, 'HeadGamesPercentage', 'headgames-percentage-counter', 'headgames-percentage-value', 'headgames-percentage-minus', 'headgames-percentage-plus');
        }
        if (skill === 'SMGAdept') {
            createSkillCounter(selectableSkill, 'SMGAdept', 'SMGAdept-counter', 'SMGAdept-value', 'SMGAdept-minus', 'SMGAdept-plus');
        }
        if (skill === 'CallingShotgun') {
            createSkillCounter(selectableSkill, 'CallingShotgun', 'CallingShotgun-counter', 'CallingShotgun-value', 'CallingShotgun-minus', 'CallingShotgun-plus');
        }
        if (skill === 'Bullseye') {
            createSkillCounter(selectableSkill, 'Bullseye', 'Bullseye-counter', 'Bullseye-value', 'Bullseye-minus', 'Bullseye-plus', 1, 12, true);
        }
        if (skill === 'SMGenius') {
            // Get the current max value based on skill mastery state
            const isMastered = equippedSkillsMastered.has('SMGenius');
            const maxValue = isMastered ? SKILLS.SMGenius.masteredMaxValue : SKILLS.SMGenius.baseMaxValue;
            createSkillCounter(selectableSkill, 'SMGenius', 'SMGenius-counter', 'SMGenius-value', 'SMGenius-minus', 'SMGenius-plus', 1, maxValue);
        }
        if (skill === 'Sunburn') {
            createSkillCounter(selectableSkill, 'Sunburn', 'Sunburn-counter', 'Sunburn-value', 'Sunburn-minus', 'Sunburn-plus');
        }
        if (skill === 'ElecTenderizer') {
            createSkillCounter(selectableSkill, 'ElecTenderizer', 'ElecTenderizer-counter', 'ElecTenderizer-value', 'ElecTenderizer-minus', 'ElecTenderizer-plus', 1, MAX_SHOCK_GRENADE_HITS);
        }
        if (skill === 'HighlyConductive') {
            createSkillCounter(selectableSkill, 'HighlyConductive', 'HighlyConductive-counter', 'HighlyConductive-value', 'HighlyConductive-minus', 'HighlyConductive-plus', 1, MAX_SHOCK_GRENADE_HITS);
        }
        if (skill === 'HulkOut') {
            createSkillCounter(selectableSkill, 'HulkOut', 'HulkOut-counter', 'HulkOut-value', 'HulkOut-minus', 'HulkOut-plus');
        }


         const applyVisualState = (state) => {
             // Keep data-state on both input and label in sync (some CSS targets input[data-state])
             skillInput.dataset.state = state;
             skillLabel.dataset.state = state;

             // checked should be true for both basic(1) and mastered(2), false for none(0)
             skillInput.checked = state !== '0';

             // Use a class to control the icon-only greyscale via CSS on the ::before pseudo-element
             skillLabel.classList.toggle('unselected', state === '0');

             // toggle mastered overlay
             skillLabel.classList.toggle('mastered', state === '2');

             // ensure the container .skill has .selected when any state except '0' so the page's
             // original selected visuals (which use .skill.selected or :has(> input:checked)) are
             // applied consistently. When state is '0' remove .selected to clear visuals.
             selectableSkill.classList.toggle('selected', state !== '0');

             if (skillLabel.dataset.iconMode === 'single') {
                 const baseIcon = SKILLS[skill].icons ? SKILLS[skill].icons.base.replace('Skills2.0', skillIcons) : SKILLS[skill].iconBase;
                 const masteredIcon = SKILLS[skill].icons ? SKILLS[skill].icons.mastered.replace('Skills2.0', skillIcons) : SKILLS[skill].iconMastered || baseIcon;
                 const iconUrl = state === '2' ? masteredIcon : baseIcon;
                 if (iconUrl) {
                     skillLabel.style.setProperty('--image-url', `url("${iconUrl}")`);
                 }
             }

                     console.debug('Skill state updated', {
                 skill,
                 state,
                 mastered: equippedSkillsMastered.has(skill),
                 overlayVisible: skillLabel.classList.contains('mastered'),
             });
         };

        applyVisualState(skillInput.dataset.state);

        skillInput.addEventListener('click', (event) => {
            event.preventDefault();
            const skill = event.target.value;
            const isEquipped = equippedSkills.includes(skill);
            const isMastered = equippedSkillsMastered.has(skill);
            const isDirectMastered = SKILLS[skill]?.directMastered;
            const isdirectBasiced = SKILLS[skill]?.directBasiced;

            if (isDirectMastered) {
                if (!isEquipped) {
                    equippedSkills.push(skill);
                    equippedSkillsMastered.add(skill);
                    skillInput.dataset.state = '2';
                    applyVisualState('2');
                } else if (isMastered) {
                    const idx = equippedSkills.indexOf(skill);
                    if (idx > -1) equippedSkills.splice(idx, 1);
                    equippedSkillsMastered.delete(skill);
                    skillInput.dataset.state = '0';
                    applyVisualState('0');
                } else {
                    if (isdirectBasiced) {
                        const idx = equippedSkills.indexOf(skill);
                        if (idx > -1) equippedSkills.splice(idx, 1);
                        equippedSkillsMastered.delete(skill);
                        skillInput.dataset.state = '0';
                        applyVisualState('0');
                    } else {
                        equippedSkillsMastered.add(skill);
                        skillInput.dataset.state = '2';
                        applyVisualState('2');
                    }
                }
            } else {
                        if (!isEquipped) {
                            equippedSkills.push(skill);
                            equippedSkillsMastered.delete(skill);
                            skillInput.dataset.state = '1';
                            applyVisualState('1');
                        } else if (isEquipped && !isMastered) {
                            if (isdirectBasiced) {
                                const idx = equippedSkills.indexOf(skill);
                                if (idx > -1) equippedSkills.splice(idx, 1);
                                equippedSkillsMastered.delete(skill);
                                skillInput.dataset.state = '0';
                                applyVisualState('0');
                            } else {
                                equippedSkillsMastered.add(skill);
                                skillInput.dataset.state = '2';
                                applyVisualState('2');
                            }
                        } else {
                            const idx = equippedSkills.indexOf(skill);
                            if (idx > -1) equippedSkills.splice(idx, 1);
                            equippedSkillsMastered.delete(skill);
                            skillInput.dataset.state = '0';
                            applyVisualState('0');
                        }
                }

            console.debug('Skill clicked', { skill, state: skillInput.dataset.state });
            updateStatsAfterChange();

            // Update SMGenius counter max value if the skill is SMGenius
            if (skill === 'SMGenius') {
                updateSMGeniusCounterMaxValue();
            }
        });

        skillInput.addEventListener('contextmenu', (event) => {
            event.preventDefault();
            const skill = event.target.value;

            // Context behaviour: always reset to none (用户要求：右键直接回到未选)
            const idx = equippedSkills.indexOf(skill);
            if (idx > -1) equippedSkills.splice(idx, 1);
            equippedSkillsMastered.delete(skill);
            skillInput.dataset.state = '0';
            skillInput.checked = false;
            applyVisualState('0');

            console.debug('Skill contextmenu changed', { skill, state: skillInput.dataset.state });

            updateStatsAfterChange();
        });

        skillLabel.addEventListener('contextmenu', (event) => {
            event.preventDefault();
            skillInput.dispatchEvent(
                new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
            );
        });

        addTooltipEvents(skillLabel, () => `
            <span class="tooltip-title">${getLocalisation(
                SKILLS[skill].name
            )}</span>
            <span>${getLocalisation(SKILLS[skill].description)}</span>
        `);
    }
}

function updateSkillIcons() {
    document.querySelectorAll('.skill label').forEach((element) => {
        if (element.dataset.iconMode === 'pack') {
            if (element.getAttribute('for') == 'edge') {
                element.style.setProperty(
                    '--image-url',
                    `url("images/${skillIcons}-edge.png")`
                );
            } else {
                element.style.setProperty(
                    '--image-url',
                    `url("images/${skillIcons}-skills.png")`
                );
            }
        } else if (element.dataset.iconMode === 'single') {
            const skillId = element.getAttribute('for');
            const skill = Object.keys(SKILLS).find(s => s.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase() === skillId);
            if (skill && SKILLS[skill].icons) {
                const state = element.dataset.state || '1';
                const baseIcon = SKILLS[skill].icons.base.replace('Skills2.0', skillIcons);
                const masteredIcon = SKILLS[skill].icons.mastered.replace('Skills2.0', skillIcons);
                const iconUrl = state === '2' ? masteredIcon : baseIcon;
                element.style.setProperty('--image-url', `url("${iconUrl}")`);
            }
        }
    });
}

const attachmentsSection = document.querySelector('#loadout-attachments');

const attachmentSelectorTemplate = document
    .querySelector('#attachment-selector')
    .cloneNode(true);
document.querySelector('#attachment-selector').remove();

const attachmentTemplate = document
    .querySelector('template.attachment')
    .cloneNode(true);
document.querySelector('template.attachment').remove();

const attachmentSlots = [
    'perk1',
    'chargingHandle',
    'sight',
    'mag',
    'barrelExtension',
    'barrel',
    'verticalGrip',
    'foreGrip',
    'grip',
    'stock',
];

function populateLoadout(selectedWeapon) {
    const weapon = WEAPON_DATA[selectedWeapon];
    ammoFeedPickups = 0;
    luckOfDrawTriggered = false;
    sharpshooterCrits = 0;
    pelletPopperHits = 0;
    hotLeadBodyStacks = 0;
    midasTouchCrits = 0;
    targetPracticeTriggered = false;

    populateSkills(weapon.class);

    document.querySelector('#loadout h2').innerHTML = weapon.displayName;

    document
        .querySelector('#loadout h3')
        .setAttribute(
            'data-localisation-key',
            'weapon-class-' + weapon.class.toLowerCase().replace(' ', '-')
        );
    localise(document.querySelector('#loadout h3'));

    attachmentsSection.innerHTML = '';

    const sortedAttachments = Object.keys(weapon.modularConfiguration).sort(
        (a, b) => {
            return attachmentSlots.indexOf(a) - attachmentSlots.indexOf(b);
        }
    );

    for (const slot of sortedAttachments) {
        const defaultAttachment =
            weapon.modularConfiguration[slot].defaultPart ?? 'None';
        const attachments = [
            defaultAttachment,
            ...weapon.modularConfiguration[slot].uniqueParts,
        ];

        if (weapon.modularConfiguration[slot].uniqueParts.length > 0) {
            const attachmentFieldset = attachmentsSection.appendChild(
                document.createElement('fieldset')
            );
            attachmentFieldset.innerHTML = attachmentSelectorTemplate.innerHTML;
            attachmentFieldset.classList = ['loadout-category'];

            attachmentFieldset.children[0].setAttribute(
                'data-localisation-key',
                'attachment-category-' +
                    slot.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase()
            );

            for (const attachment of attachments) {
                const attachmentData = ATTACHMENT_DATA[attachment];

                const attachmentButton =
                    attachmentFieldset.children[1].appendChild(
                        document.createElement('div')
                    );
                attachmentButton.innerHTML = attachmentTemplate.innerHTML;
                attachmentButton.classList = 'attachment';

                const attachmentInput = attachmentButton.children[0];
                const attachmentLabel = attachmentButton.children[1];

                const id = (attachment !== 'None' ? attachment : slot + 'None')
                    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
                    .replace(/_/g, '-')
                    .toLowerCase();

                attachmentInput.id = id;
                attachmentInput.value = attachment;
                attachmentInput.name = slot;
                attachmentInput.checked = attachment == defaultAttachment;

                let attachmentName =
                    attachmentData?.displayName ??
                    attachment
                        .split('_')
                        .pop()
                        .replace(/([a-z])([A-Z0-9])/g, '$1 $2');

                attachmentLabel.setAttribute('for', id);
                attachmentLabel.textContent = attachmentName;
                //translate attachments翻译配件
                attachmentLabel.setAttribute('data-localisation-key', attachmentName);

                attachmentInput.addEventListener('change', () => {
                    updateAttachments();
                    updateStatsAfterChange();
                });

                if (ATTACHMENT_DATA[attachment]?.persistentDamageEffect?.perAmmoPickup) {
                    const counter = document.createElement('span');
                    counter.className = 'ammo-feed-counter';
                    counter.style.display = 'none';
                    const value = document.createElement('span');
                    value.className = 'ammo-feed-value';
                    value.textContent = '0';
                    for (const [symbol, change] of [['−', -1], ['+', 1]]) {
                        const button = document.createElement('button');
                        button.type = 'button';
                        button.textContent = symbol;
                        button.addEventListener('click', (event) => {
                            event.stopPropagation();
                            ammoFeedPickups = Math.max(0, Math.min(
                                getMaxAmmoPickups(attachment), ammoFeedPickups + change
                            ));
                            value.textContent = ammoFeedPickups;
                            if (attachmentInput.checked) updateStatsAfterChange();
                        });
                        if (change < 0) counter.appendChild(button);
                        else counter.appendChild(value);
                        if (change > 0) counter.appendChild(button);
                    }
                    attachmentButton.appendChild(counter);
                }

                if (attachment === 'Perk_Pelletpopper') {
                    const counter = document.createElement('span');
                    counter.className = 'pellet-popper-counter';
                    counter.style.display = 'none';
                    counter.dataset.projectiles = weapon.fireData.projectilesPerFiredRound ?? 1;
                    const value = document.createElement('span');
                    value.className = 'pellet-popper-value';
                    counter.appendChild(value);
                    for (const [symbol, change] of [['−', -1], ['+', 1]]) {
                        const button = document.createElement('button');
                        button.type = 'button';
                        button.textContent = symbol;
                        button.addEventListener('click', (event) => {
                            event.stopPropagation();
                            pelletPopperHits = normalizePelletPopperHits(
                                pelletPopperHits + change, Number(counter.dataset.projectiles));
                            updatePelletPopperCounter(counter);
                            if (attachmentInput.checked) updateStatsAfterChange();
                        });
                        if (change < 0) counter.prepend(button);
                        else counter.appendChild(button);
                    }
                    updatePelletPopperCounter(counter);
                    attachmentButton.appendChild(counter);
                }

                if (attachment === 'Perk_Sharpshooter') {
                    const counter = document.createElement('span');
                    counter.className = 'sharpshooter-counter';
                    counter.style.display = 'none';
                    const value = document.createElement('span');
                    value.className = 'sharpshooter-value';
                    value.textContent = '0';
                    for (const [symbol, change] of [['−', -1], ['+', 1]]) {
                        const button = document.createElement('button');
                        button.type = 'button';
                        button.textContent = symbol;
                        button.addEventListener('click', (event) => {
                            event.stopPropagation();
                            sharpshooterCrits = Math.max(0, Math.min(14, sharpshooterCrits + change));
                            value.textContent = sharpshooterCrits;
                            if (attachmentInput.checked) updateStatsAfterChange();
                        });
                        if (change < 0) counter.appendChild(button);
                        else counter.appendChild(value);
                        if (change > 0) counter.appendChild(button);
                    }
                    attachmentButton.appendChild(counter);
                }

                if (attachment === 'Perk_Smith') {
                    const counter = document.createElement('span');
                    counter.className = 'midas-touch-counter';
                    counter.style.display = 'none';
                    const value = document.createElement('span');
                    value.className = 'midas-touch-value';
                    value.textContent = '0';
                    for (const [symbol, change] of [['−', -1], ['+', 1]]) {
                        const button = document.createElement('button');
                        button.type = 'button';
                        button.textContent = symbol;
                        button.addEventListener('click', (event) => {
                            event.stopPropagation();
                            midasTouchCrits = normalizeMidasTouchStacks(midasTouchCrits + change);
                            value.textContent = midasTouchCrits;
                            if (attachmentInput.checked) updateStatsAfterChange();
                        });
                        if (change < 0) counter.appendChild(button);
                        else counter.appendChild(value);
                        if (change > 0) counter.appendChild(button);
                    }
                    attachmentButton.appendChild(counter);
                }

                if (attachment === 'Perk_Bite') {
                    const counter = document.createElement('span');
                    counter.className = 'hot-lead-counter';
                    counter.style.display = 'none';
                    const value = document.createElement('span');
                    value.className = 'hot-lead-value';
                    value.textContent = '0';
                    for (const [symbol, change] of [['−', -1], ['+', 1]]) {
                        const button = document.createElement('button');
                        button.type = 'button';
                        button.textContent = symbol;
                        button.addEventListener('click', (event) => {
                            event.stopPropagation();
                            hotLeadBodyStacks = normalizeHotLeadStacks(hotLeadBodyStacks + change);
                            value.textContent = hotLeadBodyStacks;
                            if (attachmentInput.checked) updateStatsAfterChange();
                        });
                        if (change < 0) counter.appendChild(button);
                        else counter.appendChild(value);
                        if (change > 0) counter.appendChild(button);
                    }
                    attachmentButton.appendChild(counter);
                }

                if (attachment === 'Perk_Superstar') {
                    const trigger = document.createElement('button');
                    trigger.type = 'button';
                    trigger.className = 'target-practice-toggle';
                    trigger.textContent = '25%';
                    trigger.setAttribute('aria-pressed', 'false');
                    trigger.style.display = 'none';
                    trigger.addEventListener('click', (event) => {
                        event.stopPropagation();
                        if (!attachmentInput.checked) return;
                        targetPracticeTriggered = !targetPracticeTriggered;
                        trigger.setAttribute('aria-pressed', String(targetPracticeTriggered));
                        updateStatsAfterChange();
                    });
                    attachmentButton.appendChild(trigger);
                }

                if (attachment === 'Perk_Critter') {
                    const trigger = document.createElement('button');
                    trigger.type = 'button';
                    trigger.className = 'luck-of-draw-toggle';
                    trigger.textContent = '50%';
                    trigger.setAttribute('aria-pressed', 'false');
                    trigger.style.display = 'none';
                    trigger.addEventListener('click', (event) => {
                        event.stopPropagation();
                        if (!attachmentInput.checked) return;
                        luckOfDrawTriggered = !luckOfDrawTriggered;
                        trigger.setAttribute('aria-pressed', String(luckOfDrawTriggered));
                        updateStatsAfterChange();
                    });
                    attachmentButton.appendChild(trigger);
                }

                attachmentInput.addEventListener('contextmenu', (event) => {
                    event.preventDefault();
                    const slotName = attachmentInput.name;
                    const defaultValue = defaultAttachment;

                    if (attachmentInput.value !== defaultValue) {
                        const defaultInput = document.querySelector(
                            `input[name="${slotName}"][value="${defaultValue}"]`
                        );
                        if (defaultInput) {
                            defaultInput.checked = true;
                            defaultInput.dispatchEvent(
                                new Event('change', { bubbles: true })
                            );
                        }
                    } else {
                        const noneInput = document.querySelector(
                            `input[name="${slotName}"][value="None"]`
                        );
                        if (noneInput && !noneInput.checked) {
                            noneInput.checked = true;
                            noneInput.dispatchEvent(
                                new Event('change', { bubbles: true })
                            );
                        }
                    }
                });

                attachmentLabel.addEventListener('contextmenu', (event) => {
                    event.preventDefault();
                    attachmentInput.dispatchEvent(
                        new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
                    );
                });

                attachmentLabel.addEventListener('mouseenter', (event) => {
                    if (!attachmentData) return;

                    let attachmentStats = [];

                    if (attachmentData.targetingData) {
                        attachmentStats.push(
                            attachmentData.targetingData
                                .targetingMagnification + getLocalisation('× Magnification')
                        );
                    }

                    if (attachmentData.magazineData) {
                        attachmentStats.push(
                            (attachmentData.magazineData.ammoLoaded ?? 10) +
                                '/' +
                                (attachmentData.magazineData.ammoInventoryMax ??
                                    100) +
                            getLocalisation(' Magazine Size')
                        );
                        attachmentStats.push(
                            (attachmentData.magazineData.ammoPickup.min ?? 5) +
                                '–' +
                                (attachmentData.magazineData.ammoPickup.max ??
                                    10) +
                            getLocalisation(' Ammo Pickup')
                        );
                    }

                    attachmentData.attributeModifierMap?.forEach((modifier) => {
                        const attribute = modifier.attribute.replace(
                            /([a-z])([A-Z])/g,
                            '$1 $2'
                        );
                        const value =
                            modifier.value > 0
                                ? '+' + modifier.value
                                : modifier.value;
                        const attributeName = getLocalisation(attribute) ?? attribute;
                        attachmentStats.push(attributeName + ' ' + value);
                    });

                    if (attachmentData.description) {
                        const descriptionKey = `perk-${attachment}-desc`;
                        const description = getLocalisation(descriptionKey) ?? attachmentData.description;
                        attachmentStats.push(
                            attachment === 'Perk_Sabot'
                                ? description.replaceAll('{ArmorPassthrough}', '15%')
                                : description
                        );
                    }

                    if (attachmentStats.length == 0) return;

                    const tooltipBody = `
                        <span>${attachmentStats.join('</br>')}</span>
                    `;
                    
                    const rect = event.target.getBoundingClientRect();
                    showTooltip(
                        rect.left + 'px',
                        rect.top + event.target.clientHeight + 'px',
                        tooltipBody
                    );
                });

                attachmentLabel.addEventListener('mouseleave', () => {
                    tooltip.style.visibility = 'hidden';
                });
            }

            if (slot === 'perk1' && !isSecondaryWeapon(selectedWeapon)) {
                const secondaryPerks = getEligibleSecondaryPerks();
                if (secondaryPerks.length) {
                    const secondaryFieldset = attachmentsSection.appendChild(
                        document.createElement('fieldset')
                    );
                    secondaryFieldset.className = 'loadout-category';
                    const title = secondaryFieldset.appendChild(document.createElement('legend'));
                    title.setAttribute('data-localisation-key', 'secondary-perk-title');
                    title.textContent = 'Secondary weapon perks';
                    const secondaryOptions = secondaryFieldset.appendChild(document.createElement('div'));
                    secondaryOptions.className = 'loadout-category-container secondary-perk-options';

                    for (const perk of ['', ...secondaryPerks]) {
                        const button = secondaryOptions.appendChild(document.createElement('div'));
                        button.innerHTML = attachmentTemplate.innerHTML;
                        button.className = 'attachment secondary-perk-attachment';
                        const input = button.children[0];
                        const label = button.children[1];
                        input.type = 'radio';
                        input.name = 'secondaryPerk';
                        input.id = 'secondary-' + (perk || 'none').toLowerCase();
                        input.value = perk;
                        input.checked = selectedSecondaryPerk === perk;
                        label.setAttribute('for', input.id);
                        label.setAttribute('data-localisation-key',
                            perk ? ATTACHMENT_DATA[perk].displayName : 'secondary-perk-none');
                        label.textContent = perk
                            ? ATTACHMENT_DATA[perk].displayName
                            : 'None';
                        input.addEventListener('change', () => {
                            selectedSecondaryPerk = perk;
                            if (!ATTACHMENT_DATA[perk]?.persistentDamageEffect?.perAmmoPickup) {
                                secondaryAmmoFeedPickups = 0;
                            }
                            updateStatsAfterChange();
                        });

                        // Match the normal attachment-slot interaction: right-clicking
                        // a secondary weapon perk unequips it by selecting the None option.
                        input.addEventListener('contextmenu', (event) => {
                            event.preventDefault();
                            if (!perk) return;

                            const noneInput = secondaryOptions.querySelector(
                                'input[name="secondaryPerk"][value=""]'
                            );
                            if (noneInput && !noneInput.checked) {
                                noneInput.checked = true;
                                noneInput.dispatchEvent(
                                    new Event('change', { bubbles: true })
                                );
                            }
                        });

                        label.addEventListener('contextmenu', (event) => {
                            event.preventDefault();
                            input.dispatchEvent(
                                new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
                            );
                        });

                        if (perk) label.addEventListener('mouseenter', (event) => {
                            const description = getLocalisation('perk-' + perk + '-desc') ??
                                ATTACHMENT_DATA[perk].description;
                            const rect = event.target.getBoundingClientRect();
                            showTooltip(rect.left + 'px', rect.top + event.target.clientHeight + 'px', description);
                        });
                        label.addEventListener('mouseleave', () => {
                            tooltip.style.visibility = 'hidden';
                        });
                        if (ATTACHMENT_DATA[perk]?.persistentDamageEffect?.perAmmoPickup) {
                            const counter = button.appendChild(document.createElement('input'));
                            counter.className = 'secondary-ammo-pickups';
                            counter.type = 'number';
                            counter.min = 0;
                            counter.max = getMaxAmmoPickups(perk);
                            counter.value = secondaryAmmoFeedPickups;
                            counter.setAttribute('aria-label', 'Secondary weapon ammo pickups');
                            counter.addEventListener('input', () => {
                                secondaryAmmoFeedPickups = Math.max(0, Math.min(
                                    getMaxAmmoPickups(perk), Number(counter.value) || 0
                                ));
                                if (input.checked) updateStatsAfterChange();
                            });
                        }
                    }
                }
            }
        }
    }

    updateAttachments();
}

function updateSkills(selectedSkill) {
    const skillIsEquipped = equippedSkills.includes(selectedSkill);

    if (!skillIsEquipped) {
        equippedSkills.push(selectedSkill);
    } else {
        equippedSkills.splice(equippedSkills.indexOf(selectedSkill), 1);
        equippedSkillsMastered.delete(selectedSkill);
    }
}

function updatePelletPopperCounter(counter) {
    const projectiles = Number(counter.dataset.projectiles);
    counter.querySelector('.pellet-popper-value').textContent =
        '+' + formatNumber(getPelletPopperBonus(pelletPopperHits, projectiles) * 100) + '%';
}

function updateAttachments() {
    equippedAttachments = [];

    document
        .querySelectorAll('.attachment input:checked:not([name="secondaryPerk"])')
        .forEach((i) => {
            if (i.value !== 'None') equippedAttachments.push(i.value);
        });
    if (!equippedAttachments.some((perk) =>
        ATTACHMENT_DATA[perk]?.persistentDamageEffect?.perAmmoPickup)) ammoFeedPickups = 0;
    if (!equippedAttachments.includes('Perk_Critter')) luckOfDrawTriggered = false;
    if (!equippedAttachments.includes('Perk_Sharpshooter')) sharpshooterCrits = 0;
    if (!equippedAttachments.includes('Perk_Pelletpopper')) pelletPopperHits = 0;
    if (!equippedAttachments.includes('Perk_Bite')) hotLeadBodyStacks = 0;
    if (!equippedAttachments.includes('Perk_Smith')) midasTouchCrits = 0;
    if (!equippedAttachments.includes('Perk_Superstar')) targetPracticeTriggered = false;
    document.querySelectorAll('.ammo-feed-counter').forEach((counter) => {
        counter.style.display = counter.parentElement.querySelector('input').checked
            ? 'inline-flex' : 'none';
        counter.querySelector('span').textContent = ammoFeedPickups;
    });
    document.querySelectorAll('.pellet-popper-counter').forEach((counter) => {
        counter.style.display = counter.parentElement.querySelector('input').checked
            ? 'inline-flex' : 'none';
        updatePelletPopperCounter(counter);
    });
    document.querySelectorAll('.sharpshooter-counter').forEach((counter) => {
        counter.style.display = counter.parentElement.querySelector('input').checked
            ? 'inline-flex' : 'none';
        counter.querySelector('span').textContent = sharpshooterCrits;
    });
    document.querySelectorAll('.hot-lead-counter').forEach((counter) => {
        counter.style.display = counter.parentElement.querySelector('input').checked
            ? 'inline-flex' : 'none';
        counter.querySelector('.hot-lead-value').textContent = hotLeadBodyStacks;
    });
    document.querySelectorAll('.midas-touch-counter').forEach((counter) => {
        counter.style.display = counter.parentElement.querySelector('input').checked
            ? 'inline-flex' : 'none';
        counter.querySelector('.midas-touch-value').textContent = midasTouchCrits;
    });
    document.querySelectorAll('.luck-of-draw-toggle').forEach((trigger) => {
        trigger.style.display = trigger.parentElement.querySelector('input').checked
            ? 'inline-block' : 'none';
        trigger.setAttribute('aria-pressed', String(luckOfDrawTriggered));
    });
    document.querySelectorAll('.target-practice-toggle').forEach((trigger) => {
        trigger.style.display = trigger.parentElement.querySelector('input').checked
            ? 'inline-block' : 'none';
        trigger.setAttribute('aria-pressed', String(targetPracticeTriggered));
    });
}

const weaponStatTemplate = document
    .querySelector('template.weapon-stat')
    .cloneNode(true);
document.querySelector('template.weapon-stat').remove();

let previousWeapon = '';

function updateWeaponStats(selectedWeapon) {
    const weapon = applyLoadout(
        selectedWeapon,
        equippedSkills,
        equippedAttachments
    );

    const fireData = weapon.fireData;
    const hotLeadDamageMultiplier = fireData.hotLeadEnabled
        ? getHotLeadDamageMultiplier(fireData.hotLeadBodyStacks) : 1;
    const targetPracticeDamageMultiplier = getTargetPracticeDamageMultiplier(fireData.targetPracticeInitiallyActive);
    const displayedDamageDistanceArray = fireData.damageDistanceArray.map((step) => ({
        ...step,
        damage: (step.damage + (step.pelletPopperDamagePerBonus ?? 0) *
            getPelletPopperBonus(fireData.pelletPopperInitialHits ?? 0, fireData.projectilesPerFiredRound)) *
            hotLeadDamageMultiplier * targetPracticeDamageMultiplier,
    }));

    const baseDamageStat = document.querySelector('#stat-base-damage');
    if (
        fireData.projectilesPerFiredRound &&
        fireData.projectilesPerFiredRound > 1
    ) {
        baseDamageStat.innerHTML =
            formatNumber(displayedDamageDistanceArray[0].damage) +
            '*' +
            Math.round(fireData.projectilesPerFiredRound) +
            '/';
    } else {
        baseDamageStat.innerHTML =
            formatNumber(displayedDamageDistanceArray[0].damage) +
            '/';
    }

    const baseDamageRange = baseDamageStat.appendChild(
        document.createElement('span')
    );
    baseDamageRange.setAttribute('data-localisation-key', 'stats-range');
    baseDamageRange.setAttribute(
        'data-localisation-var',
        `{"distance":"${
            Math.round(fireData.damageDistanceArray[0].distance) / 100
        }"}`
    );
    const baseMultiplierStat = document.querySelector('#stat-base-multiplier');
    let baseMultiplier = fireData.criticalDamageMultiplierDistanceArray[0].multiplier;
    const hgLevel = SKILL_VALUES.HeadGames ?? 1
    if (isSkillEquipped('HeadGames')&&isSkillEquipped('SkullTrauma')) {
        baseMultiplier *= 1 + (SKILLS.HeadGames?.modifier ?? 0) * hgLevel+(SKILLS.SkullTrauma?.modifier ?? 0.15);
    }else if(isSkillEquipped('SkullTrauma')){
        baseMultiplier *= 1+(SKILLS.SkullTrauma?.modifier ?? 0.15);
    }else if (isSkillEquipped('HeadGames')) {
        baseMultiplier *= 1 + (SKILLS.HeadGames?.modifier ?? 0) * hgLevel;
    }
    
    baseMultiplierStat.innerHTML = formatNumber(baseMultiplier, 2) + '×/';

    const baseMultiplierRange = baseMultiplierStat.appendChild(
        document.createElement('span')
    );
    baseMultiplierRange.setAttribute('data-localisation-key', 'stats-range');
    baseMultiplierRange.setAttribute(
        'data-localisation-var',
        `{"distance":"${
            ((fireData.criticalDamageMultiplierDistanceArray[0].distance) / 100).toFixed(2)
        }"}`
    );

    const rawAp = fireData.hotLeadEnabled || fireData.midasTouchEnabled
        ? getDynamicArmorPenetration(fireData, fireData.hotLeadBodyStacks, fireData.midasTouchInitialStacks)
        : Number(fireData.armorPenetration ?? 0);
    const apDisplay = formatNumber(rawAp).toString().replace(/\.0+$/, '');
    document.querySelector('#stat-armor-penetration').innerHTML = apDisplay;

    const fireModeStat = document.querySelector('#stat-fire-type');
    fireModeStat.innerHTML = '';
    const fireModeName = fireModeStat.appendChild(document.createElement('span'));
    fireModeName.textContent = fireData.fireType;
    setLocalizationAttributes(fireModeName, 'fire-mode-' + fireData.fireType.toLowerCase());

    if (fireData.fireType == 'Burst') {
        fireModeStat.append('/');

        const burstStat = fireModeStat.appendChild(
            document.createElement('span')
        );
        burstStat.setAttribute('data-localisation-key', 'stats-time');
        burstStat.setAttribute(
            'data-localisation-var',
            `{"duration": "${fireData.timeBetweenBursts}"}`
        );
    }

    const rpmStat = document.querySelector('#stat-rpm');
    rpmStat.setAttribute('data-localisation-key', 'stats-fire-rate-value');
    rpmStat.setAttribute(
        'data-localisation-var',
        `{"rpm":"${fireData.roundsPerMinute}"}`
    );

    document.querySelector('#stat-magazine').innerHTML =
        fireData.ammoLoaded + '/' + weapon.fireData.ammoInventoryMax;
    document.querySelector('#stat-ammo-pickup').innerHTML =
        fireData.ammoPickup.min + '–' + weapon.fireData.ammoPickup.max;

    const reloadStat = document.querySelector('#stat-reload');
    setLocalizationAttributes(
        reloadStat,
        'stats-time',
        {"duration": formatNumber(weapon.reloadTime, 3).toString()}
    );

    const fullReloadStat = document.querySelector('#stat-full-reload');
    setLocalizationAttributes(
        fullReloadStat,
        'stats-time',
        {"duration": formatNumber(weapon.reloadEmptyTime, 3).toString()}
    );

    const weaponDamageStats = document.querySelector(
        '#weapon-stats-damage > div'
    ).children[0];
    weaponDamageStats.innerHTML = '';

    displayedDamageDistanceArray.forEach((damageStep) => {
        const damageStat = weaponDamageStats.appendChild(
            document.createElement('div')
        );
        damageStat.innerHTML = weaponStatTemplate.innerHTML;
        damageStat.classList = ['weapon-stat'];

        damageStat.children[0].setAttribute(
            'data-localisation-key',
            'stats-range'
        );
        damageStat.children[0].setAttribute(
            'data-localisation-var',
            `{"distance": "${
                Math.round(Math.min(damageStep.distance, 100000)) / 100
            }"}`
        );

        damageStat.children[1].innerHTML =
            formatNumber(damageStep.damage);
        if (fireData.finalTapMultiplier > 1) {
            const finalTapDamage = damageStat.children[1].appendChild(document.createElement('span'));
            finalTapDamage.className = 'final-tap-damage';
            finalTapDamage.textContent = ` ×${fireData.finalTapMultiplier} ${formatNumber(damageStep.damage * fireData.finalTapMultiplier)}`;
        }
    });

    const weaponCritStats = document.querySelector('#weapon-stats-damage > div')
        .children[1];
    weaponCritStats.innerHTML = '';

    const headGamesLevel = equippedSkills.includes('HeadGames') ? (SKILL_VALUES.HeadGames ?? 1) : 0;
    const headGamesModifier = equippedSkills.includes('HeadGames') ? (SKILLS.HeadGames?.modifier ?? 0) : 0;

    weapon.fireData.criticalDamageMultiplierDistanceArray.forEach(
        (criticalDamageStep) => {
            const critStat = weaponCritStats.appendChild(
                document.createElement('div')
            );
            critStat.innerHTML = weaponStatTemplate.innerHTML;
            critStat.classList = ['weapon-stat'];

            critStat.children[0].setAttribute(
                'data-localisation-key',
                'stats-range'
            );
            critStat.children[0].setAttribute(
                'data-localisation-var',
                `{"distance":"${
                    Math.round(Math.min(criticalDamageStep.distance, 100000)) /
                    100
                }"}`
            );

            let finalMultiplier = criticalDamageStep.multiplier;
            if (headGamesLevel > 0&&isSkillEquipped('SkullTrauma')) {
                finalMultiplier *= (1 + headGamesModifier * headGamesLevel +(SKILLS.SkullTrauma?.modifier ?? 0.15));
            }else if(isSkillEquipped('SkullTrauma')){
                finalMultiplier *= 1+(SKILLS.SkullTrauma?.modifier ?? 0.15);
            }else if (isSkillEquipped('HeadGames')) {
                finalMultiplier *= 1 + headGamesModifier * headGamesLevel;
            }

            critStat.children[1].innerHTML = formatNumber(finalMultiplier, 2) + 'x';
        }
    );


    const recoilPatternStat = document.querySelector('svg#recoil-pattern');

    const recoilPattern = weapon.recoilData.viewKick.recoilPattern;
    const baseRecoilPattern =
        WEAPON_DATA[selectedWeapon].recoilData.viewKick.recoilPattern;

    const points = [
        ...baseRecoilPattern.map((point) => {
            return point.x;
        }),
        ...baseRecoilPattern.map((point) => {
            return point.y;
        }),
    ];
    const max = points.reduce((a, b) => {
        return Math.max(a, b);
    }, 0);

    // const gunKickStat = document.querySelector('svg#gunkick');

    // const gunKickLeft =
    //     weapon.recoilData.gunKick.horizontalLeft.max -
    //     weapon.recoilData.gunKick.horizontalRight.min;
    // const gunKickRight =
    //     weapon.recoilData.gunKick.horizontalRight.max -
    //     weapon.recoilData.gunKick.horizontalLeft.min;
    // const gunKickWidth = gunKickLeft + gunKickRight;
    // const gunKickUp =
    //     weapon.recoilData.gunKick.verticalTop.max -
    //     weapon.recoilData.gunKick.verticalBottom.min;
    // const gunKickDown =
    //     weapon.recoilData.gunKick.verticalBottom.max -
    //     weapon.recoilData.gunKick.verticalTop.min;
    // const gunKickHeight = gunKickUp + gunKickDown;

    if (selectedWeapon !== previousWeapon) {
        recoilPatternStat.innerHTML = '';

        recoilPatternStat.setAttribute('viewBox', `0 0 ${max} ${max}`);

        const firstPoint = recoilPatternStat.appendChild(
            document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        );

        firstPoint.setAttribute('cx', max / 2);
        firstPoint.setAttribute('cy', max * 0.9);
        firstPoint.setAttribute('r', max / 80);
        firstPoint.setAttribute('fill', 'white');

        for (const recoilPoint of recoilPattern) {
            for (let i = 0; i < 2; i++) {
                const point = recoilPatternStat.appendChild(
                    document.createElementNS(
                        'http://www.w3.org/2000/svg',
                        'circle'
                    )
                );

                point.setAttribute('cx', recoilPoint.x * 0.8 + max * 0.5);
                point.setAttribute('cy', recoilPoint.y * -0.8 + max * 0.9);
                point.setAttribute('r', max / 80);
                point.setAttribute('fill', 'white');

                if (i == 0) point.setAttribute('fill-opacity', '10%');
            }
        }

        // gunKickStat.innerHTML = '';

        // for (let i = 0; i < 2; i++) {
        //     const gunKick = gunKickStat.appendChild(
        //         document.createElementNS('http://www.w3.org/2000/svg', 'rect')
        //     );

        //     gunKick.setAttribute('width', gunKickWidth * 50);
        //     gunKick.setAttribute('height', gunKickHeight * 50);
        //     gunKick.setAttribute(
        //         'x',
        //         50 - gunKickWidth * 25 + (gunKickRight - gunKickLeft) * 25
        //     );
        //     gunKick.setAttribute(
        //         'y',
        //         50 - gunKickHeight * 25 + (gunKickDown - gunKickUp) * 25
        //     );
        //     gunKick.setAttribute('fill', 'transparent');
        //     gunKick.setAttribute('stroke', 'white');
        //     gunKick.setAttribute('stroke-width', 0.75);
        //     gunKick.setAttribute('pathLength', '20');
        //     gunKick.setAttribute('stroke-dasharray', '2 8');
        //     gunKick.setAttribute('stroke-dashoffset', '1');

        //     if (i == 0) gunKick.setAttribute('stroke-opacity', '25%');
        // }

        // const center = gunKickStat.appendChild(
        //     document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        // );

        // center.setAttribute('cx', 50);
        // center.setAttribute('cy', 50);
        // center.setAttribute('r', 2);
        // center.setAttribute('fill', 'none');
        // center.setAttribute('stroke', 'white');
        // center.setAttribute('stroke-width', 0.75);
    } else {
        for (const recoilPoint in recoilPattern) {
            const point =
                recoilPatternStat.childNodes[Number(recoilPoint) * 2 + 2];

            point.setAttribute(
                'cx',
                recoilPattern[recoilPoint].x * 0.8 + max * 0.5
            );
            point.setAttribute(
                'cy',
                recoilPattern[recoilPoint].y * -0.8 + max * 0.9
            );
        }

        // const gunKick = gunKickStat.childNodes[1];

        // gunKick.setAttribute('width', gunKickWidth * 50);
        // gunKick.setAttribute('height', gunKickHeight * 50);
        // gunKick.setAttribute(
        //     'x',
        //     50 - gunKickWidth * 25 + (gunKickRight - gunKickLeft) * 25
        // );
        // gunKick.setAttribute(
        //     'y',
        //     50 - gunKickHeight * 25 + (gunKickDown - gunKickUp) * 25
        // );
    }

    previousWeapon = selectedWeapon;

    const hipfireMultiplierStat = document.querySelector(
        '#stat-hipfire-multiplier'
    );
    hipfireMultiplierStat.innerHTML =
        weapon.recoilData.viewKick.hipfireMultiplier + '×';

    const initialNumStat = document.querySelector('#stat-initial-num');
    initialNumStat.innerHTML = weapon.recoilData.viewKick.initialNum;

    const equipTimeStat = document.querySelector('#stat-equip-time');
    setLocalizationAttributes(
        equipTimeStat,
        'stats-time',
        {"duration": formatNumber(weapon.equipTime, 3).toString()}
    );

    const unequipTimeStat = document.querySelector('#stat-unequip-time');
    setLocalizationAttributes(
        unequipTimeStat,
        'stats-time',
        {"duration": formatNumber(weapon.unequipTime, 3).toString()}
    );

    const sprintExitTimeStat = document.querySelector('#stat-sprint-exit-time');
    setLocalizationAttributes(
        sprintExitTimeStat,
        'stats-time',
        {"duration": formatNumber(weapon.sprintExitTime, 3).toString()}
    );
}

function shotsToKillAtDistances(weapon, enemy, headshots) {
    const fireData = weapon.fireData;
    const sprayAndPrayActive = isSprayAndPrayActive(fireData, enemy);

    // Calling Shotgun normally uses damage ranges; Spray & Pray also needs
    // critical-multiplier ranges for its periodic critical rounds.
    const distanceArray = isSkillEquipped('CallingShotgun') && !sprayAndPrayActive
        ? [
            ...new Set([
                ...fireData.damageDistanceArray.map(
                    (damageStep) => damageStep.distance
                ),
            ]),
        ].sort((a, b) => b - a)
        : [
            ...new Set([
                ...fireData.damageDistanceArray.map(
                    (damageStep) => damageStep.distance
                ),
                ...fireData.criticalDamageMultiplierDistanceArray.map(
                    (critMultiplierStep) => critMultiplierStep.distance
                ),
            ]),
        ].sort((a, b) => b - a);
    
    let shotsToKillAtDistances = {},
        previous = {};

    distanceArray.forEach((distance) => {
        const selectedDamageStep = (
            fireData.damageDistanceArray.find(
                (damageStep) => damageStep.distance >= distance
            ) ?? fireData.damageDistanceArray.slice(-1)[0]
        );
        const damage = selectedDamageStep.damage;
        const usesCriticalDamage = headshots || sprayAndPrayActive;
        let multiplier = usesCriticalDamage
            ? (
                  fireData.criticalDamageMultiplierDistanceArray.find(
                      (critMultiplierStep) =>
                          critMultiplierStep.distance >= distance
                  ) ??
                  fireData.criticalDamageMultiplierDistanceArray.slice(-1)[0]
              ).multiplier
            : 1;

        if (usesCriticalDamage && isSkillEquipped('HeadGames')&&isSkillEquipped('SkullTrauma')) {
            multiplier *= 1 + (SKILLS.HeadGames?.modifier ?? 0) * (SKILL_VALUES.HeadGames ?? 1)+(SKILLS.SkullTrauma?.modifier ?? 0.15);
        }else if(usesCriticalDamage &&isSkillEquipped('SkullTrauma')){
            multiplier *= 1+(SKILLS.SkullTrauma?.modifier ?? 0.15);
        }else if(usesCriticalDamage &&isSkillEquipped('HeadGames')){
            multiplier *= 1+(SKILLS.HeadGames?.modifier ?? 0) * (SKILL_VALUES.HeadGames ?? 1);
        }

        let enemyArmor = enemy.armor;
        let enemyArmorLayer = enemy.armorLayer;
        if (enemy.displayName == 'Bulldozer' && headshots) enemyArmor = enemyArmorLayer = 0;
        if (
            isSkillMastered('Sunburn') &&
            enemy.displayName != 'Bulldozer'&&enemy.displayName != 'Drone'&&
            enemy.armorLayer > 0
        ){
            let decreaselayer = Math.ceil(enemy.armorLayer/2);
            enemyArmor -= (decreaselayer/enemy.armorLayer)*enemyArmor;
            enemyArmorLayer -= decreaselayer;
        }
        if (
            isSkillEquipped('HighlyConductive') &&
            enemy.displayName != 'Bulldozer' && enemy.displayName != 'Drone' &&
            enemyArmorLayer > 0
        ) {
            const hits = Math.min(MAX_SHOCK_GRENADE_HITS,
                Math.max(1, Math.floor(SKILL_VALUES.HighlyConductive ?? 1)));
            const lostLayers = Math.min(enemyArmorLayer, hits);
            enemyArmor -= (lostLayers / enemyArmorLayer) * enemyArmor;
            enemyArmorLayer -= lostLayers;
        }

//        const shotsToKill = weaponShotsToKill(
//            damage,
//            multiplier,
//            effectiveArmorPenetration(
//                fireData.armorPenetration,
//                enemy.armorHardness
//            ),
//            enemy.health,
//            enemyArmor
//        );
        const projectiles = Math.max(1, Math.floor(fireData.projectilesPerFiredRound ?? 1));
        const initialStacks = fireData.sharpshooterInitialStacks;
        const damageWithoutSharpshooter = initialStacks != null
            ? damage / getSharpshooterMultiplier(initialStacks) : damage;
        const finalTapMultiplier = fireData.finalTapMultiplier ?? 1;
        const magazineSize = Math.max(1, Math.floor(fireData.ammoLoaded ?? 1));
        const finalTapForProjectile = (index) =>
            (Math.floor(index / projectiles) + 1) % magazineSize === 0 ? finalTapMultiplier : 1;
        const criticalHits = headshots && enemy.displayName !== 'Drone' && multiplier !== 1;
        const damageForProjectile = initialStacks != null || fireData.triggerHappyEnabled || finalTapMultiplier > 1 ||
            fireData.pelletPopperInitialHits != null
            ? (index, startingStacks = initialStacks, stackOffset = 0, applySharpshooter = true,
                mixedStacks, pelletPopperBonus = getPelletPopperBonus(fireData.pelletPopperInitialHits ?? 0, projectiles)) => {
                let shotDamage = damageWithoutSharpshooter +
                    (selectedDamageStep.pelletPopperDamagePerBonus ?? 0) * pelletPopperBonus;
                if (fireData.triggerHappyEnabled) {
                    const roundIndex = Math.floor(index / projectiles);
                    // One stack per fired round; reload starts a new firing streak.
                    shotDamage *= getTriggerHappyMultiplier(roundIndex % magazineSize);
                }
                if (initialStacks != null && applySharpshooter) {
                    const roundIndex = Math.floor((index - stackOffset) / projectiles);
                    const stacks = mixedStacks ?? (criticalHits ? startingStacks + roundIndex
                        : roundIndex === 0 ? startingStacks : 0);
                    shotDamage *= getSharpshooterMultiplier(stacks);
                }
                return shotDamage * finalTapForProjectile(index);
            } : null;
        const headshotBonus = headshots
            ? 1 + (isSkillEquipped('HeadGames')
                ? (SKILLS.HeadGames?.modifier ?? 0) * (SKILL_VALUES.HeadGames ?? 1) : 0)
                + (isSkillEquipped('SkullTrauma') ? (SKILLS.SkullTrauma?.modifier ?? 0.15) : 0)
            : 1;
        const visorDamage = (shotDamage) => {
            const baseDamage = isSkillEquipped('Sunburn')
                ? shotDamage / (1 + (SKILLS.Sunburn?.modifier ?? 0) * (SKILL_VALUES.Sunburn ?? 1))
                : shotDamage;
            return enemy.displayName === 'Bulldozer'
                ? (baseDamage + baseDamage * multiplier * 0.2) * headshotBonus : baseDamage;
        };
        if (fireData.pelletPopperInitialHits != null || (fireData.targetPracticeEnabled && (criticalHits ||
            (headshots && enemy.displayName === 'Bulldozer') || fireData.targetPracticeInitiallyActive)) ||
            (sprayAndPrayActive && !criticalHits) || (fireData.hotLeadEnabled && (criticalHits ||
            (headshots && enemy.displayName === 'Bulldozer') || fireData.hotLeadBodyStacks > 0)) ||
            (fireData.midasTouchEnabled && (criticalHits ||
                (headshots && enemy.displayName === 'Bulldozer') || fireData.midasTouchInitialStacks > 0))) {
            const shotsToKill = weaponShotsToKillWithDynamicPenetration(weapon,
                { ...enemy, armor: enemyArmor, armorLayer: enemyArmorLayer }, headshots, multiplier,
                damageForProjectile ?? (() => damage), visorDamage);
            if (JSON.stringify(shotsToKill) !== JSON.stringify(previous)) {
                shotsToKillAtDistances[Math.round(distance)] = shotsToKill;
            }
            previous = shotsToKill;
            return;
        }
        const hasVisor = enemy.displayName === 'Bulldozer' || enemy.displayName === 'Shield';
        const needsVisorHits = enemy.displayName === 'Bulldozer' ||
            fireData.armorPenetration < enemy.visorArmorHardness - 0.99;
        let visorProjectiles = null, firstProjectile = 0;
        if (damageForProjectile && headshots && hasVisor) {
            visorProjectiles = 0;
            let remainingVisor = needsVisorHits ? enemy.visorArmor : 0;
            const visorTolerance = Math.max(1, enemy.visorArmor ?? 0) * Number.EPSILON * 16;
            while (remainingVisor > visorTolerance) {
                // Shield window hits neither receive nor build Sharpshooter's bonus.
                // Trigger Happy still grows with each fired round at the window.
                const damageToVisor = visorDamage(damageForProjectile(
                    visorProjectiles, initialStacks, 0, enemy.displayName !== 'Shield'
                ));
                if (!(damageToVisor > 0)) {
                    visorProjectiles = Infinity;
                    break;
                }
                remainingVisor -= damageToVisor;
                visorProjectiles++;
            }
            // Preserve the existing rule that the visor and health phases use
            // separate rounds, including for weapons with multiple projectiles.
            firstProjectile = Math.ceil(visorProjectiles / projectiles) * projectiles;
        }
        // An actual window hit ends the critical-hit chain; bypassing it does not.
        const resetStacksAfterVisor = enemy.displayName === 'Shield' && visorProjectiles > 0;
        const healthInitialStacks = resetStacksAfterVisor ? 0 : initialStacks;
        // Reset critical stacks independently of the magazine's fired-round count.
        const healthStackOffset = resetStacksAfterVisor ? firstProjectile : 0;
        const shotsToKill = damageForProjectile ? weaponShotsToKillPerShot(
            (index) => damageForProjectile(firstProjectile + index, healthInitialStacks, healthStackOffset),
            multiplier,
            fireData.armorPenetration,
            enemy.health,
            enemyArmor,
            enemyArmorLayer,
            enemy.displayName
        ) : weaponShotsToKillByArmorLayer(
            damage, multiplier, fireData.armorPenetration,
            enemy.health, enemyArmor, enemyArmorLayer, enemy.displayName
        );
        if (hasVisor) {
            const shotsToBreakVisor = visorProjectiles ??
                (needsVisorHits ? Math.ceil(enemy.visorArmor / visorDamage(enemy.displayName === 'Shield'
                    ? damageWithoutSharpshooter : damage)) : 0);
            shotsToKill.visorShots = shotsToBreakVisor;
            shotsToKill.nonVisorShots = shotsToKill.totalShots;
            if (headshots) shotsToKill.totalShots += shotsToBreakVisor;
        }

        if (
            fireData.projectilesPerFiredRound &&
            fireData.projectilesPerFiredRound > 1
        ) {
            if (
                enemy.displayName == 'Bulldozer' ||
                enemy.displayName == 'Shield'
            ) {
                if (headshots) {
                    shotsToKill.totalShots =
                        Math.ceil(
                            shotsToKill.visorShots /
                                fireData.projectilesPerFiredRound
                        ) +
                        Math.ceil(
                            shotsToKill.nonVisorShots /
                                fireData.projectilesPerFiredRound
                        );
                } else {
                    shotsToKill.totalShots = Math.ceil(
                        shotsToKill.totalShots /
                            fireData.projectilesPerFiredRound
                    );
                }
            } else {
                shotsToKill.totalShots = Math.ceil(
                    shotsToKill.totalShots / fireData.projectilesPerFiredRound
                );
            }
        }

        if (previous && JSON.stringify(shotsToKill) != JSON.stringify(previous))
            shotsToKillAtDistances[Math.round(distance)] = shotsToKill;

        previous = shotsToKill;
    });

    return Object.keys(shotsToKillAtDistances)
        .sort()
        .reduce((obj, key) => {
            obj[key] = shotsToKillAtDistances[key];
            return obj;
        }, {});
}

function getReloadCount(shotsToKill, magazineSize) {
    return Math.max(0, Math.floor((shotsToKill - 1) / magazineSize));
}

function timeToKill(weapon, shotsToKill) {
    let TTK = (shotsToKill - 1) / (weapon.fireData.roundsPerMinute / 60);

    if (weapon.fireData.fireType == 'Burst') {
        TTK +=
            weapon.fireData.timeBetweenBursts *
            Math.floor((shotsToKill - 1) / 3);
    }

    if (shotsToKill > weapon.fireData.ammoLoaded)
        TTK +=
            weapon.reloadEmptyTime *
            getReloadCount(shotsToKill, weapon.fireData.ammoLoaded);

    return TTK;
}

const damageStatTemplate = document
    .querySelector('template.damage-stat-container')
    .cloneNode(true);
document.querySelector('template.damage-stat-container').remove();

const enemyDifficulties = JSON.parse(
    localStorage.getItem('enemyDifficulties') || '{}'
);

if (enemyDifficulties.specials) {
    enemyDifficulties.grenadier ??= enemyDifficulties.specials;
    enemyDifficulties.taser ??= enemyDifficulties.specials;
    delete enemyDifficulties.specials;
    localStorage.setItem('enemyDifficulties', JSON.stringify(enemyDifficulties));
}

function scaleEnemyStat(value, multiplier) {
    // Avoid rounding an exact integer up because of floating-point noise.
    return Math.ceil(Number((value * multiplier).toFixed(6)));
}

function getEnemyData(enemy) {
    const base = ENEMIES[enemy];
    const difficulty = ['normal', 'hard', 'veryHard', 'overkill']
        .indexOf(enemyDifficulties[enemy] || 'overkill');
    const index = difficulty < 0 ? 3 : difficulty;
    const multipliers = ENEMY_DIFFICULTY_MULTIPLIERS[enemy];
    const visor = ENEMY_VISOR_STATS[enemy];

    return {
        ...base,
        health: scaleEnemyStat(base.health, [1, 1.1, 1.25, 1.4][index]),
        armor: scaleEnemyStat(base.armor, multipliers?.armor?.[index] ?? 1),
        armorLayer: scaleEnemyStat(base.armorLayer, multipliers?.armorLayer?.[index] ?? 1),
        ...(visor && {
            visorArmor: visor.armor[index],
            visorArmorHardness: visor.hardness[index],
        }),
    };
}

function updateDamageStats(selectedWeapon) {
    document.querySelector('#damage-stats').innerHTML = '';

    for (const enemy in ENEMIES) {
        const filteredSkills = equippedSkills.filter((skill) => {
            return (
                // In normal gameplay dozers cannot be stunned
                !(enemy == 'bulldozer' && skill == 'CheapTrick')
            );
        });

        let weapon = applyLoadout(
            selectedWeapon,
            filteredSkills,
            equippedAttachments
        );

        const enemyData = getEnemyData(enemy);

        const damageStats = document
            .querySelector('#damage-stats')
            .appendChild(document.createElement('div'));

        damageStats.innerHTML = damageStatTemplate.innerHTML;
        damageStats.classList = ['damage-stat-container'];

        const enemyInfo = damageStats.children[0];

        const enemyName = enemyInfo.appendChild(document.createElement('span'));
        enemyName.classList = ['enemy-name'];
        enemyName.setAttribute(
            'data-localisation-key',
            'enemy-' + enemyData.displayName.toLowerCase().replace(' ', '-')
        );

        const difficultySelect = enemyInfo.appendChild(
            document.createElement('select')
        );
        difficultySelect.classList = ['enemy-difficulty'];
        difficultySelect.dataset.enemy = enemy;
        difficultySelect.innerHTML = `
            <option value="normal" data-localisation-key="difficulty-normal">Normal</option>
            <option value="hard" data-localisation-key="difficulty-hard">Hard</option>
            <option value="veryHard" data-localisation-key="difficulty-very-hard">Very Hard</option>
            <option value="overkill" data-localisation-key="difficulty-overkill">Overkill</option>
        `;
        difficultySelect.value = enemyDifficulties[enemy] || 'overkill';
        difficultySelect.onchange = (event) => {
            enemyDifficulties[event.target.dataset.enemy] = event.target.value;
            localStorage.setItem(
                'enemyDifficulties',
                JSON.stringify(enemyDifficulties)
            );
            updateDamageStats(selectedWeapon);
        };

        if (enemyData.armor) {
            const enemyArmor = enemyInfo.appendChild(
                document.createElement('span')
            );
            enemyArmor.setAttribute(
                'data-localisation-key',
                'enemy-stats-armor'
            );
            enemyArmor.setAttribute(
                'data-localisation-var',
                `{"armor":"${enemyData.armor}"}`
            );
        }

//        if (enemyData.armorHardness) {
//            const enemyArmorHardness = enemyInfo.appendChild(
//                document.createElement('span')
//            );
//            enemyArmorHardness.setAttribute(
//                'data-localisation-key',
//                'enemy-stats-armor-hardness'
//            );
//            enemyArmorHardness.setAttribute(
//                'data-localisation-var',
//                `{"hardness":"${enemyData.armorHardness}"}`
//            );
//        }

        if (enemyData.armorLayer) {
            const enemyArmorLayer = enemyInfo.appendChild(
                document.createElement('span')
            );
            enemyArmorLayer.setAttribute(
                'data-localisation-key',
                'enemy-stats-armor-layer'
            );
            enemyArmorLayer.setAttribute(
                'data-localisation-var',
                `{"layer":"${enemyData.armorLayer}"}`
            );
        }

        if (enemyData.visorArmor) {
            const enemyVisorArmor = enemyInfo.appendChild(
                document.createElement('span')
            );
            enemyVisorArmor.setAttribute(
                'data-localisation-key',
                'enemy-stats-visor-armor'
            );
            enemyVisorArmor.setAttribute(
                'data-localisation-var',
                `{"armor":"${enemyData.visorArmor}"}`
            );
        }

        if (enemyData.visorArmorHardness) {
            const enemyVisorArmorHardness = enemyInfo.appendChild(
                document.createElement('span')
            );
            enemyVisorArmorHardness.setAttribute(
                'data-localisation-key',
                'enemy-stats-visor-armor-hardness'
            );
            enemyVisorArmorHardness.setAttribute(
                'data-localisation-var',
                `{"hardness":"${enemyData.visorArmorHardness}"}`
            );
        }

        const enemyHealth = enemyInfo.appendChild(
            document.createElement('span')
        );
        enemyHealth.setAttribute('data-localisation-key', 'enemy-stats-health');
        enemyHealth.setAttribute(
            'data-localisation-var',
            `{"health":"${enemyData.health}"}`
        );

        const bodyShotTtkStat = damageStats.children[2].children[1];
        bodyShotTtkStat.innerHTML = '';

        const bodyShotDamageDistanceStats = shotsToKillAtDistances(
            weapon,
            enemyData,
            false
        );
        const showBodyCriticalHits = isSprayAndPrayActive(weapon.fireData, enemyData);

        for (distance in bodyShotDamageDistanceStats) {
            const damageBreakpoint = bodyShotTtkStat.appendChild(
                document.createElement('div')
            );

            const distanceStat = damageBreakpoint.appendChild(
                document.createElement('span')
            );
            distanceStat.setAttribute('data-localisation-key', 'stats-range');
            distanceStat.setAttribute(
                'data-localisation-var',
                `{"distance": "${Math.min(distance, 100000) / 100}"}`
            );

            const shotStats = damageBreakpoint.appendChild(
                document.createElement('div')
            );
            shotStats.classList = 'shot-stats';

            const damageStat = shotStats.appendChild(
                document.createElement('span')
            );

            const totalShots = bodyShotDamageDistanceStats[distance].totalShots;
            damageStat.setAttribute('data-localisation-key', 'stats-shots');
            damageStat.setAttribute(
                'data-localisation-var',
                `{"count": "${totalShots}"}`
            );
            damageStat.setAttribute('data-localisation-count', totalShots);

            const damageBreakdown = shotStats.appendChild(
                document.createElement('span')
            );
            damageBreakdown.classList = ['damage-breakdown'];

            const bodyShots = bodyShotDamageDistanceStats[distance];
            if (enemyData.armor) {
                if (showBodyCriticalHits) damageBreakdown.innerHTML += `${bodyShots.armoredCrits}H`;
                damageBreakdown.innerHTML += `${bodyShots.armoredNonCrits}B + `;
            }
            if (showBodyCriticalHits) damageBreakdown.innerHTML += `${bodyShots.unarmoredCrits}H`;
            damageBreakdown.innerHTML += `${bodyShots.unarmoredNonCrits}B`;

            const ttk = damageBreakdown.appendChild(
                document.createElement('span')
            );
            setLocalizationAttributes(
                ttk,
                'stats-time',
                {"duration": formatNumber(timeToKill(weapon, totalShots), 2).toString()}
            );

            if (totalShots > weapon.fireData.ammoLoaded) {
                const reloads = getReloadCount(
                    totalShots, weapon.fireData.ammoLoaded
                );

                const ttkReloads = damageBreakdown.appendChild(
                    document.createElement('span')
                );
                ttkReloads.setAttribute(
                    'data-localisation-key',
                    'stats-reloads'
                );
                ttkReloads.setAttribute(
                    'data-localisation-var',
                    `{"count": "${reloads}"}`
                );
                ttkReloads.setAttribute('data-localisation-count', reloads);
            }
        }

        const headshotSkills = filteredSkills.filter((skill) => {
            return (
                // Precision shot does not affect headshots
                (skill != 'precisionShot' || enemy == 'bulldozer') &&
                // Bulldozer visors can't be shot from behind
                !(skill == 'duckAndWeave' && enemy == 'bulldozer')
            );
        });

        weapon = applyLoadout(
            selectedWeapon,
            headshotSkills,
            equippedAttachments
        );

        const optimalTtkStat = damageStats.children[1].children[1];
        optimalTtkStat.innerHTML = '';

        const optimalDamageDistanceStats = shotsToKillAtDistances(
            weapon,
            enemyData,
            true
        );

        for (distance in optimalDamageDistanceStats) {
            const damageBreakpoint = optimalTtkStat.appendChild(
                document.createElement('div')
            );

            const distanceStat = damageBreakpoint.appendChild(
                document.createElement('span')
            );
            distanceStat.setAttribute('data-localisation-key', 'stats-range');
            distanceStat.setAttribute(
                'data-localisation-var',
                `{"distance": "${Math.min(distance, 100000) / 100}"}`
            );

            const shotStats = damageBreakpoint.appendChild(
                document.createElement('div')
            );
            shotStats.classList = 'shot-stats';

            const damageStat = shotStats.appendChild(
                document.createElement('span')
            );

            const totalShots = optimalDamageDistanceStats[distance].totalShots;
            damageStat.setAttribute('data-localisation-key', 'stats-shots');
            damageStat.setAttribute(
                'data-localisation-var',
                `{"count": "${totalShots}"}`
            );
            damageStat.setAttribute('data-localisation-count', totalShots);

            const damageBreakdown = shotStats.appendChild(
                document.createElement('span')
            );
            damageBreakdown.classList = ['damage-breakdown'];

            if (enemy == 'bulldozer' || enemy == 'shield')
                damageBreakdown.innerHTML +=
                    optimalDamageDistanceStats[distance].visorShots + 'V + ';

            if (enemyData.armor)
                damageBreakdown.innerHTML += `${optimalDamageDistanceStats[distance].armoredCrits}H${optimalDamageDistanceStats[distance].armoredNonCrits}B + `;

            damageBreakdown.innerHTML += `${optimalDamageDistanceStats[distance].unarmoredCrits}H${optimalDamageDistanceStats[distance].unarmoredNonCrits}B`;

            const ttk = damageBreakdown.appendChild(
                document.createElement('span')
            );
            setLocalizationAttributes(
                ttk,
                'stats-time',
                {"duration": formatNumber(timeToKill(weapon, totalShots), 2).toString()}
            );

            if (totalShots > weapon.fireData.ammoLoaded) {
                const reloads = getReloadCount(
                    totalShots, weapon.fireData.ammoLoaded
                );

                const ttkReloads = damageBreakdown.appendChild(
                    document.createElement('span')
                );
                ttkReloads.setAttribute(
                    'data-localisation-key',
                    'stats-reloads'
                );
                ttkReloads.setAttribute(
                    'data-localisation-var',
                    `{"count": "${reloads}"}`
                );
                ttkReloads.setAttribute('data-localisation-count', reloads);
            }
        }
    }

    setLocale(currentLocale);
}

document.addEventListener('DOMContentLoaded', async () => {
    await initialiseDefaultLocale();
    await setLocale(currentLocale);
    preloadImages(SKILL_ICONS_TO_PRELOAD);
    populateWeaponSelector();

    const localeSwitcher = document.querySelector('#locale-switcher');

    for (const locale in supportedLocales) {
        const option = localeSwitcher.appendChild(
            document.createElement('option')
        );
        option.value = locale;
        option.textContent = supportedLocales[locale];
    }

    localeSwitcher.value = currentLocale;

    localeSwitcher.onchange = (event) => {
        setLocale(event.target.value);
    };

    const iconSwitcher = document.querySelector('#icons-switcher');

    iconSwitcher.value = skillIcons;

    iconSwitcher.onchange = (event) => {
        skillIcons = event.target.value;

        localStorage.setItem('icons', event.target.value);

        updateSkillIcons();
    };
});
