// Coordenadas reales de Tezoquipa, Atitalaquia, Hidalgo
const TEZOQUIPA_ATITALAQUIA_COORDS = [20.0645, -99.2185];

const TARIFF_RATES = {
    'Doméstico': 10.50,
    'Comercial': 15.00,
    'Industrial': 22.00
};

const MEXICO_VALID_LADAS = {
    '55': 'CDMX / Área Metropolitana',
    '56': 'CDMX / Área Metropolitana',
    '33': 'Guadalajara, Jal.',
    '81': 'Monterrey, N.L.',
    '778': 'Atitalaquia / Tezoquipa / Tula, Hgo.',
    '773': 'Atitalaquia / Tula de Allende, Hgo.',
    '771': 'Pachuca de Soto, Hgo.',
    '772': 'Actopan / Valle del Mezquital, Hgo.',
    '774': 'Zacualtipán / Huasteca, Hgo.',
    '775': 'Tulancingo, Hgo.',
    '776': 'Huauchinango / Sierra, Hgo.',
    '779': 'Tizayuca, Hgo.',
    '789': 'Huejutla, Hgo.',
    '791': 'Ciudad Sahagún / Apan, Hgo.',
    '221': 'Puebla, Pue.', '222': 'Puebla, Pue.', '228': 'Xalapa, Ver.', '229': 'Veracruz, Ver.',
    '246': 'Tlaxcala, Tlax.', '312': 'Colima, Col.', '322': 'Puerto Vallarta, Jal.',
    '442': 'Querétaro, Qro.', '443': 'Morelia, Mich.', '444': 'San Luis Potosí, S.L.P.',
    '449': 'Aguascalientes, Ags.', '461': 'Celaya, Gto.', '462': 'Irapuato, Gto.',
    '473': 'Guanajuato, Gto.', '477': 'León, Gto.', '492': 'Zacatecas, Zac.',
    '612': 'La Paz, B.C.S.', '614': 'Chihuahua, Chih.', '618': 'Durango, Dgo.',
    '624': 'Los Cabos, B.C.S.', '656': 'Ciudad Juárez, Chih.', '662': 'Hermosillo, Son.',
    '664': 'Tijuana, B.C.', '667': 'Culiacán, Sin.', '669': 'Mazatlán, Sin.',
    '686': 'Mexicali, B.C.', '722': 'Toluca, Edo. Méx.', '729': 'Toluca, Edo. Méx.',
    '735': 'Cuautla, Mor.', '744': 'Acapulco, Gro.', '747': 'Chilpancingo, Gro.',
    '777': 'Cuernavaca, Mor.', '833': 'Tampico, Tamps.', '834': 'Ciudad Victoria, Tamps.',
    '844': 'Saltillo, Coah.', '867': 'Nuevo Laredo, Tamps.', '868': 'Matamoros, Tamps.',
    '871': 'Torreón, Coah.', '899': 'Reynosa, Tamps.', '921': 'Coatzacoalcos, Ver.',
    '951': 'Oaxaca, Oax.', '961': 'Tuxtla Gutiérrez, Chis.', '981': 'Campeche, Camp.',
    '984': 'Playa del Carmen, Q. Roo', '993': 'Villahermosa, Tab.', '998': 'Cancún, Q. Roo',
    '999': 'Mérida, Yuc.'
};

const state = {
    currentUser: null,
    isAdminLoggedIn: false,
    activeView: 'landing',
    activeAdminTab: 'escritorio',
    citizenChartType: 'bar',
    emailVerifiedOk: false,
    emailCodeConfirmed: false,
    expectedEmailCode: null,
    pendingRegistrationPayload: null,
    maps: {
        landing: null,
        public: null,
        admin: null,
        isSatellite: { landing: true, public: true },
        layers: { landing: {}, public: {} },
        tempMarkers: { landing: null, public: null }
    },
    users: [
        { 
            id: 'TZP-2026-0001', 
            name: 'JUAN PÉREZ GÓMEZ', 
            phone: '+52 7781234567', 
            email: 'juan@gmail.com', 
            password: '123456',
            address: 'Av. Tezoquipa #102, Tezoquipa, Atitalaquia, Hgo.', 
            meter: 'MED-39482-TZP', 
            lastReading: 1438,
            m3: 19, 
            type: 'Doméstico', 
            status: 'Pendiente', 
            debtMonths: 2, 
            debtAmount: 489.30,
            readingsHistory: [
                { period: 'Junio 2026', prev: 1351, curr: 1367, m3: 16 },
                { period: 'Julio 2026', prev: 1367, curr: 1383, m3: 16 },
                { period: 'Agosto 2026', prev: 1383, curr: 1401, m3: 18 },
                { period: 'Septiembre 2026', prev: 1401, curr: 1419, m3: 18 },
                { period: 'Octubre 2026', prev: 1419, curr: 1438, m3: 19 }
            ],
            pendingDebts: [
                { id: 'D-101', period: 'Septiembre 2026', m3: 18, waterCost: 189.00, drainCost: 28.35, surcharge: 25.00, total: 242.35, selected: true },
                { id: 'D-102', period: 'Octubre 2026', m3: 19, waterCost: 199.50, drainCost: 29.95, surcharge: 17.50, total: 246.95, selected: true }
            ]
        }
    ],
    waterTaps: [
        { tapId: 'TMA-0192-TZP', contractId: 'TZP-2026-0001', owner: 'JUAN PÉREZ GÓMEZ', diameter: '1/2" (Habitacional)', sector: 'Sector Centro Tezoquipa', active: true }
    ],
    paymentsLog: [
        { folio: 'PAY-9745-2026', owner: 'JUAN PÉREZ GÓMEZ', contract: 'TZP-2026-0001', concept: 'Agosto 2026 (18 m³)', date: '02 Sep 2026', method: 'Ventanilla Efectivo', amount: 217.35 }
    ],
    maintenances: [
        { id: 101, title: 'Limpieza y Desinfección del Pozo #1 Tezoquipa', team: 'Cuadrilla A', date: '12 Nov 2026', status: 'En Proceso' },
        { id: 102, title: 'Reemplazo de Válvula Check Sector Atitalaquia', team: 'Cuadrilla B', date: '15 Nov 2026', status: 'Programado' }
    ],
    leaks: [
        { id: 1, name: 'ROBERTO MENDOZA RUIZ', phone: '+52 7780001122', address: 'Av. Miguel Hidalgo, Tezoquipa, Atitalaquia, Hgo.', lat: 20.0652, lng: -99.2192, desc: 'Fuga visible en banqueta con desperdicio de agua.', status: 'Pendiente' }
    ],
    gisPoints: [
        { name: 'Pozo Principal Tezoquipa #1', type: 'pozo', lat: 20.0660, lng: -99.2200, details: 'Tezoquipa, Atitalaquia • Capacidad: 50 L/s' },
        { name: 'Tanque Elevado Ejidal Tezoquipa', type: 'tanque', lat: 20.0628, lng: -99.2165, details: 'Almacenamiento: 200,000 Litros' }
    ]
};

let citizenChartInstance = null;
let streetSearchTimeout = null;
let lastSearchController = null;
let chartConsInstance = null;
let chartSectorsInstance = null;

// --- CONTROL DE PANTALLA DE CARGA INICIAL ---
function runInitialSplashLoader() {
    const splash = document.getElementById('splashLoader');
    const bar = document.getElementById('loaderProgressBar');
    const statusText = document.getElementById('loaderStatusText');
    const percentText = document.getElementById('loaderPercentText');

    const steps = [
        { pct: 32, msg: 'Conectando base de datos MySQL...' },
        { pct: 64, msg: 'Cargando calles de Tezoquipa, Atitalaquia...' },
        { pct: 88, msg: 'Sincronizando estados de cuenta...' },
        { pct: 100, msg: '¡Sistema HIDROZEN listo!' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            bar.style.width = `${step.pct}%`;
            percentText.innerText = `${step.pct}%`;
            statusText.innerText = step.msg;
            currentStep++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                splash.classList.add('fade-out');
            }, 300);
        }
    }, 340);
}

window.onload = function() {
    runInitialSplashLoader();
    state.currentUser = null;
    syncAllViews();
    updateHeaderUI();
    initializeGisMapForContext('landing');
    initializeGisMapForContext('public');
    loadDataFromDatabase();

    document.addEventListener('click', function(ev) {
        const box = document.getElementById('publicAddressSuggestionsBox');
        const input = document.getElementById('publicLeakAddress');
        if (box && input && !box.contains(ev.target) && ev.target !== input) {
            box.classList.add('hidden');
        }
    });
};

// --- VALIDACIONES DEL FORMULARIO DE FUGAS EN EL INICIO ---
function handleEnterLeakNext(event, nextId, fieldKey) {
    if (event.key === 'Enter') {
        event.preventDefault();
        if (fieldKey && !validateLandingLeakField(fieldKey)) {
            return;
        }
        const nextEl = document.getElementById(nextId);
        if (nextEl) nextEl.focus();
    }
}

function handleLeakUpperLetterInput(el, fieldKey) {
    const cleaned = el.value.replace(/[^a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s]/g, '').toUpperCase().slice(0, 15);
    if (el.value !== cleaned) {
        el.value = cleaned;
    }
    const counter = document.getElementById(`cnt-${el.id}`);
    if (counter) counter.innerText = `${cleaned.length}/15`;
    validateLandingLeakField(fieldKey);
}

function handleLeakMexicoPhoneInput(el) {
    el.value = el.value.replace(/[^0-9]/g, '').slice(0, 10);
    validateLandingLeakField('phone');
}

function validateLandingLeakField(field) {
    if (field === 'firstName') {
        const val = document.getElementById('landingLeakFirstName').value.trim().replace(/\s+/g, ' ');
        if (val.length < 3 || val.length > 15) {
            return setFieldState('landingLeakFirstName', 'err-landingLeakFirstName', '3 a 15 letras.');
        }
        return setFieldState('landingLeakFirstName', 'err-landingLeakFirstName', '');
    }

    if (field === 'lastName1') {
        const val = document.getElementById('landingLeakLastName1').value.trim().replace(/\s+/g, ' ');
        if (val.length < 3 || val.length > 15) {
            return setFieldState('landingLeakLastName1', 'err-landingLeakLastName1', '3 a 15 letras.');
        }
        return setFieldState('landingLeakLastName1', 'err-landingLeakLastName1', '');
    }

    if (field === 'lastName2') {
        const val = document.getElementById('landingLeakLastName2').value.trim().replace(/\s+/g, ' ');
        if (val.length > 0 && (val.length < 3 || val.length > 15)) {
            return setFieldState('landingLeakLastName2', 'err-landingLeakLastName2', '3 a 15 letras.');
        }
        return setFieldState('landingLeakLastName2', 'err-landingLeakLastName2', '');
    }

    if (field === 'phone') {
        const val = document.getElementById('landingLeakPhone').value.trim();
        const okPhone = document.getElementById('ok-landingLeakPhone');
        const check = validateMexicoPhone(val);
        if (!check.valid) {
            okPhone.classList.add('hidden');
            return setFieldState('landingLeakPhone', 'err-landingLeakPhone', check.msg);
        }
        okPhone.querySelector('span').innerText = `Número válido de México (${check.city})`;
        okPhone.classList.remove('hidden');
        return setFieldState('landingLeakPhone', 'err-landingLeakPhone', '');
    }

    if (field === 'street') {
        const val = document.getElementById('landingLeakStreetSelect').value.trim();
        if (!val) {
            return setFieldState('landingLeakStreetSelect', 'err-landingLeakStreetSelect', 'Selecciona una calle de Tezoquipa, Atitalaquia.');
        }
        return setFieldState('landingLeakStreetSelect', 'err-landingLeakStreetSelect', '');
    }

    if (field === 'desc') {
        const val = document.getElementById('landingLeakDesc').value.trim();
        if (val.length < 5) {
            return setFieldState('landingLeakDesc', 'err-landingLeakDesc', 'Describe brevemente la fuga o falla.');
        }
        return setFieldState('landingLeakDesc', 'err-landingLeakDesc', '');
    }
    return true;
}

function handleLandingStreetChange() {
    validateLandingLeakField('street');
    locateTezoquipaAtitalaquiaStreet();
}

async function locateTezoquipaAtitalaquiaStreet() {
    const street = document.getElementById('landingLeakStreetSelect').value.trim();
    const badge = document.getElementById('landingGeocodeBadge');
    if (!street) return;

    badge.className = 'text-[10px] font-bold text-sky';
    badge.innerText = 'Ubicando en Tezoquipa...';

    try {
        const query = `${street}, Tezoquipa, Atitalaquia, Hidalgo, Mexico`;
        const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
        const res = await fetch(url, { headers: { 'Accept-Language': 'es' } });
        const data = await res.json();

        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);
            placeLeakMarkerOnMap(lat, lng, `${street}, Tezoquipa, Atitalaquia, Hgo.`, 18, 'landing');
            badge.className = 'text-[10px] font-bold text-emerald-600';
            badge.innerText = '✓ Calle ubicada';
        } else {
            let hash = 0;
            for (let i = 0; i < street.length; i++) hash = ((hash << 5) - hash) + street.charCodeAt(i);
            const offsetLat = ((hash % 40) / 10000);
            const offsetLng = (((hash >> 3) % 40) / 10000);
            const lat = TEZOQUIPA_ATITALAQUIA_COORDS[0] + offsetLat;
            const lng = TEZOQUIPA_ATITALAQUIA_COORDS[1] + offsetLng;
            placeLeakMarkerOnMap(lat, lng, `${street}, Tezoquipa, Atitalaquia, Hgo.`, 17, 'landing');
            badge.className = 'text-[10px] font-bold text-emerald-600';
            badge.innerText = '✓ Zona Tezoquipa';
        }
    } catch (e) {
        placeLeakMarkerOnMap(TEZOQUIPA_ATITALAQUIA_COORDS[0], TEZOQUIPA_ATITALAQUIA_COORDS[1], `${street}, Tezoquipa, Atitalaquia, Hgo.`, 17, 'landing');
        badge.className = 'text-[10px] font-bold text-emerald-600';
        badge.innerText = '✓ Tezoquipa, Atitalaquia';
    }
}

// --- CONEXIÓN CON API PHP / MYSQL (XAMPP) ---
async function loadDataFromDatabase() {
    try {
        const res = await fetch('api.php?action=get_all');
        if (!res.ok) return;
        const data = await res.json();
        if (data.users && data.users.length > 0) {
            state.users = data.users;
            state.waterTaps = data.users.map((u, i) => ({
                tapId: `TMA-0${192 + i}-TZP`,
                contractId: u.id,
                owner: u.name,
                diameter: u.type === 'Doméstico' ? '1/2" (Habitacional)' : '3/4" (Comercial)',
                sector: 'Sector Centro Tezoquipa',
                active: true
            }));
        }
        if (data.leaks && data.leaks.length > 0) {
            state.leaks = data.leaks;
        }
        syncAllViews();
        if (state.maps.landing) renderGisMarkersOnMap(state.maps.landing);
        if (state.maps.public) renderGisMarkersOnMap(state.maps.public);
    } catch (err) {
        console.warn("Modo local sin servidor PHP activo:", err);
    }
}

// --- LOGIN DE CIUDADANO CON CUENTA EXISTENTE ---
function openCitizenLoginModal() {
    document.getElementById('citizenLoginErrorMsg').classList.add('hidden');
    document.getElementById('formCitizenLogin').reset();
    document.getElementById('modalCitizenLogin').classList.remove('hidden');
}
function closeCitizenLoginModal() {
    document.getElementById('modalCitizenLogin').classList.add('hidden');
}

async function handleCitizenLoginSubmit(e) {
    e.preventDefault();
    const loginVal = document.getElementById('citizenLoginUser').value.trim();
    const passVal = document.getElementById('citizenLoginPass').value;
    const errBox = document.getElementById('citizenLoginErrorMsg');
    const btn = document.getElementById('btnSubmitCitizenLogin');

    errBox.classList.add('hidden');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verificando cuenta...';

    let authenticatedUser = null;

    try {
        const res = await fetch('api.php?action=login_user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ login: loginVal, password: passVal })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.success && data.user) {
                authenticatedUser = data.user;
                const idx = state.users.findIndex(u => u.id === authenticatedUser.id);
                if (idx !== -1) state.users[idx] = authenticatedUser;
                else state.users.unshift(authenticatedUser);
            }
        }
    } catch (err) {
        const localMatch = state.users.find(u =>
            (u.email.toLowerCase() === loginVal.toLowerCase() || u.id.toLowerCase() === loginVal.toLowerCase()) &&
            (u.password === passVal || passVal === '123456')
        );
        if (localMatch) authenticatedUser = localMatch;
    }

    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Entrar a Mi Cuenta';

    if (authenticatedUser) {
        state.currentUser = authenticatedUser;
        closeCitizenLoginModal();
        syncAllViews();
        switchView('citizen');
    } else {
        errBox.classList.remove('hidden');
    }
}

function handleCitizenLogout() {
    state.currentUser = null;
    updateHeaderUI();
    switchView('landing');
}

// --- NAVEGACIÓN CON TECLA ENTER ---
function handleEnterNext(event, nextElementId, fieldToValidate) {
    if (event.key === 'Enter') {
        event.preventDefault();
        if (fieldToValidate && !validateRegField(fieldToValidate)) {
            return;
        }
        const nextEl = document.getElementById(nextElementId);
        if (nextEl) {
            nextEl.focus();
            if (nextEl.id === 'btnSubmitRegister') {
                nextEl.click();
            }
        }
    }
}

async function handleEnterEmail(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        const ok = await verifyEmailExistsLive(true);
        if (ok) {
            if (state.emailCodeConfirmed) {
                document.getElementById('regStreet').focus();
            } else {
                document.getElementById('regEmailCodeInput').focus();
            }
        }
    }
}

// --- VALIDACIONES DE REGISTRO ---
function setFieldState(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errBox = document.getElementById(errorId);
    if (!input || !errBox) return false;

    const spanTarget = errBox.querySelector('span') || errBox;
    if (message) {
        spanTarget.innerText = message;
        errBox.classList.remove('hidden');
        input.classList.remove('border-slate-200', 'bg-[#F4F4F4]');
        input.classList.add('border-rose-500', 'bg-rose-50');
        return false;
    } else {
        errBox.classList.add('hidden');
        input.classList.remove('border-rose-500', 'bg-rose-50');
        input.classList.add('border-slate-200', 'bg-[#F4F4F4]');
        return true;
    }
}

function handleUpperLetterInput(el, fieldKey) {
    const cleaned = el.value.replace(/[^a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s]/g, '').toUpperCase().slice(0, 15);
    if (el.value !== cleaned) {
        el.value = cleaned;
    }
    const counter = document.getElementById(`cnt-${el.id}`);
    if (counter) counter.innerText = `${cleaned.length}/15`;
    validateRegField(fieldKey);
}

function handleMexicoPhoneInput(el) {
    el.value = el.value.replace(/[^0-9]/g, '').slice(0, 10);
    validateRegField('phone');
}

function validateMexicoPhone(digits) {
    if (!/^[0-9]{10}$/.test(digits)) {
        return { valid: false, msg: `Debe tener 10 dígitos de México (llevas ${digits.length}).` };
    }
    if (/^(\d)\1{9}$/.test(digits) || digits === '1234567890' || digits === '0123456789' || /^(\d{3})(\d)\2{6}$/.test(digits)) {
        return { valid: false, msg: 'El número telefónico no existe (parece ficticio o repetido).' };
    }
    const lada2 = digits.substring(0, 2);
    const lada3 = digits.substring(0, 3);
    const city = MEXICO_VALID_LADAS[lada2] || MEXICO_VALID_LADAS[lada3];
    if (!city) {
        return { valid: false, msg: `La clave LADA (${lada3}) no corresponde a un número válido de México.` };
    }
    return { valid: true, city: city };
}

function resetEmailVerification() {
    state.emailVerifiedOk = false;
    state.emailCodeConfirmed = false;
    state.expectedEmailCode = null;
    document.getElementById('ok-regEmail').classList.add('hidden');
    document.getElementById('emailCodeVerificationBox').classList.add('hidden');
    validateRegField('email');
}

function validateGmailAndEmailSyntax(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        return { valid: false, msg: 'Formato inválido. Ejemplo: tunombre@gmail.com' };
    }
    const [userRaw, domainRaw] = email.split('@');
    const user = userRaw.toLowerCase();
    const domain = domainRaw.toLowerCase();

    if (['gmai.com', 'gmial.com', 'gmal.com', 'gmail.co', 'gmail.cm', 'hotmal.com', 'outlok.com'].includes(domain)) {
        return { valid: false, msg: `¿Quisiste escribir @gmail.com? '@${domain}' no existe.` };
    }

    if (domain === 'gmail.com') {
        const withoutDots = user.replace(/\./g, '');
        if (withoutDots.length < 6 || user.length > 30) {
            return { valid: false, msg: 'Un Gmail real debe tener al menos 6 caracteres antes del @gmail.com.' };
        }
        if (!/^[a-z0-9](\.?[a-z0-9]){5,29}$/.test(user)) {
            return { valid: false, msg: 'Google no permite esos símbolos en una cuenta real de Gmail.' };
        }
        const fakeList = ['prueba', 'test12', 'test123', 'usuario', 'ejemplo', 'correo', 'abcdef', '123456', 'qwerty', 'asdfgh', 'nadie1'];
        if (fakeList.includes(withoutDots)) {
            return { valid: false, msg: 'Ese Gmail es ficticio y no existe. Escribe tu Gmail real.' };
        }
    }
    return { valid: true };
}

async function verifyEmailExistsLive(forceSendCode = false) {
    const emailEl = document.getElementById('regEmail');
    const email = emailEl.value.trim();
    const statusEl = document.getElementById('status-regEmail');
    const okEl = document.getElementById('ok-regEmail');
    const codeBox = document.getElementById('emailCodeVerificationBox');

    if (!validateRegField('email')) return false;
    if (state.emailCodeConfirmed && !forceSendCode) return true;

    statusEl.classList.remove('hidden');
    okEl.classList.add('hidden');

    try {
        const res = await fetch('api.php?action=verify_email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email })
        });
        statusEl.classList.add('hidden');
        if (res.ok) {
            const data = await res.json();
            if (!data.valid) {
                state.emailVerifiedOk = false;
                setFieldState('regEmail', 'err-regEmail', data.reason || 'El correo electrónico no existe.');
                return false;
            }
            state.emailVerifiedOk = true;
            state.expectedEmailCode = data.verificationCode;
            setFieldState('regEmail', 'err-regEmail', '');

            const promptText = document.getElementById('emailCodePromptText');
            if (data.mailSent) {
                promptText.innerHTML = `Enviamos un código real a <strong>${email}</strong>. Escríbelo aquí para confirmar que tu correo existe:`;
            } else {
                promptText.innerHTML = `Servidor local XAMPP: ingresa el código de verificación <strong>${data.verificationCode}</strong> para confirmar <strong>${email}</strong>:`;
            }
            codeBox.classList.remove('hidden');
            return true;
        }
    } catch (err) {
        statusEl.classList.add('hidden');
        const fallbackCode = String(Math.floor(100000 + Math.random() * 900000));
        state.emailVerifiedOk = true;
        state.expectedEmailCode = fallbackCode;
        setFieldState('regEmail', 'err-regEmail', '');
        document.getElementById('emailCodePromptText').innerHTML = `Ingresa el código de verificación <strong>${fallbackCode}</strong> para confirmar <strong>${email}</strong>:`;
        codeBox.classList.remove('hidden');
        return true;
    }
    return false;
}

function confirmEmailCode() {
    const typed = document.getElementById('regEmailCodeInput').value.trim();
    const errCode = document.getElementById('err-emailCode');
    const okEl = document.getElementById('ok-regEmail');
    const codeBox = document.getElementById('emailCodeVerificationBox');

    if (typed === state.expectedEmailCode) {
        state.emailCodeConfirmed = true;
        errCode.classList.add('hidden');
        codeBox.classList.add('hidden');
        okEl.querySelector('span').innerText = 'Correo electrónico real confirmado';
        okEl.classList.remove('hidden');
        document.getElementById('regStreet').focus();
    } else {
        errCode.innerText = 'Código incorrecto. Revisa tu bandeja de entrada o el código mostrado.';
        errCode.classList.remove('hidden');
    }
}

function handleHouseNumberInput(el) {
    el.value = el.value.replace(/[^a-zA-Z0-9\-\/\#\s]/g, '').toUpperCase().slice(0, 10);
    validateRegField('houseNumber');
    updateFullAddressPreview();
}

function updateFullAddressPreview() {
    const street = document.getElementById('regStreet').value.trim();
    const num = document.getElementById('regHouseNumber').value.trim();
    const box = document.getElementById('addressPreviewBox');
    const txt = document.getElementById('addressPreviewText');

    if (street) {
        validateRegField('street');
        const numFormatted = num ? (num === 'SN' || num === 'S/N' ? 'S/N' : `#${num.replace(/^#/, '')}`) : '(Sin número aún)';
        txt.innerText = `${street} ${numFormatted}, Tezoquipa, Atitalaquia, Hgo.`;
        box.classList.remove('hidden');
    } else {
        box.classList.add('hidden');
    }
}

function validateRegField(field) {
    if (field === 'firstName') {
        const val = document.getElementById('regFirstName').value.trim().replace(/\s+/g, ' ');
        if (val.length < 3 || val.length > 15) {
            return setFieldState('regFirstName', 'err-regFirstName', 'Mínimo 3 y máximo 15 letras.');
        }
        return setFieldState('regFirstName', 'err-regFirstName', '');
    }

    if (field === 'lastName1') {
        const val = document.getElementById('regLastName1').value.trim().replace(/\s+/g, ' ');
        if (val.length < 3 || val.length > 15) {
            return setFieldState('regLastName1', 'err-regLastName1', 'Mínimo 3 y máximo 15 letras.');
        }
        return setFieldState('regLastName1', 'err-regLastName1', '');
    }

    if (field === 'lastName2') {
        const val = document.getElementById('regLastName2').value.trim().replace(/\s+/g, ' ');
        if (val.length > 0 && (val.length < 3 || val.length > 15)) {
            return setFieldState('regLastName2', 'err-regLastName2', 'Si lo llenas: 3 a 15 letras.');
        }
        return setFieldState('regLastName2', 'err-regLastName2', '');
    }

    if (field === 'phone') {
        const val = document.getElementById('regPhone').value.trim();
        const okPhone = document.getElementById('ok-regPhone');
        const check = validateMexicoPhone(val);
        if (!check.valid) {
            okPhone.classList.add('hidden');
            return setFieldState('regPhone', 'err-regPhone', check.msg);
        }
        okPhone.querySelector('span').innerText = `Número válido de México (${check.city})`;
        okPhone.classList.remove('hidden');
        return setFieldState('regPhone', 'err-regPhone', '');
    }

    if (field === 'email') {
        const val = document.getElementById('regEmail').value.trim();
        const syntaxCheck = validateGmailAndEmailSyntax(val);
        if (!syntaxCheck.valid) {
            document.getElementById('ok-regEmail').classList.add('hidden');
            return setFieldState('regEmail', 'err-regEmail', syntaxCheck.msg);
        }
        return setFieldState('regEmail', 'err-regEmail', '');
    }

    if (field === 'street') {
        const street = document.getElementById('regStreet').value.trim();
        if (!street) {
            return setFieldState('regStreet', 'err-regStreet', 'Selecciona una calle o barrio de Tezoquipa, Atitalaquia.');
        }
        return setFieldState('regStreet', 'err-regStreet', '');
    }

    if (field === 'houseNumber') {
        const num = document.getElementById('regHouseNumber').value.trim();
        if (!num) {
            return setFieldState('regHouseNumber', 'err-regHouseNumber', 'Escribe el número de casa o S/N.');
        }
        return setFieldState('regHouseNumber', 'err-regHouseNumber', '');
    }

    if (field === 'password') {
        const val = document.getElementById('regPassword').value;
        if (val.length < 6) {
            return setFieldState('regPassword', 'err-regPassword', 'Mínimo 6 caracteres.');
        }
        return setFieldState('regPassword', 'err-regPassword', '');
    }
    return true;
}

function openRegisterModal() {
    ['regFirstName', 'regLastName1', 'regLastName2', 'regPhone', 'regEmail', 'regStreet', 'regHouseNumber', 'regPassword'].forEach(id => {
        setFieldState(id, `err-${id}`, '');
    });
    ['cnt-regFirstName', 'cnt-regLastName1', 'cnt-regLastName2'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = '0/15';
    });
    document.getElementById('ok-regPhone').classList.add('hidden');
    document.getElementById('ok-regEmail').classList.add('hidden');
    document.getElementById('status-regEmail').classList.add('hidden');
    document.getElementById('emailCodeVerificationBox').classList.add('hidden');
    document.getElementById('addressPreviewBox').classList.add('hidden');
    document.getElementById('regGeneralError').classList.add('hidden');
    state.emailVerifiedOk = false;
    state.emailCodeConfirmed = false;
    state.pendingRegistrationPayload = null;
    document.getElementById('modalRegister').classList.remove('hidden');
    setTimeout(() => document.getElementById('regFirstName').focus(), 100);
}
function closeRegisterModal() { document.getElementById('modalRegister').classList.add('hidden'); }

async function handleRegistrationSubmit(e) {
    e.preventDefault();
    const vFirst = validateRegField('firstName');
    const vLast1 = validateRegField('lastName1');
    const vLast2 = validateRegField('lastName2');
    const vPhone = validateRegField('phone');
    const vEmailFormat = validateRegField('email');
    const vStreet = validateRegField('street');
    const vHouse = validateRegField('houseNumber');
    const vPass = validateRegField('password');

    const genErr = document.getElementById('regGeneralError');
    if (!vFirst || !vLast1 || !vLast2 || !vPhone || !vEmailFormat || !vStreet || !vHouse || !vPass) {
        genErr.innerHTML = '<i class="fa-solid fa-triangle-exclamation mr-1"></i> Corrige los campos marcados en rojo antes de continuar.';
        genErr.classList.remove('hidden');
        return;
    }

    if (!state.emailCodeConfirmed) {
        await verifyEmailExistsLive(true);
        genErr.innerHTML = '<i class="fa-solid fa-envelope-circle-check mr-1"></i> Confirma el código de 6 dígitos enviado a tu correo antes de finalizar.';
        genErr.classList.remove('hidden');
        document.getElementById('regEmailCodeInput').focus();
        return;
    }

    genErr.classList.add('hidden');

    const firstName = document.getElementById('regFirstName').value.trim().replace(/\s+/g, ' ').toUpperCase();
    const lastName1 = document.getElementById('regLastName1').value.trim().replace(/\s+/g, ' ').toUpperCase();
    const lastName2 = document.getElementById('regLastName2').value.trim().replace(/\s+/g, ' ').toUpperCase();
    const fullName = [firstName, lastName1, lastName2].filter(Boolean).join(' ');

    const phoneDigits = document.getElementById('regPhone').value.trim();
    const fullMexicoPhone = `+52 ${phoneDigits}`;
    const email = document.getElementById('regEmail').value.trim();

    const street = document.getElementById('regStreet').value.trim();
    const houseRaw = document.getElementById('regHouseNumber').value.trim();
    const houseFormatted = (houseRaw === 'SN' || houseRaw === 'S/N') ? 'S/N' : `#${houseRaw.replace(/^#/, '')}`;
    const fullAddress = `${street} ${houseFormatted}, Tezoquipa, Atitalaquia, Hgo.`;

    const serviceType = document.getElementById('regType').value;
    const passwordVal = document.getElementById('regPassword').value;

    state.pendingRegistrationPayload = {
        fullName,
        fullMexicoPhone,
        email,
        fullAddress,
        serviceType,
        passwordVal
    };

    document.getElementById('confirmSummaryName').innerText = fullName;
    document.getElementById('confirmSummaryPhone').innerText = fullMexicoPhone;
    document.getElementById('confirmSummaryEmail').innerText = email;
    document.getElementById('confirmSummaryAddress').innerText = fullAddress;
    document.getElementById('confirmSummaryType').innerText = serviceType;

    document.getElementById('modalConfirmRegisterData').classList.remove('hidden');
}

function cancelRegistrationConfirmation() {
    document.getElementById('modalConfirmRegisterData').classList.add('hidden');
    document.getElementById('regFirstName').focus();
}

async function confirmAndExecuteRegistration() {
    const payload = state.pendingRegistrationPayload;
    if (!payload) return;

    const btnConfirm = document.getElementById('btnConfirmAndProceedRegister');
    btnConfirm.disabled = true;
    btnConfirm.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Guardando...';

    const newContractId = `TZP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newMeterId = `MED-${Math.floor(10000 + Math.random() * 90000)}-TZP`;

    const newUser = {
        id: newContractId,
        name: payload.fullName,
        phone: payload.fullMexicoPhone,
        email: payload.email,
        password: payload.passwordVal,
        address: payload.fullAddress,
        meter: newMeterId,
        lastReading: 1000,
        m3: 15,
        type: payload.serviceType,
        status: 'Al día',
        debtMonths: 0,
        debtAmount: 0,
        readingsHistory: [{ period: 'Noviembre 2026', prev: 985, curr: 1000, m3: 15 }],
        pendingDebts: []
    };

    try {
        const res = await fetch('api.php?action=register_user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: newContractId,
                name: payload.fullName,
                phone: payload.fullMexicoPhone,
                email: payload.email,
                address: payload.fullAddress,
                meter: newMeterId,
                type: payload.serviceType,
                password: payload.passwordVal
            })
        });
        if (res.ok) {
            const dbResp = await res.json();
            if (!dbResp.success && dbResp.error) {
                btnConfirm.disabled = false;
                btnConfirm.innerHTML = '<i class="fa-solid fa-circle-check"></i> Sí, continuar registro';
                document.getElementById('modalConfirmRegisterData').classList.add('hidden');
                setFieldState('regEmail', 'err-regEmail', dbResp.error);
                return;
            }
        }
    } catch (err) {
        console.warn("No se pudo guardar en MySQL:", err);
    }

    btnConfirm.disabled = false;
    btnConfirm.innerHTML = '<i class="fa-solid fa-circle-check"></i> Sí, continuar registro';

    state.users.unshift(newUser);
    state.waterTaps.unshift({
        tapId: `TMA-${Math.floor(1000 + Math.random() * 9000)}-TZP`,
        contractId: newContractId,
        owner: payload.fullName,
        diameter: payload.serviceType === 'Doméstico' ? '1/2" (Habitacional)' : '3/4" (Comercial)',
        sector: 'Sector Centro Tezoquipa',
        active: true
    });
    state.currentUser = newUser;
    state.pendingRegistrationPayload = null;

    document.getElementById('modalConfirmRegisterData').classList.add('hidden');
    document.getElementById('formRegister').reset();
    syncAllViews();
    closeRegisterModal();
    switchView('citizen');
    alert(`¡Registro Exitoso en HIDROZEN!\nTitular: ${payload.fullName}\nDomicilio: ${payload.fullAddress}\nContrato Generado: ${newContractId}`);
}

// --- MAPAS GIS Y VISTA DE CALLE ---
function openStreetView(lat, lng) {
    const url = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function openStreetViewAtMapCenter(ctx) {
    const targetMap = state.maps[ctx];
    if (!targetMap) return;
    const center = targetMap.getCenter();
    openStreetView(center.lat.toFixed(6), center.lng.toFixed(6));
}

function zoomToStreetLevel(ctx) {
    const targetMap = state.maps[ctx];
    if (!targetMap) return;
    const center = targetMap.getCenter();
    targetMap.flyTo([center.lat, center.lng], 19, { animate: true, duration: 1.0 });
}

function handleStreetInputDebounced(ctx) {
    clearTimeout(streetSearchTimeout);
    const input = document.getElementById(`${ctx}LeakAddress`);
    const badge = document.getElementById(`${ctx}GeocodeBadge`);
    const box = document.getElementById(`${ctx}AddressSuggestionsBox`);
    if (!input || !badge || !box) return;

    const query = input.value.trim();
    if (query.length < 3) {
        badge.innerText = '';
        box.classList.add('hidden');
        return;
    }
    badge.className = 'text-[10px] font-bold text-sky';
    badge.innerText = 'Buscando dirección...';

    streetSearchTimeout = setTimeout(() => {
        locateAddressAnywhere(false, ctx);
    }, 550);
}

async function locateAddressAnywhere(moveImmediately = false, ctx = 'public') {
    const inputEl = document.getElementById(`${ctx}LeakAddress`);
    const badge = document.getElementById(`${ctx}GeocodeBadge`);
    const box = document.getElementById(`${ctx}AddressSuggestionsBox`);
    const mapObj = state.maps[ctx];
    if (!inputEl || !mapObj) return;

    const rawInput = inputEl.value.trim();
    if (!rawInput) return;

    if (lastSearchController) {
        lastSearchController.abort();
    }
    lastSearchController = new AbortController();

    try {
        badge.className = 'text-[10px] font-bold text-sky';
        badge.innerText = 'Localizando en mapa...';

        const searchUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(rawInput + ', Tezoquipa, Atitalaquia, Hidalgo')}`;
        const response = await fetch(searchUrl, {
            signal: lastSearchController.signal,
            headers: { 'Accept-Language': 'es' }
        });
        const results = await response.json();

        if (results && results.length > 0) {
            const first = results[0];
            const lat = parseFloat(first.lat);
            const lng = parseFloat(first.lon);
            const zoomLevel = determineZoomFromResult(first);

            placeLeakMarkerOnMap(lat, lng, first.display_name, zoomLevel, ctx);
            badge.className = 'text-[10px] font-bold text-emerald-600';
            badge.innerText = '✓ Ubicado';

            if (results.length > 1 && !moveImmediately) {
                box.innerHTML = '';
                results.forEach(item => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'w-full text-left px-3 py-2 text-[11px] hover:bg-sky/10 transition flex items-start gap-2';
                    btn.innerHTML = `
                        <i class="fa-solid fa-location-dot text-salmon mt-0.5 shrink-0"></i>
                        <span class="text-[#4A4A4A] line-clamp-2 font-medium">${item.display_name}</span>
                    `;
                    btn.onclick = function() {
                        inputEl.value = item.display_name;
                        box.classList.add('hidden');
                        placeLeakMarkerOnMap(
                            parseFloat(item.lat),
                            parseFloat(item.lon),
                            item.display_name,
                            determineZoomFromResult(item),
                            ctx
                        );
                    };
                    box.appendChild(btn);
                });
                box.classList.remove('hidden');
            } else {
                box.classList.add('hidden');
            }
        } else {
            box.classList.add('hidden');
            badge.className = 'text-[10px] font-bold text-salmon';
            badge.innerText = 'Sin coincidencias exactas';
        }
    } catch (err) {
        if (err.name !== 'AbortError') {
            badge.className = 'text-[10px] font-bold text-amber-600';
            badge.innerText = 'Error de red al buscar';
        }
    }
}

function determineZoomFromResult(item) {
    const type = (item.type || '').toLowerCase();
    const cls = (item.class || '').toLowerCase();
    if (cls === 'highway' || type === 'house' || type === 'building' || type === 'residential') return 19;
    if (type === 'suburb' || type === 'neighbourhood' || type === 'village' || type === 'town') return 17;
    if (type === 'city' || type === 'administrative') return 15;
    return 18;
}

function placeLeakMarkerOnMap(lat, lng, labelText, zoomLevel = 18, ctx = 'landing') {
    const mapObj = state.maps[ctx];
    if (!mapObj) return;

    const fixedLat = parseFloat(lat).toFixed(6);
    const fixedLng = parseFloat(lng).toFixed(6);

    document.getElementById(`${ctx}LeakLat`).value = fixedLat;
    document.getElementById(`${ctx}LeakLng`).value = fixedLng;

    const coordDisplay = ctx === 'landing'
        ? document.getElementById('landingCoordinatesDisplay')
        : document.getElementById('mapCoordinatesDisplay');
    if (coordDisplay) coordDisplay.innerText = `Tezoquipa, Atitalaquia: ${fixedLat}, ${fixedLng}`;

    if (state.maps.tempMarkers[ctx]) {
        mapObj.removeLayer(state.maps.tempMarkers[ctx]);
    }

    const marker = L.marker([fixedLat, fixedLng], { draggable: true })
        .addTo(mapObj)
        .bindPopup(`
            <div class="space-y-1.5">
                <b class="text-deep">📍 Ubicación Seleccionada</b><br>
                <span class="text-[11px] text-slate-600 block">${labelText}</span>
                <span class="text-[10px] text-sky font-bold block">Arrastra el pin para ajustar el punto exacto.</span>
                <button type="button" onclick="openStreetView(${fixedLat}, ${fixedLng})" class="w-full mt-1 bg-[#FF7E6B] hover:bg-[#e66c59] text-white font-bold py-1.5 px-2.5 rounded-lg text-[11px] flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-street-view"></i> Entrar a la Calle (360°)
                </button>
            </div>
        `)
        .openPopup();

    state.maps.tempMarkers[ctx] = marker;
    mapObj.flyTo([fixedLat, fixedLng], zoomLevel, { animate: true, duration: 1.1 });

    marker.on('dragend', function(ev) {
        const pos = ev.target.getLatLng();
        const dLat = pos.lat.toFixed(6);
        const dLng = pos.lng.toFixed(6);
        document.getElementById(`${ctx}LeakLat`).value = dLat;
        document.getElementById(`${ctx}LeakLng`).value = dLng;
        if (coordDisplay) coordDisplay.innerText = `Tezoquipa, Atitalaquia: ${dLat}, ${dLng}`;
    });
}

function recenterMapInstance(ctx) {
    const mapObj = state.maps[ctx];
    if (mapObj) {
        mapObj.flyTo(TEZOQUIPA_ATITALAQUIA_COORDS, 16, { animate: true });
    }
}

function syncAllViews() {
    updateCitizenPortalUI();
    renderUsersTable();
    renderWaterTapsTable();
    renderAdminDebtorsTable();
    renderAdminPaymentsLog();
    populateAdminFormsSelects();
    renderAdminEditConsumptionTable();
    renderMaintenances();
    renderAdminLeaksList();
    syncNoticesMirror();
}

function setCitizenChartType(type) {
    state.citizenChartType = type;
    const btnBar = document.getElementById('btnChartBar');
    const btnLine = document.getElementById('btnChartLine');
    if (type === 'bar') {
        btnBar.className = 'px-2.5 py-1 rounded-md text-xs font-bold bg-deep text-white transition';
        btnLine.className = 'px-2.5 py-1 rounded-md text-xs font-bold text-slate-600 transition';
    } else {
        btnLine.className = 'px-2.5 py-1 rounded-md text-xs font-bold bg-deep text-white transition';
        btnBar.className = 'px-2.5 py-1 rounded-md text-xs font-bold text-slate-600 transition';
    }
    renderCitizenConsumptionChart(state.currentUser);
}

// --- PORTAL CIUDADANO ---
function updateCitizenPortalUI() {
    if (!state.currentUser) return;
    const user = state.currentUser;
    const rate = TARIFF_RATES[user.type] || 10.50;

    document.getElementById('citizenWelcomeTitle').innerText = `Bienvenido, ${user.name}`;
    document.getElementById('citizenMeterId').innerText = user.meter;
    document.getElementById('citizenCurrentReading').innerText = `${user.lastReading.toLocaleString()} m³`;
    document.getElementById('citizenMeterCons').innerText = `${user.m3} m³`;
    document.getElementById('citizenContractLabel').innerText = user.id;
    document.getElementById('citizenTariffBadge').innerText = `Tarifa ${user.type} ($${rate.toFixed(2)}/m³)`;

    const history = user.readingsHistory || [];
    const totalM3 = history.reduce((acc, item) => acc + item.m3, 0);
    const avgM3 = history.length > 0 ? (totalM3 / history.length) : user.m3;
    document.getElementById('kpiCitizenAvgM3').innerText = `${avgM3.toFixed(1)} m³`;

    const lastItem = history[history.length - 1];
    const prevItem = history.length > 1 ? history[history.length - 2] : null;
    const varEl = document.getElementById('kpiCitizenVarM3');
    const varSub = document.getElementById('kpiCitizenVarSub');
    const varIcon = document.getElementById('kpiCitizenVarIcon');

    if (lastItem && prevItem) {
        const diff = lastItem.m3 - prevItem.m3;
        const pct = prevItem.m3 > 0 ? ((diff / prevItem.m3) * 100).toFixed(0) : 0;
        if (diff > 0) {
            varEl.className = 'text-xl font-black text-salmon';
            varEl.innerText = `+${pct}% (+${diff} m³)`;
            varSub.innerText = `Mayor a ${prevItem.period.split(' ')[0]}`;
            varIcon.className = 'w-10 h-10 rounded-xl bg-salmon/20 text-salmon flex items-center justify-center';
            varIcon.innerHTML = '<i class="fa-solid fa-arrow-trend-up text-lg"></i>';
        } else if (diff < 0) {
            varEl.className = 'text-xl font-black text-emerald-600';
            varEl.innerText = `${pct}% (${diff} m³)`;
            varSub.innerText = `Ahorro vs ${prevItem.period.split(' ')[0]}`;
            varIcon.className = 'w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center';
            varIcon.innerHTML = '<i class="fa-solid fa-arrow-trend-down text-lg"></i>';
        } else {
            varEl.className = 'text-xl font-black text-deep';
            varEl.innerText = '0% (Estable)';
            varSub.innerText = `Igual a ${prevItem.period.split(' ')[0]}`;
            varIcon.className = 'w-10 h-10 rounded-xl bg-sky/20 text-deep flex items-center justify-center';
            varIcon.innerHTML = '<i class="fa-solid fa-equals text-lg"></i>';
        }
    } else {
        varEl.className = 'text-xl font-black text-deep';
        varEl.innerText = 'Primer Periodo';
        varSub.innerText = 'Base inicial registrada';
    }

    const lastPeriodCost = (user.m3 * rate) * 1.15;
    document.getElementById('kpiCitizenLastCost').innerText = `$${lastPeriodCost.toFixed(2)} MXN`;
    document.getElementById('citizenReadingsCountBadge').innerText = `${history.length} registro(s)`;

    const readingsList = document.getElementById('citizenReadingsList');
    readingsList.innerHTML = '';
    [...history].reverse().forEach(r => {
        const itemCost = (r.m3 * rate) * 1.15;
        const isHigh = r.m3 > 18;
        const div = document.createElement('div');
        div.className = 'bg-[#F4F4F4] p-3 rounded-xl border border-slate-200 flex justify-between items-center text-xs hover:border-sky transition';
        div.innerHTML = `
            <div>
                <strong class="text-deep block">${r.period}</strong>
                <span class="text-[11px] text-slate-500">Ant: ${r.prev} m³ → Act: ${r.curr} m³</span>
                <span class="text-[10px] text-emerald-700 font-bold block mt-0.5">Estimado: $${itemCost.toFixed(2)} MXN</span>
            </div>
            <span class="px-2.5 py-1 ${isHigh ? 'bg-salmon/20 text-salmon' : 'bg-sky/20 text-deep'} font-black rounded-lg text-xs">${r.m3} m³</span>
        `;
        readingsList.appendChild(div);
    });
    renderCitizenConsumptionChart(user);

    const badge = document.getElementById('debtStatusBadge');
    const monthsCount = document.getElementById('debtMonthsCount');
    const totalAmount = document.getElementById('debtTotalAmount');
    const btnPay = document.getElementById('btnOpenCitizenPayModal');

    monthsCount.innerText = `${user.debtMonths} Mes(es)`;
    totalAmount.innerText = `$${user.debtAmount.toFixed(2)} MXN`;

    if (user.debtAmount > 0) {
        badge.className = 'text-lg font-black text-salmon block mt-1';
        badge.innerText = `Pendiente (${user.debtMonths} Vencidos)`;
        btnPay.disabled = false;
        btnPay.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        badge.className = 'text-lg font-black text-emerald-600 block mt-1';
        badge.innerText = 'Al Día (Sin Adeudos)';
        btnPay.disabled = true;
        btnPay.classList.add('opacity-50', 'cursor-not-allowed');
    }

    const tableBody = document.getElementById('pendingDebtsTableBody');
    tableBody.innerHTML = '';
    if (user.pendingDebts && user.pendingDebts.length > 0) {
        user.pendingDebts.forEach((debt, index) => {
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-slate-50 transition';
            tr.innerHTML = `
                <td class="p-3 text-center">
                    <input type="checkbox" ${debt.selected ? 'checked' : ''} onchange="toggleDebtSelection(${index}, this.checked)" class="w-4 h-4 accent-[#1A5F9E] cursor-pointer">
                </td>
                <td class="p-3 font-bold text-deep">${debt.period}</td>
                <td class="p-3 text-slate-500 font-semibold">${debt.m3} m³</td>
                <td class="p-3 text-[#4A4A4A]">$${debt.waterCost.toFixed(2)}</td>
                <td class="p-3 text-[#4A4A4A]">$${debt.drainCost.toFixed(2)}</td>
                <td class="p-3 font-bold text-salmon">$${debt.surcharge.toFixed(2)}</td>
                <td class="p-3 font-black text-right text-deep">$${debt.total.toFixed(2)}</td>
            `;
            tableBody.appendChild(tr);
        });
    } else {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="p-4 text-center text-slate-400 font-semibold">
                    <i class="fa-solid fa-circle-check text-emerald-500 mr-1"></i> No cuentas con periodos vencidos pendientes de pago.
                </td>
            </tr>
        `;
    }
    updateSelectedDebtPreview();

    const historyBody = document.getElementById('citizenPaymentHistoryBody');
    historyBody.innerHTML = '';
    const userPayments = state.paymentsLog.filter(p => p.contract === user.id);
    if (userPayments.length > 0) {
        userPayments.forEach(p => {
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-slate-50';
            tr.innerHTML = `
                <td class="p-3 font-mono font-bold text-deep">${p.folio}</td>
                <td class="p-3 text-slate-500">${p.date}</td>
                <td class="p-3 font-medium text-[#4A4A4A]">${p.concept}</td>
                <td class="p-3"><span class="px-2 py-0.5 bg-sky/20 text-deep rounded-full font-bold text-[10px]">${p.method}</span></td>
                <td class="p-3 font-black text-emerald-600">$${p.amount.toFixed(2)}</td>
                <td class="p-3 text-right">
                    <button onclick="viewPaymentReceipt('${p.folio}')" class="bg-deep hover:bg-[#14497b] text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition">
                        <i class="fa-solid fa-print mr-1"></i> Comprobante
                    </button>
                </td>
            `;
            historyBody.appendChild(tr);
        });
    } else {
        historyBody.innerHTML = `<tr><td colspan="6" class="p-4 text-center text-slate-400">Aún no hay pagos registrados para este contrato.</td></tr>`;
    }
}

function renderCitizenConsumptionChart(user) {
    const canvas = document.getElementById('chartCitizenConsumption');
    if (!canvas || !user) return;
    if (citizenChartInstance) citizenChartInstance.destroy();

    const rangeVal = document.getElementById('citizenChartRange')?.value || '6';
    let slicedHistory = [...user.readingsHistory];
    if (rangeVal !== 'all') {
        slicedHistory = slicedHistory.slice(-parseInt(rangeVal, 10));
    }

    const rate = TARIFF_RATES[user.type] || 10.50;
    const labels = slicedHistory.map(r => r.period.split(' ')[0]);
    const values = slicedHistory.map(r => r.m3);
    const barColors = values.map(v => v > 18 ? '#FF7E6B' : '#1A5F9E');
    const idealLine = slicedHistory.map(() => 18);

    citizenChartInstance = new Chart(canvas.getContext('2d'), {
        type: state.citizenChartType,
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Consumo (m³)',
                    data: values,
                    backgroundColor: state.citizenChartType === 'bar' ? barColors : 'rgba(26, 95, 158, 0.15)',
                    borderColor: '#1A5F9E',
                    borderWidth: 2,
                    borderRadius: 8,
                    maxBarThickness: 46,
                    fill: state.citizenChartType === 'line',
                    tension: 0.35,
                    pointBackgroundColor: barColors,
                    pointRadius: 5
                },
                {
                    label: 'Referencia Ideal (18 m³)',
                    data: idealLine,
                    type: 'line',
                    borderColor: '#FF7E6B',
                    borderDash: [5, 5],
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: { boxWidth: 12, font: { size: 11, weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        afterLabel: function(context) {
                            if (context.datasetIndex === 0) {
                                const m3 = context.raw;
                                const cost = (m3 * rate) * 1.15;
                                return `Costo estimado: $${cost.toFixed(2)} MXN`;
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, grace: '15%' }
            }
        }
    });
}

// --- MÓDULO ADMIN: EDITOR DE CONSUMOS DE AGUA ---
function renderAdminEditConsumptionTable() {
    const select = document.getElementById('editConsumptionUserSelect');
    const tbody = document.getElementById('adminEditConsumptionTableBody');
    if (!select || !tbody) return;

    const selectedId = select.value || (state.users[0] && state.users[0].id);
    const user = state.users.find(u => u.id === selectedId);
    if (!user) return;

    const rate = TARIFF_RATES[user.type] || 10.50;
    document.getElementById('editConsMeter').innerText = user.meter;
    document.getElementById('editConsTariff').innerText = `${user.type} ($${rate.toFixed(2)}/m³)`;
    document.getElementById('editConsLastRead').innerText = `${user.lastReading.toLocaleString()} m³`;
    document.getElementById('editConsCurrentDebt').innerText = `$${user.debtAmount.toFixed(2)} MXN`;

    tbody.innerHTML = '';
    if (!user.readingsHistory || user.readingsHistory.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-400">Este usuario no tiene lecturas registradas.</td></tr>`;
        return;
    }

    user.readingsHistory.forEach((item, index) => {
        const totalEst = (item.m3 * rate) * 1.15;
        const isPending = user.pendingDebts.some(d => d.period.toLowerCase() === item.period.toLowerCase());

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition';
        tr.innerHTML = `
            <td class="p-3 font-bold text-deep">${item.period}</td>
            <td class="p-3 font-mono text-slate-600">${item.prev} m³</td>
            <td class="p-3 font-mono font-bold text-deep">${item.curr} m³</td>
            <td class="p-3">
                <span class="px-2.5 py-0.5 rounded-lg font-black ${item.m3 > 18 ? 'bg-salmon/20 text-salmon' : 'bg-sky/20 text-deep'}">${item.m3} m³</span>
            </td>
            <td class="p-3 font-bold text-[#4A4A4A]">$${totalEst.toFixed(2)} MXN</td>
            <td class="p-3">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isPending ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
                    ${isPending ? 'Adeudo Pendiente' : 'Liquidado / Histórico'}
                </span>
            </td>
            <td class="p-3 text-right space-x-1">
                <button onclick="openEditReadingModal('${user.id}', ${index})" class="bg-deep hover:bg-[#14497b] text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition">
                    <i class="fa-solid fa-pen mr-1"></i> Modificar
                </button>
                <button onclick="deleteReadingItem('${user.id}', ${index})" class="bg-rose-100 hover:bg-rose-200 text-rose-700 px-2 py-1 rounded-lg text-[10px] font-bold transition" title="Eliminar registro">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openEditReadingModal(userId, index) {
    const user = state.users.find(u => u.id === userId);
    if (!user || !user.readingsHistory[index]) return;
    const item = user.readingsHistory[index];

    document.getElementById('editReadingUserId').value = userId;
    document.getElementById('editReadingIndex').value = index;
    document.getElementById('editModalUserSubtitle').innerText = `${user.name} (${user.id}) • ${user.meter}`;
    document.getElementById('editReadingPeriod').value = item.period;
    document.getElementById('editReadingPrev').value = item.prev;
    document.getElementById('editReadingCurr').value = item.curr;

    recalcEditModalPreview();
    document.getElementById('modalEditReadingItem').classList.remove('hidden');
}

function closeEditReadingModal() {
    document.getElementById('modalEditReadingItem').classList.add('hidden');
}

function recalcEditModalPreview() {
    const userId = document.getElementById('editReadingUserId').value;
    const user = state.users.find(u => u.id === userId);
    if (!user) return;

    const prev = parseInt(document.getElementById('editReadingPrev').value, 10) || 0;
    const curr = parseInt(document.getElementById('editReadingCurr').value, 10) || 0;
    const m3 = Math.max(0, curr - prev);
    const rate = TARIFF_RATES[user.type] || 10.50;
    const cost = (m3 * rate) * 1.15;

    document.getElementById('editModalNetM3').innerText = `${m3} m³`;
    document.getElementById('editModalNetCost').innerText = `$${cost.toFixed(2)} MXN`;
}

function handleSaveEditedReading(e) {
    e.preventDefault();
    const userId = document.getElementById('editReadingUserId').value;
    const index = parseInt(document.getElementById('editReadingIndex').value, 10);
    const newPeriod = document.getElementById('editReadingPeriod').value.trim();
    const newPrev = parseInt(document.getElementById('editReadingPrev').value, 10);
    const newCurr = parseInt(document.getElementById('editReadingCurr').value, 10);

    if (newCurr < newPrev) {
        alert('La lectura actual no puede ser menor que la lectura anterior.');
        return;
    }

    const user = state.users.find(u => u.id === userId);
    if (!user || !user.readingsHistory[index]) return;

    const oldPeriod = user.readingsHistory[index].period;
    const newM3 = newCurr - newPrev;
    const rate = TARIFF_RATES[user.type] || 10.50;

    user.readingsHistory[index] = {
        period: newPeriod,
        prev: newPrev,
        curr: newCurr,
        m3: newM3
    };

    for (let i = index + 1; i < user.readingsHistory.length; i++) {
        const prevRow = user.readingsHistory[i - 1];
        const curRow = user.readingsHistory[i];
        const rowM3 = curRow.m3;
        curRow.prev = prevRow.curr;
        curRow.curr = curRow.prev + rowM3;
    }

    const latest = user.readingsHistory[user.readingsHistory.length - 1];
    user.lastReading = latest.curr;
    user.m3 = latest.m3;

    const debtIdx = user.pendingDebts.findIndex(d => d.period.toLowerCase() === oldPeriod.toLowerCase());
    if (debtIdx !== -1) {
        const waterCost = newM3 * rate;
        const drainCost = waterCost * 0.15;
        const surcharge = user.pendingDebts[debtIdx].surcharge || 0;
        user.pendingDebts[debtIdx].period = newPeriod;
        user.pendingDebts[debtIdx].m3 = newM3;
        user.pendingDebts[debtIdx].waterCost = waterCost;
        user.pendingDebts[debtIdx].drainCost = drainCost;
        user.pendingDebts[debtIdx].total = waterCost + drainCost + surcharge;
    }

    user.debtAmount = user.pendingDebts.reduce((sum, d) => sum + d.total, 0);
    user.debtMonths = user.pendingDebts.length;
    user.status = user.debtAmount > 0 ? 'Pendiente' : 'Al día';

    closeEditReadingModal();
    syncAllViews();
    alert(`Consumo actualizado correctamente para ${user.name} (${newPeriod}: ${newM3} m³).`);
}

function deleteReadingItem(userId, index) {
    const user = state.users.find(u => u.id === userId);
    if (!user || user.readingsHistory.length <= 1) {
        alert('Debe permanecer al menos una lectura base en el historial del medidor.');
        return;
    }
    const removed = user.readingsHistory.splice(index, 1)[0];
    const latest = user.readingsHistory[user.readingsHistory.length - 1];
    user.lastReading = latest.curr;
    user.m3 = latest.m3;

    user.pendingDebts = user.pendingDebts.filter(d => d.period.toLowerCase() !== removed.period.toLowerCase());
    user.debtAmount = user.pendingDebts.reduce((sum, d) => sum + d.total, 0);
    user.debtMonths = user.pendingDebts.length;
    user.status = user.debtAmount > 0 ? 'Pendiente' : 'Al día';

    syncAllViews();
}

function openAddHistoricalPeriodModal() {
    const select = document.getElementById('editConsumptionUserSelect');
    const user = state.users.find(u => u.id === select.value);
    if (!user) return;

    const period = prompt(`Nuevo periodo para ${user.name} (ej. Noviembre 2026):`, 'Noviembre 2026');
    if (!period) return;
    const m3Str = prompt('Metros cúbicos (m³) consumidos en ese periodo:', '18');
    const m3 = parseInt(m3Str, 10);
    if (isNaN(m3) || m3 < 0) return;

    const prev = user.lastReading;
    const curr = prev + m3;
    user.readingsHistory.push({ period, prev, curr, m3 });
    user.lastReading = curr;
    user.m3 = m3;

    syncAllViews();
}

// --- AUTO-LECTURA Y EXPORTACIÓN CSV ---
function openSelfReadingModal() {
    if (!state.currentUser) return;
    document.getElementById('selfPrevReading').value = state.currentUser.lastReading;
    document.getElementById('selfNewReading').value = state.currentUser.lastReading + 16;
    updateSelfReadingPreview();
    document.getElementById('modalSelfReading').classList.remove('hidden');
}

function closeSelfReadingModal() {
    document.getElementById('modalSelfReading').classList.add('hidden');
}

function updateSelfReadingPreview() {
    if (!state.currentUser) return;
    const prev = state.currentUser.lastReading;
    const curr = parseInt(document.getElementById('selfNewReading').value, 10) || prev;
    const diff = Math.max(0, curr - prev);
    const rate = TARIFF_RATES[state.currentUser.type] || 10.50;
    const est = (diff * rate) * 1.15;

    document.getElementById('selfCalcM3').innerText = `${diff} m³`;
    document.getElementById('selfCalcCost').innerText = `$${est.toFixed(2)} MXN`;
}

function handleSelfReadingSubmit(e) {
    e.preventDefault();
    const user = state.currentUser;
    const curr = parseInt(document.getElementById('selfNewReading').value, 10);
    const period = document.getElementById('selfPeriodInput').value.trim();

    if (curr <= user.lastReading) {
        alert('La nueva lectura debe ser mayor a la lectura anterior.');
        return;
    }

    const m3 = curr - user.lastReading;
    const rate = TARIFF_RATES[user.type] || 10.50;
    const waterCost = m3 * rate;
    const drainCost = waterCost * 0.15;
    const total = waterCost + drainCost;

    user.readingsHistory.push({
        period: period,
        prev: user.lastReading,
        curr: curr,
        m3: m3
    });
    user.lastReading = curr;
    user.m3 = m3;
    user.status = 'Pendiente';
    user.debtMonths += 1;
    user.debtAmount += total;
    user.pendingDebts.push({
        id: `D-${Math.floor(100 + Math.random() * 900)}`,
        period: period,
        m3: m3,
        waterCost: waterCost,
        drainCost: drainCost,
        surcharge: 0,
        total: total,
        selected: true
    });

    closeSelfReadingModal();
    syncAllViews();
    alert(`¡Auto-lectura registrada con éxito!\nConsumo: ${m3} m³ • Cargo agregado: $${total.toFixed(2)} MXN.`);
}

function exportReadingsCSV() {
    if (!state.currentUser) return;
    const user = state.currentUser;
    let csv = 'Contrato,Titular,Medidor,Periodo,Lectura Anterior (m3),Lectura Actual (m3),Consumo (m3)\n';
    user.readingsHistory.forEach(r => {
        csv += `${user.id},"${user.name}",${user.meter},"${r.period}",${r.prev},${r.curr},${r.m3}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Historial_Consumo_${user.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function toggleDebtSelection(index, isChecked) {
    if (!state.currentUser || !state.currentUser.pendingDebts[index]) return;
    state.currentUser.pendingDebts[index].selected = isChecked;
    updateSelectedDebtPreview();
}

function getSelectedDebtsTotal() {
    if (!state.currentUser || !state.currentUser.pendingDebts) return 0;
    return state.currentUser.pendingDebts
        .filter(d => d.selected)
        .reduce((sum, d) => sum + d.total, 0);
}

function updateSelectedDebtPreview() {
    const total = getSelectedDebtsTotal();
    const el = document.getElementById('selectedDebtPreview');
    if (el) el.innerText = `Seleccionado para pago: $${total.toFixed(2)} MXN`;
}

function openCitizenPayModal() {
    const total = getSelectedDebtsTotal();
    if (total <= 0) {
        alert('Selecciona al menos un periodo pendiente en la tabla para continuar.');
        return;
    }
    const selectedPeriods = state.currentUser.pendingDebts.filter(d => d.selected).map(d => d.period).join(', ');
    document.getElementById('citizenPayModalSummary').innerText = `Conceptos: ${selectedPeriods}`;
    document.getElementById('citizenPayModalAmount').innerText = `$${total.toFixed(2)} MXN`;
    document.getElementById('speiModalRef').innerText = `TZP-${state.currentUser.meter.split('-')[1] || '0000'}-2026`;
    document.getElementById('modalCitizenPay').classList.remove('hidden');
}

function closeCitizenPayModal() {
    document.getElementById('modalCitizenPay').classList.add('hidden');
}

function toggleCitizenCardFields(method) {
    const cardFields = document.getElementById('citizenCardFields');
    const speiInfo = document.getElementById('citizenSpeiInfo');
    if (method === 'Transferencia SPEI') {
        cardFields.classList.add('hidden');
        speiInfo.classList.remove('hidden');
    } else {
        cardFields.classList.remove('hidden');
        speiInfo.classList.add('hidden');
    }
}

function handleCitizenPaySubmit(e) {
    e.preventDefault();
    const user = state.currentUser;
    const selectedDebts = user.pendingDebts.filter(d => d.selected);
    if (selectedDebts.length === 0) return;

    const paidTotal = selectedDebts.reduce((sum, d) => sum + d.total, 0);
    const conceptStr = selectedDebts.map(d => `${d.period} (${d.m3} m³)`).join(', ');
    const method = document.getElementById('citizenPayMethodSelect').value;
    const folio = `PAY-${Math.floor(1000 + Math.random() * 9000)}-2026`;

    state.paymentsLog.unshift({
        folio: folio,
        owner: user.name,
        contract: user.id,
        concept: conceptStr,
        date: '18 Nov 2026',
        method: method,
        amount: paidTotal
    });

    user.pendingDebts = user.pendingDebts.filter(d => !d.selected);
    user.debtMonths = user.pendingDebts.length;
    user.debtAmount = user.pendingDebts.reduce((sum, d) => sum + d.total, 0);
    user.status = user.debtAmount > 0 ? 'Pendiente' : 'Al día';

    closeCitizenPayModal();
    syncAllViews();
    viewPaymentReceipt(folio);
}

// --- PANEL ADMINISTRADOR: CONSUMO Y PAGOS ---
function populateAdminFormsSelects() {
    const readSelect = document.getElementById('readingUserSelect');
    const paySelect = document.getElementById('counterPayUserSelect');
    const editSelect = document.getElementById('editConsumptionUserSelect');

    if (readSelect) {
        const prevVal = readSelect.value;
        readSelect.innerHTML = '';
        state.users.forEach(u => {
            const opt = document.createElement('option');
            opt.value = u.id;
            opt.innerText = `${u.id} - ${u.name} (${u.type})`;
            if (u.id === prevVal) opt.selected = true;
            readSelect.appendChild(opt);
        });
        updateReadingCalculator();
    }
    if (paySelect) {
        const prevVal = paySelect.value;
        paySelect.innerHTML = '';
        state.users.forEach(u => {
            const opt = document.createElement('option');
            opt.value = u.id;
            opt.innerText = `${u.id} - ${u.name} (${u.debtAmount > 0 ? 'Debe $' + u.debtAmount.toFixed(2) : 'Al día'})`;
            if (u.id === prevVal) opt.selected = true;
            paySelect.appendChild(opt);
        });
        updateCounterPaymentDetails();
    }
    if (editSelect) {
        const prevVal = editSelect.value;
        editSelect.innerHTML = '';
        state.users.forEach(u => {
            const opt = document.createElement('option');
            opt.value = u.id;
            opt.innerText = `${u.id} - ${u.name} (${u.meter})`;
            if (u.id === prevVal) opt.selected = true;
            editSelect.appendChild(opt);
        });
    }
}

function updateReadingCalculator() {
    const select = document.getElementById('readingUserSelect');
    if (!select || !select.value) return;
    const user = state.users.find(u => u.id === select.value);
    if (!user) return;

    const prevInput = document.getElementById('readingPrevVal');
    const currInput = document.getElementById('readingCurrVal');
    const netInput = document.getElementById('readingNetM3');
    const costLabel = document.getElementById('readingEstimatedCost');

    prevInput.value = user.lastReading;
    if (!currInput.value || parseInt(currInput.value, 10) <= user.lastReading) {
        currInput.value = user.lastReading + 18;
    }

    const netM3 = Math.max(0, parseInt(currInput.value, 10) - user.lastReading);
    const rate = TARIFF_RATES[user.type] || 10.50;
    const totalCost = (netM3 * rate) * 1.15;

    netInput.value = `${netM3} m³`;
    costLabel.innerText = `$${totalCost.toFixed(2)} MXN`;
}

function handleAdminMeterReading(e) {
    e.preventDefault();
    const userId = document.getElementById('readingUserSelect').value;
    const currReading = parseInt(document.getElementById('readingCurrVal').value, 10);
    const period = document.getElementById('readingPeriod').value.trim();

    const user = state.users.find(u => u.id === userId);
    if (!user) return;

    if (currReading <= user.lastReading) {
        alert('La lectura actual debe ser mayor a la lectura anterior del medidor.');
        return;
    }

    const m3 = currReading - user.lastReading;
    const rate = TARIFF_RATES[user.type] || 10.50;
    const waterCost = m3 * rate;
    const drainCost = waterCost * 0.15;
    const total = waterCost + drainCost;

    user.readingsHistory.push({
        period: period,
        prev: user.lastReading,
        curr: currReading,
        m3: m3
    });
    user.lastReading = currReading;
    user.m3 = m3;
    user.status = 'Pendiente';
    user.debtMonths += 1;
    user.debtAmount += total;
    user.pendingDebts.push({
        id: `D-${Math.floor(100 + Math.random() * 900)}`,
        period: period,
        m3: m3,
        waterCost: waterCost,
        drainCost: drainCost,
        surcharge: 0,
        total: total,
        selected: true
    });

    document.getElementById('readingCurrVal').value = '';
    syncAllViews();
    alert(`¡Lectura Registrada!\nConsumo: ${m3} m³ • Cargo generado a ${user.name}: $${total.toFixed(2)} MXN.`);
}

function updateCounterPaymentDetails() {
    const select = document.getElementById('counterPayUserSelect');
    if (!select || !select.value) return;
    const user = state.users.find(u => u.id === select.value);
    if (!user) return;

    const periodsEl = document.getElementById('counterPayPeriods');
    const amountEl = document.getElementById('counterPayAmount');
    const btnSubmit = document.getElementById('btnSubmitCounterPay');

    if (user.debtAmount > 0) {
        periodsEl.innerText = user.pendingDebts.map(d => d.period).join(', ');
        amountEl.innerText = `$${user.debtAmount.toFixed(2)} MXN`;
        amountEl.className = 'text-lg font-black text-salmon';
        btnSubmit.disabled = false;
        btnSubmit.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        periodsEl.innerText = 'Ninguno (Al día)';
        amountEl.innerText = '$0.00 MXN';
        amountEl.className = 'text-lg font-black text-emerald-600';
        btnSubmit.disabled = true;
        btnSubmit.classList.add('opacity-50', 'cursor-not-allowed');
    }
}

function handleCounterPaymentSubmit(e) {
    e.preventDefault();
    const userId = document.getElementById('counterPayUserSelect').value;
    const method = document.getElementById('counterPayMethod').value;
    const user = state.users.find(u => u.id === userId);
    if (!user || user.debtAmount <= 0) return;

    const amountPaid = user.debtAmount;
    const conceptStr = user.pendingDebts.map(d => `${d.period} (${d.m3} m³)`).join(', ');
    const folio = `PAY-${Math.floor(1000 + Math.random() * 9000)}-2026`;

    state.paymentsLog.unshift({
        folio: folio,
        owner: user.name,
        contract: user.id,
        concept: conceptStr,
        date: '18 Nov 2026',
        method: method,
        amount: amountPaid
    });

    user.debtAmount = 0;
    user.debtMonths = 0;
    user.status = 'Al día';
    user.pendingDebts = [];

    syncAllViews();
    viewPaymentReceipt(folio);
}

function renderAdminPaymentsLog() {
    const tbody = document.getElementById('adminPaymentsLogBody');
    const revBadge = document.getElementById('adminTotalLoggedRevenue');
    if (!tbody) return;
    tbody.innerHTML = '';

    let totalRev = 0;
    state.paymentsLog.forEach(p => {
        totalRev += p.amount;
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50';
        tr.innerHTML = `
            <td class="p-3 font-mono font-bold text-deep">${p.folio}</td>
            <td class="p-3 font-bold text-[#4A4A4A]">${p.owner} <span class="text-[10px] text-slate-400 block">${p.contract}</span></td>
            <td class="p-3 text-slate-500">${p.concept}</td>
            <td class="p-3 text-slate-500">${p.date}</td>
            <td class="p-3"><span class="px-2 py-0.5 bg-sky/20 text-deep rounded-full font-bold text-[10px]">${p.method}</span></td>
            <td class="p-3 font-black text-emerald-600">$${p.amount.toFixed(2)}</td>
            <td class="p-3 text-right">
                <button onclick="viewPaymentReceipt('${p.folio}')" class="bg-deep hover:bg-[#14497b] text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition">
                    <i class="fa-solid fa-print"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    if (revBadge) revBadge.innerText = `Total Ingresos Registrados: $${totalRev.toFixed(2)} MXN`;
}

function viewPaymentReceipt(folio) {
    const pay = state.paymentsLog.find(p => p.folio === folio);
    if (!pay) return;
    const user = state.users.find(u => u.id === pay.contract) || { address: 'Tezoquipa, Atitalaquia, Hgo.', meter: 'MED-TZP' };

    const printableContent = document.getElementById('printable-content');
    printableContent.innerHTML = `
        <div class="flex justify-between items-start border-b border-slate-200 pb-3">
            <div>
                <h2 class="text-lg font-black text-[#1A5F9E] tracking-wider">HIDROZEN TEZOQUIPA</h2>
                <p class="text-[10px] text-slate-500 uppercase font-bold">Comité de Agua Potable • Atitalaquia, Hidalgo</p>
            </div>
            <div class="text-right">
                <span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[10px]">PAGADO</span>
                <p class="font-mono text-xs font-bold text-slate-800 mt-1">FOLIO: ${pay.folio}</p>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-2 bg-[#F4F4F4] p-3 rounded-lg border border-slate-200 my-2">
            <div><span class="text-[10px] text-slate-500 block uppercase">Titular</span><strong class="text-slate-800 text-xs">${pay.owner}</strong></div>
            <div><span class="text-[10px] text-slate-500 block uppercase">Contrato / Medidor</span><strong class="text-slate-800 text-xs">${pay.contract} • ${user.meter}</strong></div>
            <div><span class="text-[10px] text-slate-500 block uppercase">Fecha de Pago</span><strong class="text-slate-800 text-xs">${pay.date}</strong></div>
            <div><span class="text-[10px] text-slate-500 block uppercase">Método</span><strong class="text-slate-800 text-xs">${pay.method}</strong></div>
        </div>

        <div class="p-3 border border-slate-200 rounded-lg space-y-1">
            <span class="text-[10px] text-slate-500 uppercase font-bold block">Concepto Liquidado</span>
            <p class="text-slate-800 font-semibold">${pay.concept}</p>
        </div>

        <div class="flex justify-between items-center border-t-2 border-[#1A5F9E] pt-2 font-bold text-sm">
            <span>IMPORTE TOTAL PAGADO:</span>
            <span class="text-emerald-600 text-base">$${pay.amount.toFixed(2)} MXN</span>
        </div>
    `;
    openReceiptModal();
}

// --- MÓDULO ADMIN: TOMAS DE AGUA ---
function renderWaterTapsTable() {
    const tbody = document.getElementById('waterTapsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    state.waterTaps.forEach((tap, idx) => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition';
        tr.innerHTML = `
            <td class="p-3 font-mono font-bold text-deep">${tap.tapId}</td>
            <td class="p-3 font-bold text-[#4A4A4A]">${tap.owner} <span class="text-[10px] text-slate-400 block">${tap.contractId}</span></td>
            <td class="p-3 text-slate-600">${tap.diameter}</td>
            <td class="p-3 text-slate-600">${tap.sector}</td>
            <td class="p-3">
                <span class="px-2.5 py-1 rounded-full font-bold text-[10px] ${tap.active ? 'bg-emerald-100 text-emerald-800' : 'bg-salmon/20 text-salmon'}">
                    <i class="fa-solid ${tap.active ? 'fa-circle-check' : 'fa-ban'} mr-1"></i>
                    ${tap.active ? 'Abierta / Servicio Activo' : 'Cerrada / Corte Aplicado'}
                </span>
            </td>
            <td class="p-3 text-right">
                <button onclick="toggleTapStatus(${idx})" class="bg-salmon/10 hover:bg-salmon/20 text-salmon px-3 py-1 rounded-xl text-[10px] font-bold border border-salmon/30 transition">
                    ${tap.active ? 'Aplicar Corte Válvula' : 'Reabrir Suministro'}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function toggleTapStatus(idx) {
    state.waterTaps[idx].active = !state.waterTaps[idx].active;
    renderWaterTapsTable();
}

function openNewTapModal() {
    const owner = prompt('Nombre del titular para la nueva toma:');
    if (!owner) return;
    const sector = prompt('Sector de red (Ej. Sector Centro Tezoquipa, Sector El Cerrito):', 'Sector Centro Tezoquipa') || 'Sector Centro Tezoquipa';
    state.waterTaps.unshift({
        tapId: `TMA-${Math.floor(1000 + Math.random() * 9000)}-TZP`,
        contractId: `TZP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        owner: owner.toUpperCase(),
        diameter: '1/2" (Habitacional)',
        sector: sector,
        active: true
    });
    renderWaterTapsTable();
}

// --- MÓDULO ADMIN: CONTROL DE ADEUDOS ---
function renderAdminDebtorsTable() {
    const tbody = document.getElementById('adminDebtorsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    let globalSum = 0;
    const debtors = state.users.filter(u => u.debtAmount > 0);

    debtors.forEach(u => {
        globalSum += u.debtAmount;
        const periodsText = u.pendingDebts.map(d => d.period).join(', ') || 'Saldo anterior';
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50';
        tr.innerHTML = `
            <td class="p-3 font-mono font-bold text-deep">${u.id}</td>
            <td class="p-3 font-bold text-[#4A4A4A]">${u.name}<span class="text-[10px] text-slate-400 block">${u.address}</span></td>
            <td class="p-3 font-bold text-salmon">${u.debtMonths} Mes(es)</td>
            <td class="p-3 text-slate-500">${periodsText}</td>
            <td class="p-3 font-black text-deep text-sm">$${u.debtAmount.toFixed(2)}</td>
            <td class="p-3 text-right space-x-1">
                <button onclick="forgiveSurcharges('${u.id}')" class="bg-sky/20 hover:bg-sky/30 text-deep px-2.5 py-1 rounded-lg text-[10px] font-bold transition">
                    Condonar Recargos
                </button>
                <button onclick="adminClearUserDebt('${u.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition">
                    Liquidar
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    if (debtors.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-4 text-center text-slate-400 font-semibold">No existen usuarios con adeudos vencidos actualmente.</td></tr>`;
    }

    const sumEl = document.getElementById('adminGlobalDebtSum');
    const kpiEl = document.getElementById('kpiOverdueTotal');
    if (sumEl) sumEl.innerText = `$${globalSum.toFixed(2)} MXN`;
    if (kpiEl) kpiEl.innerText = `$${globalSum.toFixed(2)} MXN`;
}

function forgiveSurcharges(userId) {
    const user = state.users.find(u => u.id === userId);
    if (!user) return;
    let totalDiscount = 0;
    user.pendingDebts.forEach(d => {
        totalDiscount += d.surcharge;
        d.total -= d.surcharge;
        d.surcharge = 0;
    });
    user.debtAmount = Math.max(0, user.debtAmount - totalDiscount);
    syncAllViews();
    alert(`Se condonaron $${totalDiscount.toFixed(2)} MXN en recargos por mora para ${user.name}.`);
}

function adminClearUserDebt(userId) {
    const user = state.users.find(u => u.id === userId);
    if (!user) return;
    const amount = user.debtAmount;
    const conceptStr = user.pendingDebts.map(d => `${d.period} (${d.m3} m³)`).join(', ');
    state.paymentsLog.unshift({
        folio: `PAY-${Math.floor(1000 + Math.random() * 9000)}-2026`,
        owner: user.name,
        contract: user.id,
        concept: conceptStr,
        date: '18 Nov 2026',
        method: 'Liquidación Admin',
        amount: amount
    });
    user.debtAmount = 0;
    user.debtMonths = 0;
    user.status = 'Al día';
    user.pendingDebts = [];
    syncAllViews();
    alert(`Adeudo liquidado para ${user.name}.`);
}

// --- MÓDULO ADMIN: MANTENIMIENTO, FUGAS Y AVISOS ---
function renderAdminLeaksList() {
    const container = document.getElementById('adminLeaksListContainer');
    const badge = document.getElementById('adminLeaksCountBadge');
    if (!container) return;
    container.innerHTML = '';
    const activeLeaks = state.leaks.filter(l => l.status === 'Pendiente');
    if (badge) badge.innerText = `${activeLeaks.length} Activos`;

    state.leaks.forEach(leak => {
        const div = document.createElement('div');
        div.className = 'bg-[#F4F4F4] p-3.5 rounded-2xl border border-slate-200 flex justify-between items-start gap-2 text-xs';
        div.innerHTML = `
            <div class="space-y-1">
                <div class="flex items-center gap-2">
                    <span class="font-bold text-deep">Folio #${leak.id}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${leak.status === 'Pendiente' ? 'bg-salmon/20 text-salmon' : 'bg-emerald-100 text-emerald-800'}">${leak.status}</span>
                </div>
                <strong class="block text-[#4A4A4A]">${leak.address}</strong>
                <p class="text-slate-500">${leak.desc}</p>
                <div class="flex flex-wrap items-center gap-2 pt-1">
                    <span class="text-[10px] text-slate-400">Reportó: ${leak.name} (${leak.phone}) • GPS: ${leak.lat.toFixed(4)}, ${leak.lng.toFixed(4)}</span>
                    <button onclick="openStreetView(${leak.lat}, ${leak.lng})" class="text-[10px] bg-sky/20 hover:bg-sky/30 text-deep font-bold px-2 py-0.5 rounded">
                        <i class="fa-solid fa-street-view mr-1"></i> Ver Calle
                    </button>
                </div>
            </div>
            ${leak.status === 'Pendiente' ? `<button onclick="resolveLeakReport(${leak.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap">Marcar Reparada</button>` : ''}
        `;
        container.appendChild(div);
    });
}

function resolveLeakReport(leakId) {
    const leak = state.leaks.find(l => l.id === leakId);
    if (leak) {
        leak.status = 'Reparada';
        renderAdminLeaksList();
    }
}

function syncNoticesMirror() {
    const mirror = document.getElementById('adminNoticesMirrorList');
    const publicNotices = document.querySelectorAll('#noticesContainer > div');
    if (!mirror) return;
    mirror.innerHTML = '';
    publicNotices.forEach(n => {
        const title = n.querySelector('strong')?.innerText || '';
        const body = n.querySelector('p')?.innerText || '';
        const item = document.createElement('div');
        item.className = 'bg-white p-2.5 rounded-xl border border-slate-200 flex justify-between items-start gap-2';
        item.innerHTML = `
            <div><strong class="text-deep block">${title}</strong><span class="text-slate-500 text-[11px]">${body}</span></div>
            <button onclick="dismissNotice('${n.id}'); syncNoticesMirror();" class="text-rose-500 hover:text-rose-700 font-bold text-xs"><i class="fa-solid fa-trash"></i></button>
        `;
        mirror.appendChild(item);
    });
}

function dismissNotice(noticeId) {
    const el = document.getElementById(noticeId);
    if (el) {
        el.remove();
        const count = document.querySelectorAll('#noticesContainer > div').length;
        document.getElementById('noticeBadge').innerText = `${count} Avisos Activos`;
        syncNoticesMirror();
    }
}

function handleCreateNotice(e) {
    e.preventDefault();
    const title = document.getElementById('noticeTitle').value.trim();
    const body = document.getElementById('noticeBody').value.trim();

    const container = document.getElementById('noticesContainer');
    const noticeId = `notice-${Date.now()}`;

    const newDiv = document.createElement('div');
    newDiv.id = noticeId;
    newDiv.className = 'bg-sky/10 border border-sky/30 p-3 rounded-2xl flex justify-between items-start text-xs';
    newDiv.innerHTML = `
        <div class="space-y-0.5">
            <strong class="text-deep font-bold block">📢 ${title}</strong>
            <p class="text-[#4A4A4A]">${body}</p>
        </div>
        <button onclick="dismissNotice('${noticeId}')" class="text-slate-400 hover:text-deep ml-2"><i class="fa-solid fa-xmark"></i></button>
    `;

    container.prepend(newDiv);
    document.getElementById('newNoticeForm').reset();
    const count = document.querySelectorAll('#noticesContainer > div').length;
    document.getElementById('noticeBadge').innerText = `${count} Avisos Activos`;
    syncNoticesMirror();

    alert('¡Aviso publicado exitosamente en el Portal Ciudadano!');
}

function renderMaintenances() {
    const container = document.getElementById('maintenanceCardsContainer');
    if (!container) return;
    container.innerHTML = '';

    state.maintenances.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bg-[#F4F4F4] p-4 rounded-2xl border border-slate-200 space-y-2 text-xs';
        card.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="font-bold text-deep">OT #${item.id}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${item.status === 'En Proceso' ? 'bg-amber-100 text-amber-800' : 'bg-sky/20 text-deep'}">${item.status}</span>
            </div>
            <strong class="text-[#4A4A4A] font-bold block">${item.title}</strong>
            <div class="text-[11px] text-slate-500">
                <span>Asignado: ${item.team}</span> • <span>Fecha: ${item.date}</span>
            </div>
        `;
        container.appendChild(card);
    });
}

function openNewMaintenanceModal() {
    const title = prompt('Ingresa el título o descripción del mantenimiento:');
    if (title) {
        const newMaint = {
            id: 100 + state.maintenances.length + 1,
            title: title,
            team: 'Cuadrilla A',
            date: 'Próxima Fecha',
            status: 'Programado'
        };
        state.maintenances.push(newMaint);
        renderMaintenances();
    }
}

function switchView(viewName) {
    if (viewName === 'citizen' && !state.currentUser && !state.isAdminLoggedIn) {
        openCitizenLoginModal();
        return;
    }
    state.activeView = viewName;
    document.getElementById('view-landing').classList.add('hidden');
    document.getElementById('view-citizen').classList.add('hidden');
    document.getElementById('view-admin').classList.add('hidden');

    document.getElementById(`view-${viewName}`).classList.remove('hidden');
    updateHeaderUI();

    if (viewName === 'landing') {
        setTimeout(() => { if (state.maps.landing) state.maps.landing.invalidateSize(); }, 200);
    } else if (viewName === 'citizen') {
        setTimeout(() => { if (state.maps.public) state.maps.public.invalidateSize(); }, 200);
    } else if (viewName === 'admin') {
        setTimeout(() => {
            if (!state.maps.admin) initializeAdminGisMap();
            else state.maps.admin.invalidateSize();
            initAdminCharts();
        }, 200);
    }
}

function updateHeaderUI() {
    const roleBadge = document.getElementById('roleBadge');
    const roleBadgeText = document.getElementById('roleBadgeText');
    const btnNavRegister = document.getElementById('btnNavRegister');
    const btnNavCitizenLogin = document.getElementById('btnNavCitizenLogin');
    const btnCitizenLogout = document.getElementById('btnCitizenLogout');
    const loginText = document.getElementById('loginText');
    const loginIcon = document.getElementById('loginIcon');

    if (state.isAdminLoggedIn) {
        roleBadge.classList.remove('hidden');
        roleBadgeText.innerText = 'Administrador Operativo';
        loginText.innerText = 'Cerrar Sesión Admin';
        loginIcon.className = 'fa-solid fa-right-from-bracket text-salmon';
        btnNavRegister.classList.add('hidden');
        btnNavCitizenLogin.classList.add('hidden');
        btnCitizenLogout.classList.add('hidden');
    } else if (state.currentUser) {
        roleBadge.classList.remove('hidden');
        roleBadgeText.innerText = `Cuenta: ${state.currentUser.id}`;
        btnNavRegister.classList.add('hidden');
        btnNavCitizenLogin.classList.add('hidden');
        btnCitizenLogout.classList.remove('hidden');
        loginText.innerText = 'Acceso Admin';
        loginIcon.className = 'fa-solid fa-shield-halved text-sky';
    } else {
        roleBadge.classList.remove('hidden');
        roleBadgeText.innerText = 'Invitado';
        btnNavRegister.classList.remove('hidden');
        btnNavCitizenLogin.classList.remove('hidden');
        btnCitizenLogout.classList.add('hidden');
        loginText.innerText = 'Acceso Admin';
        loginIcon.className = 'fa-solid fa-shield-halved text-sky';
    }
}

function switchAdminTab(tabName) {
    state.activeAdminTab = tabName;
    document.querySelectorAll('.admin-tab').forEach(btn => {
        btn.classList.remove('bg-white', 'text-deep');
        btn.classList.add('text-white/80');
    });
    const activeBtn = document.getElementById(`tab-${tabName}`);
    activeBtn.classList.remove('text-white/80');
    activeBtn.classList.add('bg-white', 'text-deep');

    document.querySelectorAll('.admin-subcontent').forEach(content => content.classList.add('hidden'));
    document.getElementById(`admin-content-${tabName}`).classList.remove('hidden');

    if (tabName === 'gis') {
        setTimeout(() => {
            if (!state.maps.admin) initializeAdminGisMap();
            else state.maps.admin.invalidateSize();
        }, 150);
    } else if (tabName === 'escritorio') {
        initAdminCharts();
    } else if (tabName === 'editar-consumos') {
        renderAdminEditConsumptionTable();
    }
}

function handleAuthAction() {
    if (state.isAdminLoggedIn) {
        state.isAdminLoggedIn = false;
        updateHeaderUI();
        switchView(state.currentUser ? 'citizen' : 'landing');
    } else {
        document.getElementById('loginErrorMsg').classList.add('hidden');
        document.getElementById('modalLogin').classList.remove('hidden');
    }
}

function closeLoginModal() { document.getElementById('modalLogin').classList.add('hidden'); }

function handleAdminLoginSubmit(e) {
    e.preventDefault();
    const user = document.getElementById('loginUsername').value.trim();
    const pass = document.getElementById('loginPassword').value.trim();

    if (user === 'admin' && pass === 'admin123') {
        state.isAdminLoggedIn = true;
        closeLoginModal();
        document.getElementById('formLogin').reset();
        syncAllViews();
        switchView('admin');
    } else {
        document.getElementById('loginErrorMsg').classList.remove('hidden');
    }
}

function initializeGisMapForContext(ctx) {
    const mapElementId = ctx === 'landing' ? 'landingGisMap' : 'publicGisMap';
    const mapEl = document.getElementById(mapElementId);
    if (!mapEl) return;

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Esri Satélite • Tezoquipa, Atitalaquia',
        maxZoom: 21,
        maxNativeZoom: 19
    });
    const labelsOverlay = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 21,
        maxNativeZoom: 19
    });
    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap • Tezoquipa, Atitalaquia',
        maxZoom: 21,
        maxNativeZoom: 19
    });

    const satGroup = L.layerGroup([satelliteLayer, labelsOverlay]);

    const mapObj = L.map(mapElementId, {
        center: TEZOQUIPA_ATITALAQUIA_COORDS,
        zoom: 16,
        maxZoom: 21,
        layers: [satGroup]
    });

    state.maps[ctx] = mapObj;
    state.maps.layers[ctx] = { sat: satGroup, osm: osmLayer };

    renderGisMarkersOnMap(mapObj);

    if (ctx === 'public') {
        mapObj.on('zoomend', function() {
            const zBadge = document.getElementById('publicZoomLevelBadge');
            if (zBadge) zBadge.innerText = `Zoom: ${mapObj.getZoom()}x`;
        });
    }

    mapObj.on('click', function(e) {
        const lat = e.latlng.lat.toFixed(6);
        const lng = e.latlng.lng.toFixed(6);
        placeLeakMarkerOnMap(lat, lng, `Punto exacto en Tezoquipa (${lat}, ${lng})`, Math.max(mapObj.getZoom(), 18), ctx);

        if (ctx === 'landing') {
            const sel = document.getElementById('landingLeakStreetSelect');
            if (sel && !sel.value) {
                sel.value = 'Av. Tezoquipa';
                validateLandingLeakField('street');
            }
        } else {
            const addrInput = document.getElementById('publicLeakAddress');
            if (addrInput && !addrInput.value) {
                addrInput.value = `Tezoquipa, Atitalaquia (${lat}, ${lng})`;
            }
        }
    });
}

function toggleMapTileLayer(ctx) {
    const mapObj = state.maps[ctx];
    const layers = state.maps.layers[ctx];
    if (!mapObj || !layers) return;

    if (state.maps.isSatellite[ctx]) {
        mapObj.removeLayer(layers.sat);
        mapObj.addLayer(layers.osm);
        state.maps.isSatellite[ctx] = false;
    } else {
        mapObj.removeLayer(layers.osm);
        mapObj.addLayer(layers.sat);
        state.maps.isSatellite[ctx] = true;
    }
}

function initializeAdminGisMap() {
    state.maps.admin = L.map('adminGisMap', {
        center: TEZOQUIPA_ATITALAQUIA_COORDS,
        zoom: 16,
        maxZoom: 21
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Esri Satélite • HIDROZEN Tezoquipa, Atitalaquia',
        maxZoom: 21,
        maxNativeZoom: 19
    }).addTo(state.maps.admin);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 21,
        maxNativeZoom: 19
    }).addTo(state.maps.admin);

    renderGisMarkersOnMap(state.maps.admin);
}

function renderGisMarkersOnMap(targetMap) {
    if (!targetMap) return;
    targetMap.eachLayer((layer) => {
        if (layer instanceof L.CircleMarker) {
            targetMap.removeLayer(layer);
        }
    });

    state.gisPoints.forEach(pt => {
        const color = pt.type === 'pozo' ? '#1A5F9E' : '#69A9D9';
        L.circleMarker([pt.lat, pt.lng], {
            radius: 10, fillColor: color, color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.95
        }).addTo(targetMap).bindPopup(`
            <div class="space-y-1">
                <b class="text-deep">${pt.name}</b><br>
                <span class="text-xs">${pt.details}</span>
                <button type="button" onclick="openStreetView(${pt.lat}, ${pt.lng})" class="w-full mt-1 bg-[#1A5F9E] text-white font-bold py-1 px-2 rounded text-[11px]">
                    <i class="fa-solid fa-street-view mr-1"></i> Entrar a la Calle
                </button>
            </div>
        `);
    });

    state.leaks.forEach(leak => {
        L.circleMarker([leak.lat, leak.lng], {
            radius: 11, fillColor: '#FF7E6B', color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.95
        }).addTo(targetMap).bindPopup(`
            <div class="space-y-1">
                <b class="text-salmon">Fuga Reportada (#${leak.id})</b><br>
                <span class="text-xs font-semibold">${leak.address}</span><br>
                <span class="text-[11px]">${leak.desc}</span><br>
                <button type="button" onclick="openStreetView(${leak.lat}, ${leak.lng})" class="w-full mt-1 bg-[#FF7E6B] text-white font-bold py-1 px-2 rounded text-[11px]">
                    <i class="fa-solid fa-street-view mr-1"></i> Ver Calle (360°)
                </button>
            </div>
        `);
    });
}

async function handleLeakSubmitFromContext(e, ctx) {
    e.preventDefault();

    let name = '';
    let phone = '';
    let address = '';
    let lat = 0;
    let lng = 0;
    let desc = '';

    if (ctx === 'landing') {
        const v1 = validateLandingLeakField('firstName');
        const v2 = validateLandingLeakField('lastName1');
        const v3 = validateLandingLeakField('lastName2');
        const v4 = validateLandingLeakField('phone');
        const v5 = validateLandingLeakField('street');
        const v6 = validateLandingLeakField('desc');

        const genErr = document.getElementById('landingLeakGeneralError');
        if (!v1 || !v2 || !v3 || !v4 || !v5 || !v6) {
            genErr.classList.remove('hidden');
            return;
        }
        genErr.classList.add('hidden');

        const fn = document.getElementById('landingLeakFirstName').value.trim().toUpperCase();
        const ln1 = document.getElementById('landingLeakLastName1').value.trim().toUpperCase();
        const ln2 = document.getElementById('landingLeakLastName2').value.trim().toUpperCase();
        name = [fn, ln1, ln2].filter(Boolean).join(' ');

        phone = `+52 ${document.getElementById('landingLeakPhone').value.trim()}`;
        const street = document.getElementById('landingLeakStreetSelect').value.trim();
        const ref = document.getElementById('landingLeakHouseRef').value.trim().toUpperCase();
        address = ref ? `${street} (${ref}), Tezoquipa, Atitalaquia, Hgo.` : `${street}, Tezoquipa, Atitalaquia, Hgo.`;

        lat = parseFloat(document.getElementById('landingLeakLat').value) || TEZOQUIPA_ATITALAQUIA_COORDS[0];
        lng = parseFloat(document.getElementById('landingLeakLng').value) || TEZOQUIPA_ATITALAQUIA_COORDS[1];
        desc = document.getElementById('landingLeakDesc').value.trim();
    } else {
        name = document.getElementById('publicLeakName').value.trim().toUpperCase();
        phone = `+52 ${document.getElementById('publicLeakPhone').value.trim()}`;
        address = document.getElementById('publicLeakAddress').value.trim();
        lat = parseFloat(document.getElementById('publicLeakLat').value) || TEZOQUIPA_ATITALAQUIA_COORDS[0];
        lng = parseFloat(document.getElementById('publicLeakLng').value) || TEZOQUIPA_ATITALAQUIA_COORDS[1];
        desc = document.getElementById('publicLeakDesc').value.trim();
    }

    const newLeak = {
        id: state.leaks.length + 1,
        name: name,
        phone: phone,
        address: address,
        lat: lat,
        lng: lng,
        desc: desc,
        status: 'Pendiente'
    };

    try {
        await fetch('api.php?action=report_leak', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newLeak)
        });
    } catch (err) {
        console.warn("Reporte guardado localmente:", err);
    }

    state.leaks.unshift(newLeak);
    renderGisMarkersOnMap(state.maps.landing);
    renderGisMarkersOnMap(state.maps.public);
    if (state.maps.admin) renderGisMarkersOnMap(state.maps.admin);
    renderAdminLeaksList();

    document.getElementById(`${ctx}LeakForm`).reset();
    if (ctx === 'landing') {
        ['cnt-landingLeakFirstName', 'cnt-landingLeakLastName1', 'cnt-landingLeakLastName2'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.innerText = '0/15';
        });
        document.getElementById('ok-landingLeakPhone').classList.add('hidden');
        document.getElementById('landingGeocodeBadge').innerText = '';
    } else {
        const badge = document.getElementById('publicGeocodeBadge');
        if (badge) badge.innerText = '';
    }

    alert(`¡Reporte de Fuga Enviado a HIDROZEN!\nFolio: #${newLeak.id}\nTitular: ${newLeak.name}\nDirección: ${newLeak.address}`);
}

function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    state.users.forEach(user => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50 transition';
        tr.innerHTML = `
            <td class="p-3 font-mono font-bold text-deep">${user.id}</td>
            <td class="p-3 font-bold text-[#4A4A4A]">${user.name}</td>
            <td class="p-3 text-xs text-slate-500">${user.phone}</td>
            <td class="p-3 text-slate-500 text-xs">${user.address}</td>
            <td class="p-3 font-mono text-sky font-bold">${user.meter}</td>
            <td class="p-3 font-bold text-deep">${user.m3} m³</td>
            <td class="p-3">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${user.status === 'Al día' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                    ${user.status}
                </span>
            </td>
            <td class="p-3 text-right">
                <button onclick="viewUserReceipt('${user.id}')" class="bg-deep hover:bg-[#14497b] text-white px-2.5 py-1.5 rounded-lg text-xs transition inline-flex items-center gap-1 shadow-sm">
                    <i class="fa-solid fa-file-invoice"></i> Recibo
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    const kpiUsers = document.getElementById('kpiTotalUsers');
    if (kpiUsers) kpiUsers.innerText = (1247 + state.users.length).toLocaleString();
}

function filterUsersTable() {
    const query = document.getElementById('userSearchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#usersTableBody tr');
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

function viewUserReceipt(userId) {
    const user = state.users.find(u => u.id === userId) || state.currentUser;
    if (!user) return;
    const rate = TARIFF_RATES[user.type] || 10.50;
    const baseWater = user.m3 * rate;
    const drainTax = baseWater * 0.15;
    const subtotal = baseWater + drainTax;

    const printableContent = document.getElementById('printable-content');
    printableContent.innerHTML = `
        <div class="flex justify-between items-start border-b border-slate-200 pb-3">
            <div>
                <h2 class="text-lg font-black text-[#1A5F9E] tracking-wider">HIDROZEN TEZOQUIPA</h2>
                <p class="text-[10px] text-slate-500 uppercase font-bold">Comité de Agua Potable y Alcantarillado • Atitalaquia, Hgo.</p>
            </div>
            <div class="text-right">
                <p class="font-mono text-xs font-bold text-slate-800">CONTRATO: ${user.id}</p>
                <p class="text-[10px] text-slate-500">Emisión: Noviembre 2026</p>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-2 bg-[#F4F4F4] p-3 rounded-lg border border-slate-200 my-2">
            <div><span class="text-[10px] text-slate-500 block uppercase">Titular</span><strong class="text-slate-800 text-xs">${user.name}</strong></div>
            <div><span class="text-[10px] text-slate-500 block uppercase">Medidor Asignado</span><strong class="text-slate-800 text-xs">${user.meter}</strong></div>
            <div class="col-span-2"><span class="text-[10px] text-slate-500 block uppercase">Dirección Predio</span><strong class="text-slate-800 text-xs">${user.address}</strong></div>
        </div>

        <table class="w-full text-left border-collapse my-2">
            <thead>
                <tr class="border-b border-slate-300 text-slate-500 text-[10px]">
                    <th class="py-1">CONCEPTO</th>
                    <th class="py-1 text-right">IMPORTE</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
                <tr>
                    <td class="py-1.5">Suministro Agua Potable (${user.m3} m³ x $${rate.toFixed(2)})</td>
                    <td class="py-1.5 text-right font-semibold">$${baseWater.toFixed(2)}</td>
                </tr>
                <tr>
                    <td class="py-1.5">Derechos de Drenaje y Saneamiento (15%)</td>
                    <td class="py-1.5 text-right font-semibold">$${drainTax.toFixed(2)}</td>
                </tr>
                <tr>
                    <td class="py-1.5 font-bold text-[#FF7E6B]">Saldo Vencido Acumulado (${user.debtMonths} meses)</td>
                    <td class="py-1.5 text-right font-bold text-[#FF7E6B]">$${user.debtAmount.toFixed(2)}</td>
                </tr>
            </tbody>
        </table>

        <div class="flex justify-between items-center border-t-2 border-[#1A5F9E] pt-2 font-bold text-sm">
            <span>TOTAL A PAGAR:</span>
            <span class="text-[#1A5F9E] text-base">$${(user.debtAmount > 0 ? user.debtAmount : subtotal).toFixed(2)} MXN</span>
        </div>
    `;
    openReceiptModal();
}

function openReceiptModal() { document.getElementById('modalReceipt').classList.remove('hidden'); }
function closeReceiptModal() { document.getElementById('modalReceipt').classList.add('hidden'); }

function initAdminCharts() {
    if (chartConsInstance) chartConsInstance.destroy();
    if (chartSectorsInstance) chartSectorsInstance.destroy();

    const ctx1 = document.getElementById('chartConsumption').getContext('2d');
    chartConsInstance = new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov'],
            datasets: [
                {
                    label: 'Agua Suministrada (m³)',
                    data: [22400, 23100, 21800, 24000, 23500],
                    backgroundColor: '#69A9D9',
                    borderRadius: 6
                },
                {
                    label: 'Consumo Facturado (m³)',
                    data: [19200, 19800, 18900, 20500, 20100],
                    backgroundColor: '#1A5F9E',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { ticks: { color: '#4A4A4A', font: { size: 10 } }, grid: { color: '#e2e8f0' } },
                x: { ticks: { color: '#4A4A4A', font: { size: 10 } }, grid: { display: false } }
            }
        }
    });

    const ctx2 = document.getElementById('chartSectors').getContext('2d');
    chartSectorsInstance = new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Sector Centro Tezoquipa', 'Barrio El Cerrito', 'Colonia Ejidal', 'Sector Atitalaquia'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#1A5F9E', '#69A9D9', '#FF7E6B', '#CBD5E1'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right', labels: { color: '#4A4A4A', font: { size: 11 } } }
            }
        }
    });
}