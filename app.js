/* ==========================================================================
   WARHAMMER 40K TACTICAL COMBAT SIMULATOR ENGINE (SIMPLIFICADO)
   Factions: Adeptus Custodes vs Ultramarines (10th Edition Rules)
   ========================================================================== */

// --- BASE DE DATOS DE UNIDADES Y ARMAS (SIMPLIFICADA Y PRE-EQUIPADA) ---
const UNIT_TEMPLATES = {
    custodes: {
        custodian_guard: {
            name: "Custodian Guard",
            t: 6,
            sv: 2,
            w: 3,
            ld: 6,
            invul: 4,
            fnp: null,
            weapon: {
                name: "Lanza Guardián",
                shooting: { name: "Lanza Guardián (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                melee: { name: "Lanza Guardián (Combate)", a: 5, ws: 2, s: 7, ap: -2, d: 2 }
            }
        },
        allarus_custodians: {
            name: "Allarus Custodians",
            t: 7,
            sv: 2,
            w: 4,
            ld: 6,
            invul: 4,
            fnp: null,
            weapon: {
                name: "Lanza Guardián y Balistus",
                shooting: { name: "Lanza & Balistus (Disparo)", a: 4, bs: 2, s: 4, ap: -1, d: 1 },
                melee: { name: "Lanza Guardián (Combate)", a: 5, ws: 2, s: 7, ap: -2, d: 2 }
            }
        },
        custodian_wardens: {
            name: "Custodian Wardens",
            t: 6,
            sv: 2,
            w: 3,
            ld: 6,
            invul: 4,
            fnp: 4, // Wardens tienen 4+ FNP pasivo por defecto para mayor durabilidad
            weapon: {
                name: "Lanza Guardián",
                shooting: { name: "Lanza Guardián (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                melee: { name: "Lanza Guardián (Combate)", a: 5, ws: 2, s: 7, ap: -2, d: 2 }
            }
        },
        shield_captain: {
            name: "Shield-Captain",
            t: 6,
            sv: 2,
            w: 6,
            ld: 6,
            invul: 4,
            fnp: null,
            weapon: {
                name: "Lanza Guardián de Mando",
                shooting: { name: "Lanza Guardián (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                melee: { name: "Lanza Guardián (Combate)", a: 6, ws: 2, s: 7, ap: -2, d: 2 }
            }
        }
    },
    ultramarines: {
        intercessors: {
            name: "Intercessor Squad",
            t: 4,
            sv: 3,
            w: 2,
            ld: 6,
            invul: null,
            fnp: null,
            weapon: {
                name: "Rifle de Bólter",
                shooting: { name: "Rifle de Bólter (Disparo)", a: 2, bs: 3, s: 4, ap: 0, d: 1 },
                melee: { name: "Arma de Combate", a: 3, ws: 3, s: 4, ap: 0, d: 1 }
            }
        },
        assault_intercessors: {
            name: "Assault Intercessors",
            t: 4,
            sv: 3,
            w: 2,
            ld: 6,
            invul: null,
            fnp: null,
            weapon: {
                name: "Pistola Bólter y Espada Sierra",
                shooting: { name: "Pistola Bólter (Disparo)", a: 1, bs: 3, s: 4, ap: 0, d: 1 },
                melee: { name: "Espada Sierra Astartes (Combate)", a: 4, ws: 3, s: 4, ap: -1, d: 1 }
            }
        },
        terminators: {
            name: "Terminator Squad",
            t: 5,
            sv: 2,
            w: 3,
            ld: 6,
            invul: 4,
            fnp: null,
            weapon: {
                name: "Bólter de Asalto y Puño de Combate",
                shooting: { name: "Bólter de Asalto (Disparo)", a: 2, bs: 3, s: 4, ap: 0, d: 1 },
                melee: { name: "Puño de Combate (Combate)", a: 3, ws: 3, s: 8, ap: -2, d: 2 }
            }
        },
        hellblasters: {
            name: "Hellblaster Squad",
            t: 4,
            sv: 3,
            w: 2,
            ld: 6,
            invul: null,
            fnp: null,
            weapon: {
                name: "Incinerador de Plasma",
                shooting: { name: "Incinerador Plasma (Disparo)", a: 2, bs: 3, s: 7, ap: -2, d: 1 },
                melee: { name: "Arma de Combate", a: 3, ws: 3, s: 4, ap: 0, d: 1 }
            }
        },
        primaris_captain: {
            name: "Primaris Captain",
            t: 4,
            sv: 3,
            w: 5,
            ld: 6,
            invul: 4,
            fnp: null,
            weapon: {
                name: "Espada de Energía de Maestro",
                shooting: { name: "Pistola Bólter (Disparo)", a: 1, bs: 2, s: 4, ap: 0, d: 1 },
                melee: { name: "Espada de Energía (Combate)", a: 6, ws: 2, s: 5, ap: -2, d: 2 }
            }
        },
        marneus_calgar: {
            name: "Marneus Calgar (Héroe)",
            t: 6,
            sv: 2,
            w: 6,
            ld: 6,
            invul: 4,
            fnp: null,
            isCalgar: true, // Habilidad innata de dividir daño a la mitad
            weapon: {
                name: "Guanteletes de Heraclus",
                shooting: { name: "Guanteletes Heraclus (Disparo)", a: 4, bs: 2, s: 4, ap: -1, d: 2 },
                melee: { name: "Guanteletes Heraclus (Combate)", a: 6, ws: 2, s: 8, ap: -3, d: 3 }
            }
        }
    }
};

// --- ESTADO GLOBAL DE COMBATE ---
let combatState = {
    isRunning: false,
    speed: 3,
    phase: "PREPARATION",
    custodesUnit: null,
    ultramarinesUnit: null,
    timeoutId: null,
    battleLogs: [],
    currentStepIndex: 0,
    visualSteps: []
};

// --- DADOS Y PROBABILIDADES ---
function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
}

function getWoundTarget(strength, toughness) {
    if (strength >= toughness * 2) return 2;
    if (strength > toughness) return 3;
    if (strength === toughness) return 4;
    if (strength <= toughness / 2) return 6;
    return 5;
}

// --- CLASES ---
class Model {
    constructor(id, name, template, wargear, index) {
        this.id = id;
        this.name = `${name} #${index + 1}`;
        this.t = template.t;
        this.sv = template.sv;
        this.maxWounds = template.w;
        this.invul = template.invul;
        this.fnp = template.fnp;
        this.isCalgar = template.isCalgar || false;
        this.wargear = wargear;
        this.currentWounds = this.maxWounds;
    }

    get isDead() {
        return this.currentWounds <= 0;
    }
}

class Squad {
    constructor(faction, templateKey, size) {
        this.faction = faction;
        const template = UNIT_TEMPLATES[faction][templateKey];
        this.name = template.name;
        
        this.models = [];
        for (let i = 0; i < size; i++) {
            this.models.push(new Model(`${faction}-${i}`, template.name, template, template.weapon, i));
        }
    }

    get livingModels() {
        return this.models.filter(m => !m.isDead);
    }

    get isWipedOut() {
        return this.livingModels.length === 0;
    }

    getTargetModel() {
        const wounded = this.livingModels.find(m => m.currentWounds < m.maxWounds);
        if (wounded) return wounded;
        return this.livingModels[0] || null;
    }
}

// --- MOTOR DE SIMULACIÓN ---
function resolveAttacks(attackerSquad, defenderSquad, type, logFn, diceVisualsFn) {
    const isShooting = type === "shooting";
    const livingAttackers = attackerSquad.livingModels;
    
    if (livingAttackers.length === 0 || defenderSquad.isWipedOut) return;

    let totalAttacks = 0;
    let weapon = null;

    livingAttackers.forEach(model => {
        const w = isShooting ? model.wargear.shooting : model.wargear.melee;
        if (w) {
            totalAttacks += w.a;
            weapon = w;
        }
    });

    if (totalAttacks === 0 || !weapon) return;

    logFn(`⚔️ <strong>${attackerSquad.name}</strong> ataca con <strong>${weapon.name}</strong> (${totalAttacks} ataques)`);

    // 1. TIRADAS PARA IMPACTAR (Juramento del Momento automático para Ultramarines, Golpes Letales para Custodes)
    const hitTarget = isShooting ? weapon.bs : weapon.ws;
    let hits = 0;
    let lethalHitsCount = 0;
    let sustainedHitsCount = 0;
    const hitRolls = [];

    const isUltramarines = attackerSquad.faction === "ultramarines";
    const isCustodes = attackerSquad.faction === "custodes";

    for (let i = 0; i < totalAttacks; i++) {
        let roll = rollD6();
        let wasRerolled = false;

        // Repetir impactos fallidos (Juramento del Momento automático de Ultramarines)
        if (isUltramarines && roll < hitTarget) {
            roll = rollD6();
            wasRerolled = true;
        }

        const isCrit = roll === 6;
        const isHit = roll >= hitTarget || (roll !== 1 && isCrit);

        hitRolls.push({ roll, success: isHit, isCrit, wasRerolled });

        if (isHit && roll !== 1) {
            if (isCrit && isCustodes) {
                // Custodes tienen Golpes Letales (Lethal Hits) por Ka'tah por defecto en este simulador simplificado
                lethalHitsCount++;
            } else {
                hits++;
            }
        }
    }

    if (diceVisualsFn) {
        diceVisualsFn("Impactar (Hit Rolls)", hitRolls, hitTarget);
    }

    let hitDetailText = `${hits + lethalHitsCount} Impactos obtenidos`;
    if (lethalHitsCount > 0) hitDetailText += ` (${lethalHitsCount} Letales automáticos)`;
    logFn(`🎯 Impactar (${hitTarget}+): ${hitDetailText}.`);

    const woundsToRoll = hits;
    const autoWounds = lethalHitsCount;

    if (woundsToRoll + autoWounds === 0) {
        logFn(`💨 No se consiguieron impactos. Fin del ataque.`);
        return;
    }

    // 2. TIRADAS PARA HERIR (Lance automático de Custodes al cargar en melé)
    let strength = weapon.s;
    const defenderToughness = defenderSquad.livingModels[0].t; 
    let woundTarget = getWoundTarget(strength, defenderToughness);
    
    // Regla de carga (+1 a herir en Melee con Lanza de Custodes)
    if (isCustodes && !isShooting && weapon.name.includes("Lanza")) {
        woundTarget = Math.max(2, woundTarget - 1);
    }

    let woundsSuccessful = 0;
    const woundRolls = [];

    for (let i = 0; i < woundsToRoll; i++) {
        const roll = rollD6();
        const isCrit = roll === 6;
        const isWound = roll >= woundTarget || (roll !== 1 && isCrit);

        woundRolls.push({ roll, success: isWound, isCrit });

        if (isWound && roll !== 1) {
            woundsSuccessful++;
        }
    }

    if (diceVisualsFn) {
        diceVisualsFn("Herir (Wound Rolls)", woundRolls, woundTarget);
    }

    const totalWounds = woundsSuccessful + autoWounds;
    logFn(`🩸 Herir (${woundTarget}+): ${totalWounds} heridas infligidas al defensor.`);

    if (totalWounds === 0) {
        logFn(`🛡️ El defensor resistió todas las heridas.`);
        return;
    }

    // 3. SALVACIONES Y ASIGNACIÓN DE DAÑO (Saves y Feel No Pain automáticos)
    let ap = weapon.ap;
    let damage = weapon.d;

    const saveRolls = [];
    let deadModelsThisPhase = 0;

    logFn(`🛡️ El defensor procede a realizar tiradas de salvación (AP ${ap})...`);

    for (let w = 0; w < totalWounds; w++) {
        const targetModel = defenderSquad.getTargetModel();
        if (!targetModel) break;

        let chosenSave = targetModel.sv;
        const armorSaveTarget = chosenSave - ap;
        let saveTarget = armorSaveTarget;
        let isUsingInvul = false;

        // Auto invul si la armadura modificada es peor
        if (targetModel.invul !== null && targetModel.invul < armorSaveTarget) {
            saveTarget = targetModel.invul;
            isUsingInvul = true;
        }

        const roll = rollD6();
        const saveSucceeded = roll >= saveTarget && roll !== 1;

        saveRolls.push({ roll, success: saveSucceeded, target: saveTarget, invul: isUsingInvul });

        if (!saveSucceeded) {
            let finalDamage = damage;

            // Habilidad de Marneus Calgar
            if (targetModel.isCalgar) {
                finalDamage = Math.ceil(damage / 2);
            }

            // Feel No Pain (FNP)
            let damageSuffered = 0;
            for (let d = 0; d < finalDamage; d++) {
                if (targetModel.fnp !== null) {
                    if (rollD6() < targetModel.fnp) {
                        damageSuffered++;
                    }
                } else {
                    damageSuffered++;
                }
            }

            targetModel.currentWounds -= damageSuffered;

            if (targetModel.isDead) {
                targetModel.currentWounds = 0;
                deadModelsThisPhase++;
                logFn(`💀 ¡<strong>${targetModel.name}</strong> ha caído tras recibir ${damageSuffered} de daño!`);
            } else {
                logFn(`💥 <strong>${targetModel.name}</strong> recibe ${damageSuffered} de daño. Vida restante: ${targetModel.currentWounds}/${targetModel.maxWounds}`);
            }
        }
    }

    if (diceVisualsFn) {
        diceVisualsFn("Salvar (Save Rolls)", saveRolls, "Varios");
    }

    logFn(`📊 Resumen de salvaciones: ${saveRolls.filter(r => r.success).length} salvados, ${saveRolls.filter(r => !r.success).length} fallados. Miniaturas perdidas: ${deadModelsThisPhase}`);
}

// --- MONTE CARLO SIMULATOR (10K SIMULACIONES) ---
function runMonteCarlo(custodesKey, custodesSize, ultraKey, ultraSize) {
    const ITERATIONS = 10000;
    let custodesWins = 0;
    let ultraWins = 0;
    let draws = 0;

    let custodesSurvivorsSum = 0;
    let ultraSurvivorsSum = 0;
    let custodesWipes = 0;
    let ultraWipes = 0;

    const custodesDist = Array(custodesSize + 1).fill(0);
    const ultraDist = Array(ultraSize + 1).fill(0);

    const dummyLog = () => {};

    for (let sim = 0; sim < ITERATIONS; sim++) {
        const cSquad = new Squad("custodes", custodesKey, custodesSize);
        const uSquad = new Squad("ultramarines", ultraKey, ultraSize);

        let round = 1;
        while (!cSquad.isWipedOut && !uSquad.isWipedOut && round <= 15) {
            // Disparo
            resolveAttacks(cSquad, uSquad, "shooting", dummyLog, null);
            resolveAttacks(uSquad, cSquad, "shooting", dummyLog, null);

            if (cSquad.isWipedOut || uSquad.isWipedOut) break;

            // Combate Melee (Custodes cargan y pegan primero)
            resolveAttacks(cSquad, uSquad, "melee", dummyLog, null);
            resolveAttacks(uSquad, cSquad, "melee", dummyLog, null);

            round++;
        }

        if (cSquad.isWipedOut && uSquad.isWipedOut) {
            draws++;
            custodesWipes++;
            ultraWipes++;
            custodesDist[0]++;
            ultraDist[0]++;
        } else if (cSquad.isWipedOut) {
            ultraWins++;
            custodesWipes++;
            ultraSurvivorsSum += uSquad.livingModels.length;
            ultraDist[uSquad.livingModels.length]++;
            custodesDist[0]++;
        } else if (uSquad.isWipedOut) {
            custodesWins++;
            ultraWipes++;
            custodesSurvivorsSum += cSquad.livingModels.length;
            custodesDist[cSquad.livingModels.length]++;
            ultraDist[0]++;
        } else {
            const cLiving = cSquad.livingModels.length;
            const uLiving = uSquad.livingModels.length;
            custodesSurvivorsSum += cLiving;
            ultraSurvivorsSum += uLiving;
            custodesDist[cLiving]++;
            ultraDist[uLiving]++;
            if (cLiving > uLiving) custodesWins++;
            else if (uLiving > cLiving) ultraWins++;
            else draws++;
        }
    }

    return {
        iterations: ITERATIONS,
        custodesWinRate: (custodesWins / ITERATIONS) * 100,
        ultraWinRate: (ultraWins / ITERATIONS) * 100,
        drawRate: (draws / ITERATIONS) * 100,
        custodesAvgSurvivors: custodesSurvivorsSum / ITERATIONS,
        ultraAvgSurvivors: ultraSurvivorsSum / ITERATIONS,
        custodesWipeRate: (custodesWipes / ITERATIONS) * 100,
        ultraWipeRate: (ultraWipes / ITERATIONS) * 100,
        custodesDist: custodesDist.map(v => (v / ITERATIONS) * 100),
        ultraDist: ultraDist.map(v => (v / ITERATIONS) * 100)
    };
}

// --- INTERFAZ DE USUARIO ---
document.addEventListener("DOMContentLoaded", () => {
    const custodesSelect = document.getElementById("custodes-unit-select");
    const custodesSizeInput = document.getElementById("custodes-unit-size");
    const ultraSelect = document.getElementById("ultramarines-unit-select");
    const ultraSizeInput = document.getElementById("ultramarines-unit-size");

    const btnVisual = document.getElementById("btn-visual-sim");
    const btnMonteCarlo = document.getElementById("btn-montecarlo-sim");
    const btnReset = document.getElementById("btn-reset");
    const speedSlider = document.getElementById("simulation-speed");
    
    const phaseBadge = document.getElementById("current-phase-badge");
    const statusBadge = document.getElementById("combat-status-badge");

    const custodesSquadDisplay = document.getElementById("custodes-squad-display");
    const ultraSquadDisplay = document.getElementById("ultramarines-squad-display");
    const diceContainer = document.getElementById("dice-container");
    const diceActionTitle = document.getElementById("dice-action-title");
    const diceRollsDesc = document.getElementById("dice-rolls-desc");
    const logConsole = document.getElementById("log-console-box");

    // Elementos de Estadísticas
    const statsPanel = document.getElementById("montecarlo-results-panel");
    const btnCloseStats = document.getElementById("btn-close-stats");
    const statsCustodesWinrate = document.getElementById("stats-custodes-winrate");
    const statsUltraWinrate = document.getElementById("stats-ultramarines-winrate");
    const statsDrawWinrate = document.getElementById("stats-draw-winrate");
    const statsCustodesAvg = document.getElementById("stats-custodes-avg-survivors");
    const statsUltraAvg = document.getElementById("stats-ultramarines-avg-survivors");
    const statsCustodesWipe = document.getElementById("stats-custodes-wipeout");
    const statsUltraWipe = document.getElementById("stats-ultramarines-wipeout");
    const custodesDistBars = document.getElementById("custodes-dist-bars");
    const ultraDistBars = document.getElementById("ultramarines-dist-bars");

    // Poblar selectores de unidades
    function populateUnitSelects() {
        custodesSelect.innerHTML = "";
        Object.keys(UNIT_TEMPLATES.custodes).forEach(key => {
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = UNIT_TEMPLATES.custodes[key].name;
            custodesSelect.appendChild(opt);
        });

        ultraSelect.innerHTML = "";
        Object.keys(UNIT_TEMPLATES.ultramarines).forEach(key => {
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = UNIT_TEMPLATES.ultramarines[key].name;
            ultraSelect.appendChild(opt);
        });
    }

    custodesSelect.addEventListener("change", resetArenaUI);
    ultraSelect.addEventListener("change", resetArenaUI);
    custodesSizeInput.addEventListener("change", resetArenaUI);
    ultraSizeInput.addEventListener("change", resetArenaUI);

    // LOGGING
    function writeLog(message, type = "system") {
        const line = document.createElement("div");
        line.className = `log-line ${type}-line`;
        line.innerHTML = `[${getTimestamp()}] ${message}`;
        logConsole.appendChild(line);
        logConsole.scrollTop = logConsole.scrollHeight;
    }

    function getTimestamp() {
        const now = new Date();
        return now.toTimeString().split(' ')[0];
    }

    function clearLogs() {
        logConsole.innerHTML = "";
        writeLog("Registro táctico de combate reiniciado.", "system");
    }

    document.getElementById("btn-clear-logs").addEventListener("click", clearLogs);

    // RENDERING DE SQUAD
    function drawSquad(squad, container) {
        container.innerHTML = "";
        squad.models.forEach(model => {
            const card = document.createElement("div");
            card.className = `miniature-card ${model.isDead ? 'dead' : ''}`;
            card.id = `card-${model.id}`;

            const icon = document.createElement("div");
            icon.className = "mini-icon";
            icon.textContent = squad.faction === "custodes" ? "⚜️" : "Ω";

            const info = document.createElement("div");
            info.className = "mini-info";
            
            const name = document.createElement("div");
            name.className = "mini-name";
            name.textContent = model.name;

            const weapon = document.createElement("div");
            weapon.className = "mini-weapon";
            weapon.textContent = model.wargear.name;

            info.appendChild(name);
            info.appendChild(weapon);

            // Health Bar
            const healthBar = document.createElement("div");
            healthBar.className = "health-bar-container";
            for (let i = 0; i < model.maxWounds; i++) {
                const segment = document.createElement("div");
                segment.className = `health-segment ${i >= model.currentWounds ? 'lost' : ''}`;
                healthBar.appendChild(segment);
            }

            card.appendChild(icon);
            card.appendChild(info);
            card.appendChild(healthBar);

            if (model.isDead) {
                const skull = document.createElement("div");
                skull.className = "death-badge";
                skull.innerHTML = "💀";
                card.appendChild(skull);
            }

            container.appendChild(card);
        });
    }

    function highlightActiveModel(modelId, actionType) {
        document.querySelectorAll(".miniature-card").forEach(c => {
            c.classList.remove("active-target", "shooting-attacker", "melee-attacker");
        });
        if (!modelId) return;
        const card = document.getElementById(`card-${modelId}`);
        if (card) {
            if (actionType === "shoot") card.classList.add("shooting-attacker");
            else if (actionType === "melee") card.classList.add("melee-attacker");
            else if (actionType === "target") card.classList.add("active-target");
        }
    }

    // RENDERING DE DADOS
    function drawDice(title, rolls, targetValue) {
        diceActionTitle.textContent = title;
        diceContainer.innerHTML = "";

        if (rolls.length === 0) {
            diceContainer.innerHTML = `<div class="dice-placeholder">No se realizaron tiradas.</div>`;
            return;
        }

        rolls.forEach(rollObj => {
            const die = document.createElement("div");
            let diceClass = "dice";
            if (rollObj.success) {
                diceClass += rollObj.isCrit ? " dice-crit" : " dice-success";
            } else {
                diceClass += " dice-fail";
            }
            die.className = diceClass;
            die.textContent = rollObj.roll;
            die.title = `Resultado: ${rollObj.roll}` + (rollObj.wasRerolled ? " (Repetido)" : "");
            diceContainer.appendChild(die);
        });

        const total = rolls.length;
        const successes = rolls.filter(r => r.success).length;
        const fails = total - successes;
        const crits = rolls.filter(r => r.isCrit).length;

        let desc = `Tirados: <strong>${total}</strong>. Éxitos (objetivo ${targetValue}+): <strong>${successes}</strong>. Fallos: <strong>${fails}</strong>.`;
        if (crits > 0) desc += ` Críticos: <strong>${crits}</strong>!`;
        diceRollsDesc.innerHTML = desc;
    }

    function resetArenaUI() {
        const cKey = custodesSelect.value;
        const cSize = parseInt(custodesSizeInput.value) || 3;
        const uKey = ultraSelect.value;
        const uSize = parseInt(ultraSizeInput.value) || 5;

        combatState.custodesUnit = new Squad("custodes", cKey, cSize);
        combatState.ultramarinesUnit = new Squad("ultramarines", uKey, uSize);

        drawSquad(combatState.custodesUnit, custodesSquadDisplay);
        drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);

        document.getElementById("custodes-squad-status").textContent = `Modelos: ${cSize}/${cSize}`;
        document.getElementById("ultramarines-squad-status").textContent = `Modelos: ${uSize}/${uSize}`;

        diceContainer.innerHTML = `<div class="dice-placeholder">Listo para comenzar el combate</div>`;
        diceActionTitle.textContent = "Arena de Dados";
        diceRollsDesc.textContent = "Selecciona un modo de simulación arriba.";
        phaseBadge.textContent = "PREPARACIÓN";
        phaseBadge.className = "badge badge-phase";
        statusBadge.textContent = "LISTO PARA COMBATE";
        statusBadge.className = "quick-status";
        
        custodesSelect.disabled = false;
        custodesSizeInput.disabled = false;
        ultraSelect.disabled = false;
        ultraSizeInput.disabled = false;

        btnVisual.disabled = false;
        btnMonteCarlo.disabled = false;
        btnReset.disabled = true;

        combatState.isRunning = false;
        if (combatState.timeoutId) {
            clearTimeout(combatState.timeoutId);
            combatState.timeoutId = null;
        }
    }

    btnReset.addEventListener("click", resetArenaUI);

    // --- SIMULACIÓN PASO A PASO ---
    function startVisualCombat() {
        combatState.isRunning = true;
        
        custodesSelect.disabled = true;
        custodesSizeInput.disabled = true;
        ultraSelect.disabled = true;
        ultraSizeInput.disabled = true;

        btnVisual.disabled = true;
        btnMonteCarlo.disabled = true;
        btnReset.disabled = false;

        clearLogs();
        writeLog("💥 INICIANDO COMBATE EN DETALLE PASO A PASO 💥", "combat");

        combatState.visualSteps = [];
        
        // Disparos Custodes
        combatState.visualSteps.push(() => {
            phaseBadge.textContent = "FASE DE DISPARO";
            phaseBadge.className = "badge badge-phase shooting";
            statusBadge.textContent = "DISPARO: CUSTODES";
            writeLog("🔹 Fase de Disparo: Custodes abren fuego.", "system");
            combatState.custodesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "shoot"));
            nextVisualStep(1200);
        });

        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.custodesUnit, combatState.ultramarinesUnit, "shooting", 
                (msg) => writeLog(msg, "custodes"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            nextVisualStep(2000);
        });

        // Disparos Ultramarines
        combatState.visualSteps.push(() => {
            if (combatState.ultramarinesUnit.isWipedOut) {
                writeLog("💀 ¡Los Ultramarines han sido eliminados en la fase de disparo!", "danger");
                endVisualCombat();
                return;
            }
            statusBadge.textContent = "DISPARO: ULTRAMARINES";
            writeLog("🔹 Fase de Disparo: Los Ultramarines abren fuego (Juramento del Momento activo).", "system");
            combatState.ultramarinesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "shoot"));
            nextVisualStep(1200);
        });

        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.ultramarinesUnit, combatState.custodesUnit, "shooting", 
                (msg) => writeLog(msg, "ultramarines"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            nextVisualStep(2000);
        });

        // Combate Melee Custodes
        combatState.visualSteps.push(() => {
            if (combatState.custodesUnit.isWipedOut) {
                writeLog("💀 ¡Los Adeptus Custodes han sido eliminados en la fase de disparo!", "danger");
                endVisualCombat();
                return;
            }
            phaseBadge.textContent = "FASE DE COMBATE";
            phaseBadge.className = "badge badge-phase melee";
            statusBadge.textContent = "MELÉ: CUSTODES CARGAN";
            writeLog("⚔️ Fase de Asalto: Los Custodes cargan (obtienen Lance +1 herir).", "system");
            combatState.custodesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "melee"));
            nextVisualStep(1200);
        });

        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.custodesUnit, combatState.ultramarinesUnit, "melee",
                (msg) => writeLog(msg, "custodes"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            nextVisualStep(2000);
        });

        // Combate Melee Ultramarines pega de vuelta
        combatState.visualSteps.push(() => {
            if (combatState.ultramarinesUnit.isWipedOut) {
                writeLog("💀 ¡Los Ultramarines han sido exterminados en combate cuerpo a cuerpo!", "danger");
                endVisualCombat();
                return;
            }
            statusBadge.textContent = "MELÉ: ULTRAMARINES PEGAN";
            writeLog("⚔️ Defensa de Asalto: Los Ultramarines sobrevivientes contraatacan en melé.", "system");
            combatState.ultramarinesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "melee"));
            nextVisualStep(1200);
        });

        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.ultramarinesUnit, combatState.custodesUnit, "melee",
                (msg) => writeLog(msg, "ultramarines"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            nextVisualStep(2000);
        });

        // Conclusión
        combatState.visualSteps.push(() => {
            endVisualCombat();
        });

        combatState.currentStepIndex = 0;
        executeNextStep();
    }

    function executeNextStep() {
        if (!combatState.isRunning) return;
        if (combatState.currentStepIndex >= combatState.visualSteps.length) {
            endVisualCombat();
            return;
        }
        const stepFn = combatState.visualSteps[combatState.currentStepIndex];
        combatState.currentStepIndex++;
        stepFn();
    }

    function nextVisualStep(defaultDelay) {
        if (!combatState.isRunning) return;
        const speedMultiplier = [2.5, 1.5, 1.0, 0.5, 0.15][speedSlider.value - 1];
        const delay = defaultDelay * speedMultiplier;
        combatState.timeoutId = setTimeout(executeNextStep, delay);
    }

    function updateModelCountStatus() {
        const cLiving = combatState.custodesUnit.livingModels.length;
        const cTotal = combatState.custodesUnit.models.length;
        const uLiving = combatState.ultramarinesUnit.livingModels.length;
        const uTotal = combatState.ultramarinesUnit.models.length;
        document.getElementById("custodes-squad-status").textContent = `Modelos: ${cLiving}/${cTotal}`;
        document.getElementById("ultramarines-squad-status").textContent = `Modelos: ${uLiving}/${uTotal}`;
    }

    function endVisualCombat() {
        combatState.isRunning = false;
        highlightActiveModel(null, null);
        phaseBadge.textContent = "COMBATE FINALIZADO";
        phaseBadge.className = "badge badge-phase";
        
        const cLiving = combatState.custodesUnit.livingModels.length;
        const uLiving = combatState.ultramarinesUnit.livingModels.length;

        writeLog("---------------------------------------------", "system");
        writeLog("🏆 **RESULTADOS DEL COMBATE:**", "combat");

        if (cLiving === 0 && uLiving === 0) {
            writeLog("💀 ¡Ambas escuadras han sido eliminadas por completo!", "death");
            statusBadge.textContent = "MUTUAMENTE ELIMINADOS";
        } else if (cLiving === 0) {
            writeLog("🔵 **¡VICTORIA PARA LOS ULTRAMARINES!**", "ultramarines");
            statusBadge.textContent = "VICTORIA ULTRAMARINES";
            statusBadge.className = "quick-status ultramarines-color";
        } else if (uLiving === 0) {
            writeLog("🟡 **¡VICTORIA PARA EL ADEPTUS CUSTODES!**", "custodes");
            statusBadge.textContent = "VICTORIA CUSTODES";
            statusBadge.className = "quick-status custodes-color";
        } else {
            writeLog(`🤝 El combate ha terminado en un impasse.`, "system");
            statusBadge.textContent = "EMPATE";
        }
        btnReset.disabled = false;
    }

    btnVisual.addEventListener("click", startVisualCombat);

    // --- MONTE CARLO ---
    function startMonteCarloSimulation() {
        const cKey = custodesSelect.value;
        const cSize = parseInt(custodesSizeInput.value) || 3;
        const uKey = ultraSelect.value;
        const uSize = parseInt(ultraSizeInput.value) || 5;

        writeLog("📊 Iniciando análisis Monte Carlo: 10,000 combates a muerte...", "system");
        
        const results = runMonteCarlo(cKey, cSize, uKey, uSize);

        writeLog(`📊 Análisis finalizado para ${cSize} ${UNIT_TEMPLATES.custodes[cKey].name} vs ${uSize} ${UNIT_TEMPLATES.ultramarines[uKey].name}.`, "system");
        writeLog(`⭐ Victoria - Custodes: ${results.custodesWinRate.toFixed(1)}% | Ultramarines: ${results.ultraWinRate.toFixed(1)}%`, "combat");

        renderMonteCarloUI(results, cSize, uSize);
    }

    function renderMonteCarloUI(results, maxCustodes, maxUltramarines) {
        statsPanel.classList.remove("hidden");
        
        statsCustodesWinrate.style.width = `${results.custodesWinRate}%`;
        statsCustodesWinrate.textContent = `Custodes: ${results.custodesWinRate.toFixed(1)}%`;
        
        statsUltraWinrate.style.width = `${results.ultraWinRate}%`;
        statsUltraWinrate.textContent = `Ultramarines: ${results.ultraWinRate.toFixed(1)}%`;

        if (results.drawRate > 0) {
            statsDrawWinrate.style.width = `${results.drawRate}%`;
            statsDrawWinrate.textContent = `Empate: ${results.drawRate.toFixed(1)}%`;
            statsDrawWinrate.classList.remove("hidden");
        } else {
            statsDrawWinrate.style.width = "0%";
            statsDrawWinrate.classList.add("hidden");
        }

        statsCustodesAvg.textContent = results.custodesAvgSurvivors.toFixed(2);
        statsUltraAvg.textContent = results.ultraAvgSurvivors.toFixed(2);

        statsCustodesWipe.textContent = `Exterminados: ${results.custodesWipeRate.toFixed(1)}% de las veces`;
        statsUltraWipe.textContent = `Exterminados: ${results.ultraWipeRate.toFixed(1)}% de las veces`;

        drawDistributionBars(custodesDistBars, results.custodesDist, "custodes");
        drawDistributionBars(ultraDistBars, results.ultraDist, "ultra");

        statsPanel.scrollIntoView({ behavior: 'smooth' });
    }

    function drawDistributionBars(container, distribution, type) {
        container.innerHTML = "";
        distribution.forEach((pct, index) => {
            const row = document.createElement("div");
            row.className = "chart-row";

            const num = document.createElement("div");
            num.className = "chart-num";
            num.textContent = index === 0 ? "Muertos" : `${index} Vivos`;

            const barBg = document.createElement("div");
            barBg.className = "chart-bar-bg";

            const barFill = document.createElement("div");
            barFill.className = `chart-bar-fill ${type === 'custodes' ? 'custodes-bar-fill' : 'ultra-bar-fill'}`;
            setTimeout(() => {
                barFill.style.width = `${pct}%`;
            }, 50);

            const percent = document.createElement("div");
            percent.className = "chart-percent";
            percent.textContent = `${pct.toFixed(1)}%`;

            barBg.appendChild(barFill);
            row.appendChild(num);
            row.appendChild(barBg);
            row.appendChild(percent);

            container.appendChild(row);
        });
    }

    btnMonteCarlo.addEventListener("click", startMonteCarloSimulation);
    btnCloseStats.addEventListener("click", () => {
        statsPanel.classList.add("hidden");
    });

    populateUnitSelects();
    resetArenaUI();
});
