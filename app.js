if (typeof window !== "undefined" && typeof window.switchTab !== "function") {
  window.switchTab = function(tabId) {
    window.__pendingTab = tabId;
    document.querySelectorAll(".tab-content").forEach(function(s){ s.classList.add("hidden"); });
    var target = document.getElementById(tabId);
    if (target) target.classList.remove("hidden");
  };
}
// Refractory Castable Material Management System - V7 (Collapsible Sidebar Layout)
const STORAGE_KEY = "vpe_refractory_app_v23";

const I18N = {
  th: {
    brandEdit: "แก้ไขบริษัท/โลโก้",
    toggleSidebar: "ซ่อน/เปิดเมนู",
    toggleLegend: "ซ่อน/แสดง Legend",
    toggleLegendColor: "ล้างสี Legend",
    toggleTableColor: "ล้างสีตาราง (แดง/เขียว)",
    showLegend: "แสดง Legend",
    save: "บันทึก",
    excel: "Excel",
    word: "Word",
    json: "Backup JSON",
    import: "Import",
    print: "พิมพ์",
    autoSaveLabel: "บันทึกอัตโนมัติ",
    legendRed: "สีแดง = กรอกข้อมูล",
    legendGreen: "สีเขียว = อัตโนมัติ / ไม่ต้องกรอก",
    navTitle: "เมนูนำทาง (Tabs)",
    grpMat: "วัสดุและสต็อก",
    grpTest: "การทดสอบและ AQL",
    grpLog: "หน้างานและสรุป",
    tHome: "0. Home / Projects",
    t1: "1. Dashboard",
    t2: "2. Material & CDS",
    t3: "3. List Materials",
    t4: "4. Physical Prop.",
    t5: "5. AQL 1.5%",
    t6: "6. APQ Registry",
    t7: "7. Production Test",
    t8: "8. Dryout & Curve",
    t9: "9. Daily Curing",
    t10: "10. VT & Hammer Test (Repair)",
    t11: "11. Retest Log",
    t12: "12. Close Log",
    t13: "13. Water & Weather",
    t14: "14. Anchor & Bend Test",
    t15: "15. Curing & Rebound",
    t16: "16. Release Certificate",
    t17: "17. Spec Matrix",
    t18: "18. Pre-Install & Surface",
    t19: "19. Batch Traceability",
    t20: "20. Mixing & Placement",
    t21: "21. Lab Sample CoC",
    t22: "22. Thickness & NCR Map",
    t23: "23. Doc Control & Freeze",
    h18: "Tab 18: Pre-Installation & Substrate Readiness (ก่อนเริ่มติดตั้งปูน)",
    h19: "Tab 19: Batch Traceability & Shelf-Life Extension",
    h20: "Tab 20: Mixing & Placement Control",
    h21: "Tab 21: Lab Sample Chain-of-Custody & Specimen Tracking",
    h22: "Tab 22: Thickness Grid Log & NCR / Repair Photo Close-out",
    h23: "Tab 23: Document Control, Attachment Index & Freeze Snapshot",
    subAuditGroup: "QA/QC & Audit เพิ่มเติม",
    closeLogNote: "กด Re-Open เพื่อส่งรายการกลับไปที่ Tab 11 (Retest Log)",
    aqlChart1Title: "AQL 1.5% Overview: Min Required vs Actual Tested vs Failed",
    aqlChart1Sub: "เปรียบเทียบยอดขั้นต่ำที่ต้องเทส (Min Request) กับยอดจริงและยอดตกแยกตามชนิดปูน",
    aqlChart2Title: "ต้องเทสเพิ่มเท่าไหร่? (Remaining Min & Extra 100% Lot if Exceeded)",
    aqlChart2Sub: "หากจำนวนตกเกิน Allowable Defects ต้องทดสอบเพิ่มจนครบ 100% ของล็อต (API 936 Cl. 8.4.4.3)",
    aqlDashSumTitle: "สรุปสถานะ AQL 1.5% รายชนิดปูน (Table 2 Action Summary)",
    aqlDashSumSub: "ดึงข้อมูลอัตโนมัติจาก Tab 3 (น้ำหนักรวม) และ Tab 7 (ผลเทส Production)",
    btnSetBackupFolder: "ตั้งโฟลเดอร์ Backup",
    btnMore: "เพิ่มเติม",
    btnFullBackup: "Full Backup JSON",
    btnResetData: "Reset ข้อมูล",
    lblCurrentUnit: "Unit ปัจจุบัน:",
    lblAllUnits: "ทั้งหมด (All Units)",
    btnAddVt: "+ เพิ่มรายการ VT & Hammer",
    btnAddWater: "+ เพิ่มผลตรวจน้ำ",
    btnAddWeather: "+ เพิ่มบันทึกสภาพอากาศ",
    btnAddAnchor: "+ เพิ่มรายการ Anchor",
    btnAddCure: "+ เพิ่มรายการบ่ม",
    btnAddRebound: "+ เพิ่มรายการพ่นปูน",
    btnPrintCert: "พิมพ์ใบรับรอง (Print Certificate)",
    btnAddPreInstall: "+ เพิ่มรายการตรวจสอบ",
    btnAddShelfExt: "+ เพิ่มรายการต่ออายุ",
    btnAddBatchMap: "+ เพิ่มการผูก Batch",
    btnAddMixPlace: "+ เพิ่มบันทึกผสม/เท",
    btnAddLabCoc: "+ เพิ่มตัวอย่างส่งแล็บ",
    btnAddThick: "+ เพิ่มค่าความหนา",
    btnAddNcr: "+ เพิ่มรายการ NCR",
    btnFreezeSnap: "Freeze / Save Snapshot",
    btnAddDocIndex: "+ เพิ่มดัชนีเอกสาร",
    lblSnapHist: "23.1 Freeze Snapshots History (Read-Only Checkpoints สำหรับส่ง Client / MDR)",
    lblDocIdx: "23.2 Attachment / Photo & Cert Ref Index (MDR)",
    lblShelfExt: "19.1 Shelf-Life Extension / Re-qualification Log",
    lblBatchMap: "19.2 Batch-to-Panel Mapping (Traceability)",
    lblThickGrid: "22.1 Thickness Grid Log (Single/Hot-face, Backup, Floor)",
    lblNcrPhoto: "22.2 NCR / Defect Photo & Repair Close-out",
    lblWaterSub: "12.1 Water Quality & Mix Water Temp (Cl ≤ 200 ppm / ≤ 50 ppm SS • pH 6.5–8.5 • Water 15.5–21 °C)",
    lblWeatherSub: "12.2 Weather & Ambient Condition Log (Ambient / Shell: 10–32 °C API 936 / 10–35 °C Spec 105)",
    lblCureSub: "14.1 Curing Supervision Log (Min 24 hr • Membrane / Water Mist / Poly Cover)",
    lblReboundSub: "14.2 Gunning Rebound Ratio Calculator (ปกติ 15–25% • เกิน 30% เตือนตรวจสอบทักษะ/น้ำผสม)",
    colRateAuto: "Rate Auto (°C/hr)",
    colTcId: "TC ID / Location",
    colFuelNote: "Fuel/Burner/Exhaust Note",
    colCloseDate: "วันที่ปิด (Close Date)",
    colClosedBy: "ชื่อผู้ปิด (Closed By)",
    colReopenCnt: "Re-Open Count",
    colAction: "Action",
    colMat: "Material",
    colTotalKg: "Total KG",
    colLotSamples: "Lot Samples",
    colMinReq: "Min Request (AQL)",
    colActualTested: "Actual Tested",
    colFailAllow: "Failed / Allow",
    colRemMin: "Remaining Min",
    colExtraReq: "ต้องทำเพิ่ม (Extra)",
    hHome: "Tab 0 (Home): ศูนย์จัดการโครงการ (Multi-Project Hub)",
    h1: "Tab 1: แดชบอร์ดผู้บริหารและกราฟวิเคราะห์ (Dashboard)",
    h2: "Tab 2: ฐานข้อมูลวัสดุทนไฟ และ Compliance Data Sheet (CDS)",
    h3: "Tab 3: List Materials / จัดการสต็อก Batch (กรอกเฉพาะ Material, Batch, KG, Bag, Mfg Date — ค่า Water/BD/CCS/PLC อัตโนมัติ)",
    h4: "Tab 4: เปรียบเทียบ CDS กับเกณฑ์ API 936 (3-Physical Properties)",
    h5: "Tab 5: สรุปเกณฑ์การทดสอบ แยกเป็น APQ และ Production (AQL 1.5%)",
    h6: "Tab 6: สรุปผลสอบช่าง APQ ตาม Report Number (Summary)",
    h6Sub: "Tab 6.1: รายละเอียดผล APQ Test Reports แยกตาม Report Number",
    h6ViewBtn: "ดูใน Tab 6.2",
    h6BackSummary: "← กลับหน้าสรุป Tab 6",
    h7: "Tab 7: สรุปผลทดสอบงานผลิตจริง ตาม Report Number (Summary)",
    h7Sub: "Tab 7.1: รายละเอียดผล Test Reports แยกตาม Report Number",
    h7ViewBtn: "ดูใน Tab 7.2",
    h7BackSummary: "← กลับหน้าสรุป Tab 7",
    h8: "Tab 8: บันทึก Pre-Dryout & Dryout พร้อมกราฟอุณหภูมิ-เวลา (API 936 vs Spec)",
    h9: "Tab 9: บันทึกการติดตั้งและบ่มปูนประจำวัน (Daily Curing Log)",
    h10: "Tab 10: VT & Hammer Test และตรวจสอบงานซ่อม (หลัง Dryout)",
    h11: "Tab 11: บันทึกการทดสอบซ้ำ / Retest Log (API 936 Cl. 8.2.4)",
    h12: "Tab 12: บันทึกการปิดรายการทดสอบซ้ำ (Close Log)",
    h13: "Tab 13: คุณภาพน้ำผสมปูน & สภาวะแวดล้อมหน้างาน (Water & Weather Log)",
    h14: "Tab 14: การตรวจสอบการเชื่อมและทดสอบสมอยึด (Anchor & Bend Test Log)",
    h15: "Tab 15: ติดตามการบ่มปูนรายแผ่น & ประเมิน % Rebound (Curing & Rebound)",
    h16: "Tab 16: ใบรับรองการตรวจสอบขั้นสุดท้าย (Release Certificate)",
    h17: "Tab 17: ตารางเปรียบเทียบมาตรฐาน & ข้อกำหนดโครงการ (Editable)",
    lblSignDate: "ลายเซ็น / Signature",
    btnNewProject: "+ สร้างโครงการใหม่",
    btnCloneProject: "คัดลอกโครงการปัจจุบัน",
    btnSwitchProject: "เปิดใช้งาน",
    btnDeleteProject: "ลบ",
    lblProjectName: "ชื่อโครงการ (Project Name)",
    lblProjectCode: "เลขที่เอกสาร/Spec อ้างอิง",
    lblProjectCompany: "บริษัท / ผู้รับเหมา",
    lblProjectSite: "สถานที่ / หน่วยผลิต",
    lblActiveProject: "โครงการที่ใช้งานอยู่",
    toastProjectCreated: "สร้างโครงการใหม่และเตรียม Tab 1–16 พร้อมใช้งานแล้ว",
    toastProjectSwitched: "สลับไปยังโครงการเรียบร้อยแล้ว",
    btnEditProject: "แก้ไข",
    btnSaveProjectEdit: "บันทึกการแก้ไข",
    lblActiveBanner: "กำลังทำงานในโครงการ:",
    btnAddSpecRow: "+ เพิ่มหัวข้อตรวจสอบ",
    colParam: "หัวข้อตรวจสอบ (Parameter)",
    h7ApqTitle: "ตารางที่ 1: APQ (Applicator Pre-Qualification) — ใช้เกณฑ์ CDS เท่านั้น",
    h7ApqNote: "หากมีตัวอย่างใดไม่ผ่านเกณฑ์ CDS จะต้องดำเนินการ Re-Test APQ (ไม่นำมารวมคำนวณ AQL 1.5%)",
    h7ProdTitle: "ตารางที่ 2: Production Sample Test (As-Installed) — คำนวณตามเกณฑ์ AQL 1.5%",
    h7ProdNote: "คำนวณจำนวนตัวอย่างจากน้ำหนักรวม (Tab 3) ÷ KG/Sample (ค่าเริ่มต้น 4,500 kg ตาม Spec 6.2.1) ดึงยอดจริงจาก Tab 7 เท่านั้น",
    h7CritTitle: "ตารางสรุปเกณฑ์อ้างอิง AQL 1.5% (API 936 Table 3)",
    critSamples: "จำนวนตัวอย่างในล็อต (Total Samples)",
    critFreq: "สุ่มตรวจขั้นต่ำ (Testing Frequency)",
    critAllow: "ตกได้สูงสุด (Allowable Defects)",
    critAction: "กรณีตกเกินเกณฑ์ (If Exceeded)",
    critActionVal: "ทดสอบเพิ่มจนครบ 100% ของล็อต (Cl. 8.4.4.3)",
    btnAddDryout: "+ เพิ่มช่วงเวลา",
    dryoutChartTitle: "กราฟ Pre-Dryout / Dryout Curve (Actual Temp vs Project Spec Target vs API-936 Max)",
    colStep: "ขั้นตอน (Step)",
    colDateTime: "วันที่/เวลา",
    colHr: "เวลา (Hr)",
    colActualC: "Actual (°C)",
    colApiMin: "API-936 Min",
    colApiMax: "API-936 Max",
    colSpecTarget: "Spec Target (°C)",
    colRateC: "Rate (°C/hr)",
    colNote: "หมายเหตุ",
    btnSwitchEditHome: "สลับ/แก้ไขโครงการ (Home)",
    btnAddMat: "+ เพิ่มชนิดปูน",
    btnAddBatch: "+ บันทึก Batch",
    btnAddRow: "+ เพิ่มแถว",
    btnAddProd: "+ เพิ่มตัวอย่าง Production",
    btnAddDaily: "+ เพิ่มบันทึก",
    btnAllCds: "ทั้งตาราง: CDS",
    btnAllApi: "ทั้งตาราง: CDS+API",
    donutTitle: "สัดส่วนปูนแต่ละชนิด (% ของ Total KG = 100%)",
    barTitle: "เปรียบเทียบผลผ่าน / ไม่ผ่าน (APQ vs Production)",
    footerEdit: "แก้ไขที่อยู่ / โลโก้",
    retestApq: "Re-Test APQ",
    retTestApqShort: "Re-Test APQ",
    pass: "ผ่าน",
    fail: "ไม่ผ่าน",
    modalTitle: "ตั้งค่าชื่อบริษัท โลโก้ และที่อยู่",
    modalCancel: "ยกเลิก",
    modalSave: "บันทึกการตั้งค่า",
    savedToast: "บันทึกข้อมูลอัตโนมัติเรียบร้อย",
    printDocType: "เอกสารควบคุมคุณภาพวัสดุทนไฟ (Refractory Quality Control Report)",
    colNo: "ลำดับ",
    colReportNo: "เลขที่รายงาน (Report No.)",
    colSampleNo: "รหัสชุดตัวอย่าง (Sample No.)",
    colMatCount: "จำนวนชนิดปูน",
    colMatList: "รายการปูนที่ทดสอบ",
    colQty: "จำนวน (ชิ้น)",
    colPass: "ผ่าน",
    colFail: "ไม่ผ่าน",
    colStatus: "สถานะ",
    colLink: "ลิงก์รายละเอียด",
    sheetTab5Sum: "Tab 6: สรุป APQ",
    sheetTab5Det: "Tab 6.1 / 6.2: รายละเอียดผลสอบ APQ",
    sheetTab6Sum: "Tab 7: สรุปงานผลิต",
    sheetTab6Det: "Tab 7.1 / 7.2: รายละเอียดผลสอบ Production",
    sheetsLabel: "ชีต:",
    allReports: "ทุกรายงาน",
    noteTab5Link: "หมายเหตุ: คลิกปุ่ม ดูใน Tab 6.2 เพื่อเปิดรายละเอียดของ Report Number นั้น (หรือกดแท็บ Tab 6.1 / 6.2: รายละเอียดผลสอบ APQ ด้านบน)",
    noteTab5Criteria: "เกณฑ์ APQ อ้างอิง CDS (หากไม่ผ่านต้อง Re-Test APQ)",
    tipSidebar: 'คำแนะนำ: กด "ซ่อน/เปิดเมนู" เพื่อขยายตาราง',
    lblTotalKg: "น้ำหนักปูนรวม (KG)",
    lblTab5Apq: "Tab 6: ผลสอบ APQ",
    lblTab6Prod: "Tab 7: งานผลิตจริง",
    lblTotalSamples: "จำนวนตัวอย่างทั้งหมด"
  },
  en: {
    brandEdit: "Edit Company/Logo",
    toggleSidebar: "Toggle Menu",
    toggleLegend: "Toggle Legend",
    toggleLegendColor: "Clear Legend Color",
    toggleTableColor: "Clear Table Colors",
    showLegend: "Show Legend",
    save: "Save",
    excel: "Excel",
    word: "Word",
    json: "Backup JSON",
    import: "Import",
    print: "Print",
    autoSaveLabel: "Auto-Save",
    legendRed: "RED = Input Required",
    legendGreen: "GREEN = Auto / No Input",
    navTitle: "Navigation Menu",
    grpMat: "Materials & Stock",
    grpTest: "Testing & AQL",
    grpLog: "Field & Summary",
    tHome: "0. Home / Projects",
    t1: "1. Dashboard",
    t2: "2. Material & CDS",
    t3: "3. List Materials",
    t4: "4. Physical Prop.",
    t5: "5. AQL 1.5%",
    t6: "6. APQ Registry",
    t7: "7. Production Test",
    t8: "8. Dryout & Curve",
    t9: "9. Daily Curing",
    t10: "10. VT & Hammer Test (Repair)",
    t11: "11. Retest Log",
    t12: "12. Close Log",
    t13: "13. Water & Weather",
    t14: "14. Anchor & Bend Test",
    t15: "15. Curing & Rebound",
    t16: "16. Release Certificate",
    t17: "17. Spec Matrix",
    t18: "18. Pre-Install & Surface",
    t19: "19. Batch Traceability",
    t20: "20. Mixing & Placement",
    t21: "21. Lab Sample CoC",
    t22: "22. Thickness & NCR Map",
    t23: "23. Doc Control & Freeze",
    h18: "Tab 18: Pre-Installation & Substrate Readiness",
    h19: "Tab 19: Batch Traceability & Shelf-Life Extension",
    h20: "Tab 20: Mixing & Placement Control",
    h21: "Tab 21: Lab Sample Chain-of-Custody & Specimen Tracking",
    h22: "Tab 22: Thickness Grid Log & NCR / Repair Photo Close-out",
    h23: "Tab 23: Document Control, Attachment Index & Freeze Snapshot",
    subAuditGroup: "QA/QC & Audit Extras",
    closeLogNote: "Click Re-Open to return an item to Tab 11 (Retest Log)",
    aqlChart1Title: "AQL 1.5% Overview: Min Required vs Actual Tested vs Failed",
    aqlChart1Sub: "Minimum required tests vs actual tested & failed samples per material",
    aqlChart2Title: "Extra Tests Required? (Remaining Min & Extra 100% Lot if Exceeded)",
    aqlChart2Sub: "Exceeding allowable defects requires 100% lot testing (API 936 Cl. 8.4.4.3)",
    aqlDashSumTitle: "AQL 1.5% Status by Material (Table 2 Action Summary)",
    aqlDashSumSub: "Auto-linked from Tab 3 (Total KG) and Tab 7 (Production Tests)",
    btnSetBackupFolder: "Backup Folder",
    btnMore: "More",
    btnFullBackup: "Full Backup JSON",
    btnResetData: "Reset Data",
    lblCurrentUnit: "Current Unit:",
    lblAllUnits: "All Units",
    btnAddVt: "+ Add VT & Hammer",
    btnAddWater: "+ Add Water Log",
    btnAddWeather: "+ Add Weather Log",
    btnAddAnchor: "+ Add Anchor",
    btnAddCure: "+ Add Curing Log",
    btnAddRebound: "+ Add Rebound Log",
    btnPrintCert: "Print Certificate",
    btnAddPreInstall: "+ Add Check",
    btnAddShelfExt: "+ Add Extension",
    btnAddBatchMap: "+ Add Mapping",
    btnAddMixPlace: "+ Add Mix/Place Log",
    btnAddLabCoc: "+ Add Lab Sample",
    btnAddThick: "+ Add Thickness",
    btnAddNcr: "+ Add NCR",
    btnFreezeSnap: "Freeze / Save Snapshot",
    btnAddDocIndex: "+ Add Doc Index",
    lblSnapHist: "23.1 Freeze Snapshots History (Read-Only MDR Checkpoints)",
    lblDocIdx: "23.2 Attachment / Photo & Cert Ref Index (MDR)",
    lblShelfExt: "19.1 Shelf-Life Extension / Re-qualification Log",
    lblBatchMap: "19.2 Batch-to-Panel Mapping (Traceability)",
    lblThickGrid: "22.1 Thickness Grid Log (Single/Hot-face, Backup, Floor)",
    lblNcrPhoto: "22.2 NCR / Defect Photo & Repair Close-out",
    lblWaterSub: "12.1 Water Quality & Mix Water Temp (Cl ≤ 200 ppm / ≤ 50 ppm SS • pH 6.5–8.5 • Water 15.5–21 °C)",
    lblWeatherSub: "12.2 Weather & Ambient Condition Log (Ambient / Shell: 10–32 °C API 936 / 10–35 °C Spec 105)",
    lblCureSub: "14.1 Curing Supervision Log (Min 24 hr • Membrane / Water Mist / Poly Cover)",
    lblReboundSub: "14.2 Gunning Rebound Ratio Calculator (Normal 15–25% • >30% Check Nozzle/Water)",
    colRateAuto: "Rate Auto (°C/hr)",
    colTcId: "TC ID / Location",
    colFuelNote: "Fuel/Burner/Exhaust Note",
    colCloseDate: "Close Date",
    colClosedBy: "Closed By",
    colReopenCnt: "Re-Open Count",
    colAction: "Action",
    colMat: "Material",
    colTotalKg: "Total KG",
    colLotSamples: "Lot Samples",
    colMinReq: "Min Request (AQL)",
    colActualTested: "Actual Tested",
    colFailAllow: "Failed / Allow",
    colRemMin: "Remaining Min",
    colExtraReq: "Extra Required",
    hHome: "Tab 0 (Home): Multi-Project Hub",
    h1: "Tab 1: Executive Dashboard & Analytics Charts",
    h2: "Tab 2: Refractory Material Master & Compliance Data Sheet (CDS)",
    h3: "Tab 3: List Materials / Batch Management (Auto Water/BD/CCS/PLC from CDS)",
    h4: "Tab 4: CDS vs API 936 — 3-Physical Properties Comparison",
    h5: "Tab 5: Test Criteria Summary — APQ & Production (AQL 1.5%)",
    h6: "Tab 6: Applicator APQ Summary by Report Number",
    h6Sub: "Tab 6.1: APQ Test Reports Detail by Report Number",
    h6ViewBtn: "View in Tab 6.2",
    h6BackSummary: "← Back to Tab 6 Summary",
    h7: "Tab 7: Production Sample Test Summary by Report Number",
    h7Sub: "Tab 7.1: Test Reports Detail by Report Number",
    h7ViewBtn: "View in Tab 7.2",
    h7BackSummary: "← Back to Tab 7 Summary",
    h8: "Tab 8: Pre-Dryout & Dryout Log with Temp-Time Curve (API 936 vs Spec)",
    h9: "Tab 9: Daily Installation & Curing Log",
    h10: "Tab 10: VT & Hammer Test & Repairs Re-inspection (Post-Dryout)",
    h11: "Tab 11: Testing Frequency & Retest Log (API 936 Cl. 8.2.4)",
    h12: "Tab 12: Closed Retest Log (Close Log)",
    h13: "Tab 13: Water Quality & Ambient Weather Log",
    h14: "Tab 14: Anchor Installation & Bend Test Log",
    h15: "Tab 15: Curing Supervision & Gunning Rebound Ratio",
    h16: "Tab 16: Refractory Inspection & Testing Release Certificate",
    h17: "Tab 17: Standards & Specification Comparison Matrix (Editable)",
    lblSignDate: "Signature",
    btnNewProject: "+ New Project",
    btnCloneProject: "Clone Current Project",
    btnSwitchProject: "Activate",
    btnDeleteProject: "Delete",
    lblProjectName: "Project Name",
    lblProjectCode: "Spec / Doc Ref",
    lblProjectCompany: "Company / Contractor",
    lblProjectSite: "Site / Unit",
    lblActiveProject: "Active Project",
    toastProjectCreated: "Created new project with Tab 1–16 initialized",
    toastProjectSwitched: "Switched active project",
    btnEditProject: "Edit",
    btnSaveProjectEdit: "Save Changes",
    lblActiveBanner: "Active Project:",
    btnAddSpecRow: "+ Add Parameter",
    colParam: "Parameter",
    h7ApqTitle: "Table 1: APQ (Applicator Pre-Qualification) — Strict CDS Criteria",
    h7ApqNote: "Any failure in APQ requires Re-Test APQ (excluded from Production AQL 1.5% calculation).",
    h7ProdTitle: "Table 2: Production Sample Test (As-Installed) — AQL 1.5% Calculation",
    h7ProdNote: "Calculated from Total KG (Tab 3) ÷ KG/Sample (default 4,500 kg per Spec 6.2.1), pulling actual counts from Tab 7 only.",
    h7CritTitle: "AQL 1.5% Reference Criteria Table (API 936 Table 3)",
    critSamples: "Total Samples Prepared",
    critFreq: "Testing Frequency (Min)",
    critAllow: "Allowable Defects",
    critAction: "Action if Exceeded",
    critActionVal: "Test remaining 100% of lot (Cl. 8.4.4.3)",
    btnAddDryout: "+ Add Step",
    dryoutChartTitle: "Pre-Dryout / Dryout Curve (Actual Temp vs Project Spec Target vs API-936 Max)",
    colStep: "Step",
    colDateTime: "Date / Time",
    colHr: "Time (Hr)",
    colActualC: "Actual (°C)",
    colApiMin: "API-936 Min",
    colApiMax: "API-936 Max",
    colSpecTarget: "Spec Target (°C)",
    colRateC: "Rate (°C/hr)",
    colNote: "Notes",
    btnSwitchEditHome: "Switch/Edit Project (Home)",
    btnAddMat: "+ Add Material",
    btnAddBatch: "+ Add Batch",
    btnAddRow: "+ Add Row",
    btnAddProd: "+ Add Production Sample",
    btnAddDaily: "+ Add Log",
    btnAllCds: "All: CDS",
    btnAllApi: "All: CDS+API",
    donutTitle: "Material Share (% of Total KG = 100%)",
    barTitle: "Pass / Fail Comparison (APQ vs Production)",
    footerEdit: "Edit Address / Logo",
    retestApq: "Re-Test APQ",
    retTestApqShort: "Re-Test APQ",
    pass: "PASS",
    fail: "FAIL",
    modalTitle: "Company Name, Logo & Address Settings",
    modalCancel: "Cancel",
    modalSave: "Save Settings",
    savedToast: "Auto-saved locally",
    printDocType: "Refractory Quality Control Report",
    colNo: "No",
    colReportNo: "Report Number",
    colSampleNo: "Sample No",
    colMatCount: "Materials (Count)",
    colMatList: "Tested Materials",
    colQty: "Samples (Qty)",
    colPass: "Pass",
    colFail: "Fail",
    colStatus: "Status",
    colLink: "Link",
    sheetTab5Sum: "Tab 6: APQ Summary",
    sheetTab5Det: "Tab 6.1 / 6.2: Test Reports Detail",
    sheetTab6Sum: "Tab 7: Report Summary",
    sheetTab6Det: "Tab 7.1 / 7.2: Test Reports Detail",
    sheetsLabel: "Sheets:",
    allReports: "All Reports",
    noteTab5Link: "Note: Click View in Tab 6.2 to open that Report Number's details (or use Tab 6.1 / 6.2: Test Reports Detail above).",
    noteTab5Criteria: "APQ follows CDS criteria (failures require Re-Test APQ)",
    tipSidebar: 'Tip: Click "Toggle Menu" to expand table width',
    lblTotalKg: "Total Material (KG)",
    lblTab5Apq: "Tab 6: APQ Result",
    lblTab6Prod: "Tab 7: Production",
    lblTotalSamples: "Total Test Samples"
  }
};

const DEFAULT_STATE = {
  lang: "th",
  sidebarCollapsed: false,
  legendHidden: false,
  legendColorless: false,
  tableColorsOff: false,
  lastSaved: "",
  projectMeta: {
    company: "VATANA PHAISAL ENGINEERING (KHS), THAILAND",
    companyShort: "VPE",
    subtitle: "Refractory APQ & Production Sample Management • A99-10-SEA-MB-5000114105-105 • API 936 (3-Physical Properties)",
    address: "Vatana Phaisal Engineering (KHS), Thailand • Refractory Castable Material Management System v23",
    logoDataUrl: "",
    project: "Ras Laffan Petrochemicals II Project - Ethylene Plant (Unit 10)",
    specRef: "A99-10-SEA-MB-5000114105-105 Rev. 0 & API 936 (3-Physical Properties)"
  },
  materials: [
    { id: "KL-2000HS", name: "KL-2000HS", spec: "CDS / API 936", waterRange: "44 - 54%", waterTarget: 49.0, mixTime: "6 min", bdMin: 55, bdMax: 67, bdAuto: 61.0, ccsMin: 275, plcMax: -1.00, shelfLifeMo: 12 },
    { id: "KL-2300Li", name: "KL-2300Li", spec: "CDS / API 936", waterRange: "45 - 54%", waterTarget: 50.0, mixTime: "6 min", bdMin: 50, bdMax: 67, bdAuto: 58.5, ccsMin: 275, plcMax: -1.00, shelfLifeMo: 6 },
    { id: "KL-2500HS", name: "KL-2500HS", spec: "CDS / API 936", waterRange: "27 - 35%", waterTarget: 28.9, mixTime: "3 - 6 min", bdMin: 79, bdMax: 89, bdAuto: 84.0, ccsMin: 700, plcMax: -0.55, shelfLifeMo: 12 }
  ],
  batches: [
    { material: "KL-2000HS", batchNo: "6292A", totalKg: 69500, bagKg: 18.1, mfgDate: "2026-10-19", status: "Active" },
    { material: "KL-2000HS", batchNo: "6265A", totalKg: 42792, bagKg: 18.1, mfgDate: "2026-10-22", status: "Active" },
    { material: "KL-2000HS", batchNo: "6298A", totalKg: 75000, bagKg: 18.1, mfgDate: "2026-10-25", status: "Active" },
    { material: "KL-2000HS", batchNo: "6286A", totalKg: 99912, bagKg: 18.1, mfgDate: "2026-10-13", status: "Active" },
    { material: "KL-2000HS", batchNo: "6292A", totalKg: 19548, bagKg: 18.1, mfgDate: "2026-10-19", status: "Active" },
    { material: "KL-2300Li", batchNo: "6261A", totalKg: 57558, bagKg: 18.1, mfgDate: "2026-09-18", status: "Active" },
    { material: "KL-2300Li", batchNo: "6265A", totalKg: 14118, bagKg: 18.1, mfgDate: "2026-09-22", status: "Active" },
    { material: "KL-2500HS", batchNo: "6258A", totalKg: 6000, bagKg: 25, mfgDate: "2026-09-15", status: "Active" },
    { material: "KL-2500HS", batchNo: "6255A", totalKg: 99000, bagKg: 25, mfgDate: "2026-09-11", status: "Active" },
    { material: "KL-2500HS", batchNo: "6258A", totalKg: 63000, bagKg: 25, mfgDate: "2026-09-14", status: "Active" }
  ],
  apq: [
    { no: 1, name: "Arnon S", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-01", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 410.29, bd: 53, plc: -0.52, criteria: "CDS" },
    { no: 2, name: "Suriya K", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-02", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 467.65, bd: 53, plc: -0.53, criteria: "CDS" },
    { no: 3, name: "Nathaphon P", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-03", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 507.57, bd: 55, plc: -0.50, criteria: "CDS" },
    { no: 4, name: "Boonyeun K", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-04", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 457.34, bd: 54, plc: -0.49, criteria: "CDS" },
    { no: 5, name: "Anawin J", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-05", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 403.62, bd: 53, plc: -0.49, criteria: "CDS" },
    { no: 6, name: "Sombun C", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-06", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 466.31, bd: 53, plc: -0.49, criteria: "CDS" },
    { no: 7, name: "Prasoet S", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-07", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 418.91, bd: 53, plc: -0.51, criteria: "CDS" },
    { no: 8, name: "Oakson B", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-08", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 329.82, bd: 52, plc: -0.50, criteria: "CDS" },
    { no: 9, name: "Yotsakorn K", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-09", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 439.21, bd: 52, plc: -0.54, criteria: "CDS" },
    { no: 10, name: "Jamnong P", report: "APQ-2026-001", equip: "APQ-KL-2000HS", sample: "A-10", sampleNo: "A", mat: "KL-2000HS", batch: "6295A", water: 49.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 654.46, bd: 51, plc: -0.51, criteria: "CDS" },
    { no: 11, name: "Suriya K", report: "APQ-2026-002", equip: "APQ-KL-2300Li", sample: "B-01", sampleNo: "B", mat: "KL-2300Li", batch: "6265A", water: 50.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 325.00, bd: 51, plc: -0.48, criteria: "CDS" },
    { no: 12, name: "Anawin J", report: "APQ-2026-002", equip: "F301-ETS-N3-0°", sample: "B-02", sampleNo: "B", mat: "KL-2300Li", batch: "6265A", water: 50.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 273.62, bd: 50, plc: -0.48, criteria: "CDS" },
    { no: 13, name: "Jamnong P", report: "APQ-2026-002", equip: "F301-ETS-S3-180°", sample: "B-03", sampleNo: "B", mat: "KL-2300Li", batch: "6265A", water: 50.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 296.54, bd: 50, plc: -0.47, criteria: "CDS" },
    { no: 14, name: "Prasoet S", report: "APQ-2026-002", equip: "F301-ETS-CM1-0°", sample: "B-04", sampleNo: "B", mat: "KL-2300Li", batch: "6265A", water: 50.0, mix: 6, mixDate: "2026-12-14", testDate: "2026-12-21", ccs: 297.72, bd: 51, plc: -0.48, criteria: "CDS" },
    { no: 15, name: "Anawin J", report: "APQ-2026-003", equip: "APQ-KL-2500HS", sample: "C-01", sampleNo: "C", mat: "KL-2500HS", batch: "6258A", water: 28.9, mix: 4, mixDate: "2026-12-15", testDate: "2026-12-21", ccs: 1029.00, bd: 86, plc: -0.19, criteria: "CDS" },
    { no: 16, name: "Suriya K", report: "APQ-2026-003", equip: "APQ-KL-2500HS", sample: "C-02", sampleNo: "C", mat: "KL-2500HS", batch: "6258A", water: 28.9, mix: 4, mixDate: "2026-12-15", testDate: "2026-12-21", ccs: 1100.00, bd: 87, plc: -0.20, criteria: "CDS" },
    { no: 17, name: "Jamnong P", report: "APQ-2026-003", equip: "APQ-KL-2500HS", sample: "C-03", sampleNo: "C", mat: "KL-2500HS", batch: "6258A", water: 28.9, mix: 4, mixDate: "2026-12-15", testDate: "2026-12-21", ccs: 1159.00, bd: 87, plc: -0.21, criteria: "CDS" },
    { no: 18, name: "Prasoet S", report: "APQ-2026-003", equip: "APQ-KL-2500HS", sample: "C-04", sampleNo: "C", mat: "KL-2500HS", batch: "6258A", water: 28.9, mix: 4, mixDate: "2026-12-15", testDate: "2026-12-21", ccs: 1103.00, bd: 87, plc: -0.22, criteria: "CDS" },
    { no: 19, name: "Anawin J", report: "APQ-2026-003", equip: "APQ-KL-2500HS", sample: "C-05", sampleNo: "C", mat: "KL-2500HS", batch: "6258A", water: 31.0, mix: 4, mixDate: "2026-12-15", testDate: "2026-12-21", ccs: 866.00, bd: 82, plc: -0.19, criteria: "CDS" },
    { no: 20, name: "Suriya K", report: "APQ-2026-003", equip: "APQ-KL-2500HS", sample: "C-06", sampleNo: "C", mat: "KL-2500HS", batch: "6258A", water: 31.0, mix: 4, mixDate: "2026-12-15", testDate: "2026-12-21", ccs: 873.00, bd: 82, plc: -0.20, criteria: "CDS" }
  ],
  production: [
    { no: 1, name: "Suriya K", report: "PROD-2026-001", equip: "Convection Box 1 (Back-up)", sample: "P-01", sampleNo: "", mat: "KL-2000HS", batch: "6292A", water: 46.5, mix: 6, mixDate: "2026-12-18", testDate: "2026-12-25", ccs: 390.00, bd: 54, plc: -0.48, criteria: "CDS+API" },
    { no: 2, name: "Anawin J", report: "PROD-2026-001", equip: "Convection Box 1 (Hot-face)", sample: "P-02", sampleNo: "", mat: "KL-2300Li", batch: "6261A", water: 48.0, mix: 6, mixDate: "2026-12-18", testDate: "2026-12-25", ccs: 310.00, bd: 52, plc: -0.45, criteria: "CDS+API" },
    { no: 3, name: "Jamnong P", report: "PROD-2026-001", equip: "Convection Box 1 (Hot-face)", sample: "P-03", sampleNo: "", mat: "KL-2300Li", batch: "6265A", water: 48.0, mix: 6, mixDate: "2026-12-18", testDate: "2026-12-25", ccs: 220.00, bd: 48, plc: -0.52, criteria: "CDS+API" },
    { no: 4, name: "Prasoet S", report: "PROD-2026-002", equip: "Convection Box 2 (Back-up)", sample: "P-04", sampleNo: "", mat: "KL-2000HS", batch: "6286A", water: 47.0, mix: 6, mixDate: "2026-12-20", testDate: "2026-12-27", ccs: 420.00, bd: 56, plc: -0.42, criteria: "CDS+API" },
    { no: 5, name: "Suriya K", report: "PROD-2026-002", equip: "Convection Box 2 (Burner)", sample: "P-05", sampleNo: "", mat: "KL-2500HS", batch: "6258A", water: 29.0, mix: 4, mixDate: "2026-12-20", testDate: "2026-12-27", ccs: 980.00, bd: 85, plc: -0.22, criteria: "CDS+API" },
    { no: 6, name: "Anawin J", report: "PROD-2026-003", equip: "Radiant Wall (Hot-face)", sample: "P-06", sampleNo: "", mat: "KL-2500HS", batch: "6255A", water: 29.5, mix: 4, mixDate: "2026-12-22", testDate: "2026-12-29", ccs: 1050.00, bd: 86, plc: -0.19, criteria: "CDS+API" }
  ],
  retests: [
    { report: "APQ-2026-001", sampleNo: "A", batch: "6295A", mat: "KL-2000HS", failDate: "2026-12-21", reason: "BD 51-54 pcf < CDS 55-67 pcf (49% water)", action: "Reduce water to 45.5-46.5%, 2-stage water addition, full panel H&V re-cast", retestDate: "Pending", verdict: "Re-Test APQ" }
  ],
  dryoutLogs: [
    { step: "Pre-Dryout (Hold)", dateTime: "2026-12-23 08:00", hr: 0, actualTempC: 30, apiMinC: 16, apiMaxC: 32, specTargetC: 30, rateC: 0, status: "Hold / Curing", note: "เริ่มหลังบ่มตัวครบ ≥ 24 ชม. ตรวจ Hammer/VT เรียบร้อย" },
    { step: "Ramp 1", dateTime: "2026-12-23 11:00", hr: 3, actualTempC: 120, apiMinC: 120, apiMaxC: 150, specTargetC: 135, rateC: 30, status: "OK", note: "API Table 6: 28–56 °C/hr" },
    { step: "Hold 1 (120–150 °C)", dateTime: "2026-12-23 17:00", hr: 9, actualTempC: 140, apiMinC: 120, apiMaxC: 150, specTargetC: 140, rateC: 0, status: "Hold", note: "ไล่ความชื้นอิสระ (Free water)" },
    { step: "Ramp 2", dateTime: "2026-12-23 21:00", hr: 13, actualTempC: 320, apiMinC: 315, apiMaxC: 370, specTargetC: 330, rateC: 45, status: "OK", note: "Spec 105: ≤ 55.5 °C/hr" },
    { step: "Hold 2 (315–370 °C)", dateTime: "2026-12-24 03:00", hr: 19, actualTempC: 340, apiMinC: 315, apiMaxC: 370, specTargetC: 340, rateC: 0, status: "Hold", note: "ไล่น้ำในผลึก (Combined water)" },
    { step: "Ramp 3", dateTime: "2026-12-24 08:00", hr: 24, actualTempC: 550, apiMinC: 540, apiMaxC: 565, specTargetC: 550, rateC: 42, status: "OK", note: "Hold ตาม Table 6" },
    { step: "Cool-down", dateTime: "2026-12-24 14:00", hr: 30, actualTempC: 300, apiMinC: 0, apiMaxC: 565, specTargetC: 300, rateC: -42, status: "Cooling", note: "ลดอุณหภูมิ ≤ 56 °C/hr" }
  ],
  dailyLogs: [
    { date: "2026-12-14", area: "APQ Panel Casting (H&V)", tempC: 27.5, waterPh: 7.2, clPpm: 35, curingHr: 24, hammerTest: "100% Sound", status: "Pass" },
    { date: "2026-12-15", area: "APQ Panel Casting (2500HS)", tempC: 28.0, waterPh: 7.1, clPpm: 40, curingHr: 24, hammerTest: "100% Sound", status: "Pass" }
  ],
  aqlByMat: {
    "KL-2000HS": { kgPerSample: 4500 },
    "KL-2300Li": { kgPerSample: 4500 },
    "KL-2500HS": { kgPerSample: 4500 }
  },
  specMatrix: [
  {
    "id": "11.1",
    "label": "11.1 เอกสารอ้างอิง & เตรียมผิว",
    "labelEn": "11.1 References & Surface Prep",
    "title": "Tab 11.1: เอกสารอ้างอิง & การเตรียมผิว (References & Pre-Installation)",
    "rows": [
      {
        "item": "Refer Project Specification No.",
        "api936": "ตามที่ Owner กำหนด",
        "cds": "P186919-REF-01 Rev. AA (Sep 2026)",
        "api560": "ระบุตามโครงการ / Furnace",
        "spec": "Spec 104: A99-10-SEA-MB-5000114105-104 Rev.0 (Fiber)\nSpec 105: A99-10-SEA-MB-5000114105-105 Rev.0 (Refractory)"
      },
      {
        "item": "Refer Inspection & Test Plan (ITP) No.",
        "api936": "ตาม Owner ITP",
        "cds": "ตามโครงการ / Hold Points",
        "api560": "ระบุตามโครงการ",
        "spec": "ตาม Technip / VPE ITP (Ras Laffan II)"
      },
      {
        "item": "Refer API-936 (2024)",
        "api936": "API Std 936, 5th Ed. (March 2024)",
        "cds": "อ้างอิง API 936 (5th Ed., 2024)",
        "api560": "-",
        "spec": "อ้างอิง API 936 (5th Ed., 2024)"
      },
      {
        "item": "Refer API-560",
        "api936": "-",
        "cds": "-",
        "api560": "API 560: Fired Heaters for General Refinery Service",
        "spec": "เพิ่มเติมได้ตามโครงการ"
      },
      {
        "item": "Surface Preparation",
        "api936": "SSPC-SP7 / NACE No. 4 ขั้นต่ำ\nซ่อมเฉพาะจุด: SSPC-SP3",
        "cds": "SSPC-SP7 (Sweep Blast) หรือ SSPC-SP3 (Power Tool)\nSpot grinding ที่จุดเชื่อม Anchor",
        "api560": "-",
        "spec": "Spec 104: SSPC-SP6 (Commercial Blast)\nSpec 105: SSPC-SP7 หรือ SSPC-SP3 (Hold Point)"
      },
      {
        "item": "Mastic Coating (mm)",
        "api936": "-",
        "cds": "ตามแบบติดตั้ง / ผู้ผลิต",
        "api560": "-",
        "spec": "Spec 104: ใช้กับพื้นผิวรับ Anchor/Mastic (ระบุความหนาเพิ่มได้)"
      }
    ]
  },
  {
    "id": "11.2",
    "label": "11.2 วัสดุ น้ำผสม อุณหภูมิ & การผสม",
    "labelEn": "11.2 Materials, Water, Temp & Mixing",
    "title": "Tab 11.2: วัสดุ น้ำผสม อุณหภูมิ & การผสม (Materials, Water, Temp & Mixing)",
    "rows": [
      {
        "item": "Shelf Life & Re-qual",
        "api936": "≤ 12 เดือน (ต่ออายุได้ครั้งละ 3 เดือน)",
        "cds": "ตรวจ Batch date ก่อนใช้ ห้ามใช้ของหมดอายุ",
        "api560": "-",
        "spec": "Spec 105: Castable ≤ 2 เดือน ณ วันส่ง, ≤ 6 เดือน ณ วันติดตั้ง (เกินต้อง Re-qual)"
      },
      {
        "item": "Dry Material Storage Temp",
        "api936": "5 °C – 38 °C (40–100 °F) หรือตามผู้ผลิต",
        "cds": "10 °C – 40 °C ในร่ม ยกระดับ ห้ามโดนแดดจัด",
        "api560": "-",
        "spec": "Spec 104: แห้ง/ร่ม กันความชื้น\nSpec 105: ในร่มบนแผ่นคอนกรีตแห้ง"
      },
      {
        "item": "Mixing Water Temp",
        "api936": "16 °C – 27 °C (60–80 °F)",
        "cds": "15.5 °C – 21 °C (หรือตามผู้ผลิต)",
        "api560": "-",
        "spec": "Spec 105: 15.5 °C – 21 °C (60–70 °F)\nใช้น้ำเย็นเมื่ออากาศ > 35 °C (ห้ามมีเศษน้ำแข็ง)"
      },
      {
        "item": "Wet Material / Placement Temp",
        "api936": "16 °C – 27 °C (60–80 °F)",
        "cds": "คุมผ่านน้ำผสม (15.5–21 °C) และที่ร่ม",
        "api560": "-",
        "spec": "Spec 105: 15.5 °C – 24 °C (60–75 °F)"
      },
      {
        "item": "Surface / Ambient & Shell Temp",
        "api936": "10 °C – 32 °C (50–90 °F) ระหว่างติดตั้ง + 24 ชม.",
        "cds": "10 °C – 35 °C ระหว่างติดตั้งและบ่มตัว",
        "api560": "-",
        "spec": "Spec 105: 10 °C – 35 °C (Optimal: 27–35 °C)"
      },
      {
        "item": "Water pH Range",
        "api936": "6.5 – 8.5 (Potable water)",
        "cds": "Potable water ตามมาตรฐานน้ำดื่ม",
        "api560": "-",
        "spec": "Potable / treated water (pre-tested)"
      },
      {
        "item": "Chloride (Cl) ppm",
        "api936": "≤ 200 ppm (≤ 50 ppm สำหรับ Stainless Steel)",
        "cds": "≤ 200 ppm",
        "api560": "-",
        "spec": "ตรวจรับรองตามมาตรฐานน้ำดื่มโครงการ"
      },
      {
        "item": "Mixing Time",
        "api936": "ตามเอกสารผู้ผลิต (CDS)",
        "cds": "KL-2000HS / 2300Li: 6 min\nKL-2500HS: 3–6 min",
        "api560": "-",
        "spec": "ตามคำแนะนำผู้ผลิต (CDS)"
      }
    ]
  },
  {
    "id": "11.3",
    "label": "11.3 Anchor, Bend Test & Panel Size",
    "labelEn": "11.3 Anchors, Bend Test & Panel",
    "title": "Tab 11.3: Anchor, Bend Test & Panel Size (Anchors & Pre-Qualification)",
    "rows": [
      {
        "item": "Bend Test Inspection %",
        "api936": "ดัดทดสอบช่วง setup และสุ่มระหว่างผลิต (§ 7.4.1)",
        "cds": "ดัดทดสอบ 3 ตัวแรก และสุ่มดัดหน้างาน",
        "api560": "-",
        "spec": "ดัด 3 test studs ก่อนเริ่มกะ/พัก/setup (หรือใช้ Torque test 8 N-m)"
      },
      {
        "item": "Angle for Bend Test",
        "api936": "90° แล้วดัดกลับตั้งตรง",
        "cds": "90° แล้วดัดกลับ",
        "api560": "-",
        "spec": "90° ไป-กลับ (หรือ Torque 8 N-m / 6 ft-lb)"
      },
      {
        "item": "Anchor PMI %",
        "api936": "100% PMI หากไม่มีโค้ด/มาร์กกิ้ง",
        "cds": "5% PMI ต่อ lot ผลิต",
        "api560": "-",
        "spec": "3 ชิ้นต่อ 1,000 ชิ้น (Random) + Mill cert"
      },
      {
        "item": "Anchor Height & Cover",
        "api936": "สูง ~75% ของความหนา; Cover ≥ 25 mm (1\")",
        "cds": "Tip cover ≥ 25 mm (1\")",
        "api560": "-",
        "spec": "สูง ~75%; Cover ≥ 25 mm (1\")"
      },
      {
        "item": "Panel Size (Mock-up / APQ)",
        "api936": "Gunning: ≥ 600×600 mm\nAbrasion: 300×300 mm\nPlastic: 600×300 mm",
        "cds": "Mock-up: ≥ 600×600 mm (หนาและ Anchor ตามหน้างานจริง)",
        "api560": "-",
        "spec": "Spec 105: Cast/Hand-packed ≥ 450×450 mm\nGunning: 900×900 mm (3×3 ft) ยิงมุม 45°"
      },
      {
        "item": "Test Specimen Dimensions",
        "api936": "CCS/BD: 50×50×50 mm\nPLC: 50×50×230 mm",
        "cds": "CCS/BD: 50×50×50 mm (3 ก้อน)\nPLC: 50×50×230 mm (1 ชิ้น)",
        "api560": "-",
        "spec": "Spec 105: CCS/BD 50×50×50 mm (3), PLC 50×50×230 mm (1)\n(ไม่ต้องทำ Abrasion สำหรับ KL-2000HS/2300Li/2500HS)"
      }
    ]
  },
  {
    "id": "11.4",
    "label": "11.4 ความหนา การบ่ม รอยร้าว & Hammer",
    "labelEn": "11.4 Thickness, Curing & Hammer",
    "title": "Tab 11.4: ความหนา การบ่ม รอยร้าว & Hammer Test (Post-Installation & QC)",
    "rows": [
      {
        "item": "Thickness Tolerance — Single / Hot Face (Min/Max)",
        "api936": "ตามที่ Owner กำหนด (§ 5.1.2 d)",
        "cds": "Min: -0 mm / Max: +6 mm",
        "api560": "-",
        "spec": "Spec 105: Min: -0 mm / Max: +6 mm (+1/4\")"
      },
      {
        "item": "Thickness Tolerance — Double / Backup Layer (Min/Max)",
        "api936": "ตามที่ Owner กำหนด",
        "cds": "Min: -6 mm / Max: +0 mm",
        "api560": "-",
        "spec": "Spec 105: Min: -6 mm / Max: +0 mm"
      },
      {
        "item": "Thickness Tolerance — Floor / Cast Lining",
        "api936": "ตามที่ Owner กำหนด",
        "cds": "± 6 mm",
        "api560": "-",
        "spec": "Spec 105: ± 6 mm (1/4\")"
      },
      {
        "item": "Curing Temp & Method",
        "api936": "16–32 °C ≥ 24 ชม. (Membrane / Wetting / Poly)",
        "cds": "15.5–35 °C ≥ 24 ชม. (พ่นละอองน้ำทุก 2 ชม. / คลุม)",
        "api560": "-",
        "spec": "Spec 105: 10–35 °C ≥ 24 ชม. (พ่นละอองน้ำทุก ≤ 30 นาที หรือน้ำยาบ่ม non-wax)"
      },
      {
        "item": "Crack & Depth Acceptance",
        "api936": "ตาม Owner (ทั่วไปยอมรับ Hairline crack)",
        "cds": "Hairline ยอมรับได้; กว้าง > 1.5 mm และลึก > 50 mm ต้องสกัดซ่อม",
        "api560": "-",
        "spec": "Hairline ยอมรับได้; กว้าง > 1.5 mm (1/16\") และลึก > 50 mm (2\") ต้องสกัดซ่อม"
      },
      {
        "item": "Min Repair Area",
        "api936": "สกัดให้เจอ Anchor 3 ตัว",
        "cds": "≥ 300×300 mm (เกินจุดบกพร่อง 50 mm) เจอ Anchor 3 ตัว",
        "api560": "-",
        "spec": "≥ 900 cm² (1 ft²) ขอบตัดเอียง dovetail เจอ Anchor 3 ตัว"
      },
      {
        "item": "Hammer Inspection %",
        "api936": "เคาะประเมินเสียงสะท้อน (ไม่ระบุขนาดค้อน)",
        "cds": "100% หลังบ่ม; ค้อน Ball Peen ≤ 500 g ระยะ ≤ 300 mm (1 ft)",
        "api560": "-",
        "spec": "Spec 105: 100% หลังบ่ม 24 ชม.; ค้อน 0.34 kg (12 oz) ระยะ ≤ 300 mm (1 ft)"
      }
    ]
  },
  {
    "id": "11.5",
    "label": "11.5 Pre-Dryout, Dryout, Lab & Joints",
    "labelEn": "11.5 Pre-Dryout, Dryout & Lab",
    "title": "Tab 11.5: Pre-Dryout, Dryout / Heat-up, Lab Testing & Joints",
    "rows": [
      {
        "item": "Pre-Dryout / Curing Hold Before Heat-up",
        "api936": "บ่มตัว ≥ 24 ชม. ที่ 16–32 °C ก่อนเริ่ม Dryout (§ 9.13.1)",
        "cds": "บ่มตัว ≥ 24 ชม. (15.5–35 °C) และตรวจสภาพผิว/รอยร้าว",
        "api560": "ระบุตามเอกสาร Dryout / Heating Curve ของโครงการ",
        "spec": "Spec 105: บ่ม ≥ 24 ชม. (10–35 °C) ก่อนเริ่ม Dryout; ตรวจ Hammer/VT"
      },
      {
        "item": "Pre-Dryout / Low-Temp Soak & Holds",
        "api936": "Holds ตาม Table 6: 120–150 °C, 315–370 °C, 540–565 °C",
        "cds": "อ้างอิง Dryout Procedure P04-10-SEA-MB-5000114105-041",
        "api560": "ตรวจสอบ Thermocouple (TC) และ Hold points ตามแบบ",
        "spec": "P04-10-SEA-MB-5000114105-041 (ยึดตามตาราง Hold ของโครงการ)"
      },
      {
        "item": "Dryout / Heat-up Rate",
        "api936": "28–56 °C/ชม. (50–100 °F/ชม.) ตาม Table 6 (ขึ้นกับ Density)",
        "cds": "ตามเอกสาร Dryout Procedure P04-10-SEA-MB-5000114105-041",
        "api560": "คุมอัตราการเพิ่มอุณหภูมิให้สม่ำเสมอตาม Curve",
        "spec": "Spec 105: สูงสุด ≤ 55.5 °C/ชม. (100 °F/ชม.) สำหรับ Castable/Plastic"
      },
      {
        "item": "Cool-down Rate (Post-Dryout)",
        "api936": "ลง ≤ 56 °C/ชม. (ตาม Table 6 / แนวทางผู้ผลิต)",
        "cds": "ปล่อยเย็นตาม Dryout Procedure / แนวทางโครงการ",
        "api560": "ควบคุมการลดอุณหภูมิเพื่อลด Thermal shock",
        "spec": "ยึดตาม P04-10-SEA-MB-5000114105-041 และคำแนะนำผู้ผลิต"
      },
      {
        "item": "Oven Drying Temp (Lab)",
        "api936": "104–110 °C (220–230 °F) ≥ 12 ชม. (§ 8.5.4 a)",
        "cds": "110 °C ≥ 12 ชม.",
        "api560": "-",
        "spec": "110 °C (230 °F) ≥ 12 ชม."
      },
      {
        "item": "Oven Firing Temp (Lab)",
        "api936": "815 °C (1500 °F) ขึ้น ≤ 170 °C/ชม. แช่ 5 ชม. ลง ≤ 280 °C/ชม.",
        "cds": "816 °C แช่ 5 ชม. ปล่อยเย็น",
        "api560": "-",
        "spec": "816 °C (1500 °F) ขึ้น ≤ 166 °C/ชม. แช่ 5 ชม."
      },
      {
        "item": "Joints & Overlap",
        "api936": "Expansion relief: 3 mm; Cold joint: cutback 90°",
        "cds": "Cold joint: 45° step 0.5\"; Stagger 120 mm",
        "api560": "-",
        "spec": "Spec 104: Overlap ≥ 100 mm\nSpec 105: Expansion joint 12 mm ทุก 2 m"
      }
    ]
  }
]
};

const TAB_META = {
  tabHome: { dot: "bg-amber-400", active: "bg-amber-500 text-slate-950 shadow" },
  tab1:  { dot: "bg-indigo-400",  active: "bg-indigo-600 text-white shadow" },
  tab2:  { dot: "bg-sky-400",     active: "bg-sky-600 text-white shadow" },
  tab3:  { dot: "bg-violet-400",  active: "bg-violet-600 text-white shadow" },
  tab5:  { dot: "bg-amber-400",   active: "bg-amber-500 text-slate-950 shadow" },
  tab6:  { dot: "bg-teal-400",    active: "bg-teal-600 text-white shadow" },
  tab7:  { dot: "bg-rose-400",    active: "bg-rose-600 text-white shadow" },
  tab8:  { dot: "bg-orange-400",  active: "bg-orange-600 text-white shadow" },
  tab9:  { dot: "bg-cyan-400",    active: "bg-cyan-600 text-white shadow" },
  tabDryout: { dot: "bg-rose-400", active: "bg-rose-600 text-white shadow" },
  tab10: { dot: "bg-emerald-400", active: "bg-emerald-600 text-white shadow" },
  tab11: { dot: "bg-slate-400",   active: "bg-slate-800 text-white shadow" },
  tab12Close: { dot: "bg-emerald-500", active: "bg-emerald-700 text-white shadow" }
};

function clsInput() {
  return state.tableColorsOff
    ? "border border-slate-300 bg-white text-slate-900 rounded px-1.5 py-1 focus:outline-none focus:border-slate-500"
    : "border-2 border-rose-400 bg-rose-50/70 rounded px-1.5 py-1 focus:outline-none focus:border-rose-600";
}
function clsAuto() {
  return state.tableColorsOff
    ? "border border-slate-300 bg-white text-slate-800 font-medium rounded px-1.5 py-1 select-none"
    : "border border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold rounded px-1.5 py-1 select-none";
}
const CLS_INPUT_PLACEHOLDER = true;

let state = loadState();
let currentTab = "tab10";
let charts = {};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.th[key] || key;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      projectMeta: { ...DEFAULT_STATE.projectMeta, ...(parsed.projectMeta || {}) },
      aqlByMat: { ...DEFAULT_STATE.aqlByMat, ...(parsed.aqlByMat || {}) }
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}


const PROJECTS_KEY = "vpe_refractory_projects_v23";
let projectsStore = loadProjectsStore();

function snapshotCurrentProjectData(srcState) {
  return {
    projectMeta: JSON.parse(JSON.stringify(srcState.projectMeta || DEFAULT_STATE.projectMeta)),
    materials: JSON.parse(JSON.stringify(srcState.materials || DEFAULT_STATE.materials)),
    batches: JSON.parse(JSON.stringify(srcState.batches || [])),
    apq: JSON.parse(JSON.stringify(srcState.apq || [])),
    production: JSON.parse(JSON.stringify(srcState.production || [])),
    retests: JSON.parse(JSON.stringify(srcState.retests || [])),
    dailyLogs: JSON.parse(JSON.stringify(srcState.dailyLogs || [])),
    dryoutLogs: JSON.parse(JSON.stringify(srcState.dryoutLogs || [])),
    aqlByMat: JSON.parse(JSON.stringify(srcState.aqlByMat || DEFAULT_STATE.aqlByMat)),
    specMatrix: JSON.parse(JSON.stringify(srcState.specMatrix || DEFAULT_STATE.specMatrix))
  };
}

function createBlankProjectData(meta) {
  const baseMats = JSON.parse(JSON.stringify(DEFAULT_STATE.materials));
  const aqlByMat = {};
  baseMats.forEach(m => { aqlByMat[m.name] = { kgPerSample: 4500 }; });
  return {
    projectMeta: {
      company: meta.company || DEFAULT_STATE.projectMeta.company,
      companyShort: meta.companyShort || DEFAULT_STATE.projectMeta.companyShort,
      subtitle: `${meta.project} • ${meta.specRef}`,
      address: DEFAULT_STATE.projectMeta.address,
      logoDataUrl: state.projectMeta?.logoDataUrl || "",
      project: meta.project,
      specRef: meta.specRef || "Per Project Specification",
      site: meta.site || ""
    },
    materials: baseMats,
    batches: [],
    apq: [],
    production: [],
    retests: [],
    dryoutLogs: [
    { step: "Pre-Dryout (Hold)", dateTime: "2026-12-23 08:00", hr: 0, actualTempC: 30, apiMinC: 16, apiMaxC: 32, specTargetC: 30, rateC: 0, status: "Hold / Curing", note: "เริ่มหลังบ่มตัวครบ ≥ 24 ชม. ตรวจ Hammer/VT เรียบร้อย" },
    { step: "Ramp 1", dateTime: "2026-12-23 11:00", hr: 3, actualTempC: 120, apiMinC: 120, apiMaxC: 150, specTargetC: 135, rateC: 30, status: "OK", note: "API Table 6: 28–56 °C/hr" },
    { step: "Hold 1 (120–150 °C)", dateTime: "2026-12-23 17:00", hr: 9, actualTempC: 140, apiMinC: 120, apiMaxC: 150, specTargetC: 140, rateC: 0, status: "Hold", note: "ไล่ความชื้นอิสระ (Free water)" },
    { step: "Ramp 2", dateTime: "2026-12-23 21:00", hr: 13, actualTempC: 320, apiMinC: 315, apiMaxC: 370, specTargetC: 330, rateC: 45, status: "OK", note: "Spec 105: ≤ 55.5 °C/hr" },
    { step: "Hold 2 (315–370 °C)", dateTime: "2026-12-24 03:00", hr: 19, actualTempC: 340, apiMinC: 315, apiMaxC: 370, specTargetC: 340, rateC: 0, status: "Hold", note: "ไล่น้ำในผลึก (Combined water)" },
    { step: "Ramp 3", dateTime: "2026-12-24 08:00", hr: 24, actualTempC: 550, apiMinC: 540, apiMaxC: 565, specTargetC: 550, rateC: 42, status: "OK", note: "Hold ตาม Table 6" },
    { step: "Cool-down", dateTime: "2026-12-24 14:00", hr: 30, actualTempC: 300, apiMinC: 0, apiMaxC: 565, specTargetC: 300, rateC: -42, status: "Cooling", note: "ลดอุณหภูมิ ≤ 56 °C/hr" }
  ],
  dailyLogs: [],
    aqlByMat,
    specMatrix: JSON.parse(JSON.stringify(DEFAULT_STATE.specMatrix))
  };
}

function loadProjectsStore() {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items) && parsed.items.length) return parsed;
    }
  } catch (e) {}
  const defId = "proj-default";
  return {
    activeId: defId,
    items: [
      {
        id: defId,
        code: "RLPP-U10",
        name: DEFAULT_STATE.projectMeta.project,
        specRef: DEFAULT_STATE.projectMeta.specRef,
        company: DEFAULT_STATE.projectMeta.company,
        site: "Rayong / Ras Laffan II",
        updatedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        data: snapshotCurrentProjectData(DEFAULT_STATE)
      }
    ]
  };
}

function saveProjectsStore() {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projectsStore));
  } catch (e) {}
}

function syncCurrentStateToStore() {
  if (!projectsStore || !Array.isArray(projectsStore.items)) return;
  const active = projectsStore.items.find(p => p.id === projectsStore.activeId) || projectsStore.items[0];
  if (!active) return;
  active.name = state.projectMeta.project || active.name;
  active.specRef = state.projectMeta.specRef || active.specRef;
  active.company = state.projectMeta.company || active.company;
  active.site = state.projectMeta.site || active.site || "";
  active.updatedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
  active.data = snapshotCurrentProjectData(state);
  saveProjectsStore();
}

function loadProjectIntoState(projId) {
  const target = projectsStore.items.find(p => p.id === projId);
  if (!target) return;
  projectsStore.activeId = target.id;
  const d = target.data || {};
  state.projectMeta = { ...JSON.parse(JSON.stringify(DEFAULT_STATE.projectMeta)), ...(d.projectMeta || {}) };
  state.projectMeta.project = target.name;
  state.projectMeta.specRef = target.specRef || state.projectMeta.specRef;
  state.projectMeta.company = target.company || state.projectMeta.company;
  state.projectMeta.site = target.site || "";
  state.materials = Array.isArray(d.materials) ? JSON.parse(JSON.stringify(d.materials)) : JSON.parse(JSON.stringify(DEFAULT_STATE.materials));
  state.batches = Array.isArray(d.batches) ? JSON.parse(JSON.stringify(d.batches)) : [];
  state.apq = Array.isArray(d.apq) ? JSON.parse(JSON.stringify(d.apq)) : [];
  state.production = Array.isArray(d.production) ? JSON.parse(JSON.stringify(d.production)) : [];
  state.retests = Array.isArray(d.retests) ? JSON.parse(JSON.stringify(d.retests)) : [];
  state.dailyLogs = Array.isArray(d.dailyLogs) ? JSON.parse(JSON.stringify(d.dailyLogs)) : [];
  state.dryoutLogs = Array.isArray(d.dryoutLogs) ? JSON.parse(JSON.stringify(d.dryoutLogs)) : JSON.parse(JSON.stringify(DEFAULT_STATE.dryoutLogs));
  state.aqlByMat = d.aqlByMat ? JSON.parse(JSON.stringify(d.aqlByMat)) : JSON.parse(JSON.stringify(DEFAULT_STATE.aqlByMat));
  state.specMatrix = Array.isArray(d.specMatrix) ? JSON.parse(JSON.stringify(d.specMatrix)) : JSON.parse(JSON.stringify(DEFAULT_STATE.specMatrix));
  activeApqReport = "ALL";
  activeProdReport = "ALL";
  saveProjectsStore();
  saveState(false);
}

function createNewProjectFromHome(cloneCurrent = false) {
  const nameEl = document.getElementById("home-proj-name");
  const codeEl = document.getElementById("home-proj-code");
  const specEl = document.getElementById("home-proj-spec");
  const compEl = document.getElementById("home-proj-company");
  const siteEl = document.getElementById("home-proj-site");

  const projName = (nameEl?.value || "").trim();
  if (!projName) {
    alert(state.lang === "th" ? "กรุณากรอกชื่อโครงการใหม่ก่อน" : "Please enter a project name.");
    return;
  }
  syncCurrentStateToStore();

  const id = "proj-" + Date.now();
  const code = (codeEl?.value || "").trim() || ("PRJ-" + String(projectsStore.items.length + 1).padStart(2, "0"));
  const specRef = (specEl?.value || "").trim() || "Per Project Specification";
  const company = (compEl?.value || "").trim() || state.projectMeta.company;
  const site = (siteEl?.value || "").trim() || "";

  const data = cloneCurrent
    ? snapshotCurrentProjectData(state)
    : createBlankProjectData({ project: projName, specRef, company, site, companyShort: state.projectMeta.companyShort });

  data.projectMeta.project = projName;
  data.projectMeta.specRef = specRef;
  data.projectMeta.company = company;
  data.projectMeta.site = site;
  data.projectMeta.subtitle = `${projName} • ${specRef}`;

  projectsStore.items.unshift({
    id,
    code,
    name: projName,
    specRef,
    company,
    site,
    updatedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
    data
  });
  projectsStore.activeId = id;
  saveProjectsStore();

  loadProjectIntoState(id);
  if (nameEl) nameEl.value = "";
  if (codeEl) codeEl.value = "";
  if (specEl) specEl.value = "";
  if (siteEl) siteEl.value = "";

  renderAll();
  switchTab("tab1");
  toast(`${t("toastProjectCreated")} (${code})`);
}

function switchActiveProject(projId) {
  if (!projId || projId === projectsStore.activeId) return;
  syncCurrentStateToStore();
  loadProjectIntoState(projId);
  renderAll();
  toast(t("toastProjectSwitched"));
}

function deleteProjectItem(projId) {
  if (projectsStore.items.length <= 1) {
    alert(state.lang === "th" ? "ต้องมีอย่างน้อย 1 โครงการในระบบ" : "At least one project must remain.");
    return;
  }
  if (!confirm(state.lang === "th" ? "ยืนยันลบโครงการนี้และข้อมูล Tab 1–11 ของโครงการ?" : "Delete this project and its Tab 1–11 data?")) return;
  projectsStore.items = projectsStore.items.filter(p => p.id !== projId);
  if (projectsStore.activeId === projId) {
    projectsStore.activeId = projectsStore.items[0].id;
    loadProjectIntoState(projectsStore.activeId);
  }
  saveProjectsStore();
  renderAll();
}


function updateProjectField(projId, field, value) {
  const p = projectsStore.items.find(x => x.id === projId);
  if (!p) return;
  p[field] = String(value ?? "").trim();
  p.updatedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
  if (p.data && p.data.projectMeta) {
    if (field === "name") p.data.projectMeta.project = p.name;
    if (field === "specRef") p.data.projectMeta.specRef = p.specRef;
    if (field === "company") p.data.projectMeta.company = p.company;
    if (field === "site") p.data.projectMeta.site = p.site;
    p.data.projectMeta.subtitle = `${p.name} • ${p.specRef || ""}`;
  }
  if (projId === projectsStore.activeId) {
    if (field === "name") state.projectMeta.project = p.name;
    if (field === "specRef") state.projectMeta.specRef = p.specRef;
    if (field === "company") state.projectMeta.company = p.company;
    if (field === "site") state.projectMeta.site = p.site;
    state.projectMeta.subtitle = `${state.projectMeta.project} • ${state.projectMeta.specRef || ""}`;
    saveState(false);
    applyBranding();
  }
  saveProjectsStore();
  updateActiveProjectBanner();
  toast(state.lang === "th" ? "บันทึกการแก้ไขโครงการแล้ว" : "Project updated");
}

function openEditProjectModal(projId) {
  const p = projectsStore.items.find(x => x.id === projId);
  if (!p) return;
  document.getElementById("edit-proj-id").value = p.id;
  document.getElementById("edit-proj-code").value = p.code || "";
  document.getElementById("edit-proj-name").value = p.name || "";
  document.getElementById("edit-proj-spec").value = p.specRef || "";
  document.getElementById("edit-proj-site").value = p.site || "";
  document.getElementById("edit-proj-company").value = p.company || "";
  document.getElementById("edit-proj-modal").classList.remove("hidden");
}
function closeEditProjectModal() {
  document.getElementById("edit-proj-modal").classList.add("hidden");
}
function saveEditProjectModal() {
  const id = document.getElementById("edit-proj-id").value;
  updateProjectField(id, "code", document.getElementById("edit-proj-code").value);
  updateProjectField(id, "name", document.getElementById("edit-proj-name").value);
  updateProjectField(id, "specRef", document.getElementById("edit-proj-spec").value);
  updateProjectField(id, "site", document.getElementById("edit-proj-site").value);
  updateProjectField(id, "company", document.getElementById("edit-proj-company").value);
  closeEditProjectModal();
  renderHomeProjects();
  updateActiveProjectBanner();
}

function updateActiveProjectBanner() {
  const codeEl = document.getElementById("active-banner-code");
  const nameEl = document.getElementById("active-banner-name");
  const specEl = document.getElementById("active-banner-spec");
  const cur = projectsStore.items.find(p => p.id === projectsStore.activeId) || projectsStore.items[0];
  if (codeEl) codeEl.textContent = cur ? cur.code : "-";
  if (nameEl) nameEl.textContent = state.projectMeta.project || "-";
  if (specEl) specEl.textContent = state.projectMeta.specRef || "-";
}

function renderHomeProjects() {
  const tbody = document.getElementById("home-projects-tbody");
  const sel = document.getElementById("header-project-select");
  const activeNameEl = document.getElementById("home-active-project-name");
  const activeCodeEl = document.getElementById("home-active-project-code");
  const compInp = document.getElementById("home-proj-company");

  if (compInp && !compInp.value) compInp.value = state.projectMeta.company || "";
  if (activeNameEl) activeNameEl.textContent = state.projectMeta.project || "-";
  const curObj = projectsStore.items.find(p => p.id === projectsStore.activeId) || projectsStore.items[0];
  if (activeCodeEl) activeCodeEl.textContent = curObj ? curObj.code : "-";

  if (sel) {
    sel.innerHTML = projectsStore.items.map(p =>
      `<option value="${esc(p.id)}" ${p.id === projectsStore.activeId ? "selected" : ""}>[${esc(p.code)}] ${esc(p.name)}</option>`
    ).join("");
  }

  if (!tbody) return;
  tbody.innerHTML = projectsStore.items.map((p, idx) => {
    const isActive = p.id === projectsStore.activeId;
    const d = p.data || {};
    const batchCnt = (d.batches || []).length;
    const apqCnt = (d.apq || []).length;
    const prodCnt = (d.production || []).length;
    return `
      <tr class="${isActive ? 'bg-amber-50/90 font-semibold' : 'hover:bg-slate-50'}">
        <td class="p-1.5 border text-center">${idx + 1}</td>
        <td class="p-1.5 border">
          <input class="w-24 font-mono text-[11px] border border-slate-300 bg-white rounded px-1.5 py-1 font-bold" value="${esc(p.code)}" onchange="updateProjectField('${esc(p.id)}','code',this.value);" />
        </td>
        <td class="p-1.5 border">
          <div class="flex items-center gap-1.5">
            <input class="flex-1 min-w-[160px] text-xs font-bold text-slate-900 border border-slate-300 bg-white rounded px-1.5 py-1" value="${esc(p.name)}" onchange="updateProjectField('${esc(p.id)}','name',this.value);" />
            ${isActive ? '<span class="shrink-0 text-[10px] bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded font-extrabold">ACTIVE</span>' : ''}
          </div>
        </td>
        <td class="p-1.5 border">
          <input class="w-full min-w-[140px] text-[11px] text-slate-700 border border-slate-300 bg-white rounded px-1.5 py-1" value="${esc(p.specRef || '')}" onchange="updateProjectField('${esc(p.id)}','specRef',this.value);" />
        </td>
        <td class="p-1.5 border text-center text-[11px] whitespace-nowrap">B:${batchCnt} | APQ:${apqCnt} | P:${prodCnt}</td>
        <td class="p-1.5 border text-center text-[11px] text-slate-500 whitespace-nowrap">${esc(p.updatedAt || "-")}</td>
        <td class="p-1.5 border text-center no-print whitespace-nowrap space-x-1">
          <button type="button" onclick="openEditProjectModal('${esc(p.id)}')" class="bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold px-2 py-1 rounded"><i class="fa-solid fa-pen"></i> ${t("btnEditProject")}</button>
          <button type="button" onclick="switchActiveProject('${esc(p.id)}')" class="bg-slate-900 hover:bg-slate-700 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded">${t("btnSwitchProject")}</button>
          <button type="button" onclick="deleteProjectItem('${esc(p.id)}')" class="bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold px-2 py-1 rounded">${t("btnDeleteProject")}</button>
        </td>
      </tr>
    `;
  }).join("");
}

function formatDateTimeStamp(d = new Date()) {
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function saveState(showToast = false) {
  const now = new Date();
  state.lastSaved = formatDateTimeStamp(now);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncCurrentStateToStore();
  updateAutosaveBadge();
  if (showToast) toast(`${t("savedToast")} (${state.lastSaved})`);
}

function updateAutosaveBadge() {
  const el = document.getElementById("autosave-badge");
  if (!el) return;
  el.textContent = state.lastSaved
    ? `${t("autoSaveLabel")}: ${state.lastSaved}`
    : `${t("autoSaveLabel")}: ON`;
}

function toggleSidebar() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  saveState(false);
  applySidebarState();
  applyLegendState();
  setTimeout(renderCharts, 60);
}


function toggleLegend() {
  state.legendHidden = !state.legendHidden;
  saveState(false);
  applyLegendState();
}



function toggleTableColor() {
  state.tableColorsOff = !state.tableColorsOff;
  saveState(false);
  renderAll();
  toast(state.tableColorsOff
    ? (state.lang === "th" ? "ล้างสีแดง/เขียวในตารางทั้งหมดแล้ว (แสดงช่องเปล่า)" : "Cleared red/green colors in all tables")
    : (state.lang === "th" ? "เปิดสีแดง/เขียวในตารางแล้ว" : "Restored red/green colors in all tables"));
}

function toggleLegendColor() {
  state.legendColorless = !state.legendColorless;
  saveState(false);
  applyLegendState();
}

function applyLegendState() {
  const bar = document.getElementById("legend-bar");
  const pill = document.getElementById("legend-reopen-pill");
  const redChip = document.getElementById("legend-chip-red");
  const greenChip = document.getElementById("legend-chip-green");
  const colorBtn = document.getElementById("btn-legend-color");
  if (!bar) return;

  if (state.legendHidden) {
    bar.classList.add("hidden");
    if (pill) pill.classList.remove("hidden");
  } else {
    bar.classList.remove("hidden");
    if (pill) pill.classList.add("hidden");
  }

  if (redChip && greenChip) {
    if (state.legendColorless) {
      redChip.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-slate-400 bg-white text-slate-800 font-semibold";
      greenChip.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-slate-400 bg-white text-slate-800 font-semibold";
    } else {
      redChip.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded border-2 border-rose-400 bg-rose-50 text-rose-900 font-bold";
      greenChip.className = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded border border-emerald-400 bg-emerald-50 text-emerald-900 font-bold";
    }
  }
  if (colorBtn) {
    colorBtn.className = state.legendColorless
      ? "text-slate-800 bg-slate-200 px-2 py-0.5 rounded text-[10px] font-bold"
      : "text-slate-500 hover:text-slate-800 underline text-[10px]";
  }
  const tblBtn = document.getElementById("btn-table-color");
  if (tblBtn) {
    tblBtn.className = state.tableColorsOff
      ? "bg-white text-slate-900 px-2.5 py-2 rounded-lg border border-white/40 text-xs font-bold flex items-center gap-1.5 shadow"
      : "bg-white/10 hover:bg-white/20 text-emerald-200 px-2.5 py-2 rounded-lg border border-white/20 text-xs font-bold flex items-center gap-1.5";
  }
}

function applySidebarState() {
  const sidebar = document.getElementById("side-drawer");
  const grid = document.getElementById("sidebar-layout-grid");
  if (!sidebar || !grid) return;
  if (state.sidebarCollapsed) {
    sidebar.classList.add("md:hidden");
    grid.classList.remove("md:grid-cols-[240px_1fr]");
    grid.classList.add("md:grid-cols-1");
  } else {
    sidebar.classList.remove("md:hidden");
    grid.classList.remove("md:grid-cols-1");
    grid.classList.add("md:grid-cols-[240px_1fr]");
  }
}

function toggleLang(lang) {
  state.lang = lang;
  saveState(false);
  applyLanguage();
  renderAll();
}

function applyLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (I18N[state.lang] && I18N[state.lang][k]) el.textContent = t(k);
  });
  const bTh = document.getElementById("lang-th");
  const bEn = document.getElementById("lang-en");
  if (bTh && bEn) {
    bTh.className = state.lang === "th" ? "px-2.5 py-0.5 rounded font-bold bg-amber-400 text-slate-950" : "px-2.5 py-0.5 rounded font-semibold text-slate-300 hover:text-white";
    bEn.className = state.lang === "en" ? "px-2.5 py-0.5 rounded font-bold bg-amber-400 text-slate-950" : "px-2.5 py-0.5 rounded font-semibold text-slate-300 hover:text-white";
  }
  updateAutosaveBadge();
}

function resetState() {
  if (!confirm(state.lang === "th" ? "รีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้น?" : "Reset all data to defaults?")) return;
  state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState(false);
  renderAll();
  toast(state.lang === "th" ? "รีเซ็ตข้อมูลเรียบร้อยแล้ว" : "Data reset to defaults");
}

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("opacity-0", "translate-y-2");
  el.classList.add("opacity-100", "translate-y-0");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    el.classList.remove("opacity-100", "translate-y-0");
    el.classList.add("opacity-0", "translate-y-2");
  }, 2600);
}

function addMonthsISO(isoDate, months) {
  if (!isoDate) return "";
  const d = new Date(isoDate + "T00:00:00");
  if (isNaN(d.getTime())) return "";
  d.setMonth(d.getMonth() + Number(months || 0));
  return d.toISOString().slice(0, 10);
}

function getMat(name) {
  return state.materials.find(x => x.name === name) || state.materials[0];
}

function getAutoPropsForMaterial(name) {
  const m = getMat(name);
  const bdAuto = m.bdAuto ?? +(((m.bdMin + m.bdMax) / 2).toFixed(1));
  return { waterPct: Number(m.waterTarget ?? 49.0), bd: bdAuto, ccs: Number(m.ccsMin ?? 275), plc: Number(m.plcMax ?? -1.0) };
}

function applyBranding() {
  const meta = state.projectMeta;
  document.getElementById("brand-company-name").textContent = meta.company;
  document.getElementById("brand-company-subtitle").textContent = meta.subtitle;
  document.getElementById("brand-footer-address").textContent = meta.address;

  document.getElementById("print-company-name").textContent = meta.company;
  document.getElementById("print-company-subtitle").textContent = meta.subtitle;
  document.getElementById("print-company-address").textContent = meta.address;
  document.getElementById("print-project-name").textContent = meta.project;
  document.getElementById("print-spec-ref").textContent = meta.specRef;
  document.getElementById("print-date").textContent = new Date().toLocaleDateString(state.lang === "th" ? "th-TH" : "en-US");

  const logoImg = document.getElementById("brand-logo-img");
  const logoText = document.getElementById("brand-logo-text");
  const printLogoImg = document.getElementById("print-logo-img");
  const printLogoBox = document.getElementById("print-logo-fallback");

  if (meta.logoDataUrl) {
    logoImg.src = meta.logoDataUrl; logoImg.classList.remove("hidden"); logoText.classList.add("hidden");
    printLogoImg.src = meta.logoDataUrl; printLogoImg.classList.remove("hidden"); printLogoBox.classList.add("hidden");
  } else {
    logoImg.classList.add("hidden"); logoText.classList.remove("hidden"); logoText.textContent = meta.companyShort || "VPE";
    printLogoImg.classList.add("hidden"); printLogoBox.classList.remove("hidden"); printLogoBox.textContent = meta.companyShort || "VPE";
  }
}

function triggerPrint() { applyBranding(); window.print(); }

function openBrandModal() {
  document.getElementById("inp-company").value = state.projectMeta.company || "";
  document.getElementById("inp-company-short").value = state.projectMeta.companyShort || "VPE";
  document.getElementById("inp-subtitle").value = state.projectMeta.subtitle || "";
  document.getElementById("inp-address").value = state.projectMeta.address || "";
  document.getElementById("brand-modal").classList.remove("hidden");
}
function closeBrandModal() { document.getElementById("brand-modal").classList.add("hidden"); }
function handleLogoUpload(event) {
  const file = event.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => { state.projectMeta.logoDataUrl = e.target.result; applyBranding(); saveState(true); };
  reader.readAsDataURL(file);
}
function removeLogo() { state.projectMeta.logoDataUrl = ""; applyBranding(); saveState(true); }
function saveBrandSettings() {
  state.projectMeta.company = document.getElementById("inp-company").value.trim() || "VATANA PHAISAL ENGINEERING (KHS), THAILAND";
  state.projectMeta.companyShort = document.getElementById("inp-company-short").value.trim() || "VPE";
  state.projectMeta.subtitle = document.getElementById("inp-subtitle").value.trim();
  state.projectMeta.address = document.getElementById("inp-address").value.trim();
  applyBranding(); saveState(true); closeBrandModal();
}

function evaluateSample(row) {
  const m = getMat(row.mat);
  const isApi = row.criteria === "CDS+API";
  const ccsMin = isApi ? +(m.ccsMin * 0.90).toFixed(1) : m.ccsMin;
  const bdMin = isApi ? +(m.bdMin - 5).toFixed(1) : m.bdMin;
  const bdMax = isApi ? +(m.bdMax + 5).toFixed(1) : m.bdMax;
  const plcMaxAbs = isApi ? +(Math.abs(m.plcMax) * 1.10).toFixed(2) : Math.abs(m.plcMax);
  const ccsOk = Number(row.ccs) >= ccsMin;
  const bdOk = Number(row.bd) >= bdMin && Number(row.bd) <= bdMax;
  const plcOk = Math.abs(Number(row.plc)) <= plcMaxAbs;
  const pass = ccsOk && bdOk && plcOk;
  return { pass, label: pass ? "Acceptable" : "Failed", ccsOk, bdOk, plcOk, ccsMin, bdMin, bdMax, plcMaxAbs };
}

function switchTab(tabId) {
  currentTab = tabId;
  document.querySelectorAll(".tab-content").forEach(s => s.classList.add("hidden"));
  const target = document.getElementById(tabId);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".sidebar-tab-btn").forEach(btn => {
    const id = btn.id.replace("btn-", "");
    const meta = TAB_META[id] || { dot: "bg-slate-400" };
    btn.className = "sidebar-tab-btn w-full text-left px-3 py-2 text-xs font-semibold rounded-lg text-slate-700 hover:bg-slate-100 flex items-center gap-2.5 transition";
    const dot = btn.querySelector(".tab-dot");
    if (dot) dot.className = `tab-dot w-2 h-2 rounded-full shrink-0 ${meta.dot}`;
  });

  const active = document.getElementById("btn-" + tabId);
  if (active) {
    const meta = TAB_META[tabId] || { active: "bg-slate-900 text-amber-400" };
    active.className = `sidebar-tab-btn w-full text-left px-3 py-2 text-xs font-bold rounded-lg flex items-center gap-2.5 transition ${meta.active}`;
    const dot = active.querySelector(".tab-dot");
    if (dot) dot.className = "tab-dot w-2 h-2 rounded-full shrink-0 bg-white";
  }

  const activeTitle = document.getElementById("print-active-tab");
  if (activeTitle) {
    const h = target ? target.querySelector("h2") : null;
    activeTitle.textContent = h ? h.textContent : tabId.toUpperCase();
  }

  if (tabId === "tab2" || tabId === "tab10" || tabId === "tabDryout") setTimeout(() => { try { renderCharts(); } catch(e){} try { renderDryoutChart(); } catch(e){} }, 50);
}

function renderAll() {
  normalizeAllReports();
  applyLanguage();
  applyBranding();
  applySidebarState();
  applyLegendState();
  renderTab1();
  renderTab2();
  renderTab3();
  renderSampleTable("apq", "apq-tbody");
  renderTab5SummaryAndSheets();
  renderSampleTable("production", "prod-tbody");
  renderTab6SummaryAndSheets();
  renderTab7();
  renderTab8();
  renderTab12Close();
  renderTab9();
  renderDryout();
  renderTab10();
  renderTab11();
  renderHomeProjects();
  updateActiveProjectBanner();
  updateKpiStrip();
  renderCharts();
  switchTab(currentTab);
}

function renderTab1() {
  const tbody = document.getElementById("material-tbody");
  tbody.innerHTML = "";
  state.materials.forEach((m, i) => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-indigo-50/40";
    tr.innerHTML = `
      <td class="p-2 border"><input class="w-28 ${clsInput()} font-bold text-indigo-950" value="${esc(m.name)}" onchange="state.materials[${i}].name=this.value;saveState(false);renderAll();"></td>
      <td class="p-2 border"><input class="w-32 ${clsInput()}" value="${esc(m.spec)}" onchange="state.materials[${i}].spec=this.value;saveState(false);"></td>
      <td class="p-2 border"><input class="w-24 ${clsInput()}" value="${esc(m.waterRange)}" onchange="state.materials[${i}].waterRange=this.value;saveState(false);"></td>
      <td class="p-2 border"><input type="number" step="0.1" class="w-20 ${clsInput()} text-right" value="${m.waterTarget}" onchange="state.materials[${i}].waterTarget=+this.value;saveState(false);renderAll();"></td>
      <td class="p-2 border"><input class="w-20 ${clsInput()}" value="${esc(m.mixTime)}" onchange="state.materials[${i}].mixTime=this.value;saveState(false);"></td>
      <td class="p-2 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center" value="${m.bdMin}" onchange="state.materials[${i}].bdMin=+this.value;saveState(false);renderAll();"> - <input type="number" step="0.5" class="w-16 ${clsInput()} text-center" value="${m.bdMax}" onchange="state.materials[${i}].bdMax=+this.value;saveState(false);renderAll();"></td>
      <td class="p-2 border text-center"><input type="number" class="w-20 ${clsInput()} text-center" value="${m.ccsMin}" onchange="state.materials[${i}].ccsMin=+this.value;saveState(false);renderAll();"></td>
      <td class="p-2 border text-center"><input type="number" step="0.05" class="w-20 ${clsInput()} text-center" value="${m.plcMax}" onchange="state.materials[${i}].plcMax=+this.value;saveState(false);renderAll();"></td>
      <td class="p-2 border text-center"><input type="number" class="w-16 ${clsInput()} text-center" value="${m.shelfLifeMo}" onchange="state.materials[${i}].shelfLifeMo=+this.value;saveState(false);renderTab2();"></td>
      <td class="p-2 border text-center no-print"><button onclick="state.materials.splice(${i},1);saveState(false);renderAll();" class="text-red-600 hover:text-red-800 px-1.5 py-1"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
  });
}

function addMaterialRow() {
  state.materials.push({ id: "MAT-" + Date.now(), name: "NEW-CASTABLE", spec: "CDS / API 936", waterRange: "10 - 14%", waterTarget: 12.0, mixTime: "5 min", bdMin: 120, bdMax: 140, bdAuto: 130.0, ccsMin: 2000, plcMax: -0.5, shelfLifeMo: 12 });
  saveState(false); renderAll();
}

function renderTab2() {
  const tbody = document.getElementById("batch-tbody");
  tbody.innerHTML = "";
  const matOpts = state.materials.map(m => m.name);
  state.batches.forEach((b, i) => {
    const matObj = getMat(b.material);
    const auto = getAutoPropsForMaterial(b.material);
    const expDate = addMonthsISO(b.mfgDate, matObj ? matObj.shelfLifeMo : 12);
    const bags = b.bagKg > 0 ? Math.round(b.totalKg / b.bagKg) : 0;
    const estWaterKg = (b.totalKg * (auto.waterPct / 100)).toFixed(1);
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50";
    tr.innerHTML = `
      <td class="p-2 border"><select class="${clsInput()} font-bold text-sky-950" onchange="state.batches[${i}].material=this.value;saveState(false);renderAll();">${matOpts.map(n => `<option ${n===b.material?"selected":""}>${esc(n)}</option>`).join("")}</select></td>
      <td class="p-2 border"><input class="w-24 ${clsInput()}" value="${esc(b.batchNo)}" onchange="state.batches[${i}].batchNo=this.value;saveState(false);" /></td>
      <td class="p-2 border text-right"><input type="number" step="0.1" class="w-28 ${clsInput()} text-right font-semibold" value="${b.totalKg}" onchange="state.batches[${i}].totalKg=+this.value;saveState(false);renderAll();" /></td>
      <td class="p-2 border text-right"><input type="number" step="0.1" class="w-20 ${clsInput()} text-right" value="${b.bagKg}" onchange="state.batches[${i}].bagKg=+this.value;saveState(false);renderTab2();" /></td>
      <td class="p-2 border text-right ${clsAuto()}">${bags.toLocaleString()}</td>
      <td class="p-2 border"><input type="date" class="${clsInput()} text-[11px]" value="${b.mfgDate}" onchange="state.batches[${i}].mfgDate=this.value;saveState(false);renderTab2();" /></td>
      <td class="p-2 border text-center ${clsAuto()}">${expDate || "-"}</td>
      <td class="p-2 border text-right ${clsAuto()}">${auto.waterPct.toFixed(1)}%</td>
      <td class="p-2 border text-right ${clsAuto()}">${Number(estWaterKg).toLocaleString()} kg</td>
      <td class="p-2 border text-center ${clsAuto()}">${auto.bd} pcf</td>
      <td class="p-2 border text-center ${clsAuto()}">${auto.ccs} psi</td>
      <td class="p-2 border text-center ${clsAuto()}">${auto.plc.toFixed(2)}%</td>
      <td class="p-2 border text-center no-print"><button onclick="state.batches.splice(${i},1);saveState(false);renderAll();" class="text-red-600 px-1.5 py-1"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
  });
}

function addBatchRow() {
  state.batches.push({ material: state.materials[0]?.name || "KL-2000HS", batchNo: "6299A", totalKg: 25000, bagKg: 18.1, mfgDate: "2026-12-01", status: "Active" });
  saveState(false); renderAll();
}

function renderTab3() {
  const tbody = document.getElementById("compare-tbody");
  tbody.innerHTML = "";
  state.batches.forEach(b => {
    const m = getMat(b.material);
    const auto = getAutoPropsForMaterial(b.material);
    const apiCcsMin = +(m.ccsMin * 0.90).toFixed(1);
    const apiBdMin = +(m.bdMin - 5).toFixed(1);
    const apiBdMax = +(m.bdMax + 5).toFixed(1);
    const apiPlcMax = +(Math.abs(m.plcMax) * 1.10).toFixed(2);
    const ccsOk = auto.ccs >= apiCcsMin;
    const bdOk = auto.bd >= apiBdMin && auto.bd <= apiBdMax;
    const plcOk = Math.abs(auto.plc) <= apiPlcMax;
    const apqPass = auto.bd >= m.bdMin && auto.bd <= m.bdMax && auto.ccs >= m.ccsMin && Math.abs(auto.plc) <= Math.abs(m.plcMax);
    const prodPass = ccsOk && bdOk && plcOk;
    const tr = document.createElement("tr");
    tr.className = "hover:bg-violet-50/40";
    tr.innerHTML = `
      <td class="p-2 border font-bold text-violet-900 ${clsAuto()}">${esc(b.material)} <span class="text-slate-500 font-normal">(${esc(b.batchNo)})</span></td>
      <td class="p-2 border text-center ${clsAuto()}">${m.ccsMin} / <strong class="text-violet-700">${apiCcsMin}</strong> psi</td>
      <td class="p-2 border text-center font-bold ${ccsOk?"text-emerald-700 bg-emerald-50":"text-red-700 bg-red-50"}">${auto.ccs} psi</td>
      <td class="p-2 border text-center ${clsAuto()}">${m.bdMin}-${m.bdMax} / <strong class="text-violet-700">${apiBdMin}-${apiBdMax}</strong> pcf</td>
      <td class="p-2 border text-center font-bold ${bdOk?"text-emerald-700 bg-emerald-50":"text-red-700 bg-red-50"}">${auto.bd} pcf</td>
      <td class="p-2 border text-center ${clsAuto()}">${m.plcMax}% / <strong class="text-violet-700">-${apiPlcMax}%</strong></td>
      <td class="p-2 border text-center font-bold ${plcOk?"text-emerald-700 bg-emerald-50":"text-red-700 bg-red-50"}">${auto.plc}%</td>
      <td class="p-2 border text-center font-bold ${apqPass?"text-emerald-700 bg-emerald-100":"text-red-700 bg-red-100"}">${apqPass?"PASS":"FAIL"}</td>
      <td class="p-2 border text-center font-bold ${prodPass?"text-emerald-700 bg-emerald-100":"text-amber-800 bg-amber-100"}">${prodPass?"PASS (3-Physical Properties)":"FAIL"}</td>
    `;
    tbody.appendChild(tr);
  });
}


let activeProdReport = "ALL"; // "ALL" or specific report number

function getProdReports() {
  const seen = [];
  state.production.forEach(r => {
    const rep = (r.report || "UNASSIGNED").trim();
    if (!seen.includes(rep)) seen.push(rep);
  });
  return seen;
}

function setProdView(mode, reportNo = null) {
  const sumEl = document.getElementById("tab6-summary-view");
  const detEl = document.getElementById("tab6-detail-view");
  const bSum = document.getElementById("sheet-tab6-summary");
  const bDet = document.getElementById("sheet-tab6-detail");
  if (!sumEl || !detEl) return;

  if (reportNo) activeProdReport = reportNo;

  if (mode === "summary") {
    sumEl.classList.remove("hidden");
    detEl.classList.add("hidden");
    if (bSum) bSum.className = "px-3 py-1.5 text-xs font-bold rounded-t-lg border border-b-0 border-teal-600 bg-teal-600 text-white whitespace-nowrap";
    if (bDet) bDet.className = "px-3 py-1.5 text-xs font-semibold rounded-t-lg border border-b-0 border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap";
  } else {
    sumEl.classList.add("hidden");
    detEl.classList.remove("hidden");
    if (bSum) bSum.className = "px-3 py-1.5 text-xs font-semibold rounded-t-lg border border-b-0 border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap";
    if (bDet) bDet.className = "px-3 py-1.5 text-xs font-bold rounded-t-lg border border-b-0 border-teal-600 bg-teal-600 text-white whitespace-nowrap";
  }
  renderTab6SummaryAndSheets();
}


let activeApqReport = "ALL"; // "ALL" or specific report number


function normalizeReportFields(row) {
  if (!row) return;
  let rep = String(row.report ?? "").trim();
  let sn = String(row.sampleNo ?? "").trim();
  const slashMatch = rep.match(/^(.*?)[/\s-]+([A-Z])$/i);
  if (!sn && slashMatch && !/-(00\d+|\d{3,})$/.test(rep)) {
    rep = slashMatch[1].trim();
    sn = slashMatch[2].toUpperCase();
  }
  row.report = rep;
  row.sampleNo = sn;
}

function normalizeAllReports() {
  (state.apq || []).forEach(normalizeReportFields);
  (state.production || []).forEach(normalizeReportFields);
  (state.retests || []).forEach(normalizeReportFields);
}

function getApqReports() {
  const seen = [];
  state.apq.forEach(r => {
    const rep = (r.report || "UNASSIGNED").trim();
    if (!seen.includes(rep)) seen.push(rep);
  });
  return seen;
}

function setApqView(mode, reportNo = null) {
  const sumEl = document.getElementById("tab5-summary-view");
  const detEl = document.getElementById("tab5-detail-view");
  const bSum = document.getElementById("sheet-tab5-summary");
  const bDet = document.getElementById("sheet-tab5-detail");
  if (!sumEl || !detEl) return;

  if (reportNo) activeApqReport = reportNo;

  if (mode === "summary") {
    sumEl.classList.remove("hidden");
    detEl.classList.add("hidden");
    if (bSum) bSum.className = "px-3 py-1.5 text-xs font-bold rounded-t-lg border border-b-0 border-amber-500 bg-amber-500 text-slate-950 whitespace-nowrap";
    if (bDet) bDet.className = "px-3 py-1.5 text-xs font-semibold rounded-t-lg border border-b-0 border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap";
  } else {
    sumEl.classList.add("hidden");
    detEl.classList.remove("hidden");
    if (bSum) bSum.className = "px-3 py-1.5 text-xs font-semibold rounded-t-lg border border-b-0 border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200 whitespace-nowrap";
    if (bDet) bDet.className = "px-3 py-1.5 text-xs font-bold rounded-t-lg border border-b-0 border-amber-500 bg-amber-500 text-slate-950 whitespace-nowrap";
  }
  renderTab5SummaryAndSheets();
}

function renderTab5SummaryAndSheets() {
  const sumBody = document.getElementById("apq-summary-tbody");
  const sheetBar = document.getElementById("apq-report-sheets");
  if (!sumBody || !sheetBar) return;

  const reports = getApqReports();
  if (activeApqReport !== "ALL" && !reports.includes(activeApqReport)) {
    activeApqReport = "ALL";
  }

  sumBody.innerHTML = "";
  reports.forEach((rep, idx) => {
    const rows = state.apq.filter(r => (r.report || "UNASSIGNED").trim() === rep);
    const matList = [...new Set(rows.map(r => r.mat))];
    const total = rows.length;
    const passCount = rows.filter(r => evaluateSample(r).pass).length;
    const failCount = total - passCount;
    const sampleNoList = [...new Set(rows.map(r => (r.sampleNo || "").trim()).filter(Boolean))];
    const sampleNoText = sampleNoList.length ? sampleNoList.join(", ") : "";
    const badge = failCount === 0
      ? `<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">${t("pass")} (${passCount}/${total})</span>`
      : `<span class="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">${t("fail")} (${failCount}) • ${t("retTestApqShort")}</span>`;

    const tr = document.createElement("tr");
    tr.className = "hover:bg-amber-50/50";
    tr.innerHTML = `
      <td class="p-2 border text-center ${clsAuto()}">${idx + 1}</td>
      <td class="p-2 border font-bold text-amber-950">${esc(rep)}</td>
      <td class="p-2 border text-center font-semibold text-slate-700">${esc(sampleNoText)}</td>
      <td class="p-2 border text-center font-semibold">${matList.length}</td>
      <td class="p-2 border">${matList.map(m => `<span class="inline-block bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 mr-1 mb-0.5 text-[11px] font-semibold">${esc(m)}</span>`).join("")}</td>
      <td class="p-2 border text-center font-bold">${total}</td>
      <td class="p-2 border text-center font-bold text-emerald-700">${passCount}</td>
      <td class="p-2 border text-center font-bold ${failCount>0?'text-red-700':'text-slate-500'}">${failCount}</td>
      <td class="p-2 border text-center">${badge}</td>
      <td class="p-2 border text-center no-print">
        <button type="button" onclick="setApqView('detail', '${esc(rep)}')" class="bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold px-2.5 py-1 rounded inline-flex items-center gap-1">
          <i class="fa-solid fa-arrow-up-right-from-square"></i><span>${t("h7ViewBtn")}</span>
        </button>
      </td>
    `;
    sumBody.appendChild(tr);
  });

  sheetBar.innerHTML = "";
  const makeSheetBtn = (label, val) => {
    const isActive = activeApqReport === val;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.className = isActive
      ? "px-3 py-1.5 text-xs font-bold border border-t-0 border-amber-500 bg-white text-amber-900 rounded-b-lg shadow-sm whitespace-nowrap -mt-px"
      : "px-3 py-1.5 text-xs font-semibold border border-t-0 border-slate-300 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-b-lg whitespace-nowrap";
    b.onclick = () => { activeApqReport = val; renderSampleTable("apq", "apq-tbody"); renderTab5SummaryAndSheets(); };
    return b;
  };
  sheetBar.appendChild(makeSheetBtn(`${t("allReports")} (${state.apq.length})`, "ALL"));
  reports.forEach(rep => {
    const cnt = state.apq.filter(r => (r.report || "UNASSIGNED").trim() === rep).length;
    sheetBar.appendChild(makeSheetBtn(`${rep} (${cnt})`, rep));
  });

  const lbl = document.getElementById("apq-active-report-label");
  if (lbl) lbl.textContent = activeApqReport === "ALL" ? t("allReports") : activeApqReport;
}

function renderTab6SummaryAndSheets() {
  const sumBody = document.getElementById("prod-summary-tbody");
  const sheetBar = document.getElementById("prod-report-sheets");
  if (!sumBody || !sheetBar) return;

  const reports = getProdReports();
  if (activeProdReport !== "ALL" && !reports.includes(activeProdReport)) {
    activeProdReport = "ALL";
  }

  // Summary table grouped by Report Number
  sumBody.innerHTML = "";
  reports.forEach((rep, idx) => {
    const rows = state.production.filter(r => (r.report || "UNASSIGNED").trim() === rep);
    const matList = [...new Set(rows.map(r => r.mat))];
    const total = rows.length;
    const passCount = rows.filter(r => evaluateSample(r).pass).length;
    const failCount = total - passCount;
    const sampleNoList = [...new Set(rows.map(r => (r.sampleNo || "").trim()).filter(Boolean))];
    const sampleNoText = sampleNoList.length ? sampleNoList.join(", ") : "";
    const badge = failCount === 0
      ? `<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">${t("pass")} (${passCount}/${total})</span>`
      : `<span class="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">${t("fail")} (${failCount})</span>`;

    const tr = document.createElement("tr");
    tr.className = "hover:bg-teal-50/50";
    tr.innerHTML = `
      <td class="p-2 border text-center ${clsAuto()}">${idx + 1}</td>
      <td class="p-2 border font-bold text-teal-900">${esc(rep)}</td>
      <td class="p-2 border text-center font-semibold text-slate-700">${esc(sampleNoText)}</td>
      <td class="p-2 border text-center font-semibold">${matList.length}</td>
      <td class="p-2 border">${matList.map(m => `<span class="inline-block bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 mr-1 mb-0.5 text-[11px] font-semibold">${esc(m)}</span>`).join("")}</td>
      <td class="p-2 border text-center font-bold">${total}</td>
      <td class="p-2 border text-center font-bold text-emerald-700">${passCount}</td>
      <td class="p-2 border text-center font-bold ${failCount>0?'text-red-700':'text-slate-500'}">${failCount}</td>
      <td class="p-2 border text-center">${badge}</td>
      <td class="p-2 border text-center no-print">
        <button type="button" onclick="setProdView('detail', '${esc(rep)}')" class="bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold px-2.5 py-1 rounded inline-flex items-center gap-1">
          <i class="fa-solid fa-arrow-up-right-from-square"></i><span>${t("h7ViewBtn")}</span>
        </button>
      </td>
    `;
    sumBody.appendChild(tr);
  });

  // Excel-like bottom sheet tabs for Report Numbers
  sheetBar.innerHTML = "";
  const makeSheetBtn = (label, val) => {
    const isActive = activeProdReport === val;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.className = isActive
      ? "px-3 py-1.5 text-xs font-bold border border-t-0 border-teal-600 bg-white text-teal-800 rounded-b-lg shadow-sm whitespace-nowrap -mt-px"
      : "px-3 py-1.5 text-xs font-semibold border border-t-0 border-slate-300 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-b-lg whitespace-nowrap";
    b.onclick = () => { activeProdReport = val; renderSampleTable("production", "prod-tbody"); renderTab6SummaryAndSheets(); };
    return b;
  };
  sheetBar.appendChild(makeSheetBtn(`${t("allReports")} (${state.production.length})`, "ALL"));
  reports.forEach(rep => {
    const cnt = state.production.filter(r => (r.report || "UNASSIGNED").trim() === rep).length;
    sheetBar.appendChild(makeSheetBtn(`${rep} (${cnt})`, rep));
  });

  const lbl = document.getElementById("prod-active-report-label");
  if (lbl) lbl.textContent = activeProdReport === "ALL" ? t("allReports") : activeProdReport;
}


function updateCriteriaHeaderBoxes(listKey, rows) {
  const prefix = listKey === "apq" ? "apq" : "prod";
  const ccsEl = document.getElementById(`${prefix}-hdr-ccs`);
  const bdEl = document.getElementById(`${prefix}-hdr-bd`);
  const plcEl = document.getElementById(`${prefix}-hdr-plc`);
  if (!ccsEl || !bdEl || !plcEl) return;
  if (!rows || !rows.length) {
    ccsEl.textContent = "-";
    bdEl.textContent = "-";
    plcEl.textContent = "-";
    return;
  }

  const modes = [...new Set(rows.map(r => r.criteria || "CDS"))];
  const activeMode = modes.length === 1 ? modes[0] : null;
  const mats = [...new Set(rows.map(r => r.mat).filter(Boolean))];
  if (mats.length === 1) {
    const m = getMat(mats[0]);
    const ccsCds = m.ccsMin;
    const ccsApi = +(m.ccsMin * 0.90).toFixed(1);
    const bdCds = `${m.bdMin}–${m.bdMax}`;
    const bdApi = `${+(m.bdMin - 5).toFixed(1)}–${+(m.bdMax + 5).toFixed(1)}`;
    const plcCds = `≤ -${Math.abs(m.plcMax).toFixed(2)}%`;
    const plcApi = `≤ -${+(Math.abs(m.plcMax) * 1.10).toFixed(2)}%`;

    ccsEl.innerHTML = `<div class="${activeMode === 'CDS' ? 'underline decoration-2' : 'opacity-80'}">CDS: ≥ ${ccsCds}</div><div class="text-blue-900 ${activeMode === 'CDS+API' ? 'underline decoration-2' : 'opacity-80'}">CDS+API: ≥ ${ccsApi}</div>`;
    bdEl.innerHTML = `<div class="${activeMode === 'CDS' ? 'underline decoration-2' : 'opacity-80'}">CDS: ${bdCds}</div><div class="text-blue-900 ${activeMode === 'CDS+API' ? 'underline decoration-2' : 'opacity-80'}">CDS+API: ${bdApi}</div>`;
    plcEl.innerHTML = `<div class="${activeMode === 'CDS' ? 'underline decoration-2' : 'opacity-80'}">CDS: ${plcCds}</div><div class="text-blue-900 ${activeMode === 'CDS+API' ? 'underline decoration-2' : 'opacity-80'}">CDS+API: ${plcApi}</div>`;
    return;
  }

  // Multiple materials in view (e.g., All Reports): show per-material CDS / CDS+API summary lines
  const ccsLines = mats.map(name => {
    const m = getMat(name);
    return `<div class="leading-tight">${esc(name)}: <b>${m.ccsMin}</b> / <span class="text-blue-900">${+(m.ccsMin * 0.90).toFixed(0)}</span></div>`;
  });
  const bdLines = mats.map(name => {
    const m = getMat(name);
    return `<div class="leading-tight">${esc(name)}: <b>${m.bdMin}-${m.bdMax}</b> / <span class="text-blue-900">${+(m.bdMin - 5).toFixed(0)}-${+(m.bdMax + 5).toFixed(0)}</span></div>`;
  });
  const plcLines = mats.map(name => {
    const m = getMat(name);
    const c = Math.abs(m.plcMax).toFixed(2);
    const a = +(Math.abs(m.plcMax) * 1.10).toFixed(2);
    return `<div class="leading-tight">${esc(name)}: <b>-${c}%</b> / <span class="text-blue-900">-${a}%</span></div>`;
  });

  ccsEl.innerHTML = `<div class="text-[8px] text-slate-700 mb-0.5">CDS / CDS+API</div>` + ccsLines.join("");
  bdEl.innerHTML = `<div class="text-[8px] text-slate-700 mb-0.5">CDS / CDS+API</div>` + bdLines.join("");
  plcEl.innerHTML = `<div class="text-[8px] text-slate-700 mb-0.5">CDS / CDS+API</div>` + plcLines.join("");
}

function renderSampleTable(listKey, tbodyId) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = "";
  const matOpts = state.materials.map(m => m.name);
  const filteredRows = state[listKey].filter(r => {
    if (listKey === "production" && activeProdReport !== "ALL" && (r.report || "UNASSIGNED").trim() !== activeProdReport) return false;
    if (listKey === "apq" && activeApqReport !== "ALL" && (r.report || "UNASSIGNED").trim() !== activeApqReport) return false;
    return true;
  });
  updateCriteriaHeaderBoxes(listKey, filteredRows);
  state[listKey].forEach((r, i) => {
    if (listKey === "production" && activeProdReport !== "ALL" && (r.report || "UNASSIGNED").trim() !== activeProdReport) return;
    if (listKey === "apq" && activeApqReport !== "ALL" && (r.report || "UNASSIGNED").trim() !== activeApqReport) return;
    const ev = evaluateSample(r);
    const isApi = r.criteria === "CDS+API";
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50";
    tr.innerHTML = `
      <td class="p-1.5 border text-center ${clsAuto()}">${i + 1}</td>
      <td class="p-1.5 border"><input class="w-24 ${clsInput()} font-semibold" value="${esc(r.name)}" onchange="state.${listKey}[${i}].name=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.report)}" onchange="state.${listKey}[${i}].report=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input class="w-14 ${clsInput()} text-center font-semibold" placeholder="" value="${esc(r.sampleNo || '')}" onchange="state.${listKey}[${i}].sampleNo=this.value.trim().toUpperCase();saveState(false);renderAll();"></td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.equip)}" onchange="state.${listKey}[${i}].equip=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input class="w-14 ${clsInput()} text-center" value="${esc(r.sample)}" onchange="state.${listKey}[${i}].sample=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><select class="${clsInput()} font-semibold text-blue-900" onchange="state.${listKey}[${i}].mat=this.value;saveState(false);renderAll();">${matOpts.map(n => `<option ${n===r.mat?"selected":""}>${esc(n)}</option>`).join("")}</select></td>
      <td class="p-1.5 border text-center"><input class="w-16 ${clsInput()} text-center" value="${esc(r.batch)}" onchange="state.${listKey}[${i}].batch=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="number" step="0.1" class="w-14 ${clsInput()} text-right" value="${r.water}" onchange="state.${listKey}[${i}].water=+this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-12 ${clsInput()} text-center" value="${r.mix}" onchange="state.${listKey}[${i}].mix=+this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="date" class="${clsInput()} text-[11px]" value="${r.mixDate || ""}" onchange="state.${listKey}[${i}].mixDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="date" class="${clsInput()} text-[11px]" value="${r.testDate || ""}" onchange="state.${listKey}[${i}].testDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center">
        <div class="inline-flex rounded border overflow-hidden text-[10px] font-bold no-print">
          <button type="button" onclick="setRowCriteria('${listKey}',${i},'CDS')" class="px-1.5 py-0.5 ${!isApi?'bg-slate-900 text-amber-400':'bg-white text-slate-500 hover:bg-slate-100'}">CDS</button>
          <button type="button" onclick="setRowCriteria('${listKey}',${i},'CDS+API')" class="px-1.5 py-0.5 ${isApi?'bg-blue-700 text-white':'bg-white text-slate-500 hover:bg-slate-100'}">CDS+API</button>
        </div>
        <span class="hidden print:inline font-bold">${esc(r.criteria)}</span>
        
      </td>
      <td class="p-1.5 border text-right ${ev.ccsOk ? '' : 'bg-rose-100 ring-2 ring-inset ring-rose-500'}">
        <div class="flex items-center justify-end gap-0.5">
          ${ev.ccsOk ? '' : '<span class="text-rose-700 font-extrabold text-[11px]" title="CCS ไม่ผ่านเกณฑ์">⚠</span>'}
          <input type="number" step="0.01" class="w-16 ${clsInput()} text-right ${ev.ccsOk ? '' : 'text-rose-800 font-bold border-rose-600'}" value="${r.ccs}" onchange="state.${listKey}[${i}].ccs=+this.value;saveState(false);renderAll();">
        </div>
        
      </td>
      <td class="p-1.5 border text-center ${ev.bdOk ? '' : 'bg-rose-100 ring-2 ring-inset ring-rose-500'}">
        <div class="flex items-center justify-center gap-0.5">
          ${ev.bdOk ? '' : '<span class="text-rose-700 font-extrabold text-[11px]" title="BD ไม่ผ่านเกณฑ์">⚠</span>'}
          <input type="number" step="0.5" class="w-12 ${clsInput()} text-center ${ev.bdOk ? '' : 'text-rose-800 font-bold border-rose-600'}" value="${r.bd}" onchange="state.${listKey}[${i}].bd=+this.value;saveState(false);renderAll();">
        </div>
        
      </td>
      <td class="p-1.5 border text-center ${ev.plcOk ? '' : 'bg-rose-100 ring-2 ring-inset ring-rose-500'}">
        <div class="flex items-center justify-center gap-0.5">
          ${ev.plcOk ? '' : '<span class="text-rose-700 font-extrabold text-[11px]" title="PLC ไม่ผ่านเกณฑ์">⚠</span>'}
          <input type="number" step="0.01" class="w-14 ${clsInput()} text-center ${ev.plcOk ? '' : 'text-rose-800 font-bold border-rose-600'}" value="${r.plc}" onchange="state.${listKey}[${i}].plc=+this.value;saveState(false);renderAll();">
        </div>
        
      </td>
      <td class="p-1.5 border text-center font-bold ${ev.pass?'text-emerald-800 bg-emerald-100':'text-red-800 bg-red-100'}">${ev.label}</td>
      <td class="p-1.5 border text-center no-print"><button onclick="state.${listKey}.splice(${i},1);saveState(false);renderAll();" class="text-red-600 hover:text-red-800"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
  });
}

function setRowCriteria(listKey, idx, mode) { state[listKey][idx].criteria = mode; saveState(false); renderAll(); }
function setAllCriteria(listKey, mode) { state[listKey].forEach(r => r.criteria = mode); saveState(false); renderAll(); toast(`${listKey.toUpperCase()} → ${mode}`); }
function addSampleRow(listKey) {
  const mat = state.materials[0]?.name || "KL-2000HS";
  const isProd = listKey === "production";
  state[listKey].push({
    no: state[listKey].length + 1, name: isProd ? "Operator" : "New Applicator",
    report: isProd ? (activeProdReport !== "ALL" ? activeProdReport : `PROD-2026-00${getProdReports().length + 1}`) : (activeApqReport !== "ALL" ? activeApqReport : `APQ-2026-00${getApqReports().length + 1}`),
    equip: isProd ? "Convection Box" : "APQ-Panel", sample: (isProd ? "P-" : "A-") + String(state[listKey].length + 1).padStart(2, "0"),
    mat, batch: "6295A", water: 46.5, mix: 6, mixDate: new Date().toISOString().slice(0, 10),
    testDate: new Date(Date.now() + 7*86400000).toISOString().slice(0, 10), ccs: 350, bd: 56, plc: -0.45,
    sampleNo: isProd ? "" : (activeApqReport === "APQ-2026-002" ? "B" : (activeApqReport === "APQ-2026-003" ? "C" : "A")),
    criteria: isProd ? "CDS+API" : "CDS"
  });
  saveState(false); renderAll();
}

function getAqlRule(totalSamples) {
  if (totalSamples <= 90) return { req: 8, allow: 0 };
  if (totalSamples <= 280) return { req: 32, allow: 1 };
  if (totalSamples <= 500) return { req: 50, allow: 2 };
  return { req: 80, allow: 3 };
}

function renderTab7() {
  const apqBody = document.getElementById("tab7-apq-tbody");
  const prodBody = document.getElementById("tab7-prod-tbody");
  if (!apqBody || !prodBody) return;
  apqBody.innerHTML = ""; prodBody.innerHTML = "";

  const kgMap = {};
  state.batches.forEach(b => { kgMap[b.material] = (kgMap[b.material] || 0) + (Number(b.totalKg) || 0); });

  state.materials.forEach(m => {
    const matName = m.name;
    const apqRows = state.apq.filter(r => r.mat === matName);
    const apqPass = apqRows.filter(r => evaluateSample(r).pass).length;
    const apqFail = apqRows.length - apqPass;
    const apqStatus = apqRows.length === 0
      ? `<span class="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold">-</span>`
      : (apqFail > 0 ? `<span class="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold">${t("retestApq")}</span>` : `<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">${t("pass")}</span>`);

    const tr1 = document.createElement("tr");
    tr1.innerHTML = `
      <td class="p-2 border font-bold text-amber-900 ${clsAuto()}">${esc(matName)}</td>
      <td class="p-2 border text-center ${clsAuto()}">${apqRows.length}</td>
      <td class="p-2 border text-center ${clsAuto()} text-emerald-700">${apqPass}</td>
      <td class="p-2 border text-center ${clsAuto()} ${apqFail>0?'text-red-700 bg-red-50':'text-slate-600'}">${apqFail}</td>
      <td class="p-2 border text-center">${apqStatus}</td>
      <td class="p-2 border text-center text-[11px] ${clsAuto()}">${apqFail>0 ? (state.lang==='th'?'ต้องสอบใหม่ตาม CDS (ห้ามใช้ AQL)':'Retest full panel per CDS') : (state.lang==='th'?'ผ่านเกณฑ์ CDS':'Meets CDS')}</td>
    `;
    apqBody.appendChild(tr1);

    const totalKg = kgMap[matName] || 0;
    if (!state.aqlByMat[matName]) state.aqlByMat[matName] = { kgPerSample: 4500 };
    const cfg = state.aqlByMat[matName];
    const totalSamplesLot = totalKg > 0 ? Math.max(1, Math.ceil(totalKg / (cfg.kgPerSample || 4500))) : 0;
    const rule = getAqlRule(totalSamplesLot);
    const minReq = totalSamplesLot > 0 ? Math.min(rule.req, totalSamplesLot) : 0;

    const prodRows = state.production.filter(r => r.mat === matName);
    const actualTested = prodRows.length;
    const actualFailed = prodRows.filter(r => !evaluateSample(r).pass).length;
    const remainingMin = Math.max(0, minReq - actualTested);
    const exceedsAql = actualFailed > rule.allow;
    const extraIfFailed = exceedsAql ? Math.max(0, totalSamplesLot - actualTested) : (actualFailed > 0 ? actualFailed : 0);

    const statusBadge = exceedsAql
      ? `<span class="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold">${t("fail")} / > AQL</span>`
      : (remainingMin === 0 && actualTested > 0 ? `<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">${t("pass")}</span>` : `<span class="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">${state.lang==='th'?'รอเทสเพิ่ม':'Need'} ${remainingMin}</span>`);

    const tr2 = document.createElement("tr");
    tr2.innerHTML = `
      <td class="p-2 border font-bold text-teal-900 ${clsAuto()}">${esc(matName)}</td>
      <td class="p-2 border text-right ${clsAuto()}">${totalKg.toLocaleString(undefined,{maximumFractionDigits:1})} kg</td>
      <td class="p-2 border text-center"><input type="number" class="w-20 ${clsInput()} text-right" value="${cfg.kgPerSample}" onchange="state.aqlByMat['${esc(matName)}'].kgPerSample=Math.max(1,+this.value);saveState(false);renderTab7();"></td>
      <td class="p-2 border text-center ${clsAuto()}">${totalSamplesLot}</td>
      <td class="p-2 border text-center ${clsAuto()} text-blue-800">${minReq} <span class="text-[10px] font-normal text-slate-500">(Allow ${rule.allow})</span></td>
      <td class="p-2 border text-center ${clsAuto()}">${actualTested}</td>
      <td class="p-2 border text-center ${clsAuto()} ${actualFailed>0?'text-red-700 bg-red-50':'text-emerald-700'}">${actualFailed}</td>
      <td class="p-2 border text-center ${clsAuto()} ${remainingMin>0?'text-amber-700 bg-amber-50':'text-emerald-700'}">${remainingMin}</td>
      <td class="p-2 border text-center text-[11px] ${clsAuto()} ${exceedsAql?'text-red-700 bg-red-50':''}">${exceedsAql ? `${extraIfFailed} (100% Lot)` : extraIfFailed}</td>
      <td class="p-2 border text-center">${statusBadge}</td>
    `;
    prodBody.appendChild(tr2);
  });
}

function toggleRetestStatus(idx) {
  const r = state.retests[idx];
  if (!r) return;
  if (r.status === "CLOSED") {
    if (!confirm("Re-Open รายการนี้กลับไปที่ Tab 11 (Retest Log) และนำออกจาก Tab 12 (Close Log) ใช่หรือไม่?")) return;
    r.status = "BACKLOG";
    r.closeDate = "";
    r.reopenCount = (Number(r.reopenCount) || 0) + 1;
    r.reopenedAt = formatDateTimeStamp();
  } else {
    const verdictLower = String(r.verdict || "").toLowerCase();
    if (!verdictLower.includes("accept")) {
      alert("กรุณาเลือก Verdict เป็น Accept ก่อนปิด Retest Log (หากยังเป็น Reject/Failed จะปิดไม่ได้)");
      return;
    }
    if (!r.closeDate || !String(r.closeDate).trim()) {
      r.closeDate = new Date().toISOString().slice(0, 10);
    }
    if (!r.closedBy || !String(r.closedBy).trim()) {
      alert("กรุณากรอกชื่อผู้ปิด (Closed By) ก่อนปิด Log");
      return;
    }
    r.status = "CLOSED";
  }
  saveState(true);
  renderAll();
}

function renderTab8() {
  const tbody = document.getElementById("retest-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  let vis = 0;
  (state.retests || []).forEach((r, i) => {
    if (r.status === "CLOSED") return;
    vis += 1;
    const statusVal = r.status || "BACKLOG";
    const verdictVal = r.verdict || "Pending";
    const isAccept = String(verdictVal).toLowerCase().includes("accept");
    const statusBadge = `<span class="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold">BACKLOG</span>`;
    const tr = document.createElement("tr");
    tr.className = "hover:bg-orange-50/40";
    tr.innerHTML = `
      <td class="p-2 border font-semibold ${clsAuto()}">${esc(r.report || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.applicator || r.name || "-")}</td>
      <td class="p-2 border text-center ${clsAuto()}">${esc(r.sampleNo || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.mat || "")}</td>
      <td class="p-2 border ${clsAuto()} text-red-700">${esc(r.reason || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.failDate || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.action || "")}</td>
      <td class="p-2 border"><input type="date" class="w-32 ${clsInput()} text-[11px]" value="${esc(toDateInputVal(r.retestDate))}" onchange="state.retests[${i}].retestDate=this.value;saveState(false);"></td>
      <td class="p-2 border">
        <select class="${clsInput()} font-bold ${isAccept ? "text-emerald-800 bg-emerald-50" : "text-red-700 bg-red-50"}" onchange="state.retests[${i}].verdict=this.value;saveState(false);renderTab8();">
          <option value="Pending" ${verdictVal === "Pending" ? "selected" : ""}>Pending</option>
          <option value="Re-Test APQ" ${verdictVal === "Re-Test APQ" ? "selected" : ""}>Re-Test APQ</option>
          <option value="Failed / Reject" ${verdictVal === "Failed / Reject" ? "selected" : ""}>Failed / Reject</option>
          <option value="Accept" ${verdictVal === "Accept" ? "selected" : ""}>Accept</option>
          <option value="Reject" ${verdictVal === "Reject" ? "selected" : ""}>Reject</option>
        </select>
      </td>
      <td class="p-2 border"><input type="date" class="w-32 ${clsInput()} text-[11px]" value="${esc(r.closeDate || "")}" onchange="state.retests[${i}].closeDate=this.value;saveState(false);"></td>
      <td class="p-2 border"><input class="w-32 ${clsInput()}" placeholder="ชื่อผู้ปิด" value="${esc(r.closedBy || "")}" onchange="state.retests[${i}].closedBy=this.value;saveState(false);"></td>
      <td class="p-2 border text-center">${statusBadge}<div class="text-[10px] text-slate-500 mt-0.5">${esc(statusVal)}</div></td>
      <td class="p-2 border text-center no-print whitespace-nowrap space-x-1">
        <button type="button" onclick="toggleRetestStatus(${i})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-2 py-1 rounded">Close Log</button>
        ${!r._autoKey ? `<button type="button" onclick="state.retests.splice(${i},1);saveState(false);renderTab8();" class="text-rose-600 hover:text-rose-800 px-1.5 py-1"><i class="fa-solid fa-trash"></i></button>` : ""}
      </td>
    `;
    tbody.appendChild(tr);
  });
  if (vis === 0) {
    tbody.innerHTML = `<tr><td colspan="13" class="p-4 text-center text-slate-500">${state.lang === "en" ? "No open items in Tab 11 (Closed items are in Tab 12: Close Log)" : "ไม่มีรายการค้างปิดใน Tab 11 (รายการที่ปิดแล้วอยู่ที่ Tab 12: Close Log)"}</td></tr>`;
  }
}

function renderTab12Close() {
  const tbody = document.getElementById("close-log-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  let vis = 0;
  (state.retests || []).forEach((r, i) => {
    if (r.status !== "CLOSED") return;
    vis += 1;
    const tr = document.createElement("tr");
    tr.className = "bg-emerald-50/30 hover:bg-emerald-50/70";
    tr.innerHTML = `
      <td class="p-2 border text-center font-bold">${vis}</td>
      <td class="p-2 border font-semibold ${clsAuto()}">${esc(r.report || "")}</td>
      <td class="p-2 border text-center ${clsAuto()}">${esc(r.sampleNo || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.batch || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.mat || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.failDate || "")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(toDateInputVal(r.retestDate) || "-")}</td>
      <td class="p-2 border text-center font-bold text-emerald-800 bg-emerald-100">${esc(r.verdict || "Accept")}</td>
      <td class="p-2 border text-center font-semibold ${clsAuto()}">${esc(r.closeDate || "-")}</td>
      <td class="p-2 border ${clsAuto()}">${esc(r.closedBy || "-")}</td>
      <td class="p-2 border text-center text-[11px] ${clsAuto()}">${Number(r.reopenCount) || 0}</td>
      <td class="p-2 border text-center no-print">
        <button type="button" onclick="toggleRetestStatus(${i})" class="bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-bold px-2.5 py-1 rounded">Re-Open</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  if (vis === 0) {
    tbody.innerHTML = `<tr><td colspan="12" class="p-4 text-center text-slate-500">${state.lang === "en" ? "No closed items in Close Log yet" : "ยังไม่มีรายการที่ปิดใน Close Log"}</td></tr>`;
  }
}

function renderTab9() {
  const tbody = document.getElementById("daily-tbody"); tbody.innerHTML = "";
  state.dailyLogs.forEach((d, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="p-2 border"><input type="date" class="${clsInput()}" value="${esc(d.date)}" onchange="state.dailyLogs[${i}].date=this.value;saveState(false);"></td><td class="p-2 border"><input class="${clsInput()}" value="${esc(d.area)}" onchange="state.dailyLogs[${i}].area=this.value;saveState(false);"></td><td class="p-2 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center" value="${d.tempC}" onchange="state.dailyLogs[${i}].tempC=+this.value;saveState(false);"></td><td class="p-2 border text-center"><input type="number" step="0.1" class="w-14 ${clsInput()} text-center" value="${d.waterPh}" onchange="state.dailyLogs[${i}].waterPh=+this.value;saveState(false);"></td><td class="p-2 border text-center"><input type="number" class="w-16 ${clsInput()} text-center" value="${d.clPpm}" onchange="state.dailyLogs[${i}].clPpm=+this.value;saveState(false);"></td><td class="p-2 border text-center"><input type="number" class="w-14 ${clsInput()} text-center" value="${d.curingHr}" onchange="state.dailyLogs[${i}].curingHr=+this.value;saveState(false);"></td><td class="p-2 border text-center"><input class="w-24 ${clsInput()} text-center" value="${esc(d.hammerTest)}" onchange="state.dailyLogs[${i}].hammerTest=this.value;saveState(false);"></td><td class="p-2 border text-center ${clsAuto()} text-emerald-700">${esc(d.status)}</td>`;
    tbody.appendChild(tr);
  });
}

function addDailyLog() {
  state.dailyLogs.push({ date: new Date().toISOString().slice(0,10), area: "Convection Section", tempC: 27.0, waterPh: 7.2, clPpm: 30, curingHr: 24, hammerTest: "100% Sound", status: "Pass" });
  saveState(false); renderTab9();
}

function getSummaryStats() {
  const totalKg = state.batches.reduce((s, b) => s + (Number(b.totalKg) || 0), 0);
  const apqPass = state.apq.filter(r => evaluateSample(r).pass).length;
  const apqFail = state.apq.length - apqPass;
  const prodPass = state.production.filter(r => evaluateSample(r).pass).length;
  const prodFail = state.production.length - prodPass;
  return { totalKg, apqPass, apqFail, prodPass, prodFail };
}

function updateKpiStrip() {
  const s = getSummaryStats();
  document.getElementById("kpi-strip-kg").textContent = s.totalKg.toLocaleString(undefined, { maximumFractionDigits: 1 }) + " kg";
  document.getElementById("kpi-strip-apq").textContent = `${s.apqPass} Pass / ${s.apqFail} Fail`;
  document.getElementById("kpi-strip-prod").textContent = `${s.prodPass} Pass / ${s.prodFail} Fail`;
}


let activeSpecSubtab = "11.1";

function renderTab11() {
  if (!state.specMatrix || !state.specMatrix.length) {
    state.specMatrix = JSON.parse(JSON.stringify(DEFAULT_STATE.specMatrix));
  }
  const bar = document.getElementById("tab11-subtab-bar");
  const tbody = document.getElementById("tab11-tbody");
  const titleEl = document.getElementById("tab11-active-title");
  if (!bar || !tbody) return;

  if (!state.specMatrix.find(x => x.id === activeSpecSubtab)) {
    activeSpecSubtab = state.specMatrix[0].id;
  }

  bar.innerHTML = state.specMatrix.map(grp => `
    <button type="button" onclick="activeSpecSubtab='${grp.id}'; renderTab11();"
      class="px-3 py-1.5 text-xs font-bold rounded-lg border transition ${grp.id === activeSpecSubtab ? 'bg-slate-800 text-white border-slate-800 shadow' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">
      ${esc(state.lang === "en" && grp.labelEn ? grp.labelEn : grp.label)}
    </button>
  `).join("");

  const SPEC_EN_MAP = {
  "11.1": {
    "titleEn": "Tab 11.1: References & Surface Preparation (Pre-Installation)",
    "rows": [
      {
        "itemEn": "Refer Project Specification No.",
        "api936En": "Per Owner Specification",
        "cdsEn": "P186919-REF-01 Rev. AA (Sep 2026)",
        "api560En": "Per Project / Furnace Spec",
        "specEn": "Spec 104: A99-10-SEA-MB-5000114105-104 Rev.0 (Fiber)\nSpec 105: A99-10-SEA-MB-5000114105-105 Rev.0 (Refractory)"
      },
      {
        "itemEn": "Refer Inspection & Test Plan (ITP) No.",
        "api936En": "Per Owner ITP",
        "cdsEn": "Per Project / Hold Points",
        "api560En": "Per Project",
        "specEn": "Per Technip / VPE ITP (Ras Laffan II)"
      },
      {
        "itemEn": "Refer API-936 (2024)",
        "api936En": "API Std 936, 5th Ed. (March 2024)",
        "cdsEn": "Ref. API 936 (5th Ed., 2024)",
        "api560En": "-",
        "specEn": "Ref. API 936 (5th Ed., 2024)"
      },
      {
        "itemEn": "Refer API-560",
        "api936En": "-",
        "cdsEn": "-",
        "api560En": "API 560: Fired Heaters for General Refinery Service",
        "specEn": "Additional per Project"
      },
      {
        "itemEn": "Surface Preparation",
        "api936En": "SSPC-SP7 / NACE No. 4 min.\nSpot repair: SSPC-SP3",
        "cdsEn": "SSPC-SP7 (Sweep Blast) or SSPC-SP3 (Power Tool)\nSpot grinding at anchor weld points",
        "api560En": "-",
        "specEn": "Spec 104: SSPC-SP6 (Commercial Blast)\nSpec 105: SSPC-SP7 or SSPC-SP3 (Hold Point)"
      },
      {
        "itemEn": "Mastic Coating (mm)",
        "api936En": "-",
        "cdsEn": "Per drawing / manufacturer",
        "api560En": "-",
        "specEn": "Spec 104: Applied on surfaces receiving anchors/mastic"
      }
    ]
  },
  "11.2": {
    "titleEn": "Tab 11.2: Materials, Water Quality, Temperature & Mixing",
    "rows": [
      {
        "itemEn": "Shelf Life & Re-qualification",
        "api936En": "≤ 12 months (extendable 3 months at a time)",
        "cdsEn": "Check batch date before use; discard expired",
        "api560En": "-",
        "specEn": "Spec 105: Castable ≤ 2 mo. at shipment, ≤ 6 mo. at installation (re-qual if older)"
      },
      {
        "itemEn": "Dry Material Storage Temp",
        "api936En": "5 °C – 38 °C (40–100 °F) or per mfr.",
        "cdsEn": "10 °C – 40 °C indoors, elevated, no direct sun",
        "api560En": "-",
        "specEn": "Spec 104: Dry/covered, moisture protected\nSpec 105: Indoors on dry concrete slab"
      },
      {
        "itemEn": "Mixing Water Temp",
        "api936En": "16 °C – 27 °C (60–80 °F)",
        "cdsEn": "15.5 °C – 21 °C (or per mfr.)",
        "api560En": "-",
        "specEn": "Spec 105: 15.5 °C – 21 °C (60–70 °F)\nUse chilled water if ambient > 35 °C (no ice pieces)"
      },
      {
        "itemEn": "Wet Material / Placement Temp",
        "api936En": "16 °C – 27 °C (60–80 °F)",
        "cdsEn": "Controlled via mix water (15.5–21 °C) & shade",
        "api560En": "-",
        "specEn": "Spec 105: 15.5 °C – 24 °C (60–75 °F)"
      },
      {
        "itemEn": "Surface / Ambient & Shell Temp",
        "api936En": "10 °C – 32 °C (50–90 °F) during install + 24 hr",
        "cdsEn": "10 °C – 35 °C during install & curing",
        "api560En": "-",
        "specEn": "Spec 105: 10 °C – 35 °C (Optimal: 27–35 °C)"
      },
      {
        "itemEn": "Water pH Range",
        "api936En": "6.5 – 8.5 (Potable water)",
        "cdsEn": "Potable water standard",
        "api560En": "-",
        "specEn": "Potable / treated water (pre-tested)"
      },
      {
        "itemEn": "Chloride (Cl) ppm",
        "api936En": "≤ 200 ppm (≤ 50 ppm for Stainless Steel)",
        "cdsEn": "≤ 200 ppm",
        "api560En": "-",
        "specEn": "Certified potable water per project spec"
      },
      {
        "itemEn": "Mixing Time",
        "api936En": "Per manufacturer CDS",
        "cdsEn": "KL-2000HS / 2300Li: 6 min\nKL-2500HS: 3–6 min",
        "api560En": "-",
        "specEn": "Per manufacturer CDS"
      }
    ]
  },
  "11.3": {
    "titleEn": "Tab 11.3: Anchors, Bend Test & Panel Size (Pre-Qualification)",
    "rows": [
      {
        "itemEn": "Bend Test Inspection %",
        "api936En": "At setup and random during production (§ 7.4.1)",
        "cdsEn": "First 3 studs + random field checks",
        "api560En": "-",
        "specEn": "3 test studs before shift/break/setup (or Torque test 8 N-m)"
      },
      {
        "itemEn": "Angle for Bend Test",
        "api936En": "90° and bent back upright",
        "cdsEn": "90° and bent back",
        "api560En": "-",
        "specEn": "90° back & forth (or Torque 8 N-m / 6 ft-lb)"
      },
      {
        "itemEn": "Anchor PMI %",
        "api936En": "100% PMI if unmarked",
        "cdsEn": "5% PMI per production lot",
        "api560En": "-",
        "specEn": "3 per 1,000 anchors (random) + Mill cert"
      },
      {
        "itemEn": "Anchor Height & Cover",
        "api936En": "~75% of lining thickness; Cover ≥ 25 mm (1\")",
        "cdsEn": "Tip cover ≥ 25 mm (1\")",
        "api560En": "-",
        "specEn": "~75% height; Cover ≥ 25 mm (1\")"
      },
      {
        "itemEn": "Panel Size (Mock-up / APQ)",
        "api936En": "Gunning: ≥ 600×600 mm\nAbrasion: 300×300 mm\nPlastic: 600×300 mm",
        "cdsEn": "Mock-up: ≥ 600×600 mm (actual thickness & anchors)",
        "api560En": "-",
        "specEn": "Spec 105: Cast/Hand-packed ≥ 450×450 mm\nGunning: 900×900 mm (3×3 ft) at 45°"
      },
      {
        "itemEn": "Test Specimen Dimensions",
        "api936En": "CCS/BD: 50×50×50 mm\nPLC: 50×50×230 mm",
        "cdsEn": "CCS/BD: 50×50×50 mm (3 cubes)\nPLC: 50×50×230 mm (1 bar)",
        "api560En": "-",
        "specEn": "Spec 105: CCS/BD 50×50×50 mm (3), PLC 50×50×230 mm (1)\n(No abrasion test for KL-2000HS/2300Li/2500HS)"
      }
    ]
  },
  "11.4": {
    "titleEn": "Tab 11.4: Thickness Tolerance, Curing, Cracks & Hammer Test",
    "rows": [
      {
        "itemEn": "Thickness Tolerance — Single / Hot Face (Min/Max)",
        "api936En": "Per Owner spec (§ 5.1.2 d)",
        "cdsEn": "Min: -0 mm / Max: +6 mm",
        "api560En": "-",
        "specEn": "Spec 105: Min: -0 mm / Max: +6 mm (+1/4\")"
      },
      {
        "itemEn": "Thickness Tolerance — Double / Backup Layer (Min/Max)",
        "api936En": "Per Owner spec",
        "cdsEn": "Min: -6 mm / Max: +0 mm",
        "api560En": "-",
        "specEn": "Spec 105: Min: -6 mm / Max: +0 mm"
      },
      {
        "itemEn": "Thickness Tolerance — Floor / Cast Lining",
        "api936En": "Per Owner spec",
        "cdsEn": "± 6 mm",
        "api560En": "-",
        "specEn": "Spec 105: ± 6 mm (1/4\")"
      },
      {
        "itemEn": "Curing Temp & Method",
        "api936En": "16–32 °C ≥ 24 hr (Membrane / Wetting / Poly)",
        "cdsEn": "15.5–35 °C ≥ 24 hr (mist every 2 hr / cover)",
        "api560En": "-",
        "specEn": "Spec 105: 10–35 °C ≥ 24 hr (mist every ≤ 30 min or non-wax curing)"
      },
      {
        "itemEn": "Crack & Depth Acceptance",
        "api936En": "Per Owner (hairline generally acceptable)",
        "cdsEn": "Hairline OK; > 1.5 mm wide & > 50 mm deep: repair",
        "api560En": "-",
        "specEn": "Hairline OK; > 1.5 mm (1/16\") wide & > 50 mm (2\") deep: repair"
      },
      {
        "itemEn": "Min Repair Area",
        "api936En": "Expose 3 anchors",
        "cdsEn": "≥ 300×300 mm (+50 mm beyond defect), expose 3 anchors",
        "api560En": "-",
        "specEn": "≥ 900 cm² (1 ft²), dovetailed edges, expose 3 anchors"
      },
      {
        "itemEn": "Hammer Inspection %",
        "api936En": "Sounding test (hammer weight unspecified)",
        "cdsEn": "100% post-cure; ball peen ≤ 500 g at ≤ 300 mm (1 ft)",
        "api560En": "-",
        "specEn": "Spec 105: 100% after 24 hr cure; 0.34 kg (12 oz) at ≤ 300 mm (1 ft)"
      }
    ]
  },
  "11.5": {
    "titleEn": "Tab 11.5: Pre-Dryout, Dryout / Heat-up, Lab Testing & Joints",
    "rows": [
      {
        "itemEn": "Pre-Dryout / Curing Hold Before Heat-up",
        "api936En": "Cure ≥ 24 hr at 16–32 °C prior to dryout (§ 9.13.1)",
        "cdsEn": "Cure ≥ 24 hr (15.5–35 °C) & inspect surface/cracks",
        "api560En": "Per project Dryout / Heating Curve",
        "specEn": "Spec 105: Cure ≥ 24 hr (10–35 °C) before dryout; Hammer/VT check"
      },
      {
        "itemEn": "Pre-Dryout / Low-Temp Soak & Holds",
        "api936En": "Table 6 Holds: 120–150 °C, 315–370 °C, 540–565 °C",
        "cdsEn": "Ref. Dryout Procedure P04-10-SEA-MB-5000114105-041",
        "api560En": "Monitor thermocouples (TC) & hold points",
        "specEn": "P04-10-SEA-MB-5000114105-041 (per project hold schedule)"
      },
      {
        "itemEn": "Dryout / Heat-up Rate",
        "api936En": "28–56 °C/hr (50–100 °F/hr) per Table 6 (by density)",
        "cdsEn": "Per Dryout Procedure P04-10-SEA-MB-5000114105-041",
        "api560En": "Maintain uniform ramp rate per curve",
        "specEn": "Spec 105: Max ≤ 55.5 °C/hr (100 °F/hr) for castable/plastic"
      },
      {
        "itemEn": "Cool-down Rate (Post-Dryout)",
        "api936En": "Cool ≤ 56 °C/hr (Table 6 / mfr. guidance)",
        "cdsEn": "Cool per Dryout Procedure / project plan",
        "api560En": "Controlled cool-down to prevent thermal shock",
        "specEn": "Per P04-10-SEA-MB-5000114105-041 & mfr. advice"
      },
      {
        "itemEn": "Oven Drying Temp (Lab)",
        "api936En": "104–110 °C (220–230 °F) ≥ 12 hr (§ 8.5.4 a)",
        "cdsEn": "110 °C ≥ 12 hr",
        "api560En": "-",
        "specEn": "110 °C (230 °F) ≥ 12 hr"
      },
      {
        "itemEn": "Oven Firing Temp (Lab)",
        "api936En": "815 °C (1500 °F), ramp ≤ 170 °C/hr, hold 5 hr, cool ≤ 280 °C/hr",
        "cdsEn": "816 °C hold 5 hr, air cool",
        "api560En": "-",
        "specEn": "816 °C (1500 °F), ramp ≤ 166 °C/hr, hold 5 hr"
      },
      {
        "itemEn": "Joints & Overlap",
        "api936En": "Expansion relief: 3 mm; Cold joint: 90° cutback",
        "cdsEn": "Cold joint: 45° step 0.5\"; Stagger 120 mm",
        "api560En": "-",
        "specEn": "Spec 104: Overlap ≥ 100 mm\nSpec 105: Expansion joint 12 mm every 2 m"
      }
    ]
  }
};
  const cur = state.specMatrix.find(x => x.id === activeSpecSubtab);
  const enGrp = SPEC_EN_MAP[cur.id] || null;
  if (titleEl) titleEl.textContent = (state.lang === "en" && enGrp) ? enGrp.titleEn : cur.title;

  tbody.innerHTML = cur.rows.map((r, i) => {
    const er = (state.lang === "en" && enGrp && enGrp.rows[i]) ? enGrp.rows[i] : null;
    const vItem = er ? (r.itemEn ?? er.itemEn) : r.item;
    const vApi936 = er ? (r.api936En ?? er.api936En) : r.api936;
    const vCds = er ? (r.cdsEn ?? er.cdsEn) : r.cds;
    const vApi560 = er ? (r.api560En ?? er.api560En) : r.api560;
    const vSpec = er ? (r.specEn ?? er.specEn) : r.spec;
    const fItem = state.lang === "en" ? "itemEn" : "item";
    const fApi936 = state.lang === "en" ? "api936En" : "api936";
    const fCds = state.lang === "en" ? "cdsEn" : "cds";
    const fApi560 = state.lang === "en" ? "api560En" : "api560";
    const fSpec = state.lang === "en" ? "specEn" : "spec";
    return `
    <tr class="${i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'} align-top">
      <td class="p-2 border text-center font-bold text-slate-500">${i + 1}</td>
      <td class="p-1.5 border">
        <textarea rows="2" class="w-full p-1 rounded ${clsInput()} font-semibold text-slate-900"
          onchange="state.specMatrix.find(x=>x.id===activeSpecSubtab).rows[${i}].${fItem}=this.value; saveState(false);">${esc(vItem)}</textarea>
      </td>
      <td class="p-1.5 border">
        <textarea rows="2" class="w-full p-1 rounded ${clsInput()}"
          onchange="state.specMatrix.find(x=>x.id===activeSpecSubtab).rows[${i}].${fApi936}=this.value; saveState(false);">${esc(vApi936)}</textarea>
      </td>
      <td class="p-1.5 border">
        <textarea rows="2" class="w-full p-1 rounded ${clsInput()}"
          onchange="state.specMatrix.find(x=>x.id===activeSpecSubtab).rows[${i}].${fCds}=this.value; saveState(false);">${esc(vCds)}</textarea>
      </td>
      <td class="p-1.5 border">
        <textarea rows="2" class="w-full p-1 rounded ${clsInput()}"
          onchange="state.specMatrix.find(x=>x.id===activeSpecSubtab).rows[${i}].${fApi560}=this.value; saveState(false);">${esc(vApi560)}</textarea>
      </td>
      <td class="p-1.5 border">
        <textarea rows="2" class="w-full p-1 rounded ${clsInput()}"
          onchange="state.specMatrix.find(x=>x.id===activeSpecSubtab).rows[${i}].${fSpec}=this.value; saveState(false);">${esc(vSpec)}</textarea>
      </td>
      <td class="p-2 border text-center no-print">
        <button type="button" onclick="state.specMatrix.find(x=>x.id===activeSpecSubtab).rows.splice(${i},1); saveState(false); renderTab11();" class="text-rose-600 hover:text-rose-800 px-1.5 py-1"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `;
  }).join("");
}

function addSpecMatrixRow() {
  const cur = state.specMatrix.find(x => x.id === activeSpecSubtab);
  if (!cur) return;
  cur.rows.push({ item: state.lang === "en" ? "New Parameter" : "หัวข้อใหม่", api936: "-", cds: "-", api560: "-", spec: "-" });
  saveState(false);
  renderTab11();
  renderHomeProjects();
  updateActiveProjectBanner();
}


const DRYOUT_EN_MAP = {
  "Pre-Dryout (Hold)": {
    "stepEn": "Pre-Dryout (Hold)",
    "statusEn": "Hold / Curing",
    "noteEn": "Start after curing ≥ 24 hr; Hammer/VT check completed"
  },
  "Ramp 1": {
    "stepEn": "Ramp 1",
    "statusEn": "OK",
    "noteEn": "API Table 6: 28–56 °C/hr"
  },
  "Hold 1 (120–150 °C)": {
    "stepEn": "Hold 1 (120–150 °C)",
    "statusEn": "Hold",
    "noteEn": "Free moisture removal"
  },
  "Ramp 2": {
    "stepEn": "Ramp 2",
    "statusEn": "OK",
    "noteEn": "Spec 105: ≤ 55.5 °C/hr"
  },
  "Hold 2 (315–370 °C)": {
    "stepEn": "Hold 2 (315–370 °C)",
    "statusEn": "Hold",
    "noteEn": "Combined water removal"
  },
  "Ramp 3": {
    "stepEn": "Ramp 3",
    "statusEn": "OK",
    "noteEn": "Hold per Table 6"
  },
  "Cool-down": {
    "stepEn": "Cool-down",
    "statusEn": "Cooling",
    "noteEn": "Cool down ≤ 56 °C/hr"
  }
};

function renderDryout() {
  if (!Array.isArray(state.dryoutLogs)) {
    state.dryoutLogs = JSON.parse(JSON.stringify(DEFAULT_STATE.dryoutLogs));
  }
  const tbody = document.getElementById("dryout-tbody");
  if (!tbody) return;
  const isEn = state.lang === "en";
  tbody.innerHTML = state.dryoutLogs.map((r, i) => {
    const fallback = DRYOUT_EN_MAP[r.step] || {};
    const vStep = isEn ? (r.stepEn ?? fallback.stepEn ?? r.step) : r.step;
    const vStatus = isEn ? (r.statusEn ?? fallback.statusEn ?? r.status) : r.status;
    const vNote = isEn ? (r.noteEn ?? fallback.noteEn ?? r.note) : r.note;
    const fStep = isEn ? "stepEn" : "step";
    const fStatus = isEn ? "statusEn" : "status";
    const fNote = isEn ? "noteEn" : "note";
    return `
    <tr class="${i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}">
      <td class="p-1.5 border text-center font-bold">${i + 1}</td>
      <td class="p-1.5 border"><input class="w-36 ${clsInput()} font-semibold" value="${esc(vStep)}" onchange="state.dryoutLogs[${i}].${fStep}=this.value;saveState(false);renderDryoutChart();"></td>
      <td class="p-1.5 border"><input type="datetime-local" class="w-40 ${clsInput()} text-[11px]" value="${esc(toDateTimeInputVal(r.dateTime))}" onchange="state.dryoutLogs[${i}].dateTime=fromDateTimeInputVal(this.value);saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center font-bold" value="${r.hr}" onchange="state.dryoutLogs[${i}].hr=+this.value;saveState(false);renderDryoutChart();"></td>
      <td class="p-1.5 border text-center"><input type="number" step="1" class="w-20 ${clsInput()} text-center font-bold text-rose-700" value="${r.actualTempC}" onchange="state.dryoutLogs[${i}].actualTempC=+this.value;saveState(false);renderDryoutChart();"></td>
      <td class="p-1.5 border text-center"><input type="number" step="1" class="w-16 ${clsInput()} text-center" value="${r.apiMinC}" onchange="state.dryoutLogs[${i}].apiMinC=+this.value;saveState(false);renderDryoutChart();"></td>
      <td class="p-1.5 border text-center"><input type="number" step="1" class="w-16 ${clsInput()} text-center" value="${r.apiMaxC}" onchange="state.dryoutLogs[${i}].apiMaxC=+this.value;saveState(false);renderDryoutChart();"></td>
      <td class="p-1.5 border text-center"><input type="number" step="1" class="w-20 ${clsInput()} text-center font-semibold text-indigo-700" value="${r.specTargetC}" onchange="state.dryoutLogs[${i}].specTargetC=+this.value;saveState(false);renderDryoutChart();"></td>
      <td class="p-1.5 border text-center font-bold ${clsAuto()}">${i === 0 ? "0.0" : (((Number(r.actualTempC) - Number(state.dryoutLogs[i-1].actualTempC)) / Math.max(0.01, (Number(r.hr) - Number(state.dryoutLogs[i-1].hr)))) .toFixed(1))}</td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()} text-[11px]" placeholder="TC-1 / Skin" value="${esc(r.tcId || '')}" onchange="state.dryoutLogs[${i}].tcId=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-24 ${clsInput()} text-center font-semibold" value="${esc(vStatus)}" onchange="state.dryoutLogs[${i}].${fStatus}=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-44 ${clsInput()} text-[11px]" placeholder="Burner / Steam / Note" value="${esc(vNote)}" onchange="state.dryoutLogs[${i}].${fNote}=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.dryoutLogs.splice(${i},1);saveState(false);renderDryout();" class="text-rose-600 hover:text-rose-800 px-1.5 py-1"><i class="fa-solid fa-trash"></i></button></td>
    </tr>
  `;
  }).join("");
  renderDryoutChart();
}

function addDryoutRow() {
  const last = state.dryoutLogs[state.dryoutLogs.length - 1];
  const nextHr = last ? Number(last.hr) + 4 : 0;
  state.dryoutLogs.push({
    step: "Step " + (state.dryoutLogs.length + 1),
    dateTime: new Date().toISOString().slice(0, 16).replace("T", " "),
    hr: nextHr,
    actualTempC: last ? Number(last.actualTempC) : 30,
    apiMinC: 0,
    apiMaxC: 565,
    specTargetC: last ? Number(last.specTargetC) : 30,
    rateC: 0,
    status: "OK",
    note: ""
  });
  saveState(false);
  renderDryout();
}

function renderDryoutChart() {
  if (typeof Chart === "undefined") return;
  const ctx = document.getElementById("chart-dryout-curve");
  if (!ctx) return;
  if (charts["chart-dryout-curve"]) charts["chart-dryout-curve"].destroy();
  const rows = (state.dryoutLogs || []).slice().sort((a, b) => Number(a.hr) - Number(b.hr));
  charts["chart-dryout-curve"] = new Chart(ctx, {
    type: "line",
    data: {
      labels: rows.map(r => `${r.hr}h (${r.step})`),
      datasets: [
        { label: "Actual Temp (°C)", data: rows.map(r => r.actualTempC), borderColor: "#e11d48", backgroundColor: "#e11d48", tension: 0.25, borderWidth: 3, pointRadius: 4 },
        { label: "Project Spec Target (°C)", data: rows.map(r => r.specTargetC), borderColor: "#4f46e5", backgroundColor: "#4f46e5", borderDash: [6, 4], tension: 0.25, borderWidth: 2, pointRadius: 3 },
        { label: "API-936 Max (°C)", data: rows.map(r => r.apiMaxC), borderColor: "#d97706", backgroundColor: "transparent", borderDash: [3, 3], tension: 0.2, borderWidth: 1.5, pointRadius: 2 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, title: { display: true, text: "Temperature (°C)" } },
        x: { title: { display: true, text: "Elapsed Time (Hours)" } }
      },
      plugins: { legend: { position: "bottom" } }
    }
  });
}

function renderTab10() {
  const s = getSummaryStats();
  document.getElementById("kpi-kg").textContent = s.totalKg.toLocaleString(undefined, { maximumFractionDigits: 1 }) + " kg";
  document.getElementById("kpi-apq").textContent = `${s.apqPass} Pass / ${s.apqFail} Fail`;
  document.getElementById("kpi-prod").textContent = `${s.prodPass} Pass / ${s.prodFail} Fail`;
  document.getElementById("kpi-samples").textContent = `${state.apq.length + state.production.length} Samples`;
}

function getMaterialKgTotals() {
  const map = {};
  state.batches.forEach(b => { map[b.material] = (map[b.material] || 0) + (Number(b.totalKg) || 0); });
  const labels = Object.keys(map); const values = labels.map(k => map[k]);
  const total = values.reduce((a, b) => a + b, 0);
  return { labels, values, total };
}

function renderCharts() {
  if (typeof Chart === "undefined") return;
  const matData = getMaterialKgTotals();
  const colors = ["#4f46e5", "#f59e0b", "#0284c7", "#10b981", "#e11d48", "#8b5cf6"];
  const buildDonut = (canvasId) => {
    const ctx = document.getElementById(canvasId); if (!ctx) return;
    if (charts[canvasId]) charts[canvasId].destroy();
    charts[canvasId] = new Chart(ctx, {
      type: "doughnut",
      data: { labels: matData.labels.map((lbl, idx) => `${lbl} (${matData.total>0?((matData.values[idx]/matData.total)*100).toFixed(1):"0.0"}%)`), datasets: [{ data: matData.values, backgroundColor: colors.slice(0, matData.labels.length), borderWidth: 2, borderColor: "#ffffff" }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } } }
    });
  };
  buildDonut("chart-donut-tab2"); buildDonut("chart-donut-tab10");

  const barCtx = document.getElementById("chart-bar-results");
  if (barCtx) {
    if (charts["chart-bar-results"]) charts["chart-bar-results"].destroy();
    const s = getSummaryStats();
    charts["chart-bar-results"] = new Chart(barCtx, {
      type: "bar",
      data: { labels: state.lang === "en" ? ["Tab 6: APQ Test", "Tab 7: Production Sample"] : ["Tab 6: ผลสอบ APQ", "Tab 7: งานผลิตจริง"], datasets: [{ label: state.lang === "en" ? "Acceptable (Pass)" : "ผ่าน (Pass)", data: [s.apqPass, s.prodPass], backgroundColor: "#10b981" }, { label: state.lang === "en" ? "Failed" : "ไม่ผ่าน (Fail)", data: [s.apqFail, s.prodFail], backgroundColor: "#e11d48" }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }, plugins: { legend: { position: "bottom" } } }
    });
  }

  const aqlCtx = document.getElementById("chart-aql-dashboard");
  if (aqlCtx) {
    if (charts["chart-aql-dashboard"]) charts["chart-aql-dashboard"].destroy();
    const kgMap = {};
    (state.batches || []).forEach(b => { kgMap[b.material] = (kgMap[b.material] || 0) + (Number(b.totalKg) || 0); });
    const mats = (state.materials || []).map(m => m.name);
    const reqArr = [];
    const testedArr = [];
    const failedArr = [];
    mats.forEach(matName => {
      const totalKg = kgMap[matName] || 0;
      const cfg = (state.aqlByMat && state.aqlByMat[matName]) || { kgPerSample: 4500 };
      const lotSamples = totalKg > 0 ? Math.max(1, Math.ceil(totalKg / (cfg.kgPerSample || 4500))) : 0;
      const rule = getAqlRule(lotSamples);
      const minReq = lotSamples > 0 ? Math.min(rule.req, lotSamples) : 0;
      const prodRows = (state.production || []).filter(r => r.mat === matName);
      const failed = prodRows.filter(r => !evaluateSample(r).pass).length;
      reqArr.push(minReq);
      testedArr.push(prodRows.length);
      failedArr.push(failed);
    });
    charts["chart-aql-dashboard"] = new Chart(aqlCtx, {
      type: "bar",
      data: {
        labels: mats,
        datasets: [
          { label: state.lang === "en" ? "Min Test Required (AQL 1.5%)" : "ขั้นต่ำที่ต้องเทส (AQL 1.5%)", data: reqArr, backgroundColor: "#2563eb" },
          { label: state.lang === "en" ? "Actual Tested (Tab 7)" : "เทสแล้วจริง (Tab 7)", data: testedArr, backgroundColor: "#0d9488" },
          { label: state.lang === "en" ? "Failed Samples" : "จำนวนที่ตก (Failed)", data: failedArr, backgroundColor: "#e11d48" }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
        plugins: {
          legend: { position: "bottom" },
          tooltip: { mode: "index", intersect: false }
        }
      }
    });
  }

  // Compute detailed AQL 1.5% action table & extra test chart
  const extraCtx = document.getElementById("chart-aql-extra");
  const aqlTbody = document.getElementById("aql-dashboard-summary-tbody");
  const kgMap2 = {};
  (state.batches || []).forEach(b => { kgMap2[b.material] = (kgMap2[b.material] || 0) + (Number(b.totalKg) || 0); });
  const matNames = (state.materials || []).map(m => m.name);
  const remArr = [];
  const extraArr = [];
  let rowsHtml = "";

  matNames.forEach(matName => {
    const totalKg = kgMap2[matName] || 0;
    const cfg = (state.aqlByMat && state.aqlByMat[matName]) || { kgPerSample: 4500 };
    const lotSamples = totalKg > 0 ? Math.max(1, Math.ceil(totalKg / (cfg.kgPerSample || 4500))) : 0;
    const rule = getAqlRule(lotSamples);
    const minReq = lotSamples > 0 ? Math.min(rule.req, lotSamples) : 0;
    const prodRows = (state.production || []).filter(r => r.mat === matName);
    const tested = prodRows.length;
    const failed = prodRows.filter(r => !evaluateSample(r).pass).length;
    const remMin = Math.max(0, minReq - tested);
    const exceeds = failed > rule.allow;
    const extraReq = exceeds ? Math.max(0, lotSamples - tested) : 0;

    remArr.push(remMin);
    extraArr.push(extraReq);

    const badge = exceeds
      ? `<span class="bg-rose-600 text-white px-2 py-0.5 rounded font-bold text-[10px]">${state.lang === "en" ? "EXCEEDED! Test +" : "เกินเกณฑ์! เทสเพิ่ม "}${extraReq}</span>`
      : (remMin > 0
          ? `<span class="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold text-[10px]">${state.lang === "en" ? "Need +" : "รอเทสเพิ่ม "}${remMin}</span>`
          : (tested > 0
              ? `<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">PASS</span>`
              : `<span class="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold text-[10px]">-</span>`));

    rowsHtml += `
      <tr class="${exceeds ? 'bg-rose-50/70 font-semibold' : (remMin > 0 ? 'bg-amber-50/40' : 'hover:bg-slate-50')}">
        <td class="p-1.5 border font-bold text-slate-900">${esc(matName)}</td>
        <td class="p-1.5 border text-right">${totalKg.toLocaleString(undefined,{maximumFractionDigits:1})} kg</td>
        <td class="p-1.5 border text-center">${lotSamples}</td>
        <td class="p-1.5 border text-center font-bold text-blue-800">${minReq}</td>
        <td class="p-1.5 border text-center">${tested}</td>
        <td class="p-1.5 border text-center ${exceeds ? 'text-rose-700 font-bold' : ''}">${failed} / ${rule.allow}</td>
        <td class="p-1.5 border text-center font-bold ${remMin > 0 ? 'text-amber-700' : 'text-emerald-700'}">${remMin}</td>
        <td class="p-1.5 border text-center font-bold ${exceeds ? 'text-rose-700' : 'text-slate-500'}">${exceeds ? extraReq + ' (100% Lot)' : 0}</td>
        <td class="p-1.5 border text-center">${badge}</td>
      </tr>`;
  });

  if (aqlTbody) aqlTbody.innerHTML = rowsHtml;

  if (extraCtx) {
    if (charts["chart-aql-extra"]) charts["chart-aql-extra"].destroy();
    charts["chart-aql-extra"] = new Chart(extraCtx, {
      type: "bar",
      data: {
        labels: matNames,
        datasets: [
          { label: state.lang === "en" ? "Remaining Min (To Meet Min)" : "รอเทสเพิ่ม (ให้ครบขั้นต่ำ)", data: remArr, backgroundColor: "#f59e0b" },
          { label: state.lang === "en" ? "Extra Required (100% Lot if Exceeded)" : "ต้องเทสเพิ่ม (เกินเกณฑ์ 100% Lot)", data: extraArr, backgroundColor: "#e11d48" }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
        plugins: {
          legend: { position: "bottom" },
          tooltip: { mode: "index", intersect: false }
        }
      }
    });
  }
}

function exportJSON() {
  syncCurrentStateToStore();
  const payload = { version: "v23", activeState: state, projectsStore };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "refractory-app-v23-backup.json"; a.click();
  toast(state.lang === "th" ? "ดาวน์โหลดไฟล์ backup (.json) แล้ว" : "Backup JSON downloaded");
}
function importJSON(event) {
  const file = event.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const rawParsed = JSON.parse(e.target.result);
      const parsed = rawParsed.activeState ? rawParsed.activeState : rawParsed;
      if (rawParsed.projectsStore && Array.isArray(rawParsed.projectsStore.items)) { projectsStore = rawParsed.projectsStore; saveProjectsStore(); }
      state = { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...parsed, projectMeta: { ...DEFAULT_STATE.projectMeta, ...(parsed.projectMeta || {}) }, aqlByMat: { ...DEFAULT_STATE.aqlByMat, ...(parsed.aqlByMat || {}) } };
      saveState(false); renderAll(); toast(state.lang === "th" ? "นำเข้าข้อมูลจาก JSON สำเร็จแล้ว" : "JSON imported successfully");
    } catch (err) { alert(state.lang === "th" ? "ไฟล์ JSON ไม่ถูกต้อง" : "Invalid JSON file"); }
  };
  reader.readAsText(file);
}
function getActiveTabSheetName() {
  const map = {
    tabHome: "0_Home_Projects",
    tab10: "1_Dashboard",
    tab1: "2_Material_CDS",
    tab2: "3_List_Materials",
    tab3: "4_Physical_Prop",
    tab7: "5_AQL_1_5",
    tab5: "6_APQ_Registry",
    tab6: "7_Production_Test",
    tabDryout: "8_Dryout_Curve",
    tab9: "9_Daily_Curing",
    tabVt: "10_VT_Hammer_Test",
    tab8: "11_Retest_Log",
    tab12Close: "12_Close_Log",
    tab13: "13_Water_Weather",
    tab14: "14_Anchor_Bend",
    tab15: "14_Curing_Rebound",
    tab16: "15_Release_Cert",
    tab11: `16_Spec_${activeSpecSubtab || "Matrix"}`
  };
  return map[currentTab] || currentTab;
}

function exportExcel() {
  if (typeof XLSX === "undefined") { alert("SheetJS not loaded"); return; }
  const sec = document.getElementById(currentTab);
  const wb = XLSX.utils.book_new();
  const sheetName = getActiveTabSheetName().slice(0, 31);
  let ws = null;

  if (currentTab === "tab1") {
    ws = XLSX.utils.json_to_sheet(state.materials || []);
  } else if (currentTab === "tab2") {
    const batchExport = (state.batches || []).map(b => {
      const auto = getAutoPropsForMaterial(b.material);
      return { ...b, bags: b.bagKg > 0 ? Math.round(b.totalKg / b.bagKg) : 0, waterPct_auto: auto.waterPct, bd_auto: auto.bd, ccs_auto: auto.ccs, plc_auto: auto.plc };
    });
    ws = XLSX.utils.json_to_sheet(batchExport);
  } else if (currentTab === "tab5") {
    ws = XLSX.utils.json_to_sheet((state.apq || []).map(r => ({ ...r, result: evaluateSample(r).label })));
  } else if (currentTab === "tab6") {
    ws = XLSX.utils.json_to_sheet((state.production || []).map(r => ({ ...r, result: evaluateSample(r).label })));
  } else if (currentTab === "tab8") {
    ws = XLSX.utils.json_to_sheet(state.retests || []);
  } else if (currentTab === "tab9") {
    ws = XLSX.utils.json_to_sheet(state.dailyLogs || []);
  } else if (currentTab === "tabVt") {
    ws = XLSX.utils.json_to_sheet(state.vtHammerLogs || []);
  } else if (currentTab === "tabDryout") {
    ws = XLSX.utils.json_to_sheet(state.dryoutLogs || []);
  } else if (currentTab === "tab11") {
    const cur = (state.specMatrix || []).find(x => x.id === activeSpecSubtab) || (state.specMatrix || [])[0];
    const rows = (cur?.rows || []).map((r, idx) => ({ No: idx + 1, Section: cur?.id, Parameter: r.item, API_936_2024: r.api936, CDS_VPE: r.cds, API_560: r.api560, Project_Spec: r.spec }));
    ws = XLSX.utils.json_to_sheet(rows);
  } else if (sec) {
    const tbl = sec.querySelector("table");
    if (tbl) ws = XLSX.utils.table_to_sheet(tbl);
  }

  if (!ws) {
    const stats = getSummaryStats();
    ws = XLSX.utils.json_to_sheet([{ Project: state.projectMeta.project, Total_KG: stats.totalKg, APQ_Pass: stats.apqPass, APQ_Fail: stats.apqFail, Prod_Pass: stats.prodPass, Prod_Fail: stats.prodFail }]);
  }

  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, `Refractory_${getActiveTabSheetName()}_v29.xlsx`);
  toast(`Export Excel: ${getActiveTabSheetName()}`);
}

function exportWord() {
  const sec = document.getElementById(currentTab);
  const heading = sec ? (sec.querySelector("h2")?.textContent || currentTab) : currentTab;
  const tables = sec ? Array.from(sec.querySelectorAll("table")).map(t => t.outerHTML).join("<br/>") : "";
  const html = `<html><head><meta charset="utf-8"><title>${esc(heading)}</title><style>body{font-family:'Sarabun',Tahoma,sans-serif;font-size:11pt;}table{width:100%;border-collapse:collapse;margin-top:8px;}th,td{border:1px solid #334155;padding:5px 6px;font-size:9.5pt;}th{background:#e2e8f0;}</style></head><body><div style="text-align:center;"><h2>${esc(state.projectMeta.company)}</h2><p>${esc(state.projectMeta.project || "")} • ${esc(state.projectMeta.address)}</p></div><h3>${esc(heading)}</h3>${tables || "<p>No table in this tab.</p>"}</body></html>`;
  const blob = new Blob(["﻿", html], { type: "application/msword" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Refractory_${getActiveTabSheetName()}_v29.doc`;
  a.click();
  toast(`Export Word: ${getActiveTabSheetName()}`);
}
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }

function toDateInputVal(val) {
  const s = String(val || "").trim();
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "";
}
function toDateTimeInputVal(val) {
  const s = String(val || "").trim();
  const m = s.match(/^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})/);
  return m ? `${m[1]}T${m[2]}` : (s.match(/^\d{4}-\d{2}-\d{2}$/) ? `${s}T08:00` : "");
}
function fromDateTimeInputVal(val) {
  return String(val || "").replace("T", " ").trim();
}

// ==================== V23 UPGRADE: TAB 8 CLOSE-OUT + VT & HAMMER + FULL BACKUP ====================

const VT_DEFECT_OPTIONS = [
  "None / Sound (ปกติ)",
  "Voids / Surface Bubbles (รูพรุน/โพรงอากาศ)",
  "Cracking > 3 mm / Pinch Spalling (รอยแตกร้าว/ผิวปะทุ)",
  "Soft / Friable Refractory (Dull Sound)",
  "Lamination / Hollow Sound (โพรงแยกชั้น/เสียงกลวง)",
  "Thickness < Min Spec (ความหนาไม่ได้เกณฑ์)"
];

TAB_META.tabVt = { dot: "bg-rose-500", active: "bg-rose-600 text-white shadow" };

let activeVtUnit = "ALL";

function parsePanelIdParts(row) {
  let unit = String(row.unit || "").trim();
  let moduleName = String(row.module || "").trim();
  let side = String(row.side || "").trim();
  if (!unit && !moduleName && !side && row.panelId) {
    const parts = String(row.panelId).split("-").map(s => s.trim()).filter(Boolean);
    unit = parts[0] || "";
    moduleName = parts[1] || "";
    side = parts.slice(2).join("-") || "";
  }
  return { unit, module: moduleName, side };
}

function syncVtPanelId(idx) {
  const r = state.vtHammerLogs[idx];
  if (!r) return;
  const u = String(r.unit || "").trim();
  const m = String(r.module || "").trim();
  const s = String(r.side || "").trim();
  r.panelId = [u, m, s].filter(Boolean).join("-");
}

function ensureVtState() {
  if (!Array.isArray(state.vtHammerLogs)) {
    state.vtHammerLogs = [
      {
        unit: "H1700",
        module: "CM1",
        side: "Panel 0",
        panelId: "H1700-CM1-Panel 0",
        area: "Convection",
        stage: "Post-Dryout",
        inspectDate: "2026-12-21",
        defectType: "Lamination / Hollow Sound (โพรงแยกชั้น/เสียงกลวง)",
        defectCount: 2,
        wMm: 120,
        lMm: 80,
        dMm: 15,
        verdict: "REJECTED - REQUIRES REPAIR",
        witnessVpe: "Suriya K",
        witnessApi: "API-936 Inspector",
        witnessClient: "Client Rep",
        retest1Date: "2026-12-24",
        retest1Result: "REJECTED",
        retest2Date: "2026-12-27",
        retest2Result: "ACCEPTED"
      }
    ];
  }
  state.vtHammerLogs.forEach(r => {
    const p = parsePanelIdParts(r);
    r.unit = p.unit;
    r.module = p.module;
    r.side = p.side;
    r.panelId = [p.unit, p.module, p.side].filter(Boolean).join("-");
  });
}

function getVtUnits() {
  ensureVtState();
  const units = [];
  state.vtHammerLogs.forEach(r => {
    const u = (r.unit || "UNASSIGNED").trim();
    if (!units.includes(u)) units.push(u);
  });
  return units;
}

function setVtUnitTab(unitName) {
  activeVtUnit = unitName || "ALL";
  renderVtHammer();
}

function renderVtUnitSubtabs() {
  const bar = document.getElementById("vt-unit-subtabs");
  const lbl = document.getElementById("vt-active-unit-label");
  if (!bar) return;
  const units = getVtUnits();
  if (activeVtUnit !== "ALL" && !units.includes(activeVtUnit)) {
    activeVtUnit = "ALL";
  }
  const makeBtn = (label, val) => {
    const active = activeVtUnit === val;
    return `<button type="button" onclick="setVtUnitTab('${esc(val)}')" class="px-2.5 py-1 text-xs font-bold rounded border transition ${active ? 'bg-rose-700 text-white border-rose-700 shadow' : 'bg-white text-slate-700 border-slate-300 hover:bg-rose-50'}">${esc(label)}</button>`;
  };
  bar.innerHTML = makeBtn(`ภาพรวมทั้งหมด (${state.vtHammerLogs.length})`, "ALL") +
    units.map(u => {
      const cnt = state.vtHammerLogs.filter(r => (r.unit || "UNASSIGNED").trim() === u).length;
      return makeBtn(`${u} (${cnt})`, u);
    }).join("");
  if (lbl) lbl.textContent = activeVtUnit === "ALL" ? "ทั้งหมด (All Units)" : activeVtUnit;
}

function renderVtHammer() {
  ensureVtState();
  renderVtUnitSubtabs();
  const tbody = document.getElementById("vt-hammer-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  let visibleIdx = 0;
  state.vtHammerLogs.forEach((r, i) => {
    const unitVal = (r.unit || "UNASSIGNED").trim();
    if (activeVtUnit !== "ALL" && unitVal !== activeVtUnit) return;
    visibleIdx += 1;
    const isRejected = String(r.verdict || "").includes("REJECTED");
    const tr = document.createElement("tr");
    tr.className = isRejected ? "bg-rose-50/40" : "hover:bg-slate-50";
    tr.innerHTML = `
      <td class="p-1.5 border text-center font-bold">${visibleIdx}</td>
      <td class="p-1.5 border"><input class="w-20 ${clsInput()} font-bold text-rose-950" placeholder="H1700" value="${esc(r.unit || '')}" onchange="state.vtHammerLogs[${i}].unit=this.value.trim();syncVtPanelId(${i});saveState(false);renderVtHammer();"></td>
      <td class="p-1.5 border"><input class="w-20 ${clsInput()} font-semibold" placeholder="CM2" value="${esc(r.module || '')}" onchange="state.vtHammerLogs[${i}].module=this.value.trim();syncVtPanelId(${i});saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-20 ${clsInput()}" placeholder="90" value="${esc(r.side || '')}" onchange="state.vtHammerLogs[${i}].side=this.value.trim();syncVtPanelId(${i});saveState(false);"></td>
      <td class="p-1.5 border">
        <input list="vt-area-list" class="w-32 ${clsInput()}" placeholder="พิมพ์/เลือก Area" value="${esc(r.area || '')}" onchange="state.vtHammerLogs[${i}].area=this.value;saveState(false);">
      </td>
      <td class="p-1.5 border space-y-1">
        <input class="w-24 ${clsInput()} text-[10px]" value="${esc(r.stage)}" onchange="state.vtHammerLogs[${i}].stage=this.value;saveState(false);">
        <input type="date" class="w-28 ${clsInput()} text-[10px]" value="${esc(r.inspectDate)}" onchange="state.vtHammerLogs[${i}].inspectDate=this.value;saveState(false);">
      </td>
      <td class="p-1.5 border">
        <select class="w-44 ${clsInput()} text-[10px]" onchange="state.vtHammerLogs[${i}].defectType=this.value;saveState(false);">
          ${VT_DEFECT_OPTIONS.map(opt => `<option ${opt === r.defectType ? "selected" : ""}>${esc(opt)}</option>`).join("")}
        </select>
      </td>
      <td class="p-1.5 border text-center"><input type="number" class="w-12 ${clsInput()} text-center" value="${r.defectCount || 0}" onchange="state.vtHammerLogs[${i}].defectCount=+this.value;saveState(false);"></td>
      <td class="p-1.5 border whitespace-nowrap">
        <input type="number" class="w-12 ${clsInput()} text-right" placeholder="W" value="${r.wMm || 0}" onchange="state.vtHammerLogs[${i}].wMm=+this.value;saveState(false);">×
        <input type="number" class="w-12 ${clsInput()} text-right" placeholder="L" value="${r.lMm || 0}" onchange="state.vtHammerLogs[${i}].lMm=+this.value;saveState(false);">×
        <input type="number" class="w-12 ${clsInput()} text-right" placeholder="D" value="${r.dMm || 0}" onchange="state.vtHammerLogs[${i}].dMm=+this.value;saveState(false);">
      </td>
      <td class="p-1.5 border">
        <select class="${clsInput()} text-[10px] font-bold" onchange="state.vtHammerLogs[${i}].verdict=this.value;saveState(false);renderVtHammer();">
          <option ${r.verdict === "ACCEPTED" ? "selected" : ""}>ACCEPTED</option>
          <option ${r.verdict === "REJECTED - REQUIRES REPAIR" ? "selected" : ""}>REJECTED - REQUIRES REPAIR</option>
        </select>
      </td>
      <td class="p-1.5 border space-y-1 text-[10px]">
        <input class="w-28 ${clsInput()}" placeholder="VPE QC" value="${esc(r.witnessVpe || '')}" onchange="state.vtHammerLogs[${i}].witnessVpe=this.value;saveState(false);">
        <input class="w-28 ${clsInput()}" placeholder="API 936" value="${esc(r.witnessApi || '')}" onchange="state.vtHammerLogs[${i}].witnessApi=this.value;saveState(false);">
        <input class="w-28 ${clsInput()}" placeholder="Client" value="${esc(r.witnessClient || '')}" onchange="state.vtHammerLogs[${i}].witnessClient=this.value;saveState(false);">
      </td>
      <td class="p-1.5 border space-y-1 text-[10px]">
        <input type="date" class="w-28 ${clsInput()}" value="${esc(r.retest1Date || '')}" onchange="state.vtHammerLogs[${i}].retest1Date=this.value;saveState(false);">
        <select class="w-28 ${clsInput()}" onchange="state.vtHammerLogs[${i}].retest1Result=this.value;saveState(false);">
          <option value="">-ผลตรวจ 1-</option>
          <option ${r.retest1Result === "ACCEPTED" ? "selected" : ""}>ACCEPTED</option>
          <option ${r.retest1Result === "REJECTED" ? "selected" : ""}>REJECTED</option>
        </select>
      </td>
      <td class="p-1.5 border space-y-1 text-[10px]">
        <input type="date" class="w-28 ${clsInput()}" value="${esc(r.retest2Date || '')}" onchange="state.vtHammerLogs[${i}].retest2Date=this.value;saveState(false);">
        <select class="w-28 ${clsInput()}" onchange="state.vtHammerLogs[${i}].retest2Result=this.value;saveState(false);">
          <option value="">-ผลตรวจ 2-</option>
          <option ${r.retest2Result === "ACCEPTED" ? "selected" : ""}>ACCEPTED</option>
          <option ${r.retest2Result === "REJECTED" ? "selected" : ""}>REJECTED</option>
        </select>
      </td>
      <td class="p-1.5 border text-center no-print">
        <button type="button" onclick="state.vtHammerLogs.splice(${i},1);saveState(false);renderVtHammer();" class="text-rose-600 hover:text-rose-800"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function addVtHammerRow() {
  ensureVtState();
  const defaultUnit = activeVtUnit !== "ALL" ? activeVtUnit : "H1700";
  state.vtHammerLogs.push({
    unit: defaultUnit,
    module: "CM2",
    side: "90",
    panelId: `${defaultUnit}-CM2-90`,
    area: "Convection",
    stage: "Post-Dryout",
    inspectDate: new Date().toISOString().slice(0, 10),
    defectType: VT_DEFECT_OPTIONS[0],
    defectCount: 0,
    wMm: 0, lMm: 0, dMm: 0,
    verdict: "ACCEPTED",
    witnessVpe: "", witnessApi: "", witnessClient: "",
    retest1Date: "", retest1Result: "",
    retest2Date: "", retest2Result: ""
  });
  saveState(false);
  renderVtHammer();
}

function exportFullBackupJSON() {
  syncCurrentStateToStore();
  const payload = {
    version: "v23-full",
    exportedAt: new Date().toISOString(),
    activeState: state,
    projectsStore,
    usersDB: JSON.parse(localStorage.getItem("refractory_users") || "[]")
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `refractory-full-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  toast("ดาวน์โหลด Full Backup JSON เรียบร้อยแล้ว");
}

const _origRenderAll = typeof renderAll === "function" ? renderAll : null;
if (_origRenderAll) {
  renderAll = function () {
    _origRenderAll();
    renderVtHammer();
  };
}

document.addEventListener("DOMContentLoaded", () => { if (!state.lastSaved) saveState(false); renderAll(); });


// ==================== ระบบ AUTHENTICATION & PERMISSIONS (V.23/V.24) ====================

const DEFAULT_USERS = [
    {
        email: "witawath2514@gmail.com",
        name: "Admin Witawath",
        password: "AdminPass1234!",
        role: "admin",
        status: "approved"
    }
];

let usersDB = JSON.parse(localStorage.getItem("refractory_users")) || DEFAULT_USERS;
let currentUser = JSON.parse(sessionStorage.getItem("current_user")) || null;

function saveUsersDB() {
    localStorage.setItem("refractory_users", JSON.stringify(usersDB));
}

function toggleAuthView(view) {
    if (view === "register") {
        document.getElementById("login-box").style.display = "none";
        document.getElementById("register-box").style.display = "block";
    } else {
        document.getElementById("login-box").style.display = "block";
        document.getElementById("register-box").style.display = "none";
    }
}

function handleRegister() {
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-pass").value;
    const role = document.getElementById("reg-role").value;

    if (!name || !email || !password) {
        alert("กรุณากรอกข้อมูลให้ครบถ้วน!");
        return;
    }
    if (!email.includes("@")) {
        alert("กรุณากรอกอีเมลที่ถูกต้อง!");
        return;
    }
    if (password.length < 6) {
        alert("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร!");
        return;
    }
    if (usersDB.find(u => u.email === email)) {
        alert("อีเมลนี้ถูกใช้สมัครไปแล้ว!");
        return;
    }

    const newUser = { name, email, password, role, status: "pending" };
    usersDB.push(newUser);
    saveUsersDB();

    alert("สมัครสำเร็จ! ระบบจะเปิดอีเมลส่งคำขออนุมัติไปยัง Admin (witawath2514@gmail.com)");

    const subject = encodeURIComponent(`คำขออนุมัติใช้งานแอป Refractory QC: ${name}`);
    const body = encodeURIComponent(`สวัสดีครับ Admin,

มีคำขออนุมัติเข้าใช้งานแอป Refractory QC V.24:
- ชื่อ: ${name}
- อีเมล: ${email}
- สิทธิ์ที่ขอ: ${role === 'view_only' ? 'ดูอย่างเดียว' : role === 'key_red_only' ? 'คีย์เฉพาะช่องสีแดง' : 'แก้ไขได้ทั้งหมด'}

กรุณาเข้าสู่ระบบ Admin เพื่ออนุมัติใช้งานให้ด้วยครับ`);
    window.location.href = `mailto:witawath2514@gmail.com?subject=${subject}&body=${body}`;

    toggleAuthView("login");
}

function handleLogin() {
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const pass = document.getElementById("login-pass").value;

    const user = usersDB.find(u => u.email === email && u.password === pass);
    if (!user) {
        alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง!");
        return;
    }
    if (user.status === "pending") {
        alert("บัญชีนี้อยู่ระหว่างรอ Admin (witawath2514@gmail.com) อนุมัติการใช้งาน");
        return;
    }

    currentUser = user;
    sessionStorage.setItem("current_user", JSON.stringify(currentUser));
    checkAuthStatus();
}

function handleLogout() {
    sessionStorage.removeItem("current_user");
    currentUser = null;
    location.reload();
}

function checkAuthStatus() {
    const authContainer = document.getElementById("auth-container");
    const statusBar = document.getElementById("user-status-bar");
    if (!authContainer || !statusBar) return;

    if (!currentUser) {
        authContainer.style.display = "flex";
        statusBar.style.display = "none";
        return;
    }

    authContainer.style.display = "none";
    statusBar.style.display = "flex";

    document.getElementById("current-user-name").innerText = currentUser.name;
    const badge = document.getElementById("current-user-role-badge");
    const adminBtn = document.getElementById("admin-panel-btn");

    if (currentUser.role === "admin") {
        badge.innerText = "แอดมิน (Admin)";
        badge.style.background = "#e11d48";
        adminBtn.style.display = "inline-block";
    } else if (currentUser.role === "full_edit") {
        badge.innerText = "แก้ไขได้ทั้งหมด";
        badge.style.background = "#10b981";
        adminBtn.style.display = "none";
    } else if (currentUser.role === "key_red_only") {
        badge.innerText = "คีย์เฉพาะช่องสีแดงเท่านั้น";
        badge.style.background = "#f59e0b";
        adminBtn.style.display = "none";
    } else {
        badge.innerText = "ดูอย่างเดียว (View Only)";
        badge.style.background = "#64748b";
        adminBtn.style.display = "none";
    }

    applyPermissions();
}

function applyPermissions() {
    const role = currentUser ? currentUser.role : "view_only";
    if (role === "view_only") {
        document.querySelectorAll("input, select, textarea, button:not(#user-status-bar button)").forEach(el => {
            el.disabled = true;
            el.style.opacity = "0.75";
        });
        document.querySelectorAll(".delete-btn, .save-btn, .btn-add").forEach(el => el.style.display = "none");
    } else if (role === "key_red_only") {
        document.querySelectorAll("input, select, textarea").forEach(el => {
            const isRedField = el.classList.contains("critical") ||
                              el.classList.contains("red-field") ||
                              el.classList.contains("border-rose-400") ||
                              el.getAttribute("data-critical") === "true";
            if (!isRedField) {
                el.disabled = true;
                el.style.backgroundColor = "#f1f5f9";
            }
        });
        document.querySelectorAll(".delete-btn").forEach(el => el.style.display = "none");
    }
}

function openAdminPanel() {
    if (!currentUser || currentUser.role !== "admin") return;
    document.getElementById("admin-modal").style.display = "flex";
    renderAdminTables();
}

function closeAdminPanel() {
    document.getElementById("admin-modal").style.display = "none";
}

function renderAdminTables() {
    const pendingBody = document.getElementById("pending-users-table");
    const allBody = document.getElementById("all-users-table");
    if (!pendingBody || !allBody) return;

    pendingBody.innerHTML = "";
    allBody.innerHTML = "";

    usersDB.forEach((u, index) => {
        const roleText = u.role === "admin" ? "Admin" : u.role === "full_edit" ? "แก้ไขได้ทั้งหมด" : u.role === "key_red_only" ? "คีย์เฉพาะช่องสีแดง" : "ดูอย่างเดียว";
        if (u.status === "pending") {
            pendingBody.innerHTML += `
                <tr>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;"><strong>${u.name}</strong><br><span style="color: #64748b;">${u.email}</span></td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1; color: #b45309; font-weight: bold;">${roleText}</td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;">
                        <button onclick="approveUser(${index}, true)" style="background: #10b981; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer; margin-right: 5px;">อนุมัติ</button>
                        <button onclick="approveUser(${index}, false)" style="background: #ef4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;">ปฏิเสธ</button>
                    </td>
                </tr>
            `;
        } else {
            allBody.innerHTML += `
                <tr>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;"><strong>${u.name}</strong><br><span style="color: #64748b;">${u.email}</span></td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;">
                        <select onchange="changeUserRole(${index}, this.value)" style="padding: 4px; border-radius: 4px;">
                            <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Admin</option>
                            <option value="full_edit" ${u.role === 'full_edit' ? 'selected' : ''}>แก้ไขได้ทั้งหมด</option>
                            <option value="key_red_only" ${u.role === 'key_red_only' ? 'selected' : ''}>คีย์เฉพาะช่องสีแดง</option>
                            <option value="view_only" ${u.role === 'view_only' ? 'selected' : ''}>ดูอย่างเดียว</option>
                        </select>
                    </td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;">
                        ${u.email !== 'witawath2514@gmail.com' ? `<button onclick="deleteUser(${index})" style="background: #ef4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;">ลบผู้ใช้</button>` : 'บัญชีหลัก'}
                    </td>
                </tr>
            `;
        }
    });
}

function approveUser(index, isApproved) {
    if (isApproved) {
        usersDB[index].status = "approved";
        alert(`อนุมัติผู้ใช้ ${usersDB[index].name} เรียบร้อยแล้ว!`);
    } else {
        usersDB.splice(index, 1);
        alert("ปฏิเสธคำขอเรียบร้อยแล้ว");
    }
    saveUsersDB();
    renderAdminTables();
}

function changeUserRole(index, newRole) {
    usersDB[index].role = newRole;
    saveUsersDB();
    alert(`อัปเดตสิทธิ์ผู้ใช้เป็น: ${newRole}`);
}

function deleteUser(index) {
    if (confirm(`ต้องการลบผู้ใช้ ${usersDB[index].name} หรือไม่?`)) {
        usersDB.splice(index, 1);
        saveUsersDB();
        renderAdminTables();
    }
}

window.addEventListener("DOMContentLoaded", () => {
    checkAuthStatus();
});


// ==================== TABS 13–16: WATER/WEATHER, ANCHOR, CURING/REBOUND, RELEASE CERT ====================

TAB_META.tab13 = { dot: "bg-sky-500", active: "bg-sky-600 text-white shadow" };
TAB_META.tab14 = { dot: "bg-amber-500", active: "bg-amber-600 text-white shadow" };
TAB_META.tab15 = { dot: "bg-purple-500", active: "bg-purple-600 text-white shadow" };
TAB_META.tab16 = { dot: "bg-emerald-600", active: "bg-emerald-700 text-white shadow" };

function ensureTabs13to16State() {
  if (!Array.isArray(state.waterLogs)) {
    state.waterLogs = [
      { date: "2026-12-20", source: "Potable Water Tank #1", contactSS: "No", clPpm: 38, ph: 7.2, waterTempC: 19.5, dryMatTempC: 24.0 },
      { date: "2026-12-21", source: "Chilled Mix Station (SS Area)", contactSS: "Yes", clPpm: 32, ph: 7.1, waterTempC: 18.0, dryMatTempC: 23.5 }
    ];
  }
  if (!Array.isArray(state.weatherLogs)) {
    state.weatherLogs = [
      { dateTime: "2026-12-20 09:00", area: "Convection Box 1", ambientC: 28.5, shellTempC: 27.0, measures: "Shading + Enclosure", rainProtect: "Yes" }
    ];
  }
  if (!Array.isArray(state.anchorLogs)) {
    state.anchorLogs = [
      { date: "2026-12-19", area: "H1700-CM1-panel 0", grade: "SS 304", pmi: "PASS (5% lot / Mill Cert)", hammerVisual: "100% Ring Sound", bendTest: "3 studs 90° PASS", coverMm: 28, legCaps: "Yes (Tip Caps Installed)", status: "ACCEPTED" }
    ];
  }
  if (!Array.isArray(state.curingSupLogs)) {
    state.curingSupLogs = [
      { panelId: "H1700-CM1-panel 0", startDateTime: "2026-12-20 14:00", durationHr: 26, method: "Water Mist / Damp Cloth", detail: "Mist every 30 min (Spec 105)", surfaceTempC: 29.0 }
    ];
  }
  if (!Array.isArray(state.reboundLogs)) {
    state.reboundLogs = [
      { date: "2026-12-20", nozzleman: "Suriya K", material: "KL-2300Li", area: "Convection Box 1", totalKg: 1000, reboundKg: 185 }
    ];
  }
}

// --- TAB 13: Water & Weather ---
function renderTab13() {
  ensureTabs13to16State();
  const wBody = document.getElementById("water-log-tbody");
  if (wBody) {
    wBody.innerHTML = state.waterLogs.map((r, i) => {
      const clLimit = r.contactSS === "Yes" ? 50 : 200;
      const clOk = Number(r.clPpm) <= clLimit;
      const phOk = Number(r.ph) >= 6.5 && Number(r.ph) <= 8.5;
      const wtOk = Number(r.waterTempC) >= 15.5 && Number(r.waterTempC) <= 27.0;
      const ok = clOk && phOk && wtOk;
      return `
        <tr class="${ok ? 'hover:bg-sky-50/40' : 'bg-rose-50/60'}">
          <td class="p-1.5 border text-center font-bold">${i + 1}</td>
          <td class="p-1.5 border"><input type="date" class="${clsInput()} text-[11px]" value="${esc(r.date)}" onchange="state.waterLogs[${i}].date=this.value;saveState(false);"></td>
          <td class="p-1.5 border"><input class="w-40 ${clsInput()}" value="${esc(r.source)}" onchange="state.waterLogs[${i}].source=this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center">
            <select class="${clsInput()}" onchange="state.waterLogs[${i}].contactSS=this.value;saveState(false);renderTab13();">
              <option ${r.contactSS === 'No' ? 'selected' : ''}>No</option>
              <option ${r.contactSS === 'Yes' ? 'selected' : ''}>Yes</option>
            </select>
          </td>
          <td class="p-1.5 border text-center"><input type="number" class="w-16 ${clsInput()} text-center ${clOk ? '' : 'border-red-600 text-red-700 font-bold'}" value="${r.clPpm}" onchange="state.waterLogs[${i}].clPpm=+this.value;saveState(false);renderTab13();"></td>
          <td class="p-1.5 border text-center"><input type="number" step="0.1" class="w-14 ${clsInput()} text-center ${phOk ? '' : 'border-red-600 text-red-700 font-bold'}" value="${r.ph}" onchange="state.waterLogs[${i}].ph=+this.value;saveState(false);renderTab13();"></td>
          <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center ${wtOk ? '' : 'border-red-600 text-red-700 font-bold'}" value="${r.waterTempC}" onchange="state.waterLogs[${i}].waterTempC=+this.value;saveState(false);renderTab13();"></td>
          <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center" value="${r.dryMatTempC}" onchange="state.waterLogs[${i}].dryMatTempC=+this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center font-bold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${ok ? 'PASS' : 'OUT OF SPEC'}</td>
          <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.waterLogs.splice(${i},1);saveState(false);renderTab13();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`;
    }).join("");
  }

  const aBody = document.getElementById("weather-log-tbody");
  if (aBody) {
    aBody.innerHTML = state.weatherLogs.map((r, i) => {
      const ambOk = Number(r.ambientC) >= 10 && Number(r.ambientC) <= 35;
      const shOk = Number(r.shellTempC) >= 10 && Number(r.shellTempC) <= 35;
      const ok = ambOk && shOk;
      return `
        <tr class="${ok ? 'hover:bg-slate-50' : 'bg-rose-50/60'}">
          <td class="p-1.5 border text-center font-bold">${i + 1}</td>
          <td class="p-1.5 border"><input type="datetime-local" class="w-40 ${clsInput()} text-[11px]" value="${esc(toDateTimeInputVal(r.dateTime))}" onchange="state.weatherLogs[${i}].dateTime=fromDateTimeInputVal(this.value);saveState(false);"></td>
          <td class="p-1.5 border"><input class="w-36 ${clsInput()}" value="${esc(r.area)}" onchange="state.weatherLogs[${i}].area=this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center ${ambOk ? '' : 'text-red-700 font-bold'}" value="${r.ambientC}" onchange="state.weatherLogs[${i}].ambientC=+this.value;saveState(false);renderTab13();"></td>
          <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center ${shOk ? '' : 'text-red-700 font-bold'}" value="${r.shellTempC}" onchange="state.weatherLogs[${i}].shellTempC=+this.value;saveState(false);renderTab13();"></td>
          <td class="p-1.5 border"><input class="w-48 ${clsInput()}" value="${esc(r.measures)}" onchange="state.weatherLogs[${i}].measures=this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center">
            <select class="${clsInput()}" onchange="state.weatherLogs[${i}].rainProtect=this.value;saveState(false);">
              <option ${r.rainProtect === 'Yes' ? 'selected' : ''}>Yes</option>
              <option ${r.rainProtect === 'No' ? 'selected' : ''}>No</option>
            </select>
          </td>
          <td class="p-1.5 border text-center font-bold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${ok ? 'OK' : 'ACTION REQ.'}</td>
          <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.weatherLogs.splice(${i},1);saveState(false);renderTab13();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`;
    }).join("");
  }
}

function addWaterLogRow() {
  ensureTabs13to16State();
  state.waterLogs.push({ date: new Date().toISOString().slice(0,10), source: "Potable Water", contactSS: "No", clPpm: 40, ph: 7.0, waterTempC: 20.0, dryMatTempC: 25.0 });
  saveState(false); renderTab13();
}
function addWeatherLogRow() {
  ensureTabs13to16State();
  state.weatherLogs.push({ dateTime: new Date().toISOString().slice(0,16).replace("T"," "), area: "Convection", ambientC: 28.0, shellTempC: 27.0, measures: "Shading", rainProtect: "Yes" });
  saveState(false); renderTab13();
}

// --- TAB 14: Anchor & Bend Test ---
function renderTab14() {
  ensureTabs13to16State();
  const tbody = document.getElementById("anchor-log-tbody");
  if (!tbody) return;
  tbody.innerHTML = state.anchorLogs.map((r, i) => `
    <tr class="${r.status === 'ACCEPTED' ? 'hover:bg-amber-50/40' : 'bg-rose-50/60'}">
      <td class="p-1.5 border text-center font-bold">${i + 1}</td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()} text-[11px]" value="${esc(r.date)}" onchange="state.anchorLogs[${i}].date=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.area)}" onchange="state.anchorLogs[${i}].area=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-20 ${clsInput()}" value="${esc(r.grade)}" onchange="state.anchorLogs[${i}].grade=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-36 ${clsInput()}" value="${esc(r.pmi)}" onchange="state.anchorLogs[${i}].pmi=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.hammerVisual)}" onchange="state.anchorLogs[${i}].hammerVisual=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.bendTest)}" onchange="state.anchorLogs[${i}].bendTest=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="number" class="w-14 ${clsInput()} text-center" value="${r.coverMm}" onchange="state.anchorLogs[${i}].coverMm=+this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.legCaps)}" onchange="state.anchorLogs[${i}].legCaps=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center">
        <select class="${clsInput()} font-bold" onchange="state.anchorLogs[${i}].status=this.value;saveState(false);renderTab14();">
          <option ${r.status === 'ACCEPTED' ? 'selected' : ''}>ACCEPTED</option>
          <option ${r.status === 'REJECTED' ? 'selected' : ''}>REJECTED</option>
        </select>
      </td>
      <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.anchorLogs.splice(${i},1);saveState(false);renderTab14();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
    </tr>
  `).join("");
}
function addAnchorLogRow() {
  ensureTabs13to16State();
  state.anchorLogs.push({ date: new Date().toISOString().slice(0,10), area: "New Panel", grade: "SS 304", pmi: "PASS", hammerVisual: "100% Ring", bendTest: "3 studs 90° PASS", coverMm: 25, legCaps: "Yes", status: "ACCEPTED" });
  saveState(false); renderTab14();
}

// --- TAB 15: Curing Supervision & Gunning Rebound Ratio ---
function renderTab15() {
  ensureTabs13to16State();
  const cBody = document.getElementById("curing-sup-tbody");
  if (cBody) {
    cBody.innerHTML = state.curingSupLogs.map((r, i) => {
      const ok = Number(r.durationHr) >= 24;
      return `
        <tr class="${ok ? 'hover:bg-purple-50/40' : 'bg-amber-50/60'}">
          <td class="p-1.5 border text-center font-bold">${i + 1}</td>
          <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.panelId)}" onchange="state.curingSupLogs[${i}].panelId=this.value;saveState(false);"></td>
          <td class="p-1.5 border"><input type="datetime-local" class="w-40 ${clsInput()} text-[11px]" value="${esc(toDateTimeInputVal(r.startDateTime))}" onchange="state.curingSupLogs[${i}].startDateTime=fromDateTimeInputVal(this.value);saveState(false);"></td>
          <td class="p-1.5 border text-center"><input type="number" class="w-16 ${clsInput()} text-center font-bold" value="${r.durationHr}" onchange="state.curingSupLogs[${i}].durationHr=+this.value;saveState(false);renderTab15();"></td>
          <td class="p-1.5 border">
            <select class="${clsInput()}" onchange="state.curingSupLogs[${i}].method=this.value;saveState(false);">
              ${["Membrane Curing Compound", "Water Mist / Damp Cloth", "Polyethylene Sheet Cover"].map(m => `<option ${m === r.method ? 'selected' : ''}>${m}</option>`).join("")}
            </select>
          </td>
          <td class="p-1.5 border"><input class="w-40 ${clsInput()}" value="${esc(r.detail)}" onchange="state.curingSupLogs[${i}].detail=this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center"><input type="number" step="0.5" class="w-16 ${clsInput()} text-center" value="${r.surfaceTempC}" onchange="state.curingSupLogs[${i}].surfaceTempC=+this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center font-bold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${ok ? 'PASS (≥24h)' : 'IN PROGRESS'}</td>
          <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.curingSupLogs.splice(${i},1);saveState(false);renderTab15();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`;
    }).join("");
  }

  const rBody = document.getElementById("rebound-log-tbody");
  if (rBody) {
    rBody.innerHTML = state.reboundLogs.map((r, i) => {
      const pct = Number(r.totalKg) > 0 ? (Number(r.reboundKg) / Number(r.totalKg)) * 100 : 0;
      const badge = pct > 30
        ? '<span class="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold">HIGH (&gt;30%) CHECK NOZZLE</span>'
        : (pct >= 15 ? '<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">NORMAL (15–25%)</span>' : '<span class="bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-bold">LOW (&lt;15%) GOOD</span>');
      return `
        <tr>
          <td class="p-1.5 border text-center font-bold">${i + 1}</td>
          <td class="p-1.5 border"><input type="date" class="${clsInput()} text-[11px]" value="${esc(r.date)}" onchange="state.reboundLogs[${i}].date=this.value;saveState(false);"></td>
          <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.nozzleman)}" onchange="state.reboundLogs[${i}].nozzleman=this.value;saveState(false);"></td>
          <td class="p-1.5 border"><input class="w-24 ${clsInput()}" value="${esc(r.material)}" onchange="state.reboundLogs[${i}].material=this.value;saveState(false);"></td>
          <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.area)}" onchange="state.reboundLogs[${i}].area=this.value;saveState(false);"></td>
          <td class="p-1.5 border text-center"><input type="number" class="w-20 ${clsInput()} text-right" value="${r.totalKg}" onchange="state.reboundLogs[${i}].totalKg=+this.value;saveState(false);renderTab15();"></td>
          <td class="p-1.5 border text-center"><input type="number" class="w-20 ${clsInput()} text-right" value="${r.reboundKg}" onchange="state.reboundLogs[${i}].reboundKg=+this.value;saveState(false);renderTab15();"></td>
          <td class="p-1.5 border text-center font-bold ${pct > 30 ? 'text-rose-700' : 'text-emerald-700'}">${pct.toFixed(1)}%</td>
          <td class="p-1.5 border text-center">${badge}</td>
          <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.reboundLogs.splice(${i},1);saveState(false);renderTab15();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`;
    }).join("");
  }
}
function addCuringSupRow() {
  ensureTabs13to16State();
  state.curingSupLogs.push({ panelId: "NEW-PANEL", startDateTime: new Date().toISOString().slice(0,16).replace("T"," "), durationHr: 24, method: "Water Mist / Damp Cloth", detail: "Mist every 30 min", surfaceTempC: 28.0 });
  saveState(false); renderTab15();
}
function addReboundRow() {
  ensureTabs13to16State();
  state.reboundLogs.push({ date: new Date().toISOString().slice(0,10), nozzleman: "Operator", material: "KL-2300Li", area: "Convection", totalKg: 1000, reboundKg: 200 });
  saveState(false); renderTab15();
}

// --- TAB 16: Mechanical Completion & Release Certificate ---
function renderTab16() {
  ensureTabs13to16State();
  if (typeof ensureVtState === "function") ensureVtState();
  const s = getSummaryStats();
  const openRetests = (state.retests || []).filter(r => r.status !== "CLOSED").length;
  const openVtRejects = (state.vtHammerLogs || []).filter(r => {
    const isRej = String(r.verdict || "").includes("REJECTED");
    const closedByRetest = r.retest1Result === "ACCEPTED" || r.retest2Result === "ACCEPTED";
    return isRej && !closedByRetest;
  }).length;
  const anchorRejects = (state.anchorLogs || []).filter(a => a.status === "REJECTED").length;

  const ready = openRetests === 0 && openVtRejects === 0 && anchorRejects === 0;

  const banner = document.getElementById("cert-overall-banner");
  if (banner) {
    if (ready) {
      banner.className = "p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-900 text-center font-bold text-sm";
      banner.innerHTML = "✅ READY FOR DRYOUT — รายการตรวจสอบและซ่อมแซมทั้งหมดผ่านเกณฑ์เรียบร้อยแล้ว";
    } else {
      banner.className = "p-4 rounded-xl border-2 border-rose-500 bg-rose-50 text-rose-900 text-center font-bold text-sm";
      banner.innerHTML = `⛔ HOLD — ยังมีรายการค้างอยู่ (Retest Open: ${openRetests} | VT/Hammer Unclosed: ${openVtRejects} | Anchor Reject: ${anchorRejects})`;
    }
  }

  const pName = document.getElementById("cert-project-name");
  const pSpec = document.getElementById("cert-spec-ref");
  const pComp = document.getElementById("cert-company");
  const pDate = document.getElementById("cert-date");
  if (pName) pName.textContent = state.projectMeta.project || "-";
  if (pSpec) pSpec.textContent = state.projectMeta.specRef || "-";
  if (pComp) pComp.textContent = state.projectMeta.company || "-";
  if (pDate) pDate.textContent = new Date().toLocaleDateString("th-TH");

  const tbody = document.getElementById("cert-summary-tbody");
  if (!tbody) return;
  const gates = [
    { name: "1. Material & CDS Qualification", ref: "Tab 1–3 / CDS All", sum: `${state.materials.length} Materials | ${s.totalKg.toLocaleString()} kg`, ok: true },
    { name: "2. Anchor Installation & Bend Test", ref: "Tab 14 / API 936 Cl. 7.4", sum: `${state.anchorLogs.length} Records (${anchorRejects} Rejected)`, ok: anchorRejects === 0 },
    { name: "3. Water Quality & Ambient Weather", ref: "Tab 13 / API 936 Cl. 9.2 & 9.5", sum: `${state.waterLogs.length} Water | ${state.weatherLogs.length} Weather`, ok: true },
    { name: "4. APQ Crew Qualification", ref: "Tab 5 / API 936 Cl. 8.3", sum: `${s.apqPass} Pass / ${s.apqFail} Fail`, ok: true },
    { name: "5. Production Testing (AQL 1.5%)", ref: "Tab 6–7 / API 936 Table 3", sum: `${s.prodPass} Pass / ${s.prodFail} Fail`, ok: true },
    { name: "6. Retest Log Close-out (NCR)", ref: "Tab 8 / API 936 Cl. 8.2.4", sum: `${openRetests} OPEN`, ok: openRetests === 0 },
    { name: "7. Curing Supervision & Rebound", ref: "Tab 15 / API 936 Cl. 9.13", sum: `${state.curingSupLogs.length} Curing | ${state.reboundLogs.length} Rebound`, ok: true },
    { name: "8. VT & Hammer Test (Post-Dryout / Repair)", ref: "Tab VT / API 936 Cl. 8.4.5 & 9.14", sum: `${openVtRejects} Open Defect(s)`, ok: openVtRejects === 0 }
  ];
  tbody.innerHTML = gates.map((g, i) => `
    <tr class="${i % 2 === 1 ? 'bg-slate-50' : 'bg-white'}">
      <td class="p-2 border text-center font-bold">${i + 1}</td>
      <td class="p-2 border font-semibold">${g.name}</td>
      <td class="p-2 border text-slate-600">${g.ref}</td>
      <td class="p-2 border text-center">${g.sum}</td>
      <td class="p-2 border text-center font-bold ${g.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${g.ok ? 'ACCEPTED' : 'HOLD / OPEN'}</td>
    </tr>
  `).join("");
}

// Hook into renderAll
const _origRenderAll_17 = typeof renderAll === "function" ? renderAll : null;
if (_origRenderAll_17) {
  renderAll = function () {
    _origRenderAll_17();
    renderTab13();
    renderTab14();
    renderTab15();
    renderTab16();
    loadCertSignsToUI();
  };
}


function ensureCertSigns() {
  if (!Array.isArray(state.certSigns) || state.certSigns.length !== 4) {
    state.certSigns = [
      { role: "QC Inspector", name: "", date: "" },
      { role: "QC Engineer", name: "", date: "" },
      { role: "API 936 Inspector / Contractor", name: "", date: "" },
      { role: "Client (Owner Rep.)", name: "", date: "" }
    ];
  }
}
function saveCertSign(idx, field, val) {
  ensureCertSigns();
  state.certSigns[idx][field] = val;
  saveState(false);
}
function loadCertSignsToUI() {
  ensureCertSigns();
  state.certSigns.forEach((s, i) => {
    const n = i + 1;
    const rEl = document.getElementById(`cert-sig-${n}-role`);
    const nEl = document.getElementById(`cert-sig-${n}-name`);
    const dEl = document.getElementById(`cert-sig-${n}-date`);
    if (rEl) rEl.value = s.role || "";
    if (nEl) nEl.value = s.name || "";
    if (dEl) dEl.value = s.date || "";
  });
}


// ==================== BACKLOG SYNC TO TAB 11 (RETEST LOG) ====================
function isAcceptedResult(val) {
  const s = String(val || "").trim().toLowerCase();
  if (!s) return false;
  return ["accept", "accepted", "pass", "passed", "acceptable", "ok", "ผ่าน"].some(k => s === k || s.includes("accept") || s.includes("pass"));
}

function isFailedVerdict(val) {
  const s = String(val || "").trim().toLowerCase();
  if (!s) return false;
  if (isAcceptedResult(s)) return false;
  return ["ตก", "ไม่ผ่าน", "reject", "rejected", "failed", "fail", "repair", "re-test"].some(k => s.includes(k));
}

function getSampleResultLabel(row) {
  const ev = evaluateSample(row);
  return ev && ev.label ? String(ev.label) : (ev && ev.pass ? "Acceptable" : "Failed");
}

function getVtEffectiveStatus(row) {
  const r1 = String(row.retest1Result || "").trim();
  const r2 = String(row.retest2Result || "").trim();
  const v = String(row.verdict || "").trim();

  // Re-test 2 takes highest precedence if filled
  if (r2) {
    return {
      passed: isAcceptedResult(r2),
      latestResult: r2,
      latestDate: row.retest2Date || row.retest1Date || row.inspectDate || "",
      stageText: `Re-test 2: ${r2}`
    };
  }
  // Re-test 1 next if filled
  if (r1) {
    return {
      passed: isAcceptedResult(r1),
      latestResult: r1,
      latestDate: row.retest1Date || row.inspectDate || "",
      stageText: `Re-test 1: ${r1}`
    };
  }
  // Fallback to initial Verdict
  const vPassed = !isFailedVerdict(v) && (isAcceptedResult(v) || v.toUpperCase() === "ACCEPTED");
  return {
    passed: vPassed,
    latestResult: v || "PENDING",
    latestDate: row.inspectDate || "",
    stageText: `Verdict: ${v || "PENDING"}`
  };
}

function buildSampleBacklogKey(prefix, row, idx) {
  const rep = String(row.report || "").trim();
  const smp = String(row.sample || "").trim();
  const smpNo = String(row.sampleNo || "").trim();
  const batch = String(row.batch || "").trim();
  const mat = String(row.mat || "").trim();
  const noVal = row.no != null && String(row.no).trim() !== "" ? String(row.no).trim() : String(idx + 1);
  return `${prefix}|${rep}|${noVal}|${smp}|${smpNo}|${batch}|${mat}`;
}

function buildVtBacklogKey(row, idx) {
  const panelCode = [row.unit, row.module, row.side].filter(Boolean).join("-") || row.panelId || `Panel-${idx + 1}`;
  const inspDate = String(row.inspectDate || "").trim();
  const area = String(row.area || "").trim();
  const stage = String(row.stage || "").trim();
  return `VT|${panelCode}|${area}|${stage}|${inspDate}|${idx}`;
}

function syncBacklogToRetestLog() {
  if (!Array.isArray(state.retests)) state.retests = [];
  if (typeof ensureVtState === "function") ensureVtState();

  const existingByKey = new Map();
  const kept = [];
  state.retests.forEach(r => {
    if (r && r._autoKey) {
      // Keep the most recent entry if duplicate key exists
      existingByKey.set(r._autoKey, r);
    } else if (r) {
      kept.push(r);
    }
  });

  const autoRows = [];
  const seenKeys = new Set();

  // 1. Tab 6 (APQ Registry -> state.apq): pull strictly by Result (evaluateSample)
  (state.apq || []).forEach((r, idx) => {
    const ev = evaluateSample(r);
    const resultLabel = getSampleResultLabel(r);
    if (!ev.pass || isFailedVerdict(resultLabel)) {
      const key = buildSampleBacklogKey("APQ", r, idx);
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      const prev = existingByKey.get(key);
      autoRows.push({
        _autoKey: key,
        sourceTab: "Tab 6 (APQ)",
        report: r.report || "APQ-AUTO",
        applicator: r.name || "-",
        sampleNo: r.sampleNo || r.sample || "-",
        batch: r.batch || "-",
        mat: r.mat || "-",
        failDate: r.testDate || r.mixDate || new Date().toISOString().slice(0, 10),
        reason: `Result: ${resultLabel} (${r.criteria || "CDS"}) — CCS ${r.ccs}, BD ${r.bd}, PLC ${r.plc}%`,
        action: "Re-Test APQ per CDS / API 936",
        retestDate: prev?.retestDate || "",
        verdict: prev?.verdict && isAcceptedResult(prev.verdict) ? prev.verdict : "Failed / Re-Test APQ",
        status: prev?.status === "CLOSED" ? "CLOSED" : "BACKLOG",
        closeDate: prev?.status === "CLOSED" ? (prev.closeDate || "") : (prev?.closeDate || ""),
        closedBy: prev?.status === "CLOSED" ? (prev.closedBy || "") : (prev?.closedBy || "")
      });
    }
  });

  // 2. Tab 7 (Production Test -> state.production): pull strictly by Result (evaluateSample)
  (state.production || []).forEach((r, idx) => {
    const ev = evaluateSample(r);
    const resultLabel = getSampleResultLabel(r);
    if (!ev.pass || isFailedVerdict(resultLabel)) {
      const key = buildSampleBacklogKey("PROD", r, idx);
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      const prev = existingByKey.get(key);
      autoRows.push({
        _autoKey: key,
        sourceTab: "Tab 7 (Prod)",
        report: r.report || "PROD-AUTO",
        applicator: r.name || "-",
        sampleNo: r.sampleNo || r.sample || "-",
        batch: r.batch || "-",
        mat: r.mat || "-",
        failDate: r.testDate || r.mixDate || new Date().toISOString().slice(0, 10),
        reason: `Result: ${resultLabel} (${r.criteria || "CDS+API"}) — CCS ${r.ccs}, BD ${r.bd}, PLC ${r.plc}%`,
        action: "AQL 1.5% / Corrective Action & Retest",
        retestDate: prev?.retestDate || "",
        verdict: prev?.verdict && isAcceptedResult(prev.verdict) ? prev.verdict : "Failed / Reject",
        status: prev?.status === "CLOSED" ? "CLOSED" : "BACKLOG",
        closeDate: prev?.status === "CLOSED" ? (prev.closeDate || "") : (prev?.closeDate || ""),
        closedBy: prev?.status === "CLOSED" ? (prev.closedBy || "") : (prev?.closedBy || "")
      });
    }
  });

  // 3. Tab 10 (VT & Hammer Test -> state.vtHammerLogs): inspect Verdict + Re-test 1 & Re-test 2 until passed
  (state.vtHammerLogs || []).forEach((r, idx) => {
    const vtStatus = getVtEffectiveStatus(r);
    if (!vtStatus.passed) {
      const panelCode = [r.unit, r.module, r.side].filter(Boolean).join("-") || r.panelId || `Panel-${idx + 1}`;
      const key = buildVtBacklogKey(r, idx);
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      const prev = existingByKey.get(key);
      const r1Text = r.retest1Result ? `Re-test 1: ${r.retest1Result}` : "Re-test 1: -";
      const r2Text = r.retest2Result ? `Re-test 2: ${r.retest2Result}` : "Re-test 2: -";
      autoRows.push({
        _autoKey: key,
        sourceTab: "Tab 10 (VT)",
        report: panelCode,
        applicator: r.witnessVpe || r.witnessApi || "-",
        sampleNo: r.area || "-",
        batch: r.stage || "Post-Dryout",
        mat: r.defectType || "VT/Hammer Defect",
        failDate: r.inspectDate || new Date().toISOString().slice(0, 10),
        reason: `Verdict: ${r.verdict || "-"} | ${r1Text} | ${r2Text} (${r.defectCount || 0} pts, ${r.wMm || 0}×${r.lMm || 0}×${r.dMm || 0} mm)`,
        action: "Chip out & repair per Spec 105 / Re-inspection (Re-test 1 & 2)",
        retestDate: r.retest2Date || r.retest1Date || prev?.retestDate || "",
        verdict: vtStatus.latestResult || r.verdict || "REJECTED",
        status: prev?.status === "CLOSED" ? "CLOSED" : "BACKLOG",
        closeDate: prev?.status === "CLOSED" ? (prev.closeDate || "") : (prev?.closeDate || ""),
        closedBy: prev?.status === "CLOSED" ? (prev.closedBy || "") : (prev?.closedBy || "")
      });
    }
  });

  state.retests = [...kept, ...autoRows];
}

const _origRenderAll_backlog = typeof renderAll === "function" ? renderAll : null;
if (_origRenderAll_backlog) {
  renderAll = function () {
    syncBacklogToRetestLog();
    _origRenderAll_backlog();
  };
}

// ==================== RETEST CLOSE-OUT BRIDGE (TAB 11 -> TAB 6, 7, 10) ====================
function findRetestMatchForSample(sourcePrefix, row, idx) {
  const list = state.retests || [];
  const exactKey = buildSampleBacklogKey(sourcePrefix, row, idx);
  let match = list.find(r => r && r._autoKey === exactKey);
  if (match) return match;

  const rep = String(row.report || "").trim();
  const smp = String(row.sample || "").trim();
  const smpNo = String(row.sampleNo || "").trim();
  const mat = String(row.mat || "").trim();
  const tag = sourcePrefix === "APQ" ? "Tab 6 (APQ)" : "Tab 7 (Prod)";
  match = list.find(r =>
    r &&
    (r.sourceTab === tag || (sourcePrefix === "APQ" && r.sourceTab === "Tab 5 (APQ)") || (sourcePrefix === "PROD" && r.sourceTab === "Tab 6 (Prod)")) &&
    String(r.report || "").trim() === rep &&
    String(r.mat || "").trim() === mat &&
    (!smp || !smpNo || String(r.sampleNo || "").trim() === smpNo || String(r.sampleNo || "").trim() === smp)
  );
  return match || null;
}

function findRetestMatchForVt(row, idx) {
  const list = state.retests || [];
  const exactKey = buildVtBacklogKey(row, idx);
  let match = list.find(r => r && r._autoKey === exactKey);
  if (match) return match;

  const panelCode = [row.unit, row.module, row.side].filter(Boolean).join("-") || row.panelId || `Panel-${idx + 1}`;
  match = list.find(r =>
    r &&
    r.sourceTab === "Tab 10 (VT)" &&
    String(r.report || "").trim() === panelCode
  );
  return match || null;
}

function renderRetestCloseBadge(match, fallbackRejected = false) {
  if (match && match.status === "CLOSED") {
    const v = esc(match.verdict || "Accept");
    const who = match.closedBy ? ` (${esc(match.closedBy)})` : "";
    return `<div class="mt-1"><button type="button" onclick="switchTab('tab8')" class="no-print inline-flex items-center gap-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 text-[9px] font-bold px-1.5 py-0.5 rounded" title="ปิดใน Tab 11 แล้ว">✓ Retest Closed: ${v}${who}</button></div>`;
  }
  if (match || fallbackRejected) {
    return `<div class="mt-1"><button type="button" onclick="switchTab('tab8')" class="no-print inline-flex items-center gap-1 bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 text-[9px] font-bold px-1.5 py-0.5 rounded" title="ค้างปิดใน Tab 11">! Backlog Tab 11</button></div>`;
  }
  return "";
}

function decorateSampleTableWithRetestBadges(listKey, tbodyId) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  const prefix = listKey === "apq" ? "APQ" : "PROD";
  const rows = Array.from(tbody.querySelectorAll("tr"));
  rows.forEach(tr => {
    const cells = tr.querySelectorAll("td");
    if (cells.length < 17) return;
    const resultCell = cells[16];
    const noText = (cells[0]?.textContent || "").trim();
    const idx = Math.max(0, (parseInt(noText, 10) || 1) - 1);
    const rowData = (state[listKey] || [])[idx];
    if (!rowData) return;
    const ev = evaluateSample(rowData);
    if (ev.pass) return;
    const match = findRetestMatchForSample(prefix, rowData, idx);
    const badgeHtml = renderRetestCloseBadge(match, true);
    if (badgeHtml && !resultCell.innerHTML.includes("Retest Closed:") && !resultCell.innerHTML.includes("Backlog Tab 11")) {
      resultCell.innerHTML += badgeHtml;
    }
  });
}

function decorateVtTableWithRetestBadges() {
  const tbody = document.getElementById("vt-hammer-tbody");
  if (!tbody || !Array.isArray(state.vtHammerLogs)) return;
  const rows = Array.from(tbody.querySelectorAll("tr"));
  rows.forEach(tr => {
    const cells = tr.querySelectorAll("td");
    if (cells.length < 10) return;
    const verdictCell = cells[9];
    const unitInput = cells[1]?.querySelector("input");
    const modInput = cells[2]?.querySelector("input");
    const sideInput = cells[3]?.querySelector("input");
    const unitVal = (unitInput?.value || "").trim();
    const modVal = (modInput?.value || "").trim();
    const sideVal = (sideInput?.value || "").trim();

    const rowIdx = state.vtHammerLogs.findIndex(r =>
      String(r.unit || "").trim() === unitVal &&
      String(r.module || "").trim() === modVal &&
      String(r.side || "").trim() === sideVal
    );
    const rowData = rowIdx >= 0 ? state.vtHammerLogs[rowIdx] : null;
    if (!rowData) return;
    const vtStatus = getVtEffectiveStatus(rowData);
    const match = findRetestMatchForVt(rowData, rowIdx);
    const isClosedByRetest = (match && match.status === "CLOSED") || vtStatus.passed;
    if (vtStatus.passed && !match) return;
    const badgeHtml = isClosedByRetest
      ? renderRetestCloseBadge({ status: "CLOSED", verdict: match?.verdict || vtStatus.latestResult || "Accept", closedBy: match?.closedBy || "Retest" }, false)
      : renderRetestCloseBadge(match, true);
    if (badgeHtml && !verdictCell.innerHTML.includes("Retest Closed:") && !verdictCell.innerHTML.includes("Backlog Tab 11")) {
      verdictCell.innerHTML += badgeHtml;
    }
  });
}

const _origRenderAll_bridge = typeof renderAll === "function" ? renderAll : null;
if (_origRenderAll_bridge) {
  renderAll = function () {
    _origRenderAll_bridge();
    decorateSampleTableWithRetestBadges("apq", "apq-tbody");
    decorateSampleTableWithRetestBadges("production", "prod-tbody");
    decorateVtTableWithRetestBadges();
  };
}

// ==================== AUTH HIDDEN / BYPASSED FOR MAINTENANCE ====================
const AUTH_BYPASS_ENABLED = true;

(function hideAuthAndAdminSystem() {
  if (!AUTH_BYPASS_ENABLED) return;
  const hideIds = ["auth-container", "user-status-bar", "admin-modal", "admin-panel-btn"];
  hideIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.setProperty("display", "none", "important");
      el.style.setProperty("pointer-events", "none", "important");
    }
  });
  // Ensure all controls are enabled while Admin/Auth is hidden
  document.querySelectorAll("input, select, textarea, button").forEach(el => {
    el.disabled = false;
    el.style.opacity = "";
    if (el.style.backgroundColor === "rgb(241, 245, 249)") {
      el.style.backgroundColor = "";
    }
  });
})();

const _origCheckAuthStatus = typeof checkAuthStatus === "function" ? checkAuthStatus : null;
checkAuthStatus = function () {
  if (AUTH_BYPASS_ENABLED) {
    ["auth-container", "user-status-bar", "admin-modal", "admin-panel-btn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.setProperty("display", "none", "important");
    });
    return;
  }
  if (_origCheckAuthStatus) _origCheckAuthStatus();
};

const _origApplyPermissions = typeof applyPermissions === "function" ? applyPermissions : null;
applyPermissions = function () {
  if (AUTH_BYPASS_ENABLED) return;
  if (_origApplyPermissions) _origApplyPermissions();
};


// ==================== LOCAL DISK AUTO-BACKUP (FILE SYSTEM ACCESS API) ====================
let localBackupDirHandle = null;
let localAutoBackupTimer = null;

function buildFullBackupPayload() {
  if (typeof syncCurrentStateToStore === "function") syncCurrentStateToStore();
  return {
    version: "v36-local-backup",
    exportedAt: new Date().toISOString(),
    activeState: state,
    projectsStore,
    usersDB: JSON.parse(localStorage.getItem("refractory_users") || "[]")
  };
}

function updateLocalBackupBadge(text, ok = true) {
  const el = document.getElementById("local-backup-status");
  if (!el) return;
  el.textContent = text;
  el.className = ok
    ? "bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-2 py-1 rounded text-[10px] font-semibold"
    : "bg-slate-800 border border-slate-600 text-slate-300 px-2 py-1 rounded text-[10px] font-semibold";
}

async function selectLocalBackupFolder() {
  if (!("showDirectoryPicker" in window)) {
    alert("เบราว์เซอร์นี้ไม่รองรับการเลือกโฟลเดอร์อัตโนมัติ (แนะนำให้ใช้ Microsoft Edge หรือ Google Chrome บน Windows 11)\n\nระบบจะใช้วิธีดาวน์โหลดไฟล์ Full Backup JSON แทนครับ");
    exportFullBackupJSON();
    return;
  }
  try {
    localBackupDirHandle = await window.showDirectoryPicker({ mode: "readwrite" });
    updateLocalBackupBadge("Backup: " + localBackupDirHandle.name, true);
    await writeLocalBackupFile(true);
    // Start periodic auto-backup every 5 minutes
    if (localAutoBackupTimer) clearInterval(localAutoBackupTimer);
    localAutoBackupTimer = setInterval(() => {
      if (localBackupDirHandle) writeLocalBackupFile(false);
    }, 5 * 60 * 1000);
  } catch (err) {
    if (err && err.name !== "AbortError") {
      console.error(err);
      alert("ไม่สามารถเข้าถึงโฟลเดอร์ที่เลือกได้: " + err.message);
    }
  }
}

async function writeLocalBackupFile(showToastMsg = false) {
  const payload = buildFullBackupPayload();
  const jsonText = JSON.stringify(payload, null, 2);
  const stamp = new Date().toISOString().slice(0, 10);

  if (localBackupDirHandle) {
    try {
      const fileHandle = await localBackupDirHandle.getFileHandle("refractory-backup-latest.json", { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(jsonText);
      await writable.close();

      // Also save a daily snapshot file
      const dailyHandle = await localBackupDirHandle.getFileHandle(`refractory-backup-${stamp}.json`, { create: true });
      const dailyWritable = await dailyHandle.createWritable();
      await dailyWritable.write(jsonText);
      await dailyWritable.close();

      const timeStr = new Date().toTimeString().slice(0, 5);
      updateLocalBackupBadge(`Backup: ${localBackupDirHandle.name} (${timeStr})`, true);
      if (showToastMsg && typeof toast === "function") {
        toast(`บันทึก Backup ลงโฟลเดอร์ "${localBackupDirHandle.name}" เรียบร้อยแล้ว`);
      }
      return true;
    } catch (err) {
      console.error("Local backup write error:", err);
      updateLocalBackupBadge("Backup: Error", false);
    }
  }
  return false;
}

// Wrap saveState so clicking "Save" also updates the local backup folder if selected
const _origSaveState_localBackup = typeof saveState === "function" ? saveState : null;
if (_origSaveState_localBackup) {
  saveState = function (showToast = false) {
    _origSaveState_localBackup(showToast);
    if (localBackupDirHandle) {
      writeLocalBackupFile(false);
    }
  };
}


// ==================== COMBINED SAVE + LOCAL AUTO-BACKUP & TOOLBAR MENU ====================
function toggleMoreToolbarMenu(forceState = null) {
  const menu = document.getElementById("more-toolbar-menu");
  if (!menu) return;
  if (typeof forceState === "boolean") {
    menu.classList.toggle("hidden", !forceState);
  } else {
    menu.classList.toggle("hidden");
  }
}

document.addEventListener("click", (e) => {
  const menu = document.getElementById("more-toolbar-menu");
  if (!menu || menu.classList.contains("hidden")) return;
  const inside = e.target.closest("#more-toolbar-menu") || e.target.closest('button[onclick*="toggleMoreToolbarMenu"]');
  if (!inside) menu.classList.add("hidden");
});

async function saveAndBackupAll() {
  saveState(true);
  if (typeof localBackupDirHandle !== "undefined" && localBackupDirHandle && typeof writeLocalBackupFile === "function") {
    await writeLocalBackupFile(true);
  }
}


// ==================== TABS 18–23: FULL QA/QC & AUDIT READINESS MODULES ====================
TAB_META.tabPreInstall = { dot: "bg-indigo-500", active: "bg-indigo-600 text-white shadow" };
TAB_META.tabTrace      = { dot: "bg-sky-500",    active: "bg-sky-600 text-white shadow" };
TAB_META.tabMixPlace   = { dot: "bg-amber-500",  active: "bg-amber-600 text-white shadow" };
TAB_META.tabLabCoc     = { dot: "bg-teal-500",   active: "bg-teal-600 text-white shadow" };
TAB_META.tabThickNcr   = { dot: "bg-rose-500",   active: "bg-rose-600 text-white shadow" };
TAB_META.tabDocAudit   = { dot: "bg-slate-600",  active: "bg-slate-800 text-white shadow" };

function ensureAuditState() {
  if (!Array.isArray(state.preInstallLogs)) {
    state.preInstallLogs = [
      { date: "2026-12-18", panel: "H1700-CM1-Panel 0", prepStd: "SSPC-SP7", profileUm: 50, masticMm: 2.0, wpsRef: "WPS-CS-01 / OK", jointForm: "Exp 12mm / Cutback 45°", releaseAgent: "Yes", status: "PASS" }
    ];
  }
  if (!Array.isArray(state.shelfExtLogs)) {
    state.shelfExtLogs = [];
  }
  if (!Array.isArray(state.batchMapLogs)) {
    state.batchMapLogs = [
      { date: "2026-12-18", panel: "Convection Box 1", material: "KL-2000HS", batchNo: "6292A", qtyKg: 4500, layer: "Back-up", note: "" }
    ];
  }
  if (!Array.isArray(state.mixPlaceLogs)) {
    state.mixPlaceLogs = [
      { dateTime: "2026-12-18 09:30", matBatch: "KL-2000HS / 6292A", panel: "Convection Box 1", waterMode: "2-Stage", waterPct: 46.5, consistency: "Ball-in-Hand OK", mixerId: "MIX-01", nozzleAir: "N/A (Cast)", status: "OK" }
    ];
  }
  if (!Array.isArray(state.labCocLogs)) {
    state.labCocLogs = [
      { sampleId: "PROD-2026-001 / P-01", matBatch: "KL-2000HS / 6292A", castDate: "2026-12-18", demoldDate: "2026-12-19", ovenDryDate: "2026-12-20", firingDate: "2026-12-21", receiptDate: "2026-12-22", labReportNo: "LAB-2026-088", resultStatus: "Final - Pass", retestRef: "-" }
    ];
  }
  if (!Array.isArray(state.thicknessLogs)) {
    state.thicknessLogs = [
      { panel: "Convection Box 1", layer: "Hot-face (Single)", designMm: 100, tolMinus: 0, tolPlus: 6, minMm: 100, maxMm: 104, avgMm: 102 }
    ];
  }
  if (!Array.isArray(state.ncrPhotoLogs)) {
    state.ncrPhotoLogs = [];
  }
  if (!Array.isArray(state.snapshots)) {
    state.snapshots = [];
  }
  if (!Array.isArray(state.docIndexLogs)) {
    state.docIndexLogs = [
      { docNo: "P186919-REF-01", docType: "Procedure", revDate: "Rev. AA (2026-09)", fileRef: "Refractory_Procedure_AA.pdf", status: "Active" }
    ];
  }
}

function renderTabPreInstall() {
  ensureAuditState();
  const tb = document.getElementById("preinstall-tbody"); if (!tb) return;
  tb.innerHTML = state.preInstallLogs.map((r, i) => `
    <tr>
      <td class="p-1.5 border text-center font-bold">${i+1}</td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.date)}" onchange="state.preInstallLogs[${i}].date=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.panel)}" onchange="state.preInstallLogs[${i}].panel=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-24 ${clsInput()}" value="${esc(r.prepStd)}" onchange="state.preInstallLogs[${i}].prepStd=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="number" class="w-16 ${clsInput()} text-center" value="${r.profileUm}" onchange="state.preInstallLogs[${i}].profileUm=+this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><input type="number" step="0.1" class="w-14 ${clsInput()} text-center" value="${r.masticMm}" onchange="state.preInstallLogs[${i}].masticMm=+this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.wpsRef)}" onchange="state.preInstallLogs[${i}].wpsRef=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-36 ${clsInput()}" value="${esc(r.jointForm)}" onchange="state.preInstallLogs[${i}].jointForm=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><select class="${clsInput()}" onchange="state.preInstallLogs[${i}].releaseAgent=this.value;saveState(false);"><option ${r.releaseAgent==='Yes'?'selected':''}>Yes</option><option ${r.releaseAgent==='No'?'selected':''}>No</option></select></td>
      <td class="p-1.5 border text-center"><select class="${clsInput()} font-bold" onchange="state.preInstallLogs[${i}].status=this.value;saveState(false);"><option ${r.status==='PASS'?'selected':''}>PASS</option><option ${r.status==='HOLD'?'selected':''}>HOLD</option></select></td>
      <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.preInstallLogs.splice(${i},1);saveState(false);renderTabPreInstall();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`).join("");
}
function addPreInstallRow() { ensureAuditState(); state.preInstallLogs.push({ date: new Date().toISOString().slice(0,10), panel: "", prepStd: "SSPC-SP7", profileUm: 50, masticMm: 2.0, wpsRef: "", jointForm: "", releaseAgent: "Yes", status: "PASS" }); saveState(false); renderTabPreInstall(); }

function renderTabTrace() {
  ensureAuditState();
  const sTb = document.getElementById("shelf-ext-tbody");
  if (sTb) {
    sTb.innerHTML = state.shelfExtLogs.length ? state.shelfExtLogs.map((r, i) => `
      <tr>
        <td class="p-1.5 border text-center font-bold">${i+1}</td>
        <td class="p-1.5 border"><input class="w-24 ${clsInput()}" value="${esc(r.material)}" onchange="state.shelfExtLogs[${i}].material=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-20 ${clsInput()}" value="${esc(r.batchNo)}" onchange="state.shelfExtLogs[${i}].batchNo=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.origExp)}" onchange="state.shelfExtLogs[${i}].origExp=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.requalDate)}" onchange="state.shelfExtLogs[${i}].requalDate=this.value;state.shelfExtLogs[${i}].newExp=addMonthsISO(this.value,3);saveState(false);renderTabTrace();"></td>
        <td class="p-1.5 border text-center ${clsAuto()}">${esc(r.newExp || '-')}</td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.permitNo)}" onchange="state.shelfExtLogs[${i}].permitNo=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.approvedBy)}" onchange="state.shelfExtLogs[${i}].approvedBy=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center"><select class="${clsInput()}" onchange="state.shelfExtLogs[${i}].status=this.value;saveState(false);"><option ${r.status==='Approved'?'selected':''}>Approved</option><option ${r.status==='Pending'?'selected':''}>Pending</option></select></td>
        <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.shelfExtLogs.splice(${i},1);saveState(false);renderTabTrace();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`).join("") : `<tr><td colspan="10" class="p-3 text-center text-slate-400">ยังไม่มีรายการต่ออายุวัสดุ</td></tr>`;
  }
  const bTb = document.getElementById("batch-map-tbody");
  if (bTb) {
    bTb.innerHTML = state.batchMapLogs.map((r, i) => `
      <tr>
        <td class="p-1.5 border text-center font-bold">${i+1}</td>
        <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.date)}" onchange="state.batchMapLogs[${i}].date=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.panel)}" onchange="state.batchMapLogs[${i}].panel=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-24 ${clsInput()}" value="${esc(r.material)}" onchange="state.batchMapLogs[${i}].material=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-20 ${clsInput()}" value="${esc(r.batchNo)}" onchange="state.batchMapLogs[${i}].batchNo=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-right"><input type="number" class="w-20 ${clsInput()} text-right" value="${r.qtyKg}" onchange="state.batchMapLogs[${i}].qtyKg=+this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.layer)}" onchange="state.batchMapLogs[${i}].layer=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.note)}" onchange="state.batchMapLogs[${i}].note=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.batchMapLogs.splice(${i},1);saveState(false);renderTabTrace();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`).join("");
  }
}
function addShelfExtRow() { ensureAuditState(); const d = new Date().toISOString().slice(0,10); state.shelfExtLogs.push({ material: "KL-2000HS", batchNo: "", origExp: d, requalDate: d, newExp: addMonthsISO(d,3), permitNo: "", approvedBy: "", status: "Pending" }); saveState(false); renderTabTrace(); }
function addBatchMapRow() { ensureAuditState(); state.batchMapLogs.push({ date: new Date().toISOString().slice(0,10), panel: "", material: "KL-2000HS", batchNo: "", qtyKg: 0, layer: "Hot-face", note: "" }); saveState(false); renderTabTrace(); }

function renderTabMixPlace() {
  ensureAuditState();
  const tb = document.getElementById("mix-place-tbody"); if (!tb) return;
  tb.innerHTML = state.mixPlaceLogs.map((r, i) => `
    <tr>
      <td class="p-1.5 border text-center font-bold">${i+1}</td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.dateTime)}" onchange="state.mixPlaceLogs[${i}].dateTime=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.matBatch)}" onchange="state.mixPlaceLogs[${i}].matBatch=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.panel)}" onchange="state.mixPlaceLogs[${i}].panel=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><select class="${clsInput()}" onchange="state.mixPlaceLogs[${i}].waterMode=this.value;saveState(false);"><option ${r.waterMode==='1-Stage'?'selected':''}>1-Stage</option><option ${r.waterMode==='2-Stage'?'selected':''}>2-Stage</option></select></td>
      <td class="p-1.5 border text-center"><input type="number" step="0.1" class="w-16 ${clsInput()} text-center" value="${r.waterPct}" onchange="state.mixPlaceLogs[${i}].waterPct=+this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.consistency)}" onchange="state.mixPlaceLogs[${i}].consistency=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-24 ${clsInput()}" value="${esc(r.mixerId)}" onchange="state.mixPlaceLogs[${i}].mixerId=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.nozzleAir)}" onchange="state.mixPlaceLogs[${i}].nozzleAir=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><select class="${clsInput()} font-bold" onchange="state.mixPlaceLogs[${i}].status=this.value;saveState(false);"><option ${r.status==='OK'?'selected':''}>OK</option><option ${r.status==='HOLD'?'selected':''}>HOLD</option></select></td>
      <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.mixPlaceLogs.splice(${i},1);saveState(false);renderTabMixPlace();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`).join("");
}
function addMixPlaceRow() { ensureAuditState(); state.mixPlaceLogs.push({ dateTime: formatDateTimeStamp().slice(0,16), matBatch: "", panel: "", waterMode: "2-Stage", waterPct: 46.5, consistency: "Ball-in-Hand OK", mixerId: "", nozzleAir: "", status: "OK" }); saveState(false); renderTabMixPlace(); }

function renderTabLabCoc() {
  ensureAuditState();
  const tb = document.getElementById("lab-coc-tbody"); if (!tb) return;
  tb.innerHTML = state.labCocLogs.map((r, i) => `
    <tr>
      <td class="p-1.5 border text-center font-bold">${i+1}</td>
      <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.sampleId)}" onchange="state.labCocLogs[${i}].sampleId=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.matBatch)}" onchange="state.labCocLogs[${i}].matBatch=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.castDate)}" onchange="state.labCocLogs[${i}].castDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.demoldDate)}" onchange="state.labCocLogs[${i}].demoldDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.ovenDryDate)}" onchange="state.labCocLogs[${i}].ovenDryDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.firingDate)}" onchange="state.labCocLogs[${i}].firingDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input type="date" class="${clsInput()}" value="${esc(r.receiptDate)}" onchange="state.labCocLogs[${i}].receiptDate=this.value;saveState(false);"></td>
      <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.labReportNo)}" onchange="state.labCocLogs[${i}].labReportNo=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center"><select class="${clsInput()} font-bold" onchange="state.labCocLogs[${i}].resultStatus=this.value;saveState(false);"><option ${r.resultStatus==='Pending'?'selected':''}>Pending</option><option ${r.resultStatus==='Final - Pass'?'selected':''}>Final - Pass</option><option ${r.resultStatus==='Final - Fail'?'selected':''}>Final - Fail</option></select></td>
      <td class="p-1.5 border"><input class="w-20 ${clsInput()}" value="${esc(r.retestRef)}" onchange="state.labCocLogs[${i}].retestRef=this.value;saveState(false);"></td>
      <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.labCocLogs.splice(${i},1);saveState(false);renderTabLabCoc();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`).join("");
}
function addLabCocRow() { ensureAuditState(); state.labCocLogs.push({ sampleId: "", matBatch: "", castDate: new Date().toISOString().slice(0,10), demoldDate: "", ovenDryDate: "", firingDate: "", receiptDate: "", labReportNo: "", resultStatus: "Pending", retestRef: "-" }); saveState(false); renderTabLabCoc(); }

function renderTabThickNcr() {
  ensureAuditState();
  const tTb = document.getElementById("thickness-tbody");
  if (tTb) {
    tTb.innerHTML = state.thicknessLogs.map((r, i) => {
      const minAllow = Number(r.designMm) - Math.abs(Number(r.tolMinus));
      const maxAllow = Number(r.designMm) + Math.abs(Number(r.tolPlus));
      const ok = Number(r.minMm) >= minAllow && Number(r.maxMm) <= maxAllow;
      return `
      <tr class="${ok ? '' : 'bg-rose-50/70'}">
        <td class="p-1.5 border text-center font-bold">${i+1}</td>
        <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.panel)}" onchange="state.thicknessLogs[${i}].panel=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.layer)}" onchange="state.thicknessLogs[${i}].layer=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center"><input type="number" class="w-16 ${clsInput()} text-center" value="${r.designMm}" onchange="state.thicknessLogs[${i}].designMm=+this.value;saveState(false);renderTabThickNcr();"></td>
        <td class="p-1.5 border text-center whitespace-nowrap">-<input type="number" class="w-10 ${clsInput()} text-center" value="${r.tolMinus}" onchange="state.thicknessLogs[${i}].tolMinus=+this.value;saveState(false);renderTabThickNcr();"> / +<input type="number" class="w-10 ${clsInput()} text-center" value="${r.tolPlus}" onchange="state.thicknessLogs[${i}].tolPlus=+this.value;saveState(false);renderTabThickNcr();"></td>
        <td class="p-1.5 border text-center"><input type="number" class="w-14 ${clsInput()} text-center" value="${r.minMm}" onchange="state.thicknessLogs[${i}].minMm=+this.value;saveState(false);renderTabThickNcr();"></td>
        <td class="p-1.5 border text-center"><input type="number" class="w-14 ${clsInput()} text-center" value="${r.maxMm}" onchange="state.thicknessLogs[${i}].maxMm=+this.value;saveState(false);renderTabThickNcr();"></td>
        <td class="p-1.5 border text-center"><input type="number" class="w-14 ${clsInput()} text-center" value="${r.avgMm}" onchange="state.thicknessLogs[${i}].avgMm=+this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center font-bold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${ok ? 'PASS' : 'OUT OF TOL.'}</td>
        <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.thicknessLogs.splice(${i},1);saveState(false);renderTabThickNcr();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`;
    }).join("");
  }
  const nTb = document.getElementById("ncr-photo-tbody");
  if (nTb) {
    nTb.innerHTML = state.ncrPhotoLogs.length ? state.ncrPhotoLogs.map((r, i) => `
      <tr>
        <td class="p-1.5 border text-center font-bold">${i+1}</td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.ncrNo)}" onchange="state.ncrPhotoLogs[${i}].ncrNo=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.panel)}" onchange="state.ncrPhotoLogs[${i}].panel=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-36 ${clsInput()}" value="${esc(r.beforeRef)}" onchange="state.ncrPhotoLogs[${i}].beforeRef=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.chipArea)}" onchange="state.ncrPhotoLogs[${i}].chipArea=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center"><select class="${clsInput()}" onchange="state.ncrPhotoLogs[${i}].anchorsOk=this.value;saveState(false);"><option ${r.anchorsOk==='Yes'?'selected':''}>Yes</option><option ${r.anchorsOk==='No'?'selected':''}>No</option></select></td>
        <td class="p-1.5 border"><input class="w-36 ${clsInput()}" value="${esc(r.afterRef)}" onchange="state.ncrPhotoLogs[${i}].afterRef=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center"><select class="${clsInput()} font-bold" onchange="state.ncrPhotoLogs[${i}].status=this.value;saveState(false);"><option ${r.status==='OPEN'?'selected':''}>OPEN</option><option ${r.status==='CLOSED'?'selected':''}>CLOSED</option></select></td>
        <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.ncrPhotoLogs.splice(${i},1);saveState(false);renderTabThickNcr();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`).join("") : `<tr><td colspan="9" class="p-3 text-center text-slate-400">ยังไม่มีรายการ NCR / Repair</td></tr>`;
  }
}
function addThicknessRow() { ensureAuditState(); state.thicknessLogs.push({ panel: "", layer: "Hot-face (Single)", designMm: 100, tolMinus: 0, tolPlus: 6, minMm: 100, maxMm: 100, avgMm: 100 }); saveState(false); renderTabThickNcr(); }
function addNcrRow() { ensureAuditState(); state.ncrPhotoLogs.push({ ncrNo: "NCR-001", panel: "", beforeRef: "", chipArea: "300x300", anchorsOk: "Yes", afterRef: "", status: "OPEN" }); saveState(false); renderTabThickNcr(); }

function renderTabDocAudit() {
  ensureAuditState();
  const sTb = document.getElementById("snapshots-tbody");
  if (sTb) {
    sTb.innerHTML = state.snapshots.length ? state.snapshots.map((sn, i) => `
      <tr>
        <td class="p-1.5 border text-center font-bold">${i+1}</td>
        <td class="p-1.5 border font-semibold">${esc(sn.label)}</td>
        <td class="p-1.5 border text-center text-slate-600">${esc(sn.timestamp)}</td>
        <td class="p-1.5 border text-center">${esc(sn.summary)}</td>
        <td class="p-1.5 border text-center no-print space-x-1">
          <button type="button" onclick="downloadSnapshot(${i})" class="bg-sky-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">Download JSON</button>
          <button type="button" onclick="state.snapshots.splice(${i},1);saveState(false);renderTabDocAudit();" class="text-rose-600 px-1.5"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>`).join("") : `<tr><td colspan="5" class="p-3 text-center text-slate-400">ยังไม่มี Snapshot (กด Freeze / Save Snapshot ด้านบนก่อนส่ง MDR)</td></tr>`;
  }
  const dTb = document.getElementById("doc-index-tbody");
  if (dTb) {
    dTb.innerHTML = state.docIndexLogs.map((r, i) => `
      <tr>
        <td class="p-1.5 border text-center font-bold">${i+1}</td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.docNo)}" onchange="state.docIndexLogs[${i}].docNo=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-32 ${clsInput()}" value="${esc(r.docType)}" onchange="state.docIndexLogs[${i}].docType=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-28 ${clsInput()}" value="${esc(r.revDate)}" onchange="state.docIndexLogs[${i}].revDate=this.value;saveState(false);"></td>
        <td class="p-1.5 border"><input class="w-44 ${clsInput()}" value="${esc(r.fileRef)}" onchange="state.docIndexLogs[${i}].fileRef=this.value;saveState(false);"></td>
        <td class="p-1.5 border text-center"><select class="${clsInput()}" onchange="state.docIndexLogs[${i}].status=this.value;saveState(false);"><option ${r.status==='Active'?'selected':''}>Active</option><option ${r.status==='Superseded'?'selected':''}>Superseded</option></select></td>
        <td class="p-1.5 border text-center no-print"><button type="button" onclick="state.docIndexLogs.splice(${i},1);saveState(false);renderTabDocAudit();" class="text-rose-600"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`).join("");
  }
}
function createFreezeSnapshot() {
  ensureAuditState();
  const label = prompt("ระบุชื่อ / Rev ของ Snapshot (เช่น Submit Client MDR Rev.0):", `MDR-Snapshot-${new Date().toISOString().slice(0,10)}`);
  if (!label) return;
  const s = getSummaryStats();
  state.snapshots.unshift({
    label,
    timestamp: formatDateTimeStamp(),
    summary: `${s.totalKg.toLocaleString()} kg | APQ ${s.apqPass}/${s.apqFail} | Prod ${s.prodPass}/${s.prodFail}`,
    data: JSON.parse(JSON.stringify(state))
  });
  saveState(true);
  renderTabDocAudit();
}
function downloadSnapshot(idx) {
  const sn = state.snapshots[idx]; if (!sn) return;
  const blob = new Blob([JSON.stringify(sn, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${sn.label.replace(/[^a-zA-Z0-9_-]/g, "_")}.json`;
  a.click();
}
function addDocIndexRow() { ensureAuditState(); state.docIndexLogs.push({ docNo: "", docType: "Lab Report", revDate: "Rev.0", fileRef: "", status: "Active" }); saveState(false); renderTabDocAudit(); }

const _origRenderAll_v25 = typeof renderAll === "function" ? renderAll : null;
if (_origRenderAll_v25) {
  renderAll = function () {
    _origRenderAll_v25();
    renderTabPreInstall();
    renderTabTrace();
    renderTabMixPlace();
    renderTabLabCoc();
    renderTabThickNcr();
    renderTabDocAudit();
  };
}


// ==================== UNIFIED SAFE RENDER HOOK (FIX TAB CLICK / FREEZE) ====================
(function installSafeRenderAll() {
  const baseRenderAll = window.renderAll;
  if (typeof baseRenderAll !== "function") return;
  window.renderAll = function safeRenderAll() {
    try { if (typeof syncBacklogToRetestLog === "function") syncBacklogToRetestLog(); } catch (e) {}
    try { baseRenderAll(); } catch (e) {}
    const safeCalls = [
      "renderVtHammer", "renderTab12Close", "renderTab13", "renderTab14",
      "renderTab15", "renderTab16", "loadCertSignsToUI", "renderTabPreInstall",
      "renderTabTrace", "renderTabMixPlace", "renderTabLabCoc",
      "renderTabThickNcr", "renderTabDocAudit"
    ];
    for (const fnName of safeCalls) {
      const fn = window[fnName];
      if (typeof fn === "function") {
        try { fn(); } catch (e) {}
      }
    }
    try {
      if (typeof decorateSampleTableWithRetestBadges === "function") {
        decorateSampleTableWithRetestBadges("apq", "apq-tbody");
        decorateSampleTableWithRetestBadges("production", "prod-tbody");
      }
      if (typeof decorateVtTableWithRetestBadges === "function") {
        decorateVtTableWithRetestBadges();
      }
    } catch (e) {}
  };
  renderAll = window.renderAll;
})();

function refreshCriteriaHeadersFromCurrentView() {
  if (typeof updateCriteriaHeaderBoxes !== "function") return;
  const apqRows = (state.apq || []).filter(r => activeApqReport === "ALL" || (r.report || "UNASSIGNED").trim() === activeApqReport);
  const prodRows = (state.production || []).filter(r => activeProdReport === "ALL" || (r.report || "UNASSIGNED").trim() === activeProdReport);
  updateCriteriaHeaderBoxes("apq", apqRows);
  updateCriteriaHeaderBoxes("production", prodRows);
}

window.switchTab = switchTab;

