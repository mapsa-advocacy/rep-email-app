"""
merge_data.py
Reads the charter school CSV and matches each legislator name
to their email address, then writes schools.json.

Run with:  python merge_data.py
"""

import re
import csv
import json
import os

CSV_PATH   = r"C:\Users\rex\Downloads\2026 MI Charter School Lawmakers - Sheet1.csv"
OUTPUT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "schools.json")

# ── Email lists from the PDF ───────────────────────────────────────────────────

HOUSE_EMAILS = [
    "GregAlexander@house.mi.gov",
    "JosephAragona@house.mi.gov",
    "BrianBeGole@house.mi.gov",
    "TimothyBeson@house.mi.gov",
    "MatthewBierlein@house.mi.gov",
    "KarlBohnak@house.mi.gov",
    "AnnBollin@house.mi.gov",
    "KenBorton@house.mi.gov",
    "WilliamBruck@house.mi.gov",
    "SteveCarra@house.mi.gov",
    "CamCavitt@house.mi.gov",
    "NancyDeBoer@house.mi.gov",
    "JayDeBoyer@house.mi.gov",
    "JamesDeSana@house.mi.gov",
    "ParkerFairbairn@house.mi.gov",
    "JosephFox@house.mi.gov",
    "SteveFrisbie@house.mi.gov",
    "RepPhilGreen@house.mi.gov",
    "JaimeGreene@house.mi.gov",
    "MattHall@house.mi.gov",
    "MikeHarris@house.mi.gov",
    "MikeHoadley@house.mi.gov",
    "NancyJenkinsArno@house.mi.gov",
    "GinaJohnsen@house.mi.gov",
    "TimKelly@house.mi.gov",
    "TomKuhn@house.mi.gov",
    "TomKunse@house.mi.gov",
    "SarahLightner@house.mi.gov",
    "RyleeLinting@house.mi.gov",
    "MattMaddock@house.mi.gov",
    "GregMarkkanen@house.mi.gov",
    "DavidMartin@house.mi.gov",
    "LukeMeerman@house.mi.gov",
    "MikeMueller@house.mi.gov",
    "JerryNeyer@house.mi.gov",
    "PatOutman@house.mi.gov",
    "BradPaquette@house.mi.gov",
    "JosephPavlov@house.mi.gov",
    "BryanPosthumus@house.mi.gov",
    "DavePrestin@house.mi.gov",
    "AngelaRigas@house.mi.gov",
    "RonRobinson@house.mi.gov",
    "JohnRoth@house.mi.gov",
    "KathySchmaltz@house.mi.gov",
    "JoshSchriver@house.mi.gov",
    "BillSchuette@house.mi.gov",
    "BradleySlagh@house.mi.gov",
    "RachelleSmit@house.mi.gov",
    "AliciaStGermaine@house.mi.gov",
    "DonniSteele@house.mi.gov",
    "JamieThompson@house.mi.gov",
    "MarkTisdel@house.mi.gov",
    "CurtisVanderWall@house.mi.gov",
    "GregVanWoerkom@house.mi.gov",
    "PaulineWendzel@house.mi.gov",
    "JasonWoolford@house.mi.gov",
    "JenniferWortz@house.mi.gov",
    "DouglasWozniak@house.mi.gov",
    "JoeyAndrews@house.mi.gov",
    "NoahArbit@house.mi.gov",
    "KellyBreen@house.mi.gov",
    "JulieBrixie@house.mi.gov",
    "ErinByrnes@house.mi.gov",
    "BrendaCarter@house.mi.gov",
    "TyroneCarter@house.mi.gov",
    "BetsyCoffia@house.mi.gov",
    "JenniferConlin@house.mi.gov",
    "EmilyDievendorf@house.mi.gov",
    "KimberlyEdwards@house.mi.gov",
    "AlabasFarhat@house.mi.gov",
    "JohnFitzgerald@house.mi.gov",
    "MorganForeman@house.mi.gov",
    "CAGlanville@house.mi.gov",
    "KristianGrant@house.mi.gov",
    "PeterHerzberg@house.mi.gov",
    "KaraHope@house.mi.gov",
    "JasonHoskins@house.mi.gov",
    "MattKoleszar@house.mi.gov",
    "TullioLiberati@house.mi.gov",
    "MattLongjohn@house.mi.gov",
    "SharonMacDonell@house.mi.gov",
    "JasperMartus@house.mi.gov",
    "MikeMcFall@house.mi.gov",
    "DonavanMcKinney@house.mi.gov",
    "DeniseMentzer@house.mi.gov",
    "ReggieMiller@house.mi.gov",
    "JasonMorgan@house.mi.gov",
    "TonyaMyersPhillips@house.mi.gov",
    "CynthiaNeeley@house.mi.gov",
    "AmosONeal@house.mi.gov",
    "VeronicaPaiz@house.mi.gov",
    "LauriePohutsky@house.mi.gov",
    "NataliePrice@house.mi.gov",
    "RanjeevPuri@house.mi.gov",
    "CarrieRheingans@house.mi.gov",
    "JulieRogers@house.mi.gov",
    "HelenaScott@house.mi.gov",
    "PhilSkaggs@house.mi.gov",
    "WillSnyder@house.mi.gov",
    "SamanthaSteckloff@house.mi.gov",
    "JoeTate@house.mi.gov",
    "PenelopeTsernoglou@house.mi.gov",
    "DylanWegela@house.mi.gov",
    "ReginaWeiss@house.mi.gov",
    "KarenWhitsett@house.mi.gov",
    "JimmieWilson@house.mi.gov",
    "AngelaWitwer@house.mi.gov",
    "StephenWooden@house.mi.gov",
    "MaiXiong@house.mi.gov",
    "StephanieYoung@house.mi.gov",
]

SENATE_EMAILS = [
    "SenTAlbert@senate.michigan.gov",
    "SenSAnthony@senate.michigan.gov",
    "SenRBayer@senate.michigan.gov",
    "SenJBellino@senate.michigan.gov",
    "SenWBrinks@senate.michigan.gov",
    "SenJBumstead@senate.michigan.gov",
    "SenDCamilleri@senate.michigan.gov",
    "SenMCavanagh@senate.michigan.gov",
    "SenSChang@senate.michigan.gov",
    "SenJCherry@senate.michigan.gov",
    "SenKDaley@senate.michigan.gov",
    "SenJDamoose@senate.michigan.gov",
    "SenEGeiss@senate.michigan.gov",
    "SenRHauck@senate.michigan.gov",
    "SenKHertel@senate.michigan.gov",
    "SenMHoitenga@senate.michigan.gov",
    "SenMHuizenga@senate.michigan.gov",
    "SenJIrwin@senate.michigan.gov",
    "SenRJohnson@senate.michigan.gov",
    "SenVKlinefelt@senate.michigan.gov",
    "SenDLauwers@senate.michigan.gov",
    "SenJLindsey@senate.michigan.gov",
    "SenEMcBroom@senate.michigan.gov",
    "SenSMcCann@senate.michigan.gov",
    "SenMMcMorrow@senate.michigan.gov",
    "SenJMoss@senate.michigan.gov",
    "SenANesbitt@senate.michigan.gov",
    "SenROutman@senate.michigan.gov",
    "SenDPolehanki@senate.michigan.gov",
    "SenJRunestad@senate.michigan.gov",
    "SenSSantana@senate.michigan.gov",
    "SenSShink@senate.michigan.gov",
    "SenSSingh@senate.michigan.gov",
    "SenLTheis@senate.michigan.gov",
    "SenRVictory@senate.michigan.gov",
    "SenMWebber@senate.michigan.gov",
    "SenPWojno@senate.michigan.gov",
]

# ── Helper functions ───────────────────────────────────────────────────────────

def normalize(text):
    """Lowercase and remove every non-letter character."""
    return re.sub(r'[^a-z]', '', text.lower())

def clean_name(raw):
    """Remove party labels like '(D) *' or '(R)' and stray asterisks."""
    raw = re.sub(r'\s*\([DR]\)\s*\*?', '', raw)
    raw = re.sub(r'\s*\*', '', raw)
    return raw.strip()

def is_vacant(name):
    return normalize(name) in ('vacant', '')

def looks_like_note(name):
    """True when a CSV field holds a date/note instead of a person's name."""
    return bool(re.search(r'\d', name)) or 'ltlm' in name.lower()

def extract_party(raw):
    m = re.search(r'\(([DR])\)', raw)
    return m.group(1) if m else None

def make_id(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')

# ── Build lookup tables ────────────────────────────────────────────────────────

# House: normalize(local_part) → full email address
# Strip the 'Rep' prefix that appears on Phil Green's address.
house_lookup = {}
for _email in HOUSE_EMAILS:
    _local = _email.split('@')[0]
    if _local.lower().startswith('rep'):
        _local = _local[3:]
    house_lookup[normalize(_local)] = _email

# A handful of emails use a nickname or initials that don't match the CSV name.
# Map normalize(CSV name) → correct email.
HOUSE_OVERRIDES = {
    'carolglanville':    'CAGlanville@house.mi.gov',       # CA = initials, not first name
    'cameroncavitt':     'CamCavitt@house.mi.gov',          # Cam = nickname for Cameron
    'curtvanderwall':    'CurtisVanderWall@house.mi.gov',   # Curt vs Curtis
    'davidprestin':      'DavePrestin@house.mi.gov',         # David vs Dave
    'joepavlov':         'JosephPavlov@house.mi.gov',        # Joe vs Joseph
    'stevenfrisbie':     'SteveFrisbie@house.mi.gov',        # Steven vs Steve
    'gregorymarkkanen':  'GregMarkkanen@house.mi.gov',       # Gregory vs Greg
    'thomaskuhn':        'TomKuhn@house.mi.gov',             # Thomas vs Tom
}

# Senate: (first_initial + normalize(last_name)) → full email address
# Format in PDF is SenXLastname, e.g. SenTAlbert → initial T, last Albert.
senate_lookup = {}
for _email in SENATE_EMAILS:
    _local = _email.split('@')[0][3:]   # strip 'Sen'
    _initial  = _local[0].lower()
    _lastname = normalize(_local[1:])
    senate_lookup[_initial + _lastname] = _email

# ── Per-field lookup functions ─────────────────────────────────────────────────

def get_rep_email(raw):
    name = clean_name(raw)
    if not name or is_vacant(name):
        return 'Vacant', None
    if looks_like_note(name):
        return None, None                           # caller will warn
    key   = normalize(name)
    email = HOUSE_OVERRIDES.get(key) or house_lookup.get(key)
    return name, email

def get_sen_email(raw):
    name = clean_name(raw)
    if not name or is_vacant(name):
        return 'Vacant', None
    if looks_like_note(name):
        return None, None
    parts = name.split()
    if len(parts) < 2:
        return name, None
    initial  = parts[0][0].lower()
    lastname = normalize(parts[-1])
    email    = senate_lookup.get(initial + lastname)
    return name, email

# ── Process the CSV ────────────────────────────────────────────────────────────

schools  = []
warnings = []
seen_ids = {}

with open(CSV_PATH, newline='', encoding='utf-8-sig') as f:
    reader = csv.DictReader(f)
    for row in reader:
        school_name = row.get('School', '').strip()

        # Some cells contain two lines (e.g. "SEE NEXT TAB\nActual Name"
        # or "School Name\n(*formerly known as ...)").
        if '\n' in school_name:
            lines = [l.strip() for l in school_name.split('\n') if l.strip()]
            if lines and lines[0] == 'SEE NEXT TAB':
                school_name = lines[1] if len(lines) > 1 else ''
            else:
                school_name = lines[0]  # keep first line, drop the parenthetical note

        if not school_name:
            continue

        raw_sen = row.get('Sen. Name', '').strip()
        raw_rep = row.get('Rep. Name', '').strip()

        sen_name, sen_email = get_sen_email(raw_sen)
        rep_name, rep_email = get_rep_email(raw_rep)

        if sen_name is None:
            warnings.append(f"  • Could not parse senator for: {school_name!r}  (raw value: {raw_sen!r})")
            sen_name = 'Needs Verification'
        elif sen_name != 'Vacant' and sen_email is None:
            warnings.append(f"  • No senator email found for: {school_name!r}  → name: {sen_name!r}")

        if rep_name is None:
            warnings.append(f"  • Could not parse rep for: {school_name!r}  (raw value: {raw_rep!r})")
            rep_name = 'Needs Verification'
        elif rep_name != 'Vacant' and rep_email is None:
            warnings.append(f"  • No rep email found for: {school_name!r}  → name: {rep_name!r}")

        # Create a unique URL-safe ID for each school
        base_id = make_id(school_name)
        if base_id in seen_ids:
            seen_ids[base_id] += 1
            school_id = f"{base_id}-{seen_ids[base_id]}"
        else:
            seen_ids[base_id] = 1
            school_id = base_id

        schools.append({
            "id": school_id,
            "schoolName": school_name,
            "senator": {
                "name":  sen_name,
                "party": extract_party(raw_sen),
                "email": sen_email,
            },
            "representative": {
                "name":  rep_name,
                "party": extract_party(raw_rep),
                "email": rep_email,
            },
        })

# ── Write output ───────────────────────────────────────────────────────────────

with open(OUTPUT_PATH, 'w', encoding='utf-8') as f:
    json.dump(schools, f, indent=2, ensure_ascii=False)

print(f"\nDONE: {len(schools)} schools written to:")
print(f"    {OUTPUT_PATH}")

if warnings:
    print(f"\nWARNINGS — {len(warnings)} item(s) need your review:")
    for w in warnings:
        print(w)
    print("\nThese schools are still included in schools.json.")
    print("Their email field will be null until you correct the data.")
else:
    print("\nSUCCESS: Every name matched to an email with no issues!")
