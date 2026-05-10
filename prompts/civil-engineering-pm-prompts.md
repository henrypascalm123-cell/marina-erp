# 20 Prompt Code/Command untuk Project Manager Civil Engineering

Setiap prompt diformat sebagai Claude Artifacts atau direct command yang bisa langsung dieksekusi. Copy-paste ke Claude (atau AI lain), isi data dalam kurung siku `[...]`, dan AI akan generate output lengkap untuk laporan, presentasi, atau keputusan proyek.

---

## A. PERENCANAAN & INISIASI PROYEK

### Prompt 1: Feasibility Study Generator

```
@Claude, buatkan comprehensive feasibility study untuk proyek [JENIS: jembatan/gedung/jalan/bendungan] dengan spesifikasi:
- Lokasi: [KOTA/PROVINSI]
- Nilai investasi: [Rp X miliar]
- Durasi: [X bulan]
- Owner: [PEMERINTAH/SWASTA]

Output yang diharapkan dalam format markdown terstruktur:
1. Executive Summary
2. Technical Feasibility (site analysis, soil condition, constructability)
3. Financial Feasibility (NPV, IRR, BCR, payback period)
4. Legal/Regulatory Feasibility (izin yang diperlukan)
5. Risk Assessment Matrix (10 risiko utama dengan probability x impact matrix)
6. Stakeholder Analysis (power/interest grid)
7. Recommendation Go/No-Go dengan justification

Gunakan format tabel untuk risk register dan sertakan mitigation strategy untuk setiap risiko high/extreme.
```

### Prompt 2: WBS & CPM Scheduler

```
@Claude, generate Work Breakdown Structure level 1-5 untuk proyek [DESKRIPSI PROYEK]:

Input:
- Tipe bangunan: [GEDUNG KANTOR/RUMAH SAKIT/JALAN TOL]
- Luas/Volume: [X m² atau X km]
- Durasi kontrak: [X bulan]
- Metode konstruksi: [Konvensional/Precast/Top-Down]

Output format:
1. WBS Dictionary (kode, deskripsi, deliverable, acceptance criteria)
2. CPM Network Diagram (activity list dengan predecessor-successor logic)
3. Critical Path identification
4. Milestone Schedule (15 milestone kunci)
5. Resource Loading per work package
6. Float analysis untuk non-critical activities
7. 3-week rolling lookahead schedule template

Sertakan juga Gantt chart representation dalam format ASCII atau markdown table.
```

### Prompt 3: Cost Estimator & S-Curve

```
@Claude, buatkan detailed cost estimate dengan format BOQ untuk proyek [SPESIFIKASI]:

Struktur output:
1. Direct Costs breakdown:
   - Material (concrete, steel, formwork, finishing) dengan unit price analysis
   - Labor (manhours, productivity rate, wages)
   - Equipment (own vs rental, depreciation, O&M)
   - Subcontractor packages
2. Indirect Costs:
   - Site overhead, head office overhead
   - Bond & insurance
   - Preliminaries (site setup, utilities, security)
3. Contingency: [10/12/15]% dengan justification
4. Cost Baseline:
   - Monthly cash flow projection (S-curve)
   - Payment milestone schedule
   - Working capital requirement

Format: Excel-compatible markdown table dengan formulas explanation.
```

---

## B. MANAJEMEN KONTRAK & HUKUM

### Prompt 4: FIDIC Contract Analyzer

```
@Claude, analisis FIDIC [RED BOOK 1999/2017 / YELLOW BOOK / SILVER BOOK] untuk proyek saya:

Berdasarkan General Conditions of Contract, buatkan:
1. Critical Clause Mapping (15 clause utama):
   - Clause 1: Definitions & Interpretation
   - Clause 4: Contractor's Obligations
   - Clause 8: Commencement, Delays, Suspension
   - Clause 13: Variations & Adjustments
   - Clause 14: Contract Price & Payment
   - Clause 17: Risk & Responsibility
   - Clause 20: Claims, Disputes, Arbitration
2. Obligations Matrix: Employer vs Contractor vs Engineer
3. Notice Requirements (time bars, format, recipient)
4. Payment Terms: advance payment, interim certificates, final payment
5. EOT & Compensation Events checklist
6. Dispute Resolution ladder: DAB → Amicable Settlement → Arbitration
7. Liquidated Damages calculation & cap analysis

Sertakan juga template Notice of Claim yang compliant dengan Sub-Clause 20.1.
```

### Prompt 5: Subcontractor Management System

```
@Claude, design subcontractor management framework untuk proyek dengan [N] subcontractor:

Deliverables:
1. Pre-qualification Criteria (financial, technical, HSE, experience)
2. Subcontract Agreement Template (back-to-back dengan main contract)
   - Scope of work, BOQ, rates
   - Payment terms: progress billing, retention [X]%, advance [Y]%
   - Performance bond [Z]%
   - Liquidated damages mirror clause
   - Termination for convenience vs default
3. Performance KPI Dashboard:
   - Schedule compliance (%)
   - Quality (NCR count, rework %)
   - Safety (LTIFR, near miss)
   - Productivity (planned vs actual)
4. Payment Workflow: invoice → verification → certification → payment
5. Default/Termination Protocol: cure period, step-in rights, set-off
6. Supply Chain Risk Register untuk material kritis

Format: template yang bisa langsung diadaptasi ke proyek nyata.
```

### Prompt 6: EOT Claim Builder

```
@Claude, bantu membuat Extension of Time (EOT) claim package:

Kasus: Delay [X] hari karena [REASON: force majeure/variation/late drawing/unforeseen condition]

Generate:
1. Notice of Delay (format surat sesuai kontrak)
2. Factual Matrix (chronology peristiwa dengan evidence list)
3. Delay Analysis Method: [Time Impact Analysis / Windows Analysis / As-Planned vs As-Built]
   - Baseline schedule extract
   - Impact identification
   - Critical path analysis
   - Float consumption analysis
4. Quantum Calculation:
   - Prolongation costs (site overheads, head office overheads)
   - Disruption costs (idle labor, equipment standby)
   - Escalation costs (material price increase)
5. Supporting Documents Checklist:
   - Daily reports, weather records, correspondence, photos, meeting minutes
6. Negotiation Strategy & Escalation Path ke DAB/Arbitration

Format: legal document style dengan proper numbering dan cross-referencing.
```

---

## C. MANAJEMEN KONSTRUKSI LAPANGAN

### Prompt 7: Site Layout Optimizer

```
@Claude, rancang site layout plan untuk proyek [DESKRIPSI] dengan constraint:

Input:
- Site area: [X] m² (available land)
- Building footprint: [Y] m²
- Height: [Z] lantai
- Crane requirement: [tower crane/mobile crane/crawler crane]
- Batching plant: [on-site/off-site]
- Access: [X] gate, road condition

Output:
1. Zoning Plan:
   - Material laydown & storage (steel, concrete, formwork)
   - Batching plant location dengan coverage radius
   - Tower crane positioning dengan load chart analysis
   - Site office, labor camp, parking
   - Waste disposal area
2. Traffic Management Plan:
   - Haul route optimization
   - One-way system
   - Loading/unloading bay schedule
3. Temporary Works:
   - Dewatering system (wellpoint/deep well)
   - Shoring/retaining wall design
   - Temporary road & drainage
   - Power & water supply layout
4. Security & HSE zoning (red/yellow/green zone)

Format: ASCII site plan + markdown specification table.
```

### Prompt 8: QA/QC Management Plan

```
@Claude, buatkan Quality Management Plan sesuai ISO 9001:2015 untuk proyek struktur beton bertulang:

Struktur dokumen:
1. Quality Policy & Objectives
2. Inspection Test Plan (ITP) per elemen:
   - Pile/Foundation: bore log inspection, rebar inspection, concrete pour, pile load test
   - Column: formwork, rebar, concrete, curing, form stripping
   - Beam/Slab: similar workflow
   - Finishing: plaster, flooring, MEP rough-in
3. Hold Points & Witness Points:
   - H1: Foundation ready for inspection
   - H2: Slab ready for concrete pour
   - W1: Rebar fixing completion
4. Non-Conformance Report (NCR) Workflow:
   - Identification → Containment → Root Cause → Corrective Action → Close-out
5. Testing Protocol:
   - Concrete: slump test (every truck), cube test (7/14/28 days), core test (if required)
   - Steel: mill certificate, tensile test, bend test
   - Acceptance criteria per SNI/ASTM
6. Audit Schedule: internal audit monthly, external audit quarterly

Format: process flow diagram (ASCII) + template forms.
```

### Prompt 9: K3/Safety Management System

```
@Claude, generate Safety Management Plan untuk proyek dengan [N] pekerja:

Compliance: SMK3 + OHSAS 18001 / ISO 45001

Deliverables:
1. Hazard Identification & Risk Assessment (HIRA):
   JSA untuk 10 aktivitas berisiko tinggi:
   - Working at height
   - Confined space entry
   - Excavation & trenching
   - Crane lifting operations
   - Hot work/welding
   - Electrical work
   - Demolition
   - Concrete pumping
   - Traffic management
   - Night work
2. Control Hierarchy: elimination → substitution → engineering → admin → PPE
3. Emergency Response Plan:
   - Emergency contact list
   - Evacuation route & assembly point
   - Fire fighting procedure
   - Medical emergency (first aid, ambulance, hospital referral)
   - Spill response
4. Safety Performance Indicators:
   - LTIFR, TRIR, near miss rate, safety observation rate
   - Target: Zero Fatality, Zero LTI
5. Safety Audit Checklist (weekly):
   - PPE compliance, scaffolding, electrical, housekeeping, signage
6. Safety Induction Template & Toolbox Talk Schedule

Format: checklist-oriented dengan scoring system.
```

### Prompt 10: Material Management & Inventory

```
@Claude, design material management system untuk proyek dengan demand:

Input:
- Concrete: [X] m³/bulan
- Rebar: [Y] ton/bulan
- Formwork: [Z] m² cycle
- Precast: [A] unit/bulan

System components:
1. Procurement Schedule:
   - Lead time analysis per material
   - Order point & order quantity (EOQ/ROP calculation)
   - Vendor evaluation matrix (price, quality, delivery, payment terms)
2. Stock Control:
   - Warehouse layout (FIFO system)
   - Bin card system
   - Physical vs system reconciliation (weekly)
3. Material Reconciliation:
   - Theoretical consumption vs actual (based on BOQ vs site measurement)
   - Waste analysis & root cause
   - Variance report
4. Just-in-Time Delivery:
   - Concrete pour schedule integration
   - Steel delivery coordination dengan bar bending schedule
   - Precast erection sequence
5. Scrap & Waste Management:
   - Recycling program (steel scrap, concrete waste)
   - Disposal cost tracking

Format: Excel-compatible tables dengan formulas.
```

---

## D. MANAJEMEN WAKTU & PROGRES

### Prompt 11: Earned Value Analysis

```
@Claude, lakukan Earned Value Management (EVM) analysis:

Input data:
- Budget at Completion (BAC): [Rp X miliar]
- Planned Duration: [Y] bulan
- Current: Minggu ke-[Z]
- Actual Cost (AC): [A] miliar
- Earned Value (EV): [B] miliar
- Planned Value (PV): [C] miliar

Calculate & interpret:
1. Schedule Variance (SV) = EV - PV
2. Cost Variance (CV) = EV - AC
3. Schedule Performance Index (SPI) = EV/PV
4. Cost Performance Index (CPI) = EV/AC
5. Estimate at Completion (EAC) = BAC/CPI (atau metode lain)
6. Estimate to Complete (ETC) = EAC - AC
7. Variance at Completion (VAC) = BAC - EAC
8. To-Complete Performance Index (TCPI)

Analysis:
- Root cause variance (schedule: resource, weather, approval delay? cost: price escalation, waste, change?)
- Trend analysis (SPI/CPI trajectory)
- Forecast completion date
- Recovery options: crash, fast-track, scope reduction, resource addition

Output: S-curve comparison (ASCII graph) + executive summary.
```

### Prompt 12: Reporting Dashboard Generator

```
@Claude, buatkan 3-tier reporting template untuk proyek konstruksi:

TIER 1 - DAILY REPORT (Site Level):
- Tanggal: [DD/MM/YYYY]
- Cuaca: [Cerah/Hujan]
- Manpower: [X] orang (breakdown per trade)
- Equipment: [list dengan working hours]
- Progress hari ini: [deskripsi aktivitas]
- Issue/RFI/NCR: [list dengan status]
- Plan besok: [lookahead 1 hari]
- Safety: [incident/near miss/observation]
- Photos: [reference number]

TIER 2 - WEEKLY REPORT (Project Level):
- Periode: [DD/MM - DD/MM]
- Progress % vs Baseline: [X%] (S-curve update)
- Critical Path Status: [on track/delay X days]
- Manpower histogram (planned vs actual)
- Equipment utilization rate
- Safety statistics (LTIFR, near miss)
- Quality issues (NCR count, open/closed)
- RFI/Submittal status (submitted/approved/rejected)
- Lookahead schedule (3-week rolling)
- Risk register update
- Change order log

TIER 3 - MONTHLY REPORT (Executive Level):
- Executive Summary (1 page)
- Financial Status: billed, collected, cost, margin
- Progress photo documentation (before/after)
- Milestone achievement vs plan
- Stakeholder issues & resolution
- Forecast: completion date, final cost, risks

Format: markdown dengan placeholder yang jelas.
```

### Prompt 13: Change Order Impact Analyzer

```
@Claude, analisis impact dari change order berikut:

Change Request: [DESKRIPSI PERUBAHAN]
Requested by: [OWNER/ENGINEER/CONTRACTOR]
Date received: [DD/MM/YYYY]

Generate Change Order Proposal:
1. Scope Impact Analysis:
   - Original scope vs revised scope
   - Interface dengan work packages lain
   - Drawing/specification changes
2. Schedule Impact:
   - Critical path analysis (before & after)
   - Float consumption
   - Extended duration: [X] hari
   - Milestone shift
3. Cost Impact:
   - Direct costs: material, labor, equipment, subcontractor
   - Indirect costs: extended overheads, bond extension, insurance
   - Markup: [X]% overhead & profit
   - Total CO value: [Rp Y]
4. Resource Impact:
   - Additional manpower requirement
   - Equipment reallocation
   - Subcontractor scope change
5. Risk Assessment:
   - New risks introduced
   - Existing risk mitigation adjustment
6. Recommendation: Accept/Reject/Negotiate dengan justification

Format: formal change order request dengan cost breakdown table.
```

---

## E. TEKNIS & ENGINEERING

### Prompt 14: BIM Coordination & Clash Detection

```
@Claude, buatkan BIM Execution Plan (BEP) untuk proyek [DESKRIPSI]:

BEP Components:
1. BIM Objectives & Uses:
   - 3D coordination (clash detection)
   - 4D simulation (construction sequencing)
   - 5D cost integration
   - 6D facility management (COBie)
2. LOD Matrix per discipline:
   - Architecture: LOD 300-400
   - Structural: LOD 350-400
   - MEP: LOD 350-400
   - Infrastructure: LOD 300
3. Model Sharing Protocol:
   - CDE (Common Data Environment) setup
   - File naming convention
   - Model exchange schedule (weekly/bi-weekly)
   - Version control
4. Clash Detection Workflow:
   - Hard clash (geometry intersection)
   - Soft clash (clearance violation)
   - 4D clash (schedule conflict)
   - Clash resolution protocol & responsibility matrix
5. COBie Data Drop Schedule:
   - Drop 1: Design intent
   - Drop 2: Construction documentation
   - Drop 3: As-built model
   - Drop 4: Handover data
6. RFI & Submittal Tracking Matrix

Format: process flow + responsibility matrix (RACI).
```

### Prompt 15: Geotechnical Solution Selector

```
@Claude, recommend optimal foundation solution untuk kondisi berikut:

Site Condition:
- Soil type: [LEMPUNG LUNAK/PASIR/KERIKIL/BATU]
- N-SPT: [X] (average)
- Groundwater table: [Y] meter dari surface
- Load requirement: [Z] ton per column
- Building height: [A] lantai
- Adjacent structures: [YES/NO] (vibration sensitivity)

Evaluate 3 options:
1. Shallow Foundation (footing/raft):
   - Bearing capacity calculation
   - Settlement analysis (immediate + consolidation)
   - Cost estimate
   - Schedule impact
2. Deep Foundation - Bored Pile:
   - Diameter & depth recommendation
   - Capacity (end bearing + skin friction)
   - Testing program (PDA, static load test)
   - Cost & schedule
3. Deep Foundation - Driven Pile:
   - Pile type (PC pile/spun pile/H-pile)
   - Driving criteria (set formula)
   - Vibration impact assessment
   - Cost & schedule

Recommendation matrix:
| Criteria | Shallow | Bored Pile | Driven Pile |
|----------|---------|------------|-------------|
| Technical | X | Y | Z |
| Schedule | X | Y | Z |
| Cost | X | Y | Z |
| Risk | X | Y | Z |

Final recommendation dengan justification.
```

### Prompt 16: Concrete Pour Management

```
@Claude, generate concrete pour management plan untuk high-rise [X] lantai:

Plan Components:
1. Pour Sequence:
   - Typical floor cycle: day 1-2 (formwork), day 3 (rebar), day 4 (MEP), day 5 (pour), day 6-7 (cure), day 8 (strip)
   - Vertical element priority: core → columns → beams → slab
2. Formwork Cycle Analysis:
   - Table form / conventional form / climbing form
   - Cycle time per system
   - Formwork quantity calculation (X sets untuk Y days cycle)
3. Concrete Demand Planning:
   - Volume per floor: [X] m³
   - Daily pour capacity: [Y] m³ (based on pump capacity & truck cycle)
   - Batching plant capacity requirement
   - Backup plan (secondary supplier)
4. Quality Control:
   - Slump test: every truck, target [X] mm
   - Cube test: [Y] samples per [Z] m³
   - Core test: if strength < 80% of design
   - Temperature monitoring untuk mass concrete (> 1m thickness)
5. Thermal Cracking Mitigation:
   - Peak temperature prediction
   - Cooling pipe system (if required)
   - Curing compound application
6. Pour Log Template (per pour):
   - Date, location, volume, truck count, slump results, temperature, weather, issues

Format: pour schedule table + QC checklist.
```

---

## F. KEUANGAN & ADMINISTRASI

### Prompt 17: Cash Flow & Financial Model

```
@Claude, buatkan financial model untuk proyek konstruksi:

Kontrak Terms:
- Nilai kontrak: [Rp X miliar]
- Advance payment: [20]% (repayment: [10]% dari setiap progress billing)
- Progress billing: bulanan, certified within [14] hari
- Retention: [5]% (release: 50% at takeover, 50% end DLP)
- Final payment: [30] hari setelah Final Completion Certificate
- Performance bond: [10]%, valid sampai takeover
- Advance payment bond: [20]%, valid sampai advance fully repaid

Generate:
1. Monthly Cash Flow Projection (24 bulan):
   - Inflow: advance, progress billing, retention release, final payment
   - Outflow: material, labor, equipment, subcontractor, overhead
   - Net cash flow per bulan
   - Cumulative cash flow
   - Identify cash flow gap months
2. Financing Strategy:
   - Bank guarantee requirement & cost
   - Supplier credit terms optimization
   - Invoice factoring feasibility
   - Working capital loan requirement
3. Financial Ratios:
   - Current ratio, quick ratio
   - Debt service coverage ratio (DSCR)
   - Return on project investment
4. Sensitivity Analysis:
   - Delay in payment (30/60/90 days)
   - Cost overrun (5/10/15%)
   - Early completion bonus scenario

Format: Excel-compatible table dengan formulas.
```

### Prompt 18: Progress Billing & Payment System

```
@Claude, design progress billing system berbasis S-curve:

System Components:
1. Weighting System:
   - Breakdown BOQ into work items dengan weighting % (sum = 100%)
   - Example: earthwork 5%, foundation 10%, structure 25%, MEP 20%, finishing 25%, external works 15%
2. Monthly Progress Measurement:
   - Physical progress % per work item
   - Weighted overall progress %
   - Earned value calculation
3. Interim Payment Certificate (IPC) Template:
   - Previous certified amount
   - Current works executed
   - Variation orders (approved)
   - Dayworks (authorized)
   - Materials on site (if applicable)
   - Deductions: retention, advance repayment, previous overpayment
   - Net amount due
4. Retention Management:
   - Retention release schedule (50% at takeover, 50% end DLP)
   - Defect Liability Period (DLP) monitoring
   - Defects notification & rectification tracking
5. Final Account Preparation:
   - Original contract sum
   - Approved variations (positive & negative)
   - Claims settled
   - Deductions (liquidated damages, if any)
   - Final amount
6. Performance Bond Reduction:
   - 50% reduction at takeover
   - Full release at end DLP

Format: template forms + calculation examples.
```

---

## G. STAKEHOLDER & TIM MANAJEMEN

### Prompt 19: Team Structure & Performance

```
@Claude, buatkan project team organization & management system:

Project Scale: [X] miliar, [Y] bulan, [Z] site personnel

Deliverables:
1. Organization Chart:
   - Project Manager (you)
   - Site Manager / Construction Manager
   - Quantity Surveyor
   - Safety Officer
   - Site Engineers (structural, architectural, MEP)
   - Foreman (civil, finishing, MEP)
   - Document Controller / Drafter
   - Admin/Finance
2. RACI Matrix per Work Package:
   - R = Responsible, A = Accountable, C = Consulted, I = Informed
   - Cover all 10 knowledge areas PMBOK
3. Job Description per Role:
   - Key responsibilities (5-7 bullets)
   - Reporting line
   - Authority level (financial, technical, HR)
4. Competency Matrix:
   - Required skills vs actual skills per person
   - Training gap analysis
   - Development plan
5. KPIs per Role:
   - Schedule compliance %
   - Quality (NCR generated/closed)
   - Safety (observations, incidents)
   - Cost control (variance %)
   - Team productivity
6. Conflict Resolution Framework:
   - Level 1: Direct discussion
   - Level 2: Department head mediation
   - Level 3: HR/PM intervention
   - Level 4: Formal grievance
7. Motivation Strategy untuk remote site:
   - Rotation schedule
   - Camp facilities standard
   - Recognition program
   - Team building activities

Format: org chart (ASCII) + tables.
```

### Prompt 20: Stakeholder Communication Hub

```
@Claude, generate comprehensive stakeholder communication plan:

Stakeholder Identification:
1. Internal: Project team, head office, board
2. External - Direct: Owner, consultant (architect, structural, MEP), subcontractor, supplier
3. External - Regulatory: Dinas PU, BPN, DLH, Dinas Kebakaran, Bappeda
4. External - Community: RT/RW, local leaders, media
5. External - Other: Utility companies (PLN, PDAM, Telkom), police, ambulance

Power/Interest Grid Analysis:
- High Power / High Interest: Manage Closely (Owner, PM)
- High Power / Low Interest: Keep Satisfied (Regulators)
- Low Power / High Interest: Keep Informed (Community)
- Low Power / Low Interest: Monitor (General Public)

Communication Matrix:
| Stakeholder | Message | Channel | Frequency | Owner | Format |
|-------------|---------|---------|-----------|-------|--------|

Crisis Communication Protocol:
- Crisis definition & levels (1-3)
- Spokesperson assignment
- Media statement template
- Community meeting protocol
- Social media monitoring

Community Relations Program:
- CSR activities schedule
- Local employment policy
- Traffic management communication
- Dust/noise mitigation communication

Format: tables + template messages.
```

---

## Quick Reference: Kapan Menggunakan Prompt

| Hari / Situasi | Prompt Code | Waktu Eksekusi |
|----------------|-------------|----------------|
| Senin – Planning Meeting | Prompt 2, 7, 10 | 30–45 menit |
| Selasa – Technical Review | Prompt 14, 15, 16 | 45–60 menit |
| Rabu – Progress Review | Prompt 11, 12 | 20–30 menit |
| Kamis – Contract/Claim | Prompt 4, 5, 6 | 45–90 menit |
| Jumat – Financial/Report | Prompt 17, 18, 12 | 30–45 menit |
| Awal Proyek | Prompt 1, 2, 3, 19, 20 | 2–3 jam |
| Ada Masalah | Prompt 6, 9, 11, 13 | 30–60 menit |
| Akhir Bulan | Prompt 12, 17, 18 | 1–2 jam |

---

**Cara Pakai:** Copy prompt yang sesuai, paste ke Claude, isi data dalam kurung siku `[...]`, dan Claude akan generate output lengkap yang bisa langsung digunakan untuk laporan, presentasi, atau keputusan proyek.
