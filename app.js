/* ==========================================================================
   WARHAMMER 40K TACTICAL COMBAT SIMULATOR ENGINE
   Factions: Adeptus Custodes vs Ultramarines (10th Edition Rules)
   ========================================================================== */

// --- BASE DE DATOS DE UNIDADES Y ARMAS ---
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
            wargear: [
                {
                    name: "Lanza Guardián",
                    shooting: { name: "Lanza Guardián (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                    melee: { name: "Lanza Guardián (Cuerpo a Cuerpo)", a: 5, ws: 2, s: 7, ap: -2, d: 2 }
                },
                {
                    name: "Espada Centinela y Escudo Praesidium",
                    shooting: { name: "Espada Centinela (Disparo)", a: 2, bs: 2, s: 4, ap: 0, d: 1 },
                    melee: { name: "Espada Centinela (Cuerpo a Cuerpo)", a: 5, ws: 2, s: 6, ap: -1, d: 1 },
                    shield: true // Da +1 Herida
                }
            ]
        },
        allarus_custodians: {
            name: "Allarus Custodians",
            t: 7,
            sv: 2,
            w: 4,
            ld: 6,
            invul: 4,
            fnp: null,
            wargear: [
                {
                    name: "Lanza Guardián y Lanzagranadas Balistus",
                    // Balistus es A D3 (promedio 2) Blast. Hacemos promedio o simulamos A 2 + 2 = 4 disparos.
                    shooting: { name: "Lanza & Balistus (Disparo)", a: 4, bs: 2, s: 4, ap: -1, d: 1 },
                    melee: { name: "Lanza Guardián (Cuerpo a Cuerpo)", a: 5, ws: 2, s: 7, ap: -2, d: 2 }
                },
                {
                    name: "Hacha Castellan y Lanzagranadas Balistus",
                    shooting: { name: "Hacha & Balistus (Disparo)", a: 4, bs: 2, s: 4, ap: -1, d: 1 },
                    melee: { name: "Hacha Castellan (Cuerpo a Cuerpo)", a: 4, ws: 2, s: 9, ap: -1, d: 3 }
                }
            ]
        },
        custodian_wardens: {
            name: "Custodian Wardens",
            t: 6,
            sv: 2,
            w: 3,
            ld: 6,
            invul: 4,
            fnp: null, // Se puede activar 4+ FNP una vez
            wargear: [
                {
                    name: "Lanza Guardián",
                    shooting: { name: "Lanza Guardián (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                    melee: { name: "Lanza Guardián (Cuerpo a Cuerpo)", a: 5, ws: 2, s: 7, ap: -2, d: 2 }
                },
                {
                    name: "Hacha Castellan",
                    shooting: { name: "Hacha Castellan (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                    melee: { name: "Hacha Castellan (Cuerpo a Cuerpo)", a: 4, ws: 2, s: 9, ap: -1, d: 3 }
                }
            ]
        },
        shield_captain: {
            name: "Shield-Captain",
            t: 6,
            sv: 2,
            w: 6,
            ld: 6,
            invul: 4,
            fnp: null,
            wargear: [
                {
                    name: "Lanza Guardián",
                    shooting: { name: "Lanza Guardián (Disparo)", a: 2, bs: 2, s: 4, ap: -1, d: 2 },
                    melee: { name: "Lanza Guardián (Cuerpo a Cuerpo)", a: 6, ws: 2, s: 7, ap: -2, d: 2 }
                }
            ]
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
            wargear: [
                {
                    name: "Rifle de Bólter Perno",
                    shooting: { name: "Rifle de Bólter (Disparo)", a: 2, bs: 3, s: 4, ap: 0, d: 1 },
                    melee: { name: "Arma de Combate Cuerpo a Cuerpo", a: 3, ws: 3, s: 4, ap: 0, d: 1 }
                }
            ]
        },
        assault_intercessors: {
            name: "Assault Intercessors",
            t: 4,
            sv: 3,
            w: 2,
            ld: 6,
            invul: null,
            fnp: null,
            wargear: [
                {
                    name: "Pistola Bólter Pesada y Espada Sierra Astartes",
                    shooting: { name: "Pistola Bólter Pesada (Disparo)", a: 1, bs: 3, s: 4, ap: 0, d: 1 },
                    melee: { name: "Espada Sierra Astartes (Melee)", a: 4, ws: 3, s: 4, ap: -1, d: 1 }
                }
            ]
        },
        terminators: {
            name: "Terminator Squad",
            t: 5,
            sv: 2,
            w: 3,
            ld: 6,
            invul: 4,
            fnp: null,
            wargear: [
                {
                    name: "Bólter de Asalto y Puño de Combate",
                    shooting: { name: "Bólter de Asalto (Disparo)", a: 2, bs: 3, s: 4, ap: 0, d: 1 },
                    melee: { name: "Puño de Combate (Melee)", a: 3, ws: 3, s: 8, ap: -2, d: 2 }
                }
            ]
        },
        hellblasters: {
            name: "Hellblaster Squad",
            t: 4,
            sv: 3,
            w: 2,
            ld: 6,
            invul: null,
            fnp: null,
            wargear: [
                {
                    name: "Incinerador de Plasma",
                    shooting: { name: "Incinerador Plasma (Disparo)", a: 2, bs: 3, s: 7, ap: -2, d: 1 },
                    melee: { name: "Arma de Combate Cuerpo a Cuerpo", a: 3, ws: 3, s: 4, ap: 0, d: 1 }
                }
            ]
        },
        primaris_captain: {
            name: "Primaris Captain",
            t: 4,
            sv: 3,
            w: 5,
            ld: 6,
            invul: 4,
            fnp: null,
            wargear: [
                {
                    name: "Pistola Bólter y Espada de Energía",
                    shooting: { name: "Pistola Bólter (Disparo)", a: 1, bs: 2, s: 4, ap: 0, d: 1 },
                    melee: { name: "Espada de Energía (Melee)", a: 6, ws: 2, s: 5, ap: -2, d: 2 }
                }
            ]
        },
        marneus_calgar: {
            name: "Marneus Calgar (Héroe)",
            t: 6,
            sv: 2,
            w: 6,
            ld: 6,
            invul: 4,
            fnp: null,
            isCalgar: true, // Habilidad de dividir daño a la mitad
            wargear: [
                {
                    name: "Guanteletes de Heraclus",
                    shooting: { name: "Guanteletes Heraclus (Disparo)", a: 4, bs: 2, s: 4, ap: -1, d: 2 },
                    melee: { name: "Guanteletes Heraclus (Melee)", a: 6, ws: 2, s: 8, ap: -3, d: 3 }
                }
            ]
        }
    }
};

// --- ESTADO GLOBAL DE COMBATE ---
let combatState = {
    isRunning: false,
    speed: 3, // 1 (lento) a 5 (rápido)
    phase: "PREPARATION", // PREPARATION, SHOOTING_A, SHOOTING_B, CHARGE, MELEE_A, MELEE_B, FINISHED
    custodesUnit: null,
    ultramarinesUnit: null,
    attackerSide: "custodes", // Quién inicia la fase activa
    timeoutId: null,
    battleLogs: [],
    currentStepIndex: 0,
    visualSteps: [], // Lista de funciones para ejecutar paso a paso
    isManualStep: false
};

// --- DADOS Y PROBABILIDADES ---
function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
}

// Función auxiliar para determinar si se hiere
function getWoundTarget(strength, toughness) {
    if (strength >= toughness * 2) return 2;
    if (strength > toughness) return 3;
    if (strength === toughness) return 4;
    if (strength <= toughness / 2) return 6;
    return 5;
}

// --- CLASES PARA MANEJAR SQUAD Y MODELOS ---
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
        
        // Aplicar escudo praesidium (+1 H) si corresponde
        if (wargear.shield) {
            this.maxWounds += 1;
        }
        
        this.currentWounds = this.maxWounds;
    }

    get isDead() {
        return this.currentWounds <= 0;
    }
}

class Squad {
    constructor(faction, templateKey, size, wargearIndex, buffs) {
        this.faction = faction;
        const template = UNIT_TEMPLATES[faction][templateKey];
        const wargear = template.wargear[wargearIndex];
        this.name = template.name;
        this.buffs = { ...buffs };
        
        this.models = [];
        for (let i = 0; i < size; i++) {
            this.models.push(new Model(`${faction}-${i}`, template.name, template, wargear, i));
        }

        // Si es Custodes y tiene FNP activo en checkbox, lo aplicamos a nivel de modelo
        if (faction === "custodes" && buffs.fnpActive) {
            this.models.forEach(m => m.fnp = 4); // Warden 4+ FNP o Ka'tah defensive
        }
    }

    get livingModels() {
        return this.models.filter(m => !m.isDead);
    }

    get isWipedOut() {
        return this.livingModels.length === 0;
    }

    // Encuentra un modelo herido para asignarle daño, o el primero vivo
    getTargetModel() {
        const wounded = this.livingModels.find(m => m.currentWounds < m.maxWounds);
        if (wounded) return wounded;
        return this.livingModels[0] || null;
    }
}

// --- MOTOR DE SIMULACIÓN MATEMÁTICO ---

// Resuelve una tanda de ataques (disparo o melé) de una escuadra atacante a una defensora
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

    logFn(`⚔️ <strong>${attackerSquad.name}</strong> ataca con <strong>${weapon.name}</strong> (${totalAttacks} ataques potenciales)`);

    // 1. TIRADAS PARA IMPACTAR (HIT ROLLS)
    const hitTarget = isShooting ? weapon.bs : weapon.ws;
    let hits = 0;
    let lethalHitsCount = 0; // Golpes Letales (hieren auto)
    let sustainedHitsCount = 0; // Impactos adicionales generados por 6s
    const hitRolls = [];

    const rerollHits = attackerSquad.faction === "ultramarines" && attackerSquad.buffs.oathActive;
    const katah = attackerSquad.faction === "custodes" ? attackerSquad.buffs.katah : "none";

    for (let i = 0; i < totalAttacks; i++) {
        let roll = rollD6();
        let wasRerolled = false;

        // Regla Oath of Moment (Ultramarines): Repetir fallos
        if (rerollHits && roll < hitTarget) {
            roll = rollD6();
            wasRerolled = true;
        }

        const isCrit = roll === 6;
        const isHit = roll >= hitTarget || (roll !== 1 && isCrit); // 1 siempre falla

        hitRolls.push({ roll, success: isHit, isCrit, wasRerolled });

        if (isHit && roll !== 1) {
            if (isCrit) {
                if (katah === "lethal") {
                    lethalHitsCount++;
                } else if (katah === "sustained") {
                    sustainedHitsCount++;
                    hits++; // El impacto original
                } else {
                    hits++;
                }
            } else {
                hits++;
            }
        }
    }

    if (diceVisualsFn) {
        diceVisualsFn("Impactar (Hit Rolls)", hitRolls, hitTarget);
    }

    let hitDetailText = `${hits + lethalHitsCount + sustainedHitsCount} Impactos obtenidos`;
    if (lethalHitsCount > 0) hitDetailText += ` (${lethalHitsCount} Letales)`;
    if (sustainedHitsCount > 0) hitDetailText += ` (+${sustainedHitsCount} por Sostenidos)`;
    logFn(`🎯 Impactar (${hitTarget}+): ${hitDetailText}.`);

    // Total de impactos a procesar para herir
    const woundsToRoll = hits;
    const autoWounds = lethalHitsCount;

    if (woundsToRoll + autoWounds === 0) {
        logFn(`💨 No se consiguieron impactos. Fin del ataque.`);
        return;
    }

    // 2. TIRADAS PARA HERIR (WOUND ROLLS)
    let strength = weapon.s;
    // Si Ultramarines sobrecargan plasma en disparo
    if (attackerSquad.faction === "ultramarines" && isShooting && attackerSquad.buffs.superchargeActive && weapon.name.includes("Plasma")) {
        strength += 1;
    }

    // Para la defensa
    const defenderToughness = defenderSquad.livingModels[0].t; 
    let woundTarget = getWoundTarget(strength, defenderToughness);
    
    // Regla de lanza de Custodes en carga (Melee)
    if (attackerSquad.faction === "custodes" && !isShooting && weapon.name.includes("Lanza")) {
        // En Warhammer 10e, el Charge da +1 a Herir si la unidad tiene Lance.
        // Hacemos que si es cuerpo a cuerpo, hiera con +1 (baja la dificultad en 1)
        woundTarget = Math.max(2, woundTarget - 1);
    }

    let woundsSuccessful = 0;
    const woundRolls = [];

    for (let i = 0; i < woundsToRoll; i++) {
        const roll = rollD6();
        const isCrit = roll === 6;
        const isWound = roll >= woundTarget || (roll !== 1 && isCrit); // 1 siempre falla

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

    // 3. SALVACIONES Y ASIGNACIÓN DE DAÑO (SAVING THROWS)
    let ap = weapon.ap;
    if (attackerSquad.faction === "ultramarines" && isShooting && attackerSquad.buffs.superchargeActive && weapon.name.includes("Plasma")) {
        ap -= 1; // AP -2 se vuelve AP -3
    }

    let damage = weapon.d;
    if (attackerSquad.faction === "ultramarines" && isShooting && attackerSquad.buffs.superchargeActive && weapon.name.includes("Plasma")) {
        damage += 1; // Daño 1 se vuelve Daño 2
    }

    const saveRolls = [];
    let deadModelsThisPhase = 0;
    let woundsAllocatedThisPhase = 0;

    logFn(`🛡️ El defensor procede a realizar tiradas de salvación (AP ${ap})...`);

    // Procesamos herida por herida
    for (let w = 0; w < totalWounds; w++) {
        // Buscamos modelo objetivo (el que ya esté herido, o el primero vivo)
        const targetModel = defenderSquad.getTargetModel();
        if (!targetModel) break; // Toda la unidad eliminada

        // Determinar mejor salvación para este modelo
        let chosenSave = targetModel.sv;
        let isUsingInvul = false;

        // Si está en cobertura, +1 a la salvación de armadura (reduce el AP efectivo)
        let effectiveAp = ap;
        if (defenderSquad.faction === "ultramarines" && defenderSquad.buffs.coverActive) {
            effectiveAp = Math.min(0, ap + 1); // +1 a la armadura reduce AP en 1 (ej. AP-1 a AP0, AP-2 a AP-1)
        }

        const armorSaveTarget = chosenSave - effectiveAp; // P.ej. Sv 3+, AP -2 -> Requiere 5+
        
        let saveTarget = armorSaveTarget;

        if (targetModel.invul !== null && targetModel.invul < armorSaveTarget) {
            saveTarget = targetModel.invul;
            isUsingInvul = true;
        }

        // Tirar dado
        const roll = rollD6();
        const saveSucceeded = roll >= saveTarget && roll !== 1;

        saveRolls.push({ roll, success: saveSucceeded, target: saveTarget, invul: isUsingInvul });

        if (saveSucceeded) {
            // Herida salvada!
        } else {
            // El daño se asigna a este modelo
            let finalDamage = damage;

            // Regla de Marneus Calgar: Dividir daño por la mitad (redondeado hacia arriba)
            if (targetModel.isCalgar) {
                finalDamage = Math.ceil(damage / 2);
            }

            // Aplicar Feel No Pain (FNP) si tiene
            let damageSuffered = 0;
            const fnpRolls = [];
            for (let d = 0; d < finalDamage; d++) {
                if (targetModel.fnp !== null) {
                    const fnpRoll = rollD6();
                    if (fnpRoll < targetModel.fnp) {
                        damageSuffered++;
                        fnpRolls.push({ roll: fnpRoll, ignored: false });
                    } else {
                        fnpRolls.push({ roll: fnpRoll, ignored: true });
                    }
                } else {
                    damageSuffered++;
                }
            }

            const fnpIgnoredCount = finalDamage - damageSuffered;
            let damageText = `${damageSuffered} de daño`;
            if (fnpIgnoredCount > 0) damageText += ` (${fnpIgnoredCount} mitigado por FNP)`;

            targetModel.currentWounds -= damageSuffered;
            woundsAllocatedThisPhase += damageSuffered;

            if (targetModel.isDead) {
                targetModel.currentWounds = 0;
                deadModelsThisPhase++;
                logFn(`💀 ¡<strong>${targetModel.name}</strong> ha caído tras recibir ${damageText}!`);
            } else {
                logFn(`💥 <strong>${targetModel.name}</strong> recibe ${damageText}. Wounds restantes: ${targetModel.currentWounds}/${targetModel.maxWounds}`);
            }
        }
    }

    if (diceVisualsFn) {
        diceVisualsFn("Salvar (Save Rolls)", saveRolls, "Varios");
    }

    logFn(`📊 Resumen de salvaciones: ${saveRolls.filter(r => r.success).length} salvados, ${saveRolls.filter(r => !r.success).length} fallados. Miniaturas perdidas: ${deadModelsThisPhase}`);
}

// Resuelve la prueba de armas peligrosas (Hazardous) si Ultramarines dispararon plasma sobrecargado
function resolveHazardousTests(ultramarinesSquad, logFn) {
    if (!ultramarinesSquad.buffs.superchargeActive || ultramarinesSquad.isWipedOut) return;

    logFn(`⚠️ <strong>Prueba de Armas Peligrosas (Hazardous):</strong> Los Ultramarines dispararon Plasma Sobrecargado. Roll 1D6 por miniatura que disparó...`);
    
    let hazardousFails = 0;
    const livingModels = ultramarinesSquad.livingModels;
    
    livingModels.forEach(model => {
        const roll = rollD6();
        if (roll === 1) {
            hazardousFails++;
            logFn(`🎲 ${model.name} sacó un 1 en la tirada de Peligro.`);
            // En 10ª Edición, un fallo en prueba Hazardous destruye un modelo no-monstruo/no-vehículo (inflige 3 heridas mortales)
            // Asignamos 3 heridas directas
            model.currentWounds = 0;
            logFn(`💀 ¡El plasma de <strong>${model.name}</strong> se sobrecalentó y explotó, destruyéndolo!`);
        }
    });

    if (hazardousFails === 0) {
        logFn(`✅ Todo el armamento de plasma se mantuvo estable. No hay daños.`);
    }
}

// --- MONTE CARLO SIMULATOR (10,000 COMBATES DIRECTOS) ---
function runMonteCarlo(custodesKey, custodesSize, custodesWargearIdx, custodesBuffs,
                       ultraKey, ultraSize, ultraWargearIdx, ultraBuffs, toTheDeath = true) {
    
    const ITERATIONS = 10000;
    let custodesWins = 0;
    let ultraWins = 0;
    let draws = 0;

    let custodesSurvivorsSum = 0;
    let ultraSurvivorsSum = 0;

    let custodesWipes = 0;
    let ultraWipes = 0;

    // Guardaremos la frecuencia de supervivientes para el gráfico de barras
    // Clave: número de supervivientes, Valor: número de batallas
    const custodesDist = Array(custodesSize + 1).fill(0);
    const ultraDist = Array(ultraSize + 1).fill(0);

    const dummyLog = () => {}; // No queremos llenar la consola real en 10,000 bucles

    for (let sim = 0; sim < ITERATIONS; sim++) {
        // Clonamos escuadras en cada iteración
        const cSquad = new Squad("custodes", custodesKey, custodesSize, custodesWargearIdx, custodesBuffs);
        const uSquad = new Squad("ultramarines", ultraKey, ultraSize, ultraWargearIdx, ultraBuffs);

        let round = 1;
        
        while (!cSquad.isWipedOut && !uSquad.isWipedOut) {
            // Fase de Disparo
            // 1. Custodes disparan
            resolveAttacks(cSquad, uSquad, "shooting", dummyLog, null);
            // 2. Ultramarines disparan
            resolveAttacks(uSquad, cSquad, "shooting", dummyLog, null);
            // Resolver Hazardous
            if (uSquad.buffs.superchargeActive) {
                // Hazardous en Monte Carlo
                uSquad.livingModels.forEach(model => {
                    if (rollD6() === 1) model.currentWounds = 0; // Muere
                });
            }

            if (cSquad.isWipedOut || uSquad.isWipedOut) break;

            // Fase de Melé
            // 3. Custodes cargan y pegan primero
            resolveAttacks(cSquad, uSquad, "melee", dummyLog, null);
            // 4. Ultramarines pegan de vuelta
            resolveAttacks(uSquad, cSquad, "melee", dummyLog, null);

            round++;

            // Si no luchan a muerte, termina después del primer round
            if (!toTheDeath || round > 15) { // Límite de 15 turnos para evitar loops raros
                break;
            }
        }

        // Registrar ganador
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
            // Ninguno murió, pero la partida terminó (si no era a muerte)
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


// --- INTERFAZ E INTERACCIÓN CON EL DOM ---

document.addEventListener("DOMContentLoaded", () => {
    // Referencias de elementos del DOM
    const custodesSelect = document.getElementById("custodes-unit-select");
    const custodesSizeInput = document.getElementById("custodes-unit-size");
    const custodesWargearSelect = document.getElementById("custodes-wargear-select");
    const custodesFnpCheckbox = document.getElementById("custodes-fnp-active");
    const custodesShieldCheckbox = document.getElementById("custodes-shield-active");
    const custodesKatahSelect = document.getElementById("custodes-katah-select");

    const ultraSelect = document.getElementById("ultramarines-unit-select");
    const ultraSizeInput = document.getElementById("ultramarines-unit-size");
    const ultraWargearSelect = document.getElementById("ultramarines-wargear-select");
    const ultraOathCheckbox = document.getElementById("ultra-oath-active");
    const ultraSuperchargeCheckbox = document.getElementById("ultra-supercharge-active");
    const ultraCoverCheckbox = document.getElementById("ultra-cover-active");

    const btnVisual = document.getElementById("btn-visual-sim");
    const btnMonteCarlo = document.getElementById("btn-montecarlo-sim");
    const btnReset = document.getElementById("btn-reset");
    const speedSlider = document.getElementById("simulation-speed");
    
    const arenaPanel = document.getElementById("combat-arena-panel");
    const phaseBadge = document.getElementById("current-phase-badge");
    const statusBadge = document.getElementById("combat-status-badge");
    const manualControls = document.getElementById("manual-step-controls");
    const btnNextStep = document.getElementById("btn-next-step");
    const btnFastForward = document.getElementById("btn-fast-forward");

    const custodesSquadDisplay = document.getElementById("custodes-squad-display");
    const ultraSquadDisplay = document.getElementById("ultramarines-squad-display");
    const diceContainer = document.getElementById("dice-container");
    const diceActionTitle = document.getElementById("dice-action-title");
    const diceRollsDesc = document.getElementById("dice-rolls-desc");
    const logConsole = document.getElementById("log-console-box");

    // Elementos de Estadísticas Monte Carlo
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

    // Actualizar wargear según unidad seleccionada
    function updateWargearOptions(faction, selectElement, key) {
        selectElement.innerHTML = "";
        const unit = UNIT_TEMPLATES[faction][key];
        unit.wargear.forEach((gear, idx) => {
            const opt = document.createElement("option");
            opt.value = idx;
            opt.textContent = gear.name;
            selectElement.appendChild(opt);
        });

        // Activar/desactivar checkboxes relevantes
        if (faction === "custodes") {
            const currentGear = unit.wargear[selectElement.value || 0];
            // Si el arma tiene escudo praesidium
            if (currentGear && currentGear.shield) {
                custodesShieldCheckbox.checked = true;
                custodesShieldCheckbox.disabled = false;
            } else {
                custodesShieldCheckbox.checked = false;
                custodesShieldCheckbox.disabled = true;
            }
        }
    }

    // Eventos de selección de unidad
    custodesSelect.addEventListener("change", (e) => {
        updateWargearOptions("custodes", custodesWargearSelect, e.target.value);
        resetArenaUI();
    });

    custodesWargearSelect.addEventListener("change", (e) => {
        const unitKey = custodesSelect.value;
        const gear = UNIT_TEMPLATES.custodes[unitKey].wargear[e.target.value];
        if (gear.shield) {
            custodesShieldCheckbox.checked = true;
            custodesShieldCheckbox.disabled = false;
        } else {
            custodesShieldCheckbox.checked = false;
            custodesShieldCheckbox.disabled = true;
        }
        resetArenaUI();
    });

    ultraSelect.addEventListener("change", (e) => {
        updateWargearOptions("ultramarines", ultraWargearSelect, e.target.value);
        resetArenaUI();
    });

    custodesSizeInput.addEventListener("change", resetArenaUI);
    ultraSizeInput.addEventListener("change", resetArenaUI);

    // LOGGING UTILS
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

    // RENDERING ARENA SQUAD STATE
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
        // Quita clases activas previas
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

    // DICE RENDERING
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
            
            // Tooltip or small info
            let titleText = `Resultado: ${rollObj.roll}`;
            if (rollObj.wasRerolled) titleText += " (Repetido)";
            die.title = titleText;

            diceContainer.appendChild(die);
        });

        // Escribir un pequeño resumen bajo la mesa de dados
        const total = rolls.length;
        const successes = rolls.filter(r => r.success).length;
        const fails = total - successes;
        const crits = rolls.filter(r => r.isCrit).length;

        let desc = `Tirados: <strong>${total}</strong>. Éxitos (objetivo ${targetValue}+): <strong>${successes}</strong>. Fallos: <strong>${fails}</strong>.`;
        if (crits > 0) desc += ` ¡Crunches (6s): <strong>${crits}</strong>!`;
        diceRollsDesc.innerHTML = desc;
    }

    function resetArenaUI() {
        const cKey = custodesSelect.value;
        const cSize = parseInt(custodesSizeInput.value) || 3;
        const cWargearIdx = parseInt(custodesWargearSelect.value) || 0;
        
        const uKey = ultraSelect.value;
        const uSize = parseInt(ultraSizeInput.value) || 5;
        const uWargearIdx = parseInt(ultraWargearSelect.value) || 0;

        const cBuffs = {
            fnpActive: custodesFnpCheckbox.checked,
            shieldActive: custodesShieldCheckbox.checked,
            katah: custodesKatahSelect.value
        };

        const uBuffs = {
            oathActive: ultraOathCheckbox.checked,
            superchargeActive: ultraSuperchargeCheckbox.checked,
            coverActive: ultraCoverCheckbox.checked
        };

        combatState.custodesUnit = new Squad("custodes", cKey, cSize, cWargearIdx, cBuffs);
        combatState.ultramarinesUnit = new Squad("ultramarines", uKey, uSize, uWargearIdx, uBuffs);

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
        
        // Reactivar controles
        custodesSelect.disabled = false;
        custodesSizeInput.disabled = false;
        custodesWargearSelect.disabled = false;
        custodesFnpCheckbox.disabled = false;
        custodesKatahSelect.disabled = false;

        ultraSelect.disabled = false;
        ultraSizeInput.disabled = false;
        ultraWargearSelect.disabled = false;
        ultraOathCheckbox.disabled = false;
        ultraSuperchargeCheckbox.disabled = false;
        ultraCoverCheckbox.disabled = false;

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

    // --- LOGICA DE SIMULACION PASO A PASO (VISUAL) ---
    
    function startVisualCombat() {
        combatState.isRunning = true;
        
        // Bloquear selects y inputs de configuración
        custodesSelect.disabled = true;
        custodesSizeInput.disabled = true;
        custodesWargearSelect.disabled = true;
        custodesFnpCheckbox.disabled = true;
        custodesKatahSelect.disabled = true;

        ultraSelect.disabled = true;
        ultraSizeInput.disabled = true;
        ultraWargearSelect.disabled = true;
        ultraOathCheckbox.disabled = true;
        ultraSuperchargeCheckbox.disabled = true;
        ultraCoverCheckbox.disabled = true;

        btnVisual.disabled = true;
        btnMonteCarlo.disabled = true;
        btnReset.disabled = false;

        clearLogs();
        writeLog("💥 INICIANDO COMBATE EN DETALLE PASO A PASO 💥", "combat");

        // Creamos la lista de pasos que se irán ejecutando secuencialmente
        combatState.visualSteps = [];
        
        // Paso 1: Presentación
        combatState.visualSteps.push(() => {
            phaseBadge.textContent = "FASE DE DISPARO";
            phaseBadge.className = "badge badge-phase shooting";
            statusBadge.textContent = "DISPARO: CUSTODES";
            statusBadge.className = "quick-status";
            writeLog("🔹 Fase de Disparo: Custodes abren fuego.", "system");
            
            // Highlight a todos los atacantes vivos Custodes
            combatState.custodesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "shoot"));
            nextVisualStep(1500);
        });

        // Paso 2: Custodes disparan
        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.custodesUnit, combatState.ultramarinesUnit, "shooting", 
                (msg) => writeLog(msg, "custodes"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            
            // Actualizar squad
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            
            nextVisualStep(2500);
        });

        // Paso 3: Presentación Ultramarines Disparan
        combatState.visualSteps.push(() => {
            if (combatState.ultramarinesUnit.isWipedOut) {
                writeLog("💀 ¡Los Ultramarines han sido eliminados por completo en la fase de disparo!", "danger");
                endVisualCombat();
                return;
            }

            statusBadge.textContent = "DISPARO: ULTRAMARINES";
            writeLog("🔹 Fase de Disparo: Los Ultramarines abren fuego.", "system");
            
            // Highlight a todos los atacantes vivos
            combatState.ultramarinesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "shoot"));
            nextVisualStep(1500);
        });

        // Paso 4: Ultramarines disparan
        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.ultramarinesUnit, combatState.custodesUnit, "shooting", 
                (msg) => writeLog(msg, "ultramarines"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            
            nextVisualStep(2500);
        });

        // Paso 5: Prueba Hazardous de plasma
        combatState.visualSteps.push(() => {
            if (combatState.ultramarinesUnit.buffs.superchargeActive) {
                resolveHazardousTests(combatState.ultramarinesUnit, (msg) => writeLog(msg, "ultramarines"));
                drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
                updateModelCountStatus();
            }
            
            if (combatState.custodesUnit.isWipedOut) {
                writeLog("💀 ¡Los Adeptus Custodes han sido eliminados en la fase de disparo!", "danger");
                endVisualCombat();
                return;
            }
            
            nextVisualStep(1500);
        });

        // Paso 6: Fase de Carga & Combate Cuerpo a Cuerpo
        combatState.visualSteps.push(() => {
            phaseBadge.textContent = "FASE DE COMBATE";
            phaseBadge.className = "badge badge-phase melee";
            statusBadge.textContent = "MELÉ: CUSTODES CARGAN";
            writeLog("⚔️ Fase de Asalto: Los Adeptus Custodes cargan al combate cuerpo a cuerpo.", "system");
            
            combatState.custodesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "melee"));
            nextVisualStep(1500);
        });

        // Paso 7: Custodes pegan primero (como atacantes)
        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.custodesUnit, combatState.ultramarinesUnit, "melee",
                (msg) => writeLog(msg, "custodes"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            
            nextVisualStep(2500);
        });

        // Paso 8: Ultramarines pegan de vuelta (si quedan)
        combatState.visualSteps.push(() => {
            if (combatState.ultramarinesUnit.isWipedOut) {
                writeLog("💀 ¡Los Ultramarines han sido exterminados en combate cuerpo a cuerpo!", "danger");
                endVisualCombat();
                return;
            }

            statusBadge.textContent = "MELÉ: ULTRAMARINES PEGAN";
            writeLog("⚔️ Defensa de Asalto: Los Ultramarines sobrevivientes contraatacan en melé.", "system");
            
            combatState.ultramarinesUnit.livingModels.forEach(m => highlightActiveModel(m.id, "melee"));
            nextVisualStep(1500);
        });

        // Paso 9: Ultramarines pegan de vuelta
        combatState.visualSteps.push(() => {
            resolveAttacks(combatState.ultramarinesUnit, combatState.custodesUnit, "melee",
                (msg) => writeLog(msg, "ultramarines"),
                (title, rolls, target) => drawDice(title, rolls, target)
            );
            
            drawSquad(combatState.custodesUnit, custodesSquadDisplay);
            drawSquad(combatState.ultramarinesUnit, ultraSquadDisplay);
            updateModelCountStatus();
            
            nextVisualStep(2500);
        });

        // Paso 10: Fin de la ronda / Conclusiones
        combatState.visualSteps.push(() => {
            endVisualCombat();
        });

        // Ejecutar el primer paso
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
        
        // Ajustar delay según slider
        // speedSlider.value va de 1 (lento) a 5 (rápido)
        // Normal (3) -> delay de defaultDelay
        // Rápido (5) -> delay de defaultDelay * 0.2
        // Lento (1) -> delay de defaultDelay * 2.5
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
        highlightActiveModel(null, null); // Limpiar focos de UI
        phaseBadge.textContent = "COMBATE FINALIZADO";
        phaseBadge.className = "badge badge-phase";
        
        const cLiving = combatState.custodesUnit.livingModels.length;
        const uLiving = combatState.ultramarinesUnit.livingModels.length;

        writeLog("---------------------------------------------", "system");
        writeLog("🏆 **RESULTADOS DEL COMBATE:**", "combat");

        if (cLiving === 0 && uLiving === 0) {
            writeLog("💀 ¡Mutilación Mutua! Ambas escuadras han sido eliminadas por completo.", "death");
            statusBadge.textContent = "EMPATADO: MUTUAMENTE ELIMINADOS";
            statusBadge.className = "quick-status";
        } else if (cLiving === 0) {
            writeLog("🔵 **¡VICTORIA PARA LOS ULTRAMARINES!**", "ultramarines");
            writeLog(`Unidades sobrevivientes: ${uLiving} de ${combatState.ultramarinesUnit.models.length} Ultramarines.`, "ultramarines");
            statusBadge.textContent = "VICTORIA ULTRAMARINES";
            statusBadge.className = "quick-status ultramarines-color";
        } else if (uLiving === 0) {
            writeLog("🟡 **¡VICTORIA PARA EL ADEPTUS CUSTODES!**", "custodes");
            writeLog(`Unidades sobrevivientes: ${cLiving} de ${combatState.custodesUnit.models.length} Custodios.`, "custodes");
            statusBadge.textContent = "VICTORIA CUSTODES";
            statusBadge.className = "quick-status custodes-color";
        } else {
            writeLog(`🤝 El combate ha terminado en un impasse temporal.`, "system");
            writeLog(`Custodios vivos: ${cLiving}/${combatState.custodesUnit.models.length}. Ultramarines vivos: ${uLiving}/${combatState.ultramarinesUnit.models.length}.`, "system");
            statusBadge.textContent = "COMBATE NO RESUELTO (EMPATADO)";
            statusBadge.className = "quick-status";
        }

        btnReset.disabled = false;
    }

    btnVisual.addEventListener("click", startVisualCombat);

    // --- SIMULACIÓN MONTE CARLO (10K SIMS) Y RENDERING ---

    function startMonteCarloSimulation() {
        const cKey = custodesSelect.value;
        const cSize = parseInt(custodesSizeInput.value) || 3;
        const cWargearIdx = parseInt(custodesWargearSelect.value) || 0;
        
        const uKey = ultraSelect.value;
        const uSize = parseInt(ultraSizeInput.value) || 5;
        const uWargearIdx = parseInt(ultraWargearSelect.value) || 0;

        const cBuffs = {
            fnpActive: custodesFnpCheckbox.checked,
            shieldActive: custodesShieldCheckbox.checked,
            katah: custodesKatahSelect.value
        };

        const uBuffs = {
            oathActive: ultraOathCheckbox.checked,
            superchargeActive: ultraSuperchargeCheckbox.checked,
            coverActive: ultraCoverCheckbox.checked
        };

        writeLog("📊 Iniciando análisis Monte Carlo: 10,000 ejecuciones a muerte...", "system");
        
        // Ejecución inmediata (optimizado en JS, tarda menos de 100ms)
        const results = runMonteCarlo(cKey, cSize, cWargearIdx, cBuffs, uKey, uSize, uWargearIdx, uBuffs, true);

        writeLog(`📊 Resultados Monte Carlo calculados en milisegundos para ${cSize} ${UNIT_TEMPLATES.custodes[cKey].name} vs ${uSize} ${UNIT_TEMPLATES.ultramarines[uKey].name}.`, "system");
        writeLog(`⭐ Ratio de Victoria - Custodes: ${results.custodesWinRate.toFixed(1)}% | Ultramarines: ${results.ultraWinRate.toFixed(1)}%`, "combat");

        renderMonteCarloUI(results, cSize, uSize);
    }

    function renderMonteCarloUI(results, maxCustodes, maxUltramarines) {
        statsPanel.classList.remove("hidden");
        
        // Asignar porcentajes
        statsCustodesWinrate.style.width = `${results.custodesWinRate}%`;
        statsCustodesWinrate.textContent = `Custodes: ${results.custodesWinRate.toFixed(1)}%`;
        
        statsUltraWinrate.style.width = `${results.ultraWinRate}%`;
        statsUltraWinrate.textContent = `Ultramarines: ${results.ultraWinRate.toFixed(1)}%`;

        if (results.drawRate > 0) {
            statsDrawWinrate.style.width = `${results.drawRate}%`;
            statsDrawWinrate.textContent = `Draw: ${results.drawRate.toFixed(1)}%`;
            statsDrawWinrate.classList.remove("hidden");
        } else {
            statsDrawWinrate.style.width = "0%";
            statsDrawWinrate.classList.add("hidden");
        }

        // Medias
        statsCustodesAvg.textContent = results.custodesAvgSurvivors.toFixed(2);
        statsUltraAvg.textContent = results.ultraAvgSurvivors.toFixed(2);

        // Exterminaciones
        statsCustodesWipe.textContent = `Exterminados: ${results.custodesWipeRate.toFixed(1)}% de las batallas`;
        statsUltraWipe.textContent = `Exterminados: ${results.ultraWipeRate.toFixed(1)}% de las batallas`;

        // Dibujar barras de distribución
        drawDistributionBars(custodesDistBars, results.custodesDist, "custodes");
        drawDistributionBars(ultraDistBars, results.ultraDist, "ultra");

        // Scroll suave al panel de estadísticas
        statsPanel.scrollIntoView({ behavior: 'smooth' });
    }

    function drawDistributionBars(container, distribution, type) {
        container.innerHTML = "";
        
        // distribution es una lista donde el índice es el número de modelos vivos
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
            // Forzar reflow para animación CSS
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

    // --- INICIALIZACIÓN ---
    populateUnitSelects();
    // Forzar actualización inicial de wargear para Custodes y Ultramarines
    updateWargearOptions("custodes", custodesWargearSelect, custodesSelect.value);
    updateWargearOptions("ultramarines", ultraWargearSelect, ultraSelect.value);
    resetArenaUI();
});
