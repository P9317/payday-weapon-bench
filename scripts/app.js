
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
        'images/payday/T_UI_SkillIcon_Rifleman.png',
        'images/payday/T_UI_SkillIcon_BreakingPoint.png',
        'images/payday/T_UI_SkillIcons_Hollowpoint.png',
        'images/payday/T_UI_SkillIcon_DeadlyPrecision.png',
        'images/payday/T_UI_SkillIcon_HeadGames.png',
        'images/payday/T_UI_SkillIcon_ArmorShredder.png',
        'images/payday/T_UI_SkillIcon_Cracked.png',
        'images/payday/T_UI_SkillIcon_LongBarrel.png',
        'images/payday/T_UI_SkillIcon_PointBlank.png',
        'images/payday/T_UI_SkillIcon_Annihilation.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Expert.png',
        'images/payday/Skills2_Mechanic_Shotgun_Shotgun_Expert_ACED.png',
        'images/payday/T_UI_SkillIcon_BulletFrenzy.png',
        'images/payday/T_UI_SkillIcon_ArmorBreaker.png',
        'images/payday/Skills2_Hacking_Pistol_Pistol_Exploiter.png',
        'images/payday/Skills2_Hacking_Pistol_Pistol_Exploiter_ACED.png',   
        'images/payday/Skills2_Profesional_Sniper_Graze.png',
        'images/payday/Skills2_Profesional_Sniper_Graze_ACED.png',
        'images/payday/T_UI_SkillIcon_SMGenius.png',
        'images/payday/T_UI_SkillIcon_MarkedForExecution.png',
        'images/payday/T_UI_SkillIcon_CheapTrick.png',
        'images/payday/T_UI_SkillIcon_SeeingRed.png',
        'images/payday/T_UI_SkillIcon_SkullTrauma.png',
        'images/payday/T_UI_SkillIcon_ArmorPiercing.png',
        'images/payday/T_UI_SkillIcon_SmokeAssassin.png',
        'images/payday/T_UI_SkillIcon_Sunburn.png',
        'images/payday/T_UI_SkillIcon_BurnDamage.png',
        'images/payday/T_UI_SkillIcon_ElectricTenderizer.png',
        'images/payday/T_UI_SkillIcon_HighlyConductive.png',
        ];

const SKILLS = {
    
////////////////////skill2.0/////////////////////    
    Rifleman: {
        name: 'skills-Rifleman',
        description: 'skills-Rifleman-desc',
        iconBase: 'images/payday/T_UI_SkillIcon_Rifleman.png',
        visible: true,
        modifier: 1,
        allowedClasses: ['Marksman'],
        allowedTraits: ['Weapon.Trait.Bruiser'],
    },
    BreakingPoint: {
        name: 'skills-breaking-point',
        description: 'skills-breaking-point-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_BreakingPoint.png',
        modifier: 0.1,
        allowedClasses: ['Assault Rifle'],
        allowedTraits: ['Weapon.Trait.Bruiser'],
    },
    HollowPointRounds: {
        name: 'skills-HollowPointRounds',
        visible: true,
        allowedTraits: ['Weapon.Trait.Mayhem'],
        description: 'skills-HollowPointRounds-desc',
        basemodifier: 0.20,
        iconBase: 'images/payday/T_UI_SkillIcons_Hollowpoint.png',
        allowedClasses: ['Pistol'],
    },    
    DeadlyPrecision: {
        name: 'skills-DeadlyPrecision',
        description: 'skills-DeadlyPrecision-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_DeadlyPrecision.png',
        modifier: 0.05,
        maxStacks: 4,
        allowedClasses: ['Marksman'],
        allowedTraits: ['Weapon.Trait.Precision'],
    },
    HeadGames: {
        name: 'skills-HeadGames',
        description: 'skills-HeadGames-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_HeadGames.png',
        modifier: 1,
        allowedClasses: ['Pistol'],
        allowedTraits: ['Weapon.Trait.Cannon'],
    },
    SkullTrauma: {
        name: 'skills-SkullTrauma',
        description: 'skills-SkullTrauma-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_SkullTrauma.png',
        modifier: 0.15,
        allowedClasses: ['Revolver'],
        allowedTraits: ['Weapon.Trait.Precision'],
    },
    ArmorPiercing: {
        name: 'skills-ArmorPiercing',
        description: 'skills-ArmorPiercing-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_ArmorPiercing.png',
        allowedClasses: ['Shotgun'],
        allowedTraits: ['Weapon.Trait.Precision'],
    },
    SMGAdept: {
        name: 'skills-SMGAdept',
        description: 'skills-SMGAdept-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_ArmorShredder.png',
        modifier: 0.15,
        allowedClasses: ['SMG'],
        allowedTraits: ['Weapon.Trait.Versatile'],
    },
    Cracked: {
        name: 'skills-Cracked',
        description: 'skills-Cracked-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_Cracked.png',
        basemodifier: 0.1,
        allowedClasses: ['SMG'],
        allowedTraits: ['Weapon.Trait.Bruiser'],
    },
    SMGenius: {
        name: 'skills-SMGenius',
        description: 'skills-SMGenius-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_SMGenius.png',
        modifier: 0.025,
        maxStacks: 10,
        allowedClasses: ['Revolver'],
        allowedTraits: ['Weapon.Trait.Mayhem'],
    },
    LongBarrel: {
        name: 'skills-LongBarrel',
        description: 'skills-LongBarrel-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_LongBarrel.png',
        modifier: 0.25,
        allowedClasses: ['Revolver'],
        allowedTraits: ['Weapon.Trait.CQC'],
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
        iconBase: 'images/payday/T_UI_SkillIcon_PointBlank.png',
        visible: true,
        distancemodifier: 300,
        basemodifier: 0.10,
    },
    SweetSpot: {
        name: 'skills-SweetSpot',
        description: 'skills-SweetSpot-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_SweetSpot.png',
        distancemodifier: 1000,
        basemodifier: 0.10,
    },
    Crackshot: {
        name: 'skills-Crackshot',
        description: 'skills-Crackshot-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_CrackShot.png',
        basemodifier: 0.20,
    },
    Annihilation: {
        name: 'skills-Annihilation',
        description: 'skills-Annihilation-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_Annihilation.png',
        modifier: 0.01,
        maxHits: 20,
        allowedClasses: ['Shotgun'],
        allowedTraits: ['Weapon.Trait.Tactical'],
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
    MarkedForExecution: {
        name: 'skills-MarkedForExecution',
        description: 'skills-MarkedForExecution-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_MarkedForExecution.png',
        modifier: 0.15,
        allowedClasses: ['Assault Rifle'],
        allowedTraits: ['Weapon.Trait.Precision'],
    },
    CheapTrick: {
        name: 'skills-CheapTrick',
        description: 'skills-CheapTrick-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_CheapTrick.png',
        modifier: 0.2,
        allowedClasses: ['Pistol'],
        allowedTraits: ['Weapon.Trait.Tactical'],
    },
    SmokeAssassin: {
        name: 'skills-SmokeAssassin',
        description: 'skills-SmokeAssassin-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_SmokeAssassin.png',
        modifier: 0.5,
    },
    Sunburn: {
        name: 'skills-Sunburn',
        description: 'skills-Sunburn-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_Sunburn.png',
    },
    SoftenedUp: {
        name: 'skills-SoftenedUp',
        description: 'skills-SoftenedUp-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_BurnDamage.png',
        modifier: 0.2,
    },
    ElecTenderizer: {
        name: 'skills-ElecTenderizer',
        description: 'skills-ElecTenderizer-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_ElectricTenderizer.png',
        modifier: 0.05,
    },
    HighlyConductive: {
        name: 'skills-HighlyConductive',
        description: 'skills-HighlyConductive-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_HighlyConductive.png',
    },
    HulkOut:{
        name: 'skills-HulkOut',
        description: 'skills-HulkOut-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_SeeingRed.png',
        modifier: 0.15,
    },
    BulletFrenzy: {
        name: 'skills-BulletFrenzy',
        description: 'skills-BulletFrenzy-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_BulletFrenzy.png',
        modifier: 0.25,
    },
    ArmorBreaker: {
        name: 'skills-ArmorBreaker',
        description: 'skills-ArmorBreaker-desc',
        visible: true,
        iconBase: 'images/payday/T_UI_SkillIcon_ArmorBreaker.png',
        modifier: 2,
    },
};

// minimal skill numeric values (persist across populateSkills calls)
const SKILL_VALUES = {
    DeadlyPrecision: 0,
    SMGenius: 0,
    CallingShotgun: 1,
    Bullseye: 1,
    BullseyeMode: 'Unmarkmodifier',
    ElecTenderizer: 1,
    HighlyConductive: 1,
};

const MAX_SHOCK_GRENADE_HITS = 5;
const TRIGGER_HAPPY_DAMAGE_PER_SHOT = 0.04;
const SPRAY_AND_PRAY_SHOT_INTERVAL = 4;
const TARGET_PRACTICE_DAMAGE_BONUS = 0.25;
const TARGET_PRACTICE_DURATION = 5;
const HARD_CAST_PASSTHROUGH = 0.2;
const PELLET_POPPER_MAX_BONUS = 0.4;
const PELLET_POPPER_DURATION = 2;
const HOT_LEAD_MAX_STACKS = 10;
const HOT_LEAD_DAMAGE_PER_STACK = 0.1;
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

// Default InitialIncomingArmorDamageCriticalMultiplier; Moon has a separate override.
const ARMOR_CRIT_COEFFICIENT = 0.275;

// ArmorHardnessV2 gives the base layer count, independent of visor hardness.
const ENEMIES = {
    swat: {
        displayName: 'SWAT',
        health: 250,
        armor: 150,
        armorLayer: 3,
        incomingArmorDamageCriticalMultiplier: ARMOR_CRIT_COEFFICIENT,
    },
    heavySwat: {
        displayName: 'Heavy SWAT',
        health: 350,
        armor: 200,
        armorLayer: 4,
        incomingArmorDamageCriticalMultiplier: ARMOR_CRIT_COEFFICIENT,
    },
    grenadier: {
        displayName: 'Grenadier',
        health: 500,
        armor: 300,
        armorLayer: 4,
        incomingArmorDamageCriticalMultiplier: ARMOR_CRIT_COEFFICIENT,
    },
    taser: {
        displayName: 'Taser',
        health: 500,
        armor: 100,
        armorLayer: 2,
        incomingArmorDamageCriticalMultiplier: ARMOR_CRIT_COEFFICIENT,
    },
    techies: {
        displayName: 'Techies',
        incomingArmorDamageCriticalMultiplier: ARMOR_CRIT_COEFFICIENT,
        health: 500,
        armor: 100,
        armorLayer: 2,
    },
    shield: {
        displayName: 'Shield',
        health: 250,
        armor: 150,
        armorLayer: 3,
        incomingArmorDamageCriticalMultiplier: ARMOR_CRIT_COEFFICIENT,
        shieldArmorHardness: 10,
        visorArmor: 400,
        visorArmorHardness: 5,
    },
    bulldozer: {
        displayName: 'Bulldozer',
        health: 2000,
        armor: 6000,
        armorLayer: 120,
        visorArmor: 4000,
        visorArmorHardness: 30,
    },
    sniper: {
        displayName: 'Sniper',
        health: 80,
        armor: 0,
        armorLayer: 0,
    },
    cloaker: {
        displayName: 'Cloaker',
        health: 200,
        armor: 0,
        armorLayer: 0,
    },
    drone: {
        displayName: 'Drone',
        incomingArmorDamageCriticalMultiplier: 0.54,
        // Moon omits InitialHealthV2; 100 preserves the existing Overkill value of 140.
        health: 100,
        armor: 100,
        armorLayer: 2,
    },
};

// Normal, Hard, Very Hard, Overkill. Missing scales use the site's 1x fallback.
// DA_MoonAIAbilityData explicitly scales plate count. DA_TowerAIAbilityData does not.
const ARMORED_HEALTH_SCALE = [1, 1.1, 1.2, 1.3];
const LEGACY_HEALTH_SCALE = [1, 1.1, 1.25, 1.4];
const ENEMY_DIFFICULTY_MULTIPLIERS = {
    swat: { health: ARMORED_HEALTH_SCALE, armor: [1, 1.3, 1.6, 2] },
    heavySwat: { health: ARMORED_HEALTH_SCALE, armor: [1, 1.25, 1.5, 1.75] },
    grenadier: { health: ARMORED_HEALTH_SCALE, armor: [1, 1.5, 2, 3] },
    taser: { health: ARMORED_HEALTH_SCALE, armor: [1, 1.5, 2, 3] },
    techies: { health: ARMORED_HEALTH_SCALE, armor: [1, 1.5, 2, 4] },
    shield: { health: ARMORED_HEALTH_SCALE, armor: [1, 1.3, 1.6, 2] },
    bulldozer: { health: ARMORED_HEALTH_SCALE, armor: [1, 1, 1, 1.25] },
    sniper: { health: LEGACY_HEALTH_SCALE },
    cloaker: { health: LEGACY_HEALTH_SCALE },
    drone: { health: LEGACY_HEALTH_SCALE, armor: [1, 1.5, 2, 4], armorLayer: [1, 1.5, 2, 2.5] },
};

// Visor values are supplied separately for each difficulty by the character assets.
const ENEMY_VISOR_STATS = {
    shield: {
        armor: [100, 150, 200, 400],
        hardness: [2, 3, 4, 5],
    },
    bulldozer: {
        armor: [3000, 3300, 3750, 4000],
        hardness: [30, 30, 30, 30],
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

    fireData.ammoLoaded = (equippedMag ?? fireData).ammoLoaded ?? 10;
    if (skills.includes('BreakingPoint') && matchesSkillWeapon(SKILLS.BreakingPoint, WEAPON_DATA[weapon])) {
        const capacity = fireData.ammoLoaded;
        const start = SKILL_VALUES.breakingCapacity === capacity ? SKILL_VALUES.BreakingPoint : capacity;
        fireData.initialMissing = capacity - Math.max(1, Math.min(capacity, start ?? capacity));
    }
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
    const secondaryPerk = getOtherWeaponDamagePerk(weapon);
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
    ]) {
        if (skills.includes(skill)) damageModifier += SKILLS[skill].modifier;
    }
    // Enabling these skills assumes the target is marked or stunned.
    if (skills.includes('MarkedForExecution') && matchesSkillWeapon(SKILLS.MarkedForExecution, WEAPON_DATA[weapon])) {
        damageModifier += SKILLS.MarkedForExecution.modifier;
    }
    if (skills.includes('CheapTrick') && matchesSkillWeapon(SKILLS.CheapTrick, WEAPON_DATA[weapon])) {
        fireData.cheapTrickBonus = SKILLS.CheapTrick.modifier;
        damageModifier += fireData.cheapTrickBonus;
    }
    if (skills.includes('HulkOut')) damageModifier += SKILLS.HulkOut.modifier;
    if (skills.includes('BulletFrenzy')) damageModifier += SKILLS.BulletFrenzy.modifier;
    if (skills.includes('SMGenius') && matchesSkillWeapon(SKILLS.SMGenius, WEAPON_DATA[weapon])) {
        fireData.hotStreakInitial = Math.min(SKILLS.SMGenius.maxStacks, Math.max(0, SKILL_VALUES.SMGenius));
        damageModifier += fireData.hotStreakInitial * SKILLS.SMGenius.modifier;
    }
    fireData.annihilationEnabled = isSkillEquipped('Annihilation') &&
        matchesSkillWeapon(SKILLS.Annihilation, WEAPON_DATA[weapon]);
    if(isSkillEquipped('Bullseye')){
        const BullseyeModifier = SKILL_VALUES.Bullseye;
        if(SKILL_VALUES.BullseyeMode === 'Unmarkmodifier')
            damageModifier += BullseyeModifier*(SKILLS['Bullseye'].Unmarkmodifier ?? 0.025);
        else 
            damageModifier += BullseyeModifier*(SKILLS['Bullseye'].Markmodifier ?? 0.1)
    }
    if (fireData.hotStreakInitial != null || fireData.annihilationEnabled || fireData.cheapTrickBonus) {
        fireData.initialDamageMultiplier = damageModifier;
    }
    const rangeScale = skills.includes('LongBarrel') && matchesSkillWeapon(SKILLS.LongBarrel, WEAPON_DATA[weapon])
        ? 1 + SKILLS.LongBarrel.modifier : 1;
    fireData.damageDistanceArray = fireData.damageDistanceArray.map(
        (damageStep) => {
            const baseDamage = damageStep.damage;
            const damage = baseDamage * damageModifier;
            if(isSkillEquipped('CallingShotgun')){
                const CSvalue = SKILL_VALUES.CallingShotgun ?? 1;
                damageStep.distance *= 1+SKILLS['CallingShotgun'].modifier*CSvalue;
            }
            return {
                damage: damage,
                distance: damageStep.distance * rangeScale + rangeModifier,
                ...(fireData.pelletPopperInitialHits != null && {
                    pelletPopperDamagePerBonus: baseDamage,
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

    const sweetSpot = isSkillEquipped('SweetSpot');
    const crackshot = isSkillEquipped('Crackshot');
    if (isSkillEquipped('PointBlank') || sweetSpot || crackshot) {
        const steps = fireData.damageDistanceArray;
        const range = SKILLS.PointBlank.distancemodifier;
        const midRange = SKILLS.SweetSpot.distancemodifier;
        const multiplier = 1 + SKILLS.PointBlank.basemodifier;
        // Each distance is an inclusive upper bound. Sweet Spot includes 10 m.
        function splitAt(range) {
            const index = steps.findIndex(step => step.distance >= range);
            if (index >= 0 && steps[index].distance > range) {
                steps.splice(index, 0, { ...steps[index], distance: range });
            }
        }
        if (isSkillEquipped('PointBlank') || sweetSpot) splitAt(range);
        if (sweetSpot || crackshot) splitAt(midRange);
        for (const step of steps) {
            if (step.distance > range) {
                const mid = step.distance <= midRange;
                if (mid ? sweetSpot : crackshot) {
                    const bonus = (mid ? SKILLS.SweetSpot : SKILLS.Crackshot).basemodifier;
                    const rangeMultiplier = (damageModifier + bonus) / damageModifier;
                    step.damage *= rangeMultiplier;
                    if (fireData.initialDamageMultiplier != null) {
                        step.rangeMultiplier = rangeMultiplier;
                    }
                }
                continue;
            }
            if (!isSkillEquipped('PointBlank')) continue;
            step.damage *= multiplier;
            if (step.pelletPopperDamagePerBonus != null) {
                step.pelletPopperDamagePerBonus *= multiplier;
            }
        }
    }
    if (attachments.includes('Perk_Critter') && luckOfDrawTriggered) {
        fireData.damageDistanceArray = fireData.damageDistanceArray.map((step) => ({
            ...step,
            damage: step.damage * 1.5,
        }));
    }
    // Deadly Precision replaces the weapon perk even at zero stacks.
    fireData.deadlyPrecisionInitial = skills.includes('DeadlyPrecision') &&
        matchesSkillWeapon(SKILLS.DeadlyPrecision, WEAPON_DATA[weapon])
        ? Math.min(SKILLS.DeadlyPrecision.maxStacks, Math.max(0, SKILL_VALUES.DeadlyPrecision)) : null;
    fireData.sharpshooterInitialStacks = fireData.deadlyPrecisionInitial == null && attachments.includes('Perk_Sharpshooter')
        ? Math.min(14, Math.max(0, Math.floor(sharpshooterCrits))) : null;
    if (fireData.sharpshooterInitialStacks > 0 || fireData.deadlyPrecisionInitial > 0) {
        const multiplier = fireData.deadlyPrecisionInitial != null
            ? getDeadlyPrecisionMultiplier(fireData.deadlyPrecisionInitial)
            : getSharpshooterMultiplier(fireData.sharpshooterInitialStacks);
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
    fireData.headshotDamageMultiplier = 1 +
        (skills.includes('SmokeAssassin') ? SKILLS.SmokeAssassin.modifier : 0) +
        (skills.includes('SkullTrauma') && matchesSkillWeapon(SKILLS.SkullTrauma, WEAPON_DATA[weapon])
            ? SKILLS.SkullTrauma.modifier : 0);
    const headGamesBonus = skills.includes('HeadGames') && matchesSkillWeapon(SKILLS.HeadGames, WEAPON_DATA[weapon])
        ? SKILLS.HeadGames.modifier : 0;
    fireData.criticalDamageMultiplierDistanceArray = fireData.criticalDamageMultiplierDistanceArray.map(
        (critStep) => {
            return {
                multiplier: critStep.multiplier + headGamesBonus,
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


    if (isSkillEquipped('Rifleman') && matchesSkillWeapon(SKILLS.Rifleman, WEAPON_DATA[weapon])) {
        fireData.armorPenetration += SKILLS.Rifleman.modifier;
    }
    if (skills.includes('ArmorBreaker')) fireData.armorPenetration += SKILLS.ArmorBreaker.modifier;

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

// 3.12 compares fractional penetration with remaining armor in plate units.
// A hit at the threshold bypasses armor. Only plate-break effects need a whole count.
function armorBlocksHit(remainingArmor, layerValue, penetration, tolerance) {
    return layerValue > 0 && remainingArmor > Math.max(0, penetration ?? 0) * layerValue + tolerance;
}

// Inferred from pellet tests: only pellets in the same round see the
// pre-removal layer count. Cracked still compares actual remaining layers.
function createArmorPiercingTracker(layerValue, tolerance, headshots) {
    if (!headshots || !isSkillEquipped('ArmorPiercing') || layerValue <= 0) return null;
    let recordedLayers;
    return (armorAfterHit, layersBeforeHit, firstPellet) => {
        const previous = firstPellet ? layersBeforeHit : (recordedLayers ?? layersBeforeHit);
        recordedLayers = Math.max(0, Math.ceil((armorAfterHit - tolerance) / layerValue));
        // Extra removal cannot overflow into health. Natural overflow is untouched.
        return recordedLayers > 0 && recordedLayers < previous ? Math.min(layerValue, armorAfterHit) : 0;
    };
}

function weaponShotsToKillByArmorLayer(
    weaponDamage, weaponCritMultiplier, armorPenetration, enemyHealth, enemyArmor, armorlayer, enemyName = '', projectiles = 1, headshots = weaponCritMultiplier !== 1
) {
    // Use the same armor resolution for constant and variable projectile damage.
    return weaponShotsToKillPerShot(() => weaponDamage, weaponCritMultiplier, armorPenetration,
        enemyHealth, enemyArmor, armorlayer, enemyName, projectiles, headshots);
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

function getDeadlyPrecisionMultiplier(stacks) {
    const skill = SKILLS.DeadlyPrecision;
    return 1 + Math.min(skill.maxStacks, stacks) * skill.modifier;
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
    damageForProjectile, visorDamage, rangeMultiplier = 1) {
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
        ? SKILLS.HollowPointRounds.basemodifier : 0;
    const smgArmorBonus = isSkillEquipped('SMGAdept')
        ? 1 + SKILLS.SMGAdept.modifier : 1;
    const hardCastEquipped = equippedAttachments.includes('Perk_Sabot');
    const armorCrit = enemy.incomingArmorDamageCriticalMultiplier ?? ARMOR_CRIT_COEFFICIENT;
    const layers = Math.max(0, Math.floor(enemy.armorLayer || 0));
    const layerValue = layers > 0 ? enemy.armor / layers : 0;
    const armorTolerance = Math.max(1, enemy.armor) * Number.EPSILON * 16;
    const healthTolerance = Math.max(1, enemy.health) * Number.EPSILON * 16;
    const visorTolerance = Math.max(1, enemy.visorArmor ?? 0) * Number.EPSILON * 16;
    const pierce = createArmorPiercingTracker(layerValue, armorTolerance, headshots && enemy.displayName !== 'Drone');
    let remainingHealth = enemy.health, remainingArmor = enemy.armor;
    let remainingLayers = layers, remainingVisor = enemy.visorArmor ?? 0;
    let damageToArmor = 0, processedOverflow = 0, crackedBonus = 0;
    let sharpStartingStacks = fireData.sharpshooterInitialStacks;
    let sharpStackOffset = 0;
    let mixedSharpStacks = sharpStartingStacks ?? 0;
    let annihilationHits = 0;
    let hotStreakStacks = fireData.hotStreakInitial ?? 0;
    // Initial stacks and distance bonuses are already included in the displayed damage.
    const additiveBase = (fireData.initialDamageMultiplier ?? 1) * rangeMultiplier;
    let pelletPopperState = updatePelletPopperState(
        fireData.pelletPopperInitialHits ?? 0, projectiles, 0);

    while (remainingHealth > healthTolerance) {
        // Read the magazine before firing. Pellets from one round share its penetration.
        const missing = ((fireData.initialMissing ?? 0) + rounds) % magazineSize;
        const breakingBonus = fireData.initialMissing == null ? 0 : missing * SKILLS.BreakingPoint.modifier;
        if (rounds > 0 && missing === 0) {
            midasStacks = 0;
            if (fireData.hotStreakInitial != null) {
                hotStreakStacks = Math.min(SKILLS.SMGenius.maxStacks, hotStreakStacks + 1);
            }
        }
        const shotTime = timeToKill(weapon, rounds + 1);
        const pelletPopperTolerance = Math.max(1, shotTime, pelletPopperState.expiresAt) * Number.EPSILON * 16;
        const pelletPopperBonus = shotTime < pelletPopperState.expiresAt - pelletPopperTolerance
            ? getPelletPopperBonus(pelletPopperState.hits, projectiles) : 0;
        let roundHits = 0;
        const timeTolerance = Math.max(1, shotTime, expiresAt) * Number.EPSILON * 16;
        if (stacks > 0 && shotTime >= expiresAt - timeTolerance) stacks = 0;
        const targetPracticeTolerance = Math.max(1, shotTime, targetPracticeExpiresAt) * Number.EPSILON * 16;
        const targetPracticeActive = fireData.targetPracticeEnabled &&
            shotTime < targetPracticeExpiresAt - targetPracticeTolerance;
        const addedDamage = annihilationHits * SKILLS.Annihilation.modifier +
            (hotStreakStacks - (fireData.hotStreakInitial ?? 0)) * SKILLS.SMGenius.modifier;
        const shotPenetration = getDynamicArmorPenetration(fireData, stacks, midasStacks, breakingBonus);
        const hitsVisor = headshots && remainingVisor > visorTolerance &&
            (enemy.displayName === 'Bulldozer' ||
                (enemy.displayName === 'Shield' && shotPenetration < enemy.visorArmorHardness - 0.99));
        const shotBase = hitsVisor && enemy.displayName === 'Bulldozer'
            ? additiveBase - (fireData.cheapTrickBonus ?? 0) : additiveBase;
        const damageMultiplier = (fireData.hotLeadEnabled ? getHotLeadDamageMultiplier(stacks) : 1) *
            getTargetPracticeDamageMultiplier(targetPracticeActive) * (1 + addedDamage / shotBase);
        // Count fired rounds across armor, health and reloads; pellets share
        // one trigger. A forced critical hit still follows the selected aim.
        const forcedCritical = sprayAndPrayActive &&
            (rounds + 1) % SPRAY_AND_PRAY_SHOT_INTERVAL === 0;
        const isCriticalDamage = naturalCriticalDamage || forcedCritical;
        const forcedHeadshotBonus = forcedCritical && (!headshots || enemy.displayName === 'Drone')
            ? (fireData.headshotDamageMultiplier ?? 1) : 1;
        const shotCritMultiplier = isCriticalDamage ? weaponCritMultiplier : 1;
        const baseArmorMultiplier = isCriticalDamage ? 1 + shotCritMultiplier * armorCrit : 1;
        const roundCrackedBonus = crackedBonus;
        // Multiple pellets can break layers in one round, but Cracked only
        // triggers once for that fired round.
        let crackedTriggeredThisRound = false;
        let triggeredCritical = false;
        let penetratedCritical = false;

        // Every pellet from this round uses the state before this round. A
        // successful critical round grants one stack only after it is resolved.
        for (let pellet = 0; pellet < projectiles && remainingHealth > healthTolerance; pellet++) {
            const index = rounds * projectiles + pellet;
            let damage = damageForProjectile(index, sharpStartingStacks, sharpStackOffset,
                !(hitsVisor && enemy.displayName === 'Shield'),
                sprayAndPrayActive ? mixedSharpStacks : undefined, pelletPopperBonus, hitsVisor) * damageMultiplier * forcedHeadshotBonus;
            if (!(damage > 0)) return impossible();
            roundHits++;
            if (hitsVisor) {
                remainingVisor -= visorDamage(damage);
                visorShots++;
                if (enemy.displayName === 'Bulldozer') triggeredCritical = true;
                // As in the existing calculator, a visor-breaking round does
                // not also deliver its unused pellets to the enemy's health.
                if (remainingVisor <= visorTolerance) break;
                continue;
            }
            const effectivePenetration = getDynamicArmorPenetration(fireData, stacks, midasStacks, breakingBonus);
            const hitsArmor = armorBlocksHit(remainingArmor, layerValue, effectivePenetration, armorTolerance);

            if (hitsArmor) {
                if (isCriticalDamage) armoredCrits++;
                else armoredNonCrits++;
                const hardCastArmorDamage = damage * baseArmorMultiplier;
                const armorDamageBeforeCracked = hardCastArmorDamage * smgArmorBonus;
                if (hardCastEquipped) {
                    const actualArmorHit = Math.min(hardCastArmorDamage, Math.max(0, remainingArmor));
                    remainingHealth -= actualArmorHit / baseArmorMultiplier * HARD_CAST_PASSTHROUGH *
                        shotCritMultiplier * (1 + hollowPointBonus);
                }
                const previousLayers = remainingLayers;
                const armorDamage = armorDamageBeforeCracked * (1 + roundCrackedBonus);
                remainingArmor -= armorDamage;
                damageToArmor += armorDamage;
                if (pierce) {
                    const extra = pierce(remainingArmor, previousLayers, pellet === 0);
                    remainingArmor -= extra;
                    damageToArmor += extra;
                }
                const totalOverflow = Math.max(0, damageToArmor - enemy.armor);
                const armorPhaseContinues = armorBlocksHit(remainingArmor, layerValue,
                    effectivePenetration, armorTolerance);
                const deferOverflow = fireData.pelletPopperInitialHits != null && armorPhaseContinues;
                const newOverflow = deferOverflow ? 0 : Math.max(0, totalOverflow - processedOverflow);
                remainingHealth -= newOverflow * shotCritMultiplier /
                    baseArmorMultiplier / smgArmorBonus * (1 + hollowPointBonus);
                if (!deferOverflow) processedOverflow = Math.max(processedOverflow, totalOverflow);
                remainingLayers = layerValue > 0
                    ? Math.max(0, Math.ceil((remainingArmor - armorTolerance) / layerValue)) : 0;
                if (isSkillEquipped('Cracked') && previousLayers > remainingLayers && !crackedTriggeredThisRound) {
                    crackedBonus += SKILLS.Cracked.basemodifier;
                    crackedTriggeredThisRound = true;
                }
            } else {
                if (isCriticalDamage) unarmoredCrits++;
                else unarmoredNonCrits++;
                remainingHealth -= damage * shotCritMultiplier *
                    (1 + hollowPointBonus) * (1 + roundCrackedBonus);
                if (isCriticalDamage && remainingArmor > armorTolerance && remainingLayers > 0) {
                    penetratedCritical = true;
                }
            }
            if (isCriticalDamage) triggeredCritical = true;
        }
        rounds++;
        // Only resolved hits count. All pellets in this round use the previous stack count.
        if (fireData.annihilationEnabled) {
            annihilationHits = Math.min(SKILLS.Annihilation.maxHits, annihilationHits + roundHits);
        }
        if (fireData.pelletPopperInitialHits != null) {
            // A visor-breaking round still grants the full pellet bonus for the next round.
            pelletPopperState = updatePelletPopperState(
                hitsVisor ? projectiles : roundHits, projectiles, shotTime);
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
            if (isSkillEquipped('Cracked') && removedArmor > armorTolerance && !crackedTriggeredThisRound) {
                crackedBonus += SKILLS.Cracked.basemodifier;
                crackedTriggeredThisRound = true;
            }
        }
    }
    return result();
}

// Read damage for each projectile. Callers group projectiles into one fired round.
function weaponShotsToKillPerShot(
    damageForProjectile,
    weaponCritMultiplier,
    armorPenetration,
    enemyHealth,
    enemyArmor,
    armorlayer,
    enemyName = '',
    projectiles = 1,
    headshots = weaponCritMultiplier !== 1
) {
    const armorCrit = enemyName === 'Drone' ? ENEMIES.drone.incomingArmorDamageCriticalMultiplier : ARMOR_CRIT_COEFFICIENT;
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
        ? SKILLS.HollowPointRounds.basemodifier : 0;
    const baseArmorMultiplier = isCritical ? 1 + weaponCritMultiplier * armorCrit : 1;
    const smgArmorBonus = isSkillEquipped('SMGAdept')
        ? 1 + SKILLS.SMGAdept.modifier : 1;
    const hardCastEquipped = equippedAttachments.includes('Perk_Sabot');
    // Freeze vulnerability for the entire round, even when pellets cross from armor to health.
    let roundCrackedBonus = 0;
    let crackedTriggeredThisRound = false;
    const readHit = (index) => {
        if (index % projectiles === 0) {
            roundCrackedBonus = crackedBonus;
            // A new fired round gets one new Cracked trigger, regardless of
            // how many pellets from it break armor layers.
            crackedTriggeredThisRound = false;
        }
        let damage = damageForProjectile(index);
        const hardCastArmorDamage = damage * baseArmorMultiplier;
        return { damage, hardCastArmorDamage, armorDamage: hardCastArmorDamage * smgArmorBonus };
    };

    const layers = Math.max(0, Math.floor(armorlayer || 0));
    const armorTolerance = Math.max(1, enemyArmor) * Number.EPSILON * 16;
    const healthTolerance = Math.max(1, enemyHealth) * Number.EPSILON * 16;
    const layerValue = layers > 0 ? enemyArmor / layers : 0;
    const pierce = createArmorPiercingTracker(layerValue, armorTolerance, headshots && enemyName !== 'Drone');
    let remainingArmor = enemyArmor, remainingLayers = layers;
    const currentPenetration = armorPenetration ?? 0;
    let damageToArmor = 0, crackedBonus = 0, hardCastHealthDamage = 0;
    const needsArmorHit = () => armorBlocksHit(remainingArmor, layerValue, currentPenetration, armorTolerance);

    while (needsArmorHit()) {
        const hit = readHit(armorShots);
        armorShots++;
        if (hardCastEquipped) {
            const actualArmorHit = Math.min(hit.hardCastArmorDamage, Math.max(0, remainingArmor));
            hardCastHealthDamage += actualArmorHit / baseArmorMultiplier * HARD_CAST_PASSTHROUGH *
                weaponCritMultiplier * (1 + hollowPointBonus);
        }
        const previousLayers = remainingLayers;
        const armorDamage = hit.armorDamage * (1 + roundCrackedBonus);
        remainingArmor -= armorDamage;
        damageToArmor += armorDamage;
        if (pierce) {
            const extra = pierce(remainingArmor, previousLayers, (armorShots - 1) % projectiles === 0);
            remainingArmor -= extra;
            damageToArmor += extra;
        }
        if (hardCastEquipped && hardCastHealthDamage >= enemyHealth - healthTolerance) return result();
        remainingLayers = layerValue > 0
            ? Math.max(0, Math.ceil((remainingArmor - armorTolerance) / layerValue)) : 0;
        if (isSkillEquipped('Cracked') && previousLayers > remainingLayers && !crackedTriggeredThisRound) {
            crackedBonus += SKILLS.Cracked.basemodifier;
            crackedTriggeredThisRound = true;
        }
    }

    // Only damage beyond the entire armor pool overflows into health.
    let overflowDamage = Math.max(0, damageToArmor - enemyArmor);
    overflowDamage *= weaponCritMultiplier /
        baseArmorMultiplier / smgArmorBonus * (1 + hollowPointBonus);
    let remainingHealth = Math.max(0, enemyHealth - hardCastHealthDamage - overflowDamage);
    while (remainingHealth > healthTolerance) {
        const hit = readHit(armorShots + healthShots);
        remainingHealth -= hit.damage * weaponCritMultiplier *
            (1 + hollowPointBonus) * (1 + roundCrackedBonus);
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

function appendAmmoFeedCounter(attachmentButton, attachmentInput, attachment, otherWeapon = false) {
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
            const count = Math.max(0, Math.min(
                getMaxAmmoPickups(attachment), (otherWeapon ? secondaryAmmoFeedPickups : ammoFeedPickups) + change
            ));
            if (otherWeapon) secondaryAmmoFeedPickups = count;
            else ammoFeedPickups = count;
            value.textContent = count;
            if (attachmentInput.checked) updateStatsAfterChange();
        });
        if (change < 0) counter.appendChild(button);
        else counter.appendChild(value);
        if (change > 0) counter.appendChild(button);
    }
    attachmentButton.appendChild(counter);
}

function refreshAmmoFeedCounters() {
    document.querySelectorAll('.ammo-feed-counter').forEach((counter) => {
        const input = counter.parentElement.querySelector('input');
        counter.style.display = input.checked ? 'inline-flex' : 'none';
        counter.querySelector('span').textContent = input.name === 'secondaryPerk'
            ? secondaryAmmoFeedPickups : ammoFeedPickups;
    });
}

let selectedSecondaryPerk = '';
let secondaryAmmoFeedPickups = 0;

function getEligibleOtherWeaponPerks(currentWeapon) {
    const secondary = isSecondaryWeapon(currentWeapon);
    return [...new Set(Object.keys(WEAPON_DATA)
        .filter(id => isSecondaryWeapon(id) !== secondary)
        .flatMap(getAvailableWeaponPerks)
        .filter((perk) => ATTACHMENT_DATA[perk]?.perkType === 'persistent' &&
            hasPersistentDamageEffect(perk)))];
}

function getOtherWeaponDamagePerk(currentWeapon) {
    return getEligibleOtherWeaponPerks(currentWeapon).includes(selectedSecondaryPerk)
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
            --weapon-icon-size: ${WEAPON_DATA[weapon].displayIcon.source?.startsWith('T_UI_Icon_') ? 'contain' : 'auto'};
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
            // previous weapon's other perk selection into the new loadout.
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

function matchesSkillWeapon(skill, weapon) {
    return !skill.allowedClasses && !skill.allowedTraits ||
        skill.allowedClasses?.includes(weapon.class) ||
        skill.allowedTraits?.some(trait => weapon.traits?.includes(trait)) === true;
}

function populateSkills(weapon) {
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
            skillInput.dataset.state = '1';
        } else {
            skillInput.checked = false;
            skillInput.dataset.state = '0';
        }

        const definition = SKILLS[skill];
        if (!definition.visible || !matchesSkillWeapon(definition, weapon)) {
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
        const isShock = skill === 'ElecTenderizer' || skill === 'HighlyConductive';
        if ((skill === 'BreakingPoint' || skill === 'SMGenius' || skill === 'DeadlyPrecision' || isShock) && !skillInput.disabled) {
            const counter = document.createElement('div');
            const isAmmo = skill === 'BreakingPoint';
            const tooltipKey = isShock ? 'skills-shock-hits' : isAmmo ? 'skills-initial-ammo' : 'skills-initial-stacks';
            counter.className = 'skill-stepper';
            counter.id = skill === 'DeadlyPrecision' ? 'deadly-precision-counter' : isShock ? id + '-counter' : isAmmo ? 'breaking-point-counter' : 'hot-streak-counter';
            counter.hidden = true;
            addTooltipEvents(counter, () => getLocalisation(tooltipKey));
            const field = document.createElement('input');
            field.type = 'number';
            field.min = isAmmo || isShock ? '1' : '0';
            if (isShock) {
                field.max = MAX_SHOCK_GRENADE_HITS;
                field.value = SKILL_VALUES[skill];
            }
            field.setAttribute('aria-label', getLocalisation(tooltipKey));
            const setValue = value => {
                field.value = SKILL_VALUES[skill] = Math.max(Number(field.min), Math.min(Number(field.max), Math.floor(value)));
                updateStatsAfterChange();
            };
            field.addEventListener('change', () => setValue(field.value === '' ? (isAmmo ? Number(field.max) : 0) : field.valueAsNumber));
            field.addEventListener('keydown', event => {
                if (event.key === 'Enter') field.blur();
            });
            function stepButton(delta) {
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = delta < 0 ? '−' : '+';
                button.setAttribute('aria-label', button.textContent + '1 ' + getLocalisation(tooltipKey));
                button.addEventListener('click', () => setValue(field.valueAsNumber + delta));
                return button;
            }
            counter.append(stepButton(-1), field, stepButton(1));
            selectableSkill.appendChild(counter);
        }
        if (skill === 'CallingShotgun') {
            createSkillCounter(selectableSkill, 'CallingShotgun', 'CallingShotgun-counter', 'CallingShotgun-value', 'CallingShotgun-minus', 'CallingShotgun-plus');
        }
        if (skill === 'Bullseye') {
            createSkillCounter(selectableSkill, 'Bullseye', 'Bullseye-counter', 'Bullseye-value', 'Bullseye-minus', 'Bullseye-plus', 1, 12, true);
        }
         const applyVisualState = (state) => {
             // Keep data-state on both input and label in sync (some CSS targets input[data-state])
             skillInput.dataset.state = state;
             skillLabel.dataset.state = state;
             if (isShock && !skillInput.disabled) selectableSkill.querySelector('.skill-stepper').hidden = state === '0';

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

        skillInput.addEventListener('change', () => {
            updateSkills(skill);
            skillInput.dataset.state = isSkillEquipped(skill) ? '1' : '0';
            applyVisualState(skillInput.dataset.state);
            updateStatsAfterChange();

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

    SKILL_VALUES.DeadlyPrecision = 0;
    SKILL_VALUES.SMGenius = 0;
    SKILL_VALUES.breakingCapacity = null;
    populateSkills(weapon);

    document.querySelector('#loadout h2').innerHTML = weapon.displayName;

    const heading = document.querySelector('#loadout h3');
    const classKey = 'weapon-class-' + weapon.class.toLowerCase().replace(' ', '-');
    heading.replaceChildren();
    for (const key of [classKey, ...(weapon.traits ?? [])]) {
        const part = document.createElement('span');
        setLocalizationAttributes(part, key);
        part.textContent = getLocalisation(key) || (key === classKey ? weapon.class : key.split('.').pop());
        if (heading.childNodes.length) heading.append(' · ');
        heading.append(part);
    }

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
                    appendAmmoFeedCounter(attachmentButton, attachmentInput, attachment);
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
                                ? description.replaceAll('{ArmorPassthrough}', HARD_CAST_PASSTHROUGH * 100 + '%')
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

            if (slot === 'perk1') {
                const secondaryPerks = getEligibleOtherWeaponPerks(selectedWeapon);
                if (secondaryPerks.length) {
                    const secondaryFieldset = attachmentsSection.appendChild(
                        document.createElement('fieldset')
                    );
                    secondaryFieldset.className = 'loadout-category';
                    const title = secondaryFieldset.appendChild(document.createElement('legend'));
                    const showPrimary = isSecondaryWeapon(selectedWeapon);
                    title.setAttribute('data-localisation-key', showPrimary ? 'primary-perk-title' : 'secondary-perk-title');
                    title.textContent = showPrimary ? 'Primary weapon perks' : 'Secondary weapon perks';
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
                            refreshAmmoFeedCounters();
                            updateStatsAfterChange();
                        });

                        // Match the normal attachment-slot interaction: right-clicking
                        // the other weapon perk unequips it by selecting the None option.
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
                            appendAmmoFeedCounter(button, input, perk, true);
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
    refreshAmmoFeedCounters();
    document.querySelectorAll('.pellet-popper-counter').forEach((counter) => {
        counter.style.display = counter.parentElement.querySelector('input').checked
            ? 'inline-flex' : 'none';
        updatePelletPopperCounter(counter);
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
    const baseMultiplier = fireData.criticalDamageMultiplierDistanceArray[0].multiplier;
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

    const initialBonus = (fireData.initialMissing ?? 0) * SKILLS.BreakingPoint.modifier;
    const precisionCounter = document.querySelector('#deadly-precision-counter');
    if (precisionCounter) {
        precisionCounter.hidden = fireData.deadlyPrecisionInitial == null;
        const field = precisionCounter.querySelector('input');
        field.max = SKILLS.DeadlyPrecision.maxStacks;
        field.value = fireData.deadlyPrecisionInitial ?? 0;
    }
    document.querySelectorAll('.sharpshooter-counter').forEach(counter => {
        counter.style.display = fireData.sharpshooterInitialStacks != null &&
            counter.parentElement.querySelector('input').checked ? 'inline-flex' : 'none';
        counter.querySelector('span').textContent = sharpshooterCrits;
    });
    const streakCounter = document.querySelector('#hot-streak-counter');
    if (streakCounter) {
        streakCounter.hidden = fireData.hotStreakInitial == null;
        if (!streakCounter.hidden) {
            const field = streakCounter.querySelector('input');
            field.max = SKILLS.SMGenius.maxStacks;
            field.value = fireData.hotStreakInitial;
        }
    }
    const counter = document.querySelector('#breaking-point-counter');
    if (counter) {
        counter.hidden = fireData.initialMissing == null;
        if (!counter.hidden) {
            const ammo = counter.querySelector('input');
            SKILL_VALUES.breakingCapacity = fireData.ammoLoaded;
            SKILL_VALUES.BreakingPoint = fireData.ammoLoaded - fireData.initialMissing;
            ammo.max = fireData.ammoLoaded;
            ammo.value = SKILL_VALUES.BreakingPoint;
        }
    }
    const rawAp = getDynamicArmorPenetration(fireData, fireData.hotLeadBodyStacks,
        fireData.midasTouchInitialStacks, initialBonus);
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
    const pickupRange = scale => formatNumber(fireData.ammoPickup.min * scale) +
        '–' + formatNumber(fireData.ammoPickup.max * scale);
    document.querySelector('#stat-ammo-pickup').textContent = pickupRange(1);
    document.querySelector('#stat-ammo-pickup-very-hard').textContent = pickupRange(2 / 3);
    document.querySelector('#stat-ammo-pickup-overkill').textContent = pickupRange(0.5);

    const reloadStat = document.querySelector('#stat-reload');
    setLocalizationAttributes(
        reloadStat,
        'stats-time',
        {"duration": formatNumber(weapon.reloadTime, 2).toFixed(2)}
    );

    const fullReloadStat = document.querySelector('#stat-full-reload');
    setLocalizationAttributes(
        fullReloadStat,
        'stats-time',
        {"duration": formatNumber(weapon.reloadEmptyTime, 2).toFixed(2)}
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

            critStat.children[1].innerHTML = formatNumber(criticalDamageStep.multiplier, 2) + 'x';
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

// Resolve grenade effects once per target, before bullet impacts can trigger Cracked.
function grenadeEffects(enemy) {
    let armor = enemy.armor, layers = enemy.armorLayer;
    if (enemy.displayName === 'Bulldozer') return { armor, layers, multiplier: 1 };
    const hits = skill => isSkillEquipped(skill)
        ? Math.min(MAX_SHOCK_GRENADE_HITS, Math.max(1, Math.floor(SKILL_VALUES[skill]))) : 0;
    if (enemy.displayName !== 'Drone' && layers > 0) {
        const originalLayers = layers;
        if (isSkillEquipped('Sunburn')) layers = Math.floor(layers / 2);
        layers = Math.max(0, layers - hits('HighlyConductive'));
        if (layers !== originalLayers) armor *= layers / originalLayers;
    }
    const frag = isSkillEquipped('SoftenedUp') ? SKILLS.SoftenedUp.modifier : 0;
    const shock = hits('ElecTenderizer') * SKILLS.ElecTenderizer.modifier;
    return { armor, layers, multiplier: (1 + frag) * (1 + shock) };
}

function shotsToKillAtDistances(weapon, enemy, headshots) {
    const effects = grenadeEffects(enemy);
    // Aimed head and visor hits already include headshot bonuses here. Forced body crits apply them per round.
    const targetMultiplier = effects.multiplier *
        (headshots && enemy.displayName !== 'Drone' ? (weapon.fireData.headshotDamageMultiplier ?? 1) : 1);
    const bypassArmor = enemy.displayName === 'Bulldozer' && headshots;
    const enemyArmor = bypassArmor ? 0 : effects.armor;
    const enemyArmorLayer = bypassArmor ? 0 : effects.layers;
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
        const damage = selectedDamageStep.damage * targetMultiplier;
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
        const precision = fireData.deadlyPrecisionInitial;
        const damageWithoutSharpshooter = precision != null
            ? damage / getDeadlyPrecisionMultiplier(precision) : initialStacks != null
            ? damage / getSharpshooterMultiplier(initialStacks) : damage;
        const finalTapMultiplier = fireData.finalTapMultiplier ?? 1;
        const magazineSize = Math.max(1, Math.floor(fireData.ammoLoaded ?? 1));
        const finalTapForProjectile = (index) =>
            ((fireData.initialMissing ?? 0) + Math.floor(index / projectiles) + 1) % magazineSize === 0 ? finalTapMultiplier : 1;
        const criticalHits = headshots && enemy.displayName !== 'Drone' && multiplier !== 1;
        // Exclude only Cheap Trick from the Bulldozer visor, preserving other additive bonuses.
        const visorPenalty = enemy.displayName === 'Bulldozer' && fireData.cheapTrickBonus
            ? fireData.cheapTrickBonus / (fireData.initialDamageMultiplier * (selectedDamageStep.rangeMultiplier ?? 1)) : 0;
        const damageForProjectile = visorPenalty > 0 || precision != null || initialStacks != null || fireData.triggerHappyEnabled || finalTapMultiplier > 1 ||
            fireData.pelletPopperInitialHits != null
            ? (index, startingStacks = initialStacks, stackOffset = 0, applySharpshooter = true,
                mixedStacks, pelletPopperBonus = getPelletPopperBonus(fireData.pelletPopperInitialHits ?? 0, projectiles),
                hitsVisor = false) => {
                let shotDamage = damageWithoutSharpshooter * (hitsVisor ? 1 - visorPenalty : 1) +
                    (selectedDamageStep.pelletPopperDamagePerBonus ?? 0) * pelletPopperBonus * targetMultiplier;
                if (fireData.triggerHappyEnabled) {
                    const roundIndex = Math.floor(index / projectiles);
                    // One stack per fired round; reload starts a new firing streak.
                    shotDamage *= getTriggerHappyMultiplier(roundIndex % magazineSize);
                }
                if (precision != null && applySharpshooter) {
                    // Only prior aimed headshots build stacks. Body hits keep the initial bonus.
                    const hits = headshots && enemy.displayName !== 'Drone'
                        ? Math.floor((index - stackOffset) / projectiles) : 0;
                    shotDamage *= getDeadlyPrecisionMultiplier(precision + hits);
                } else if (initialStacks != null && applySharpshooter) {
                    const roundIndex = Math.floor((index - stackOffset) / projectiles);
                    const stacks = mixedStacks ?? (criticalHits ? startingStacks + roundIndex
                        : roundIndex === 0 ? startingStacks : 0);
                    shotDamage *= getSharpshooterMultiplier(stacks);
                }
                return shotDamage * finalTapForProjectile(index);
            } : null;
        const visorDamage = (shotDamage) => enemy.displayName === 'Bulldozer'
            ? (shotDamage + shotDamage * multiplier * 0.2) *
                (isSkillEquipped('SMGAdept') ? 1 + SKILLS.SMGAdept.modifier : 1)
            : shotDamage;
        if (fireData.hotStreakInitial != null || fireData.initialMissing != null || fireData.annihilationEnabled || fireData.pelletPopperInitialHits != null || (fireData.targetPracticeEnabled && (criticalHits ||
            (headshots && enemy.displayName === 'Bulldozer') || fireData.targetPracticeInitiallyActive)) ||
            (sprayAndPrayActive && !criticalHits) || (fireData.hotLeadEnabled && (criticalHits ||
            (headshots && enemy.displayName === 'Bulldozer') || fireData.hotLeadBodyStacks > 0)) ||
            (fireData.midasTouchEnabled && (criticalHits ||
                (headshots && enemy.displayName === 'Bulldozer') || fireData.midasTouchInitialStacks > 0))) {
            const shotsToKill = weaponShotsToKillWithDynamicPenetration(weapon,
                { ...enemy, armor: enemyArmor, armorLayer: enemyArmorLayer }, headshots, multiplier,
                damageForProjectile ?? (() => damage), visorDamage, selectedDamageStep.rangeMultiplier);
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
                    visorProjectiles, initialStacks, 0, enemy.displayName !== 'Shield', undefined, undefined, true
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
            enemy.displayName, projectiles, headshots
        ) : weaponShotsToKillByArmorLayer(
            damage, multiplier, fireData.armorPenetration,
            enemy.health, enemyArmor, enemyArmorLayer, enemy.displayName, projectiles, headshots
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

function getReloadCount(shotsToKill, magazineSize, initialMissing = 0) {
    return Math.max(0, Math.floor((initialMissing + shotsToKill - 1) / magazineSize));
}

function timeToKill(weapon, shotsToKill) {
    let TTK = (shotsToKill - 1) / (weapon.fireData.roundsPerMinute / 60);

    if (weapon.fireData.fireType == 'Burst') {
        TTK +=
            weapon.fireData.timeBetweenBursts *
            Math.floor((shotsToKill - 1) / 3);
    }

    if (shotsToKill > weapon.fireData.ammoLoaded - (weapon.fireData.initialMissing ?? 0))
        TTK +=
            weapon.reloadEmptyTime *
            getReloadCount(shotsToKill, weapon.fireData.ammoLoaded, weapon.fireData.initialMissing);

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
        health: scaleEnemyStat(base.health, multipliers?.health?.[index] ?? 1),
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
        let weapon = applyLoadout(
            selectedWeapon,
            equippedSkills,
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

            const reloads = getReloadCount(totalShots, weapon.fireData.ammoLoaded, weapon.fireData.initialMissing);
            if (reloads > 0) {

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

        const headshotSkills = equippedSkills.filter((skill) => {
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

            const reloads = getReloadCount(totalShots, weapon.fireData.ammoLoaded, weapon.fireData.initialMissing);
            if (reloads > 0) {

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
