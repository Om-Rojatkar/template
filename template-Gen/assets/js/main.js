const companyData = {
    "AppliGo Technosoft": {
        folder: 'appligo', icon: 'bi-buildings-fill text-primary',
        logoUrl: 'assets/img/appligo/logo.png', watermarkUrl: 'assets/img/appligo/watermark.png',
        documents: [ { id: 'offer-letter', name: 'Offer Letter', icon: 'bi-pen-fill' } ]
    },
    "IntactBox Systems": {
        folder: 'intactbox', icon: 'bi-box-seam-fill text-success',
        documents: [ { id: 'nda', name: 'NDA Agreement', icon: 'bi-shield-lock-fill' } ]
    },
    "GravityTech Solutions": {
        folder: 'gravitytec', icon: 'bi-magnet-fill text-info',
        documents: [ { id: 'tech-spec', name: 'Technical Spec', icon: 'bi-code-slash' } ]
    }
};
let currentCompany = ''; let currentTemplateId = ''; let currentTemplateHTML = '';
function showScreen(screenId) { document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); document.getElementById(screenId).classList.add('active'); }
function generateFormForTemplate(templateId) {
    const formContainer = document.getElementById('formContainer');
    formContainer.innerHTML = '';
    let placeholders = [];
    if (templateId === 'offer-letter') {
        placeholders = [ 'LETTER_DATE', 'EMPLOYEE_NAME', 'EMPLOYEE_ADDRESS', 'EMPLOYEE_FIRST_NAME', 'DESIGNATION', 'LEVEL', 'JOINING_DATE', 'ANNUAL_CTC', 'AADHAR_NO', 'BASIC_PM', 'DA_PM', 'HRA_PM', 'CONVEYANCE_PM', 'LTA_PM', 'BONUS_PM', 'SPECIAL_PM', 'PF_COMP_PM', 'PF_EMP_PM', 'PROF_TAX_PM' ];
    }
    placeholders.forEach(p => {
        const id = p.toLowerCase(); const label = id.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        const inputType = id.includes('date') ? 'date' : (id.includes('pm') || id.includes('ctc')) ? 'number' : 'text';
        formContainer.innerHTML += `<label for="${id}" class="form-label">${label}</label><input type="${inputType}" class="form-control form-control-sm" id="${id}" data-id="${p}">`;
    });
    formContainer.addEventListener('keyup', updatePreview); formContainer.addEventListener('change', updatePreview);
}
function updatePreview() {
    let tempHTML = currentTemplateHTML;
    const values = {};
    document.querySelectorAll('#formContainer [data-id]').forEach(input => { values[input.dataset.id] = input.value; });
    const pNum = {}; for(const key in values) { pNum[key] = parseFloat(values[key]) || 0; }
    const formatCurrency = (num) => isNaN(num) ? '0.00' : num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (currentTemplateId === 'offer-letter') {
        const gross_pm = pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM;
        const ctc_pm = gross_pm + pNum.PF_COMP_PM; const ded_total_pm = pNum.PF_EMP_PM + pNum.PROF_TAX_PM; const in_hand_pm = gross_pm - ded_total_pm;
        const calculated = { BASIC_PA: pNum.BASIC_PM*12, DA_PA: pNum.DA_PM*12, HRA_PA: pNum.HRA_PM*12, CONVEYANCE_PA: pNum.CONVEYANCE_PM*12, LTA_PA: pNum.LTA_PM*12, BONUS_PA: pNum.BONUS_PM*12, SPECIAL_PA: pNum.SPECIAL_PM*12, PF_COMP_PA: pNum.PF_COMP_PM*12, PF_EMP_PA: pNum.PF_EMP_PM*12, PROF_TAX_PA: pNum.PROF_TAX_PM*12, GROSS_PM: gross_pm, GROSS_PA: gross_pm*12, CTC_PM: ctc_pm, CTC_PA: ctc_pm*12, SUBTOTAL_PM: ded_total_pm, SUBTOTAL_PA: ded_total_pm*12, INHAND_PM: in_hand_pm, INHAND_PA: in_hand_pm*12 };
        tempHTML = tempHTML.replace('<!--SALARY_TABLE-->', `...table html...`); // Long table HTML omitted for brevity
    }
    for(const key in values) { tempHTML = tempHTML.replaceAll(`[${key}]`, values[key] || `[${key}]`); }
    document.getElementById('previewContainer').innerHTML = tempHTML;
    document.querySelector('#salaryBreakupTable').innerHTML = `
        <thead class="table-light"><tr class="text-center"><th colspan="3">Salary Breakup</th></tr><tr><th>Components</th><th>Per Month</th><th>Per Annum</th></tr></thead>
        <tbody>
            <tr><td>Basic</td><td>${formatCurrency(pNum.BASIC_PM)}</td><td>${formatCurrency(pNum.BASIC_PM*12)}</td></tr>
            <tr><td>DA</td><td>${formatCurrency(pNum.DA_PM)}</td><td>${formatCurrency(pNum.DA_PM*12)}</td></tr>
            <tr><td>HRA</td><td>${formatCurrency(pNum.HRA_PM)}</td><td>${formatCurrency(pNum.HRA_PM*12)}</td></tr>
            <tr><td>Conveyance Allowance</td><td>${formatCurrency(pNum.CONVEYANCE_PM)}</td><td>${formatCurrency(pNum.CONVEYANCE_PM*12)}</td></tr>
            <tr><td>LTA</td><td>${formatCurrency(pNum.LTA_PM)}</td><td>${formatCurrency(pNum.LTA_PM*12)}</td></tr>
            <tr><td>Performance Bonus</td><td>${formatCurrency(pNum.BONUS_PM)}</td><td>${formatCurrency(pNum.BONUS_PM*12)}</td></tr>
            <tr><td>Special Allowance</td><td>${formatCurrency(pNum.SPECIAL_PM)}</td><td>${formatCurrency(pNum.SPECIAL_PM*12)}</td></tr>
            <tr class="fw-bold table-light"><td>Gross Salary</td><td>${formatCurrency(pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM)}</td><td>${formatCurrency((pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM)*12)}</td></tr>
            <tr><td>PF (Company Contribution)</td><td>${formatCurrency(pNum.PF_COMP_PM)}</td><td>${formatCurrency(pNum.PF_COMP_PM*12)}</td></tr>
            <tr class="fw-bold table-light"><td>CTC</td><td>${formatCurrency(pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM + pNum.PF_COMP_PM)}</td><td>${formatCurrency((pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM + pNum.PF_COMP_PM)*12)}</td></tr>
        </tbody>
        <thead class="table-light"><tr class="text-center"><th colspan="3">Deductions</th></tr></thead>
        <tbody>
            <tr><td>PF (Employee Contribution)</td><td>${formatCurrency(pNum.PF_EMP_PM)}</td><td>${formatCurrency(pNum.PF_EMP_PM*12)}</td></tr>
            <tr><td>Professional Tax</td><td>${formatCurrency(pNum.PROF_TAX_PM)}</td><td>${formatCurrency(pNum.PROF_TAX_PM*12)}</td></tr>
            <tr class="fw-bold table-light"><td>Sub Total</td><td>${formatCurrency(pNum.PF_EMP_PM + pNum.PROF_TAX_PM)}</td><td>${formatCurrency((pNum.PF_EMP_PM + pNum.PROF_TAX_PM)*12)}</td></tr>
            <tr class="fw-bold"><td>In Hand</td><td>${formatCurrency(pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM - (pNum.PF_EMP_PM + pNum.PROF_TAX_PM))}</td><td>${formatCurrency((pNum.BASIC_PM + pNum.DA_PM + pNum.HRA_PM + pNum.CONVEYANCE_PM + pNum.LTA_PM + pNum.BONUS_PM + pNum.SPECIAL_PM - (pNum.PF_EMP_PM + pNum.PROF_TAX_PM))*12)}</td></tr>
        </tbody>
    `;
}
async function selectTemplate(templateId) {
    currentTemplateId = templateId;
    const company = companyData[currentCompany];
    const docInfo = company.documents.find(d => d.id === templateId);
    document.getElementById('templateTitle').innerText = docInfo ? docInfo.name : 'Generator';
    try {
        const response = await fetch(`templates/${company.folder}/${templateId}.html`);
        if (!response.ok) throw new Error('Template not found');
        currentTemplateHTML = await response.text();
        generateFormForTemplate(templateId);
        updatePreview();
        showScreen('generatorScreen');
    } catch (error) {
        document.getElementById('previewContainer').innerHTML = `<div class="alert alert-warning m-4">Template file not found.</div>`;
    }
}
function populateDashboard() { const list = document.getElementById('documentList'); list.innerHTML = ''; const company = companyData[currentCompany]; if (!company?.documents || company.documents.length === 0) { list.innerHTML = `<p class="text-muted">No documents here.</p>`; return; } company.documents.forEach(doc => { list.innerHTML += `<div class="col-xl-3 col-lg-4 col-md-6 mb-4"><div class="card card-hover h-100 text-center" role="button" onclick="selectTemplate('${doc.id}')"><div class="card-body p-4 d-flex flex-column justify-content-center align-items-center"><i class="bi ${doc.icon}" style="font-size: 2.5rem;"></i><p class="mt-3 mb-0 fw-bold">${doc.name}</p></div></div></div>`; }); }
function populateCompanySelection() { const list = document.getElementById('companyList'); list.innerHTML = ''; for (const name in companyData) { const company = companyData[name]; list.innerHTML += `<div class="col-md-4"><div class="card card-hover" role="button" onclick="selectCompany('${name}')"><div class="card-body p-5 text-center"><i class="bi ${company.icon}" style="font-size: 3rem;"></i><h3 class="mt-3 h5 fw-bold">${name}</h3></div></div></div>`; } }
function selectCompany(name) { currentCompany = name; document.getElementById('companyTitle').innerText = name; populateDashboard(); showScreen('dashboardScreen'); }
document.getElementById('loginForm').addEventListener('submit', (e) => { e.preventDefault(); showScreen('companyScreen'); });
document.getElementById('downloadPdfBtn').addEventListener('click', () => { const { jsPDF } = window.jspdf; const content = document.getElementById('previewContainer').querySelector('.preview-document'); if (!content) return alert("Nothing to download."); html2canvas(content, { scale: 3, useCORS: true, logging: false }).then(canvas => { const imgData = canvas.toDataURL('image/png'); const pdf = new jsPDF('p', 'mm', 'a4'); const pdfWidth = pdf.internal.pageSize.getWidth(); const pdfHeight = pdf.internal.pageSize.getHeight(); const canvasRatio = canvas.width / canvas.height; let imgHeight = pdfWidth / canvasRatio; let heightLeft = imgHeight; let position = 0; pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight); heightLeft -= pdfHeight; while (heightLeft > 0) { position = -heightLeft; pdf.addPage(); pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight); heightLeft -= pdfHeight; } pdf.save(`${currentCompany}-${currentTemplateId}.pdf`); }); });
window.onload = () => { populateCompanySelection(); showScreen('loginScreen'); };