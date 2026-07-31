import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bulletinsData } from '../../../data/bulletinsData';

// Detailed contents map for bulletin items & multi-level sub-pages
const bulletinDetailsMap = {
  "55766.aspx": {
    chapter: "CHAPTER XV",
    chapterTitle: "RETURN OF INCOME",
    sectionTitle: "Return of Income",
    title: "Chapter XV - Return of Income (Section 263)",
    authority: "INCOME TAX DEPARTMENT",
    department: "CENTRAL BOARD OF DIRECT TAXES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 263 Income Tax Act",
    date: "01/07/2026",
    pdfSize: "185 kb",
    pdfLink: "local-download",
    content: [
      "263. (1)(a) Every person as mentioned below shall, for a tax year, on or before the due date, furnish a return of his income or the income of any other person in respect of which he is assessable during the said tax year—",
      "(i) a company;",
      "(ii) a firm;",
      "(iii) a person other than a company or a firm, if his total income or the total income of any other person in respect of which he is assessable under this Act during the tax year, without giving effect to the provisions of Chapter XVII-B or provisions of Schedule VIII (Table: Sl. No. 1) or deductions allowable under section 82 or section 83 or section 84 or section 85 or section 86 or section 87 or section 88 of Chapter IV-E or Chapter VIII, as the case may be, exceeded the maximum amount which is not chargeable to income-tax;",
      "(iv) a specified entity, if its total income without giving effect to section 11 exceeds the maximum amount which is not chargeable to income-tax;",
      "(v) a University, college or other institution as referred to in section 45(3)(a);",
      "(vi) a business trust;",
      "(vii) an investment fund as referred to in section 224;",
      "(viii) a person who has sustained a loss under the head “Profits and gains of business or profession” or under the head “Capital gains” and who intends to claim that such loss, or any part thereof, is to be carried forward as per this Act;",
      "(ix) a person, who is a resident, other than not ordinarily resident, and who at any time during the tax year,—",
      "    (A) holds, as a beneficial owner or otherwise, any asset (including any financial interest in an entity) located outside India, or has signing authority in any account located outside India; or",
      "    (B) is a beneficiary of any asset (including any financial interest in an entity) located outside India, except where any income arising from such asset is includible in the income of person referred to in item (A);",
      "(x) a person, other than a company or a firm, who during the tax year, fulfils such conditions as may be prescribed;",
      "(b) the persons referred in clauses (a)(i), (a)(ii), (a)(v), (a)(vi), (a)(vii) and (a)(ix) shall furnish return on or before the due date regardless of income or loss; (c) for the purposes of this section, “due date” means the date of the financial year succeeding the relevant tax year as mentioned in the corresponding entry of column C of the Table below in respect of the persons mentioned in column B of the said Table:"
    ],
    tableData: [
      {
        slNo: "1.",
        person: "Assessee, including the partners of the firm or the spouse of such partner (if section 10 applies to such spouse), who is required to be furnished a report referred to in section 1/2.",
        dueDate: "30th November."
      }
    ]
  },
  "section-82.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "DEDUCTIONS IN RESPECT OF CERTAIN INCOMES",
    sectionTitle: "Section 82 - Deduction in Respect of Certain Incomes",
    title: "Income Tax Act - Section 82 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "DIRECT TAX ADVISORY BOARD",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 82 ITA",
    date: "01/07/2026",
    pdfSize: "120 kb",
    pdfLink: "local-download",
    content: [
      "82. (1) Where the gross total income of an assessee includes any income by way of dividends, interest, or royalties, deductions under section 82 shall be allowed in accordance with the provisions of Chapter IV-E.",
      "(2) For additional statutory deduction limits and thresholds, refer to section 83 and section 84.",
      "(3) In case of eligible startups or venture capital funds, refer to section 10 and section 11."
    ]
  },
  "section-83.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "VENTURE CAPITAL & INVESTMENT FUNDS",
    sectionTitle: "Section 83 - Venture Capital Deductions",
    title: "Income Tax Act - Section 83 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 83 ITA",
    date: "01/07/2026",
    pdfSize: "135 kb",
    pdfLink: "local-download",
    content: [
      "83. (1) Deductions in respect of income from specified venture capital funds or investment funds under section 224.",
      "(2) Taxpayers claiming benefits under this section must maintain records as prescribed under section 84 and section 85."
    ]
  },
  "section-84.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "START-UP EXEMPTIONS",
    sectionTitle: "Section 84 - Eligible Start-ups & IFSC Units",
    title: "Income Tax Act - Section 84 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 84 ITA",
    date: "01/07/2026",
    pdfSize: "110 kb",
    pdfLink: "local-download",
    content: [
      "84. Special provisions in respect of income of certain eligible start-ups or units in IFSC under section 10.",
      "Refer to section 85 and section 86 for compliance criteria."
    ]
  },
  "section-85.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "ROYALTY & AUTHORS EXEMPTIONS",
    sectionTitle: "Section 85 - Royalty Income of Authors & Patent Holders",
    title: "Income Tax Act - Section 85 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 85 ITA",
    date: "01/07/2026",
    pdfSize: "140 kb",
    pdfLink: "local-download",
    content: [
      "85. Deduction in respect of royalty income of authors of certain books or patent holders.",
      "See also rebate calculations under section 87 and section 88."
    ]
  },
  "section-86.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "AOP & BOI INCOME PROVISIONS",
    sectionTitle: "Section 86 - Share of Member in AOP / BOI",
    title: "Income Tax Act - Section 86 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 86 ITA",
    date: "01/07/2026",
    pdfSize: "125 kb",
    pdfLink: "local-download",
    content: [
      "86. Share of member of an association of persons or body of individuals in the income of the association or body."
    ]
  },
  "section-87.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "TAX REBATES",
    sectionTitle: "Section 87 - Rebate of Income-Tax",
    title: "Income Tax Act - Section 87 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 87 ITA",
    date: "01/07/2026",
    pdfSize: "115 kb",
    pdfLink: "local-download",
    content: [
      "87. Rebate of income-tax in case of certain individuals under section 88."
    ]
  },
  "section-88.aspx": {
    chapter: "CHAPTER IV-E",
    chapterTitle: "PROVIDENT FUND & INSURANCE REBATES",
    sectionTitle: "Section 88 - Rebate on Life Insurance & PF Contributions",
    title: "Income Tax Act - Section 88 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 88 ITA",
    date: "01/07/2026",
    pdfSize: "130 kb",
    pdfLink: "local-download",
    content: [
      "88. Rebate on life insurance premia, contribution to provident fund, etc."
    ]
  },
  "section-10.aspx": {
    chapter: "CHAPTER III",
    chapterTitle: "INCOMES WHICH DO NOT FORM PART OF TOTAL INCOME",
    sectionTitle: "Section 10 - Exempted Incomes",
    title: "Income Tax Act - Section 10 Exemptions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 10 ITA",
    date: "01/07/2026",
    pdfSize: "160 kb",
    pdfLink: "local-download",
    content: [
      "10. In computing the total income of a previous year of any person, any income falling within any of the clauses of Section 10 shall not be included.",
      "Cross reference: section 11 and section 82."
    ]
  },
  "section-11.aspx": {
    chapter: "CHAPTER III",
    chapterTitle: "CHARITABLE & RELIGIOUS TRUSTS",
    sectionTitle: "Section 11 - Income from Property Held for Charitable / Religious Purposes",
    title: "Income Tax Act - Section 11 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 11 ITA",
    date: "01/07/2026",
    pdfSize: "155 kb",
    pdfLink: "local-download",
    content: [
      "11. Income from property held for charitable or religious purposes shall not be included in the total income of the previous year of the person in receipt of the income.",
      "Cross reference: section 10 and section 84."
    ]
  },
  "section-224.aspx": {
    chapter: "CHAPTER XII-FA",
    chapterTitle: "INVESTMENT FUNDS TAXATION",
    sectionTitle: "Section 224 - Provisions Relating to Investment Funds",
    title: "Income Tax Act - Section 224 Provisions",
    authority: "INCOME TAX DEPARTMENT",
    department: "CBDT DIRECTIVES",
    office: "GOVERNMENT OF INDIA",
    location: "New Delhi",
    notificationNo: "Section 224 ITA",
    date: "01/07/2026",
    pdfSize: "140 kb",
    pdfLink: "local-download",
    content: [
      "224. Special provisions relating to income of investment funds and holders of units in such funds under section 83."
    ]
  },
  "60353.aspx": {
    pdfSize: "147 kb",
    pdfLink: "local-download",
    title: "Foreign Exchange Management (Deposit) (Sixth Amendment) Regulations, 2026",
    authority: "RESERVE BANK OF INDIA",
    department: "FOREIGN EXCHANGE DEPARTMENT",
    office: "CENTRAL OFFICE",
    location: "Mumbai 400 001",
    notificationNo: "Notification No. FEMA 5(R)(6)/2026-RB",
    date: "June 18, 2026",
    content: [
      "In exercise of the powers conferred by sub-section (2) of section 6 and sub-section (2) of section 47 of the Foreign Exchange Management Act, 1999 (42 of 1999), the Reserve Bank of India makes the following amendment in the Foreign Exchange Management (Deposit) Regulations, 2016 (Notification No. FEMA 5 (R)/2016-RB dated April 01, 2016) (hereinafter referred to as 'the principal regulations'), namely:-",
      "1. Short Title and Commencement: -",
      "(i) These regulations may be called the Foreign Exchange Management (Deposit) (Sixth Amendment) Regulations, 2026.",
      "(ii) They shall come into force from the date of their publication in the Official Gazette.",
      "2. In the principal regulations, in regulation 2, after clause (v), the following shall be inserted namely:-",
      "“(v-a) ‘International Financial Services Centre’ or ‘IFSC’ shall have the same meaning as assigned to it in clause (g) of section 3 of the International Financial Services Centres Authority Act, 2019 (50 of 2019).”",
      "3. In the principal regulations, the sub-regulation (4) of regulation 5, shall be substituted by the following namely:-",
      "“Any person resident outside India may open, hold and maintain with an authorised dealer in India or its branch outside India (including in an IFSC in India), a Special Non-Resident Rupee Account (SNRR account), specified in Schedule 4.”",
      "4. In the principal regulations, in Schedule 1, in paragraph 3, after clause (j), the following shall be inserted namely:-",
      "“(k) Transfer from NRO account within the limit specified in Regulation 4 of Foreign Exchange Management (Remittance of Assets) Regulations, 2016.”",
      "5. In the principal regulations, in Schedule 3, in sub-paragraph (B) of paragraph 3, after clause (iv), the following shall be inserted namely:-",
      "“(v) Transfer to NRE or SNRR account within the limit specified in Regulation 4 of Foreign Exchange Management (Remittance of Assets) Regulations, 2016.”",
      "6. In the principal regulations, in Schedule 4, the existing paragraph 1 shall be substituted by the following namely:-",
      "A person resident outside India may open a Special Non-Resident Rupee Account (SNRR account), with an authorised dealer in India or its branch outside India (including in an IFSC in India), for the purpose of putting through permissible current and capital account transactions with a person resident in India in accordance with the rules and regulations framed under the Act, and for putting through any bona fide transaction with a person resident outside India.",
      "7. In the principal regulations, in Schedule 4, the existing paragraphs 2,5,6,7,8 shall be deleted.",
      "8. In the principal regulations, in Schedule 4, the existing paragraph 10 shall be substituted by the following namely:-",
      "“Transfer from NRO account to SNRR account shall be in accordance with the Schedule 3 of these regulations.”",
      "9. In the principal regulations, in schedule 4, after paragraph 15, the following shall be inserted namely:-",
      "“16. Transactions between persons resident outside India involving the SNRR accounts, which may not be subject to compliance under the Act, or the Rules and Regulations framed thereunder, are to be effected by the AD bank based on instructions/mandate from the account holder that shall indicate the underlying purpose of the transfer.”",
      "(N Senthil Kumar)\nChief General Manager"
    ]
  }
};

const BulletinDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bulletin, setBulletin] = useState(null);

  useEffect(() => {
    // Clean key from parameter
    let cleanId = id ? id.replace(/^(pdf-document-)+/g, '').replace(/(\.aspx)+$/g, '.aspx') : '';
    let customDetail = bulletinDetailsMap[cleanId] || bulletinDetailsMap[id];

    if (!customDetail) {
      // Fallback search in bulletinsData
      const found = bulletinsData.find(item => item.link.includes(cleanId) || item.link.includes(id));
      if (found) {
        customDetail = {
          pdfSize: "145 kb",
          pdfLink: "local-download",
          title: found.title,
          authority: "GOVERNMENT OF INDIA / REGULATORY AUTHORITY",
          department: found.category || "FINANCIAL / LEGAL DEPARTMENT",
          office: "CENTRAL OFFICE",
          location: "New Delhi / Mumbai",
          notificationNo: found.no,
          date: found.date,
          content: [
            `Official publication regarding ${found.title}.`,
            `Reference Number: ${found.no}`,
            `Published Date: ${found.date}`,
            `Category: ${found.category}`,
            "For full official gazette copy and statutory guidelines, please refer to section 82 and section 83."
          ]
        };
      }
    }

    if (!customDetail) {
      // Generic default if no matching item found
      customDetail = {
        pdfSize: "150 kb",
        pdfLink: "local-download",
        title: `Bulletin Detail (${cleanId || id})`,
        authority: "RESERVE BANK OF INDIA / REGULATORY BODY",
        department: "FINANCIAL DEPARTMENT",
        office: "CENTRAL OFFICE",
        location: "Mumbai",
        notificationNo: `Ref: ${cleanId || id}`,
        date: new Date().toLocaleDateString('en-GB'),
        content: [
          "Information for this bulletin has been recorded under official regulatory documentation.",
          "Please verify statutory details with the official gazette publication under section 82 and section 84."
        ]
      };
    }

    setBulletin(customDetail);
  }, [id]);

  const handleClose = () => {
    if (window.history.length > 1) {
      window.close();
    } else {
      navigate(-1);
    }
  };

  const handleDownloadPDF = () => {
    if (!bulletin) return;
    
    const docTitle = bulletin.title || 'Official_Regulatory_Document';
    const filename = `${docTitle.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 35)}.pdf`;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>${docTitle}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; color: #111; line-height: 1.6; }
          .header { text-align: center; border-bottom: 2px solid #0F4C81; padding-bottom: 15px; margin-bottom: 25px; }
          .authority { font-size: 16px; font-weight: bold; text-transform: uppercase; }
          .title { font-size: 18px; font-weight: bold; color: #0F4C81; margin: 20px 0; }
          .meta { font-size: 13px; color: #555; margin-bottom: 20px; }
          .content p { margin-bottom: 14px; text-align: justify; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #999; padding: 8px; font-size: 12px; }
          th { background-color: #f0f0f0; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="authority">${bulletin.authority || 'GOVERNMENT OF INDIA / REGULATORY BODY'}</div>
          <div>${bulletin.department || ''}</div>
          <div>${bulletin.office || ''}</div>
          <div>${bulletin.location || ''}</div>
        </div>
        <div class="meta">
          <strong>Ref No:</strong> ${bulletin.notificationNo || ''}<br/>
          <strong>Date:</strong> ${bulletin.date || ''}
        </div>
        <div class="title">${bulletin.title || ''}</div>
        <div class="content">
          ${(bulletin.content || []).map(p => `<p>${p}</p>`).join('')}
        </div>
        ${bulletin.tableData ? `
          <h3>Table Data</h3>
          <table>
            <thead><tr><th>Sl. No.</th><th>Person</th><th>Due date</th></tr></thead>
            <tbody>
              ${bulletin.tableData.map(r => `<tr><td>${r.slNo}</td><td>${r.person}</td><td>${r.dueDate}</td></tr>`).join('')}
            </tbody>
          </table>
        ` : ''}
      </body>
      </html>
    `;

    // 1. Direct local file download trigger
    const blob = new Blob([htmlContent], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.href = blobUrl;
    downloadAnchor.download = filename;
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
    URL.revokeObjectURL(blobUrl);

    // 2. Open printable viewer window locally
    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.write(htmlContent);
      printWin.document.close();
      setTimeout(() => {
        printWin.print();
      }, 500);
    }
  };

  const renderTextWithSectionLinks = (text) => {
    if (!text) return null;
    const parts = text.split(/(section\s+[0-9a-zA-Z()/]+)/gi);
    return parts.map((part, index) => {
      if (/^section\s+[0-9a-zA-Z()/]+/i.test(part)) {
        const secClean = part.replace(/^section\s+/i, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
        const targetUrl = `/detail/section-${secClean}.aspx`;
        return (
          <a
            key={index}
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0056b3', textDecoration: 'underline', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  if (!bulletin) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading document...</div>;
  }

  return (
    <div style={{ 
      backgroundColor: '#0F4C81', 
      minHeight: '100vh', 
      padding: '20px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      fontFamily: 'Arial, Helvetica, sans-serif'
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '1050px', 
        backgroundColor: '#FFFFFF', 
        borderRadius: '6px', 
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        position: 'relative'
      }}>
        
        {/* Red Circular Close Button (X) at Top Right */}
        <button
          onClick={handleClose}
          title="Close Window"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: '#D9534F',
            color: '#FFFFFF',
            border: 'none',
            fontWeight: 'bold',
            fontSize: '14px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
            zIndex: 10
          }}
        >
          ✕
        </button>

        {/* Document Header & Body */}
        <div style={{ padding: '35px 45px', color: '#111', lineHeight: '1.6', fontSize: '14px' }}>
          
          {bulletin.chapter && (
            <div style={{ fontWeight: 'bold', fontSize: '18px', textTransform: 'uppercase', marginBottom: '2px', color: '#000' }}>
              {bulletin.chapter}
            </div>
          )}
          {bulletin.chapterTitle && (
            <div style={{ fontWeight: 'bold', fontSize: '16px', textTransform: 'uppercase', marginBottom: '20px', color: '#000' }}>
              {bulletin.chapterTitle}
            </div>
          )}

          {bulletin.sectionTitle && (
            <div style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '14px', color: '#111' }}>
              {bulletin.sectionTitle}
            </div>
          )}

          {bulletin.authority && !bulletin.chapter && (
            <>
              <div style={{ fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>
                {bulletin.authority}
              </div>
              <div style={{ fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>
                {bulletin.department}
              </div>
              <div style={{ fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>
                {bulletin.office}
              </div>
              <div style={{ fontWeight: 'bold', marginBottom: '15px' }}>
                {bulletin.location}
              </div>
              <div style={{ fontWeight: 'bold', marginBottom: '6px' }}>
                {bulletin.notificationNo}
              </div>
              <div style={{ marginBottom: '20px', color: '#333' }}>
                {bulletin.date}
              </div>
            </>
          )}

          {!bulletin.chapter && (
            <div style={{ fontWeight: 'bold', fontSize: '15px', marginBottom: '20px' }}>
              {bulletin.title}
            </div>
          )}

          {/* Associated PDF Attachment Banner with Direct Local Download */}
          <div style={{
            marginBottom: '24px',
            padding: '14px 18px',
            backgroundColor: '#F8F9FA',
            border: '1px solid #E0E0E0',
            borderLeft: '4px solid #D9534F',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>📄</span>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#222' }}>
                  Official PDF Document Attachment
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                  {bulletin.pdfSize ? `File Size: ${bulletin.pdfSize}` : 'Official Regulatory Copy (PDF)'}
                </div>
              </div>
            </div>
            <button
              onClick={handleDownloadPDF}
              style={{
                backgroundColor: '#D9534F',
                color: '#FFFFFF',
                padding: '9px 18px',
                borderRadius: '4px',
                border: 'none',
                fontWeight: 'bold',
                fontSize: '13px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#C9302C'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#D9534F'}
            >
              📥 Download / View PDF
            </button>
          </div>

          {/* Document Content Paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {bulletin.content && bulletin.content.map((paragraph, idx) => (
              <p key={idx} style={{ margin: 0, textAlign: 'justify', whiteSpace: 'pre-line', color: '#222' }}>
                {renderTextWithSectionLinks(paragraph)}
              </p>
            ))}
          </div>

          {/* Structured Table */}
          {bulletin.tableData && bulletin.tableData.length > 0 && (
            <div style={{ marginTop: '25px', overflowX: 'auto' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>Table</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #999', fontSize: '13px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F0F0F0' }}>
                    <th style={{ border: '1px solid #999', padding: '8px', textAlign: 'left', width: '10%' }}>Sl. No.</th>
                    <th style={{ border: '1px solid #999', padding: '8px', textAlign: 'left', width: '65%' }}>Person</th>
                    <th style={{ border: '1px solid #999', padding: '8px', textAlign: 'left', width: '25%' }}>Due date</th>
                  </tr>
                </thead>
                <tbody>
                  {bulletin.tableData.map((row, idx) => (
                    <tr key={idx}>
                      <td style={{ border: '1px solid #999', padding: '8px', verticalAlign: 'top' }}>{row.slNo}</td>
                      <td style={{ border: '1px solid #999', padding: '8px', verticalAlign: 'top' }}>
                        {renderTextWithSectionLinks(row.person)}
                      </td>
                      <td style={{ border: '1px solid #999', padding: '8px', verticalAlign: 'top' }}>{row.dueDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {/* Official Government Links & Forms (Opens directly on official government websites) */}
          <div style={{ marginTop: '30px', padding: '16px', backgroundColor: '#F0F4F8', border: '1px solid #D0D7DE', borderRadius: '6px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '10px', color: '#0F4C81' }}>
              🏛️ Official Government Statutory Links & E-Filing Forms
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="https://eportal.incometax.gov.in" target="_blank" rel="noopener noreferrer" style={{ padding: '6px 14px', backgroundColor: '#0F4C81', color: '#FFF', borderRadius: '4px', textDecoration: 'none', fontSize: '12px', fontWeight: 'bold' }}>
                Income Tax E-Filing Portal ↗
              </a>
              <a href="https://www.mca.gov.in" target="_blank" rel="noopener noreferrer" style={{ padding: '6px 14px', backgroundColor: '#0F4C81', color: '#FFF', borderRadius: '4px', textDecoration: 'none', fontSize: '12px', fontWeight: 'bold' }}>
                MCA Statutory Portal ↗
              </a>
              <a href="https://www.gst.gov.in" target="_blank" rel="noopener noreferrer" style={{ padding: '6px 14px', backgroundColor: '#0F4C81', color: '#FFF', borderRadius: '4px', textDecoration: 'none', fontSize: '12px', fontWeight: 'bold' }}>
                GST Official Portal ↗
              </a>
              <a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" style={{ padding: '6px 14px', backgroundColor: '#0F4C81', color: '#FFF', borderRadius: '4px', textDecoration: 'none', fontSize: '12px', fontWeight: 'bold' }}>
                RBI Regulatory Portal ↗
              </a>
              <a href="https://www.epfindia.gov.in" target="_blank" rel="noopener noreferrer" style={{ padding: '6px 14px', backgroundColor: '#0F4C81', color: '#FFF', borderRadius: '4px', textDecoration: 'none', fontSize: '12px', fontWeight: 'bold' }}>
                EPFO Official Portal ↗
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default BulletinDetailPage;
