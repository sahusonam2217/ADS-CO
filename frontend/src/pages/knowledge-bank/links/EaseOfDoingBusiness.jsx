import React from 'react';

const EaseOfDoingBusiness = () => {
  const sections = [
    {
      title: "Income Taxation",
      links: [
        { name: "Income Tax Return File", url: "https://eportal.incometax.gov.in/iec/foservices/#/login" },
        { name: "Pay Taxes For Income Tax & TDS", url: "https://eportal.incometax.gov.in/iec/foservices/#/e-pay-tax-prelogin/user-details" },
        { name: "Know Your PAN", url: "https://incometaxindia.gov.in/Pages/tax-services/online-pan-verification.aspx" },
        { name: "Challan Status Enquiry", url: "https://incometaxindia.gov.in/Pages/tax-services/challan-status.aspx" },
        { name: "Status Of Refund", url: "https://tin.tin.nsdl.com/oltas/refundstatuslogin.html" },
        { name: "Status Of Quarterly TDS Return", url: "https://onlineservices.tin.egov-nsdl.com/TIN/JSP/tds/linktoUnAuthorizedInput.jsp" },
        { name: "E-payment of Taxes", url: "https://onlineservices.tin.egov-nsdl.com/etaxnew/tdsnontds.jsp" },
        { name: "Income Tax Assesse Login", url: "https://eportal.incometax.gov.in/iec/foservices/#/login" },
        { name: "PAN (from Name & DOB) Verify", url: "https://incometaxindiaefiling.gov.in/e-Filing/Services/KnowYourPanLink.html" },
        { name: "Status of Tax Refund", url: "https://tin.tin.nsdl.com/oltas/refundstatuslogin.html" },
        { name: "ITR-V Receipt Status", url: "https://www.incometax.gov.in/iec/foportal/help/how-to-know-the-itr-status" },
        { name: "Know Your AO", url: "https://www.incometax.gov.in/iec/foportal/help/know-ao" },
        { name: "Online New PAN Application/ Correction of PAN", url: "https://tin.tin.nsdl.com/pan/correction.html" },
        { name: "TAN Login", url: "https://www.tdscpc.gov.in/app/login.xhtml" },
        { name: "OLTAS Challan Status", url: "https://tin.tin.nsdl.com/oltas/index.html" },
        { name: "Verify Form 16A", url: "https://onlineservices.tin.egov-nsdl.com/TIN/JSP/form16A/LinkToUnauthorizedView.jsp" },
        { name: "Verify Form 16", url: "https://onlineservices.tin.egov-nsdl.com/TIN/JSP/form16/LinkToUnauthorizedView.jsp" },
        { name: "Know TAN", url: "https://www.incometax.gov.in/iec/foportal/help/know-tan" },
        { name: "Online TAN Application", url: "https://tin.tin.nsdl.com/tan/form49B.html" },
        { name: "Online TAN Correction", url: "https://tin.tin.nsdl.com/tan/ChangeRequest.html" },
        { name: "Tax E-Filing", url: "https://www.incometax.gov.in/iec/foportal/" }
      ]
    },
    {
      title: "Service Taxation",
      links: [
        { name: "E-payment of Service Tax/ Excise", url: "https://www.cbic.gov.in/entities/cbic-content-mst/NjU2MA%3D%3D" },
        { name: "Know Challan Status", url: "https://traffic.delhipolice.gov.in/check-noc-status" },
        { name: "Assesse Search (Code based)", url: "https://www.cbic.gov.in/entities/cbic-content-mst/NjU2MQ%3D%3D" },
        { name: "Assesse Login", url: "https://itat.gov.in/efiling/asselogin" },
        { name: "Automation of Central Excise and Service Tax", url: "https://cbic-gst.gov.in/aces/aces.html" },
        { name: "Service Tax E-Payment", url: "https://cbic-gst.gov.in/aces/aces.html" }
      ]
    },
    {
      title: "Corporate Affairs - Ministry of Corporate Affairs",
      links: [
        { name: "Know Your TAN", url: "https://www.incometax.gov.in/iec/foportal/help/know-tan" },
        { name: "Verify Co. Master Data", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "MCA Login", url: "http://www.mca.gov.in/mcafoportal/" },
        { name: "Find CIN", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "Check Co./LLP Name", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "View Public Documents", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "Calculate Fee", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "Verify DIN-PAN Details of Directors", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "Verify Digitally Signed Certificate", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "Track Payment Status", url: "http://www.mca.gov.in/mcafoportal/login.do" },
        { name: "Get Certified copies", url: "http://www.mca.gov.in/mcafoportal/login.do" }
      ]
    },
    {
      title: "Human Resources / Industrial Relations",
      links: [
        { 
          name: "The Employees' State Insurance", 
          subLinks: [
            { name: "Employer Login", url: "https://www.epfindia.gov.in/site_en/For_Employers.php?id=sm1_index" },
            { name: "Employees State Insurance Corporation", url: "https://www.esic.gov.in/" }
          ]
        },
        { 
          name: "Provident Fund", 
          subLinks: [
            { name: "Employer Login", url: "https://www.epfindia.gov.in/site_en/For_Employers.php" },
            { name: "Know PF Claim Status", url: "https://passbook.epfindia.gov.in/MemberPassBook/login" },
            { name: "Know PF Balance", url: "https://passbook.epfindia.gov.in/MemberPassBook/Login.jsp" },
            { name: "Employee Registration", url: "https://www.epfindia.gov.in/site_en/For_Employees.php" },
            { name: "Pensioners’ Portal", url: "http://pensionersportal.gov.in/" },
            { name: "Employee Provident Fund.", url: "http://epfindia.gov.in/site_en/" }
          ]
        },
        { name: "Labour Department.", url: "https://labour.gov.in/" }
      ]
    },
    {
      title: "VAT",
      links: [
        { name: "GST Return File", url: "https://services.gst.gov.in/services/login" },
        { name: "GST", url: "https://payment.gst.gov.in/payment/" },
        { name: "Service Tax/ Excise", url: "https://cbic-gst.gov.in/" },
        { name: "Delhi VAT", url: "https://dvat.gov.in/NewWebsite/IndexPage.html" },
        { name: "Maharashtra VAT", url: "https://mahagst.gov.in/en/form/1" },
        { name: "Andaman and Nicobar Islands VAT", url: "https://southandaman.nic.in/notice/anivat-rules-2020/" },
        { name: "Andhra Pradesh VAT", url: "https://www.tgct.gov.in/portal/home.html" },
        { name: "Arunachal Pradesh VAT", url: "https://aruntax.nic.in/arunachalefil/login.aspx" },
        { name: "Assam VAT", url: "https://commercialtax.assam.gov.in/Portal/loginController/loadLogin" },
        { name: "Bihar VAT", url: "http://www.biharcommercialtax.gov.in/" },
        { name: "Chandigarh VAT", url: "http://etdut.gov.in/ExciseOnline/index.html" },
        { name: "Chhattisgarh VAT", url: "https://comtax.cg.nic.in/" },
        { name: "Dadra and Nagar Haveli VAT", url: "http://www.dnhctd.gov.in/" },
        { name: "Daman and Diu VAT", url: "http://www.ddvat.gov.in/" },
        { name: "Goa VAT", url: "https://vat.goa.gov.in/comtaxeservices/" },
        { name: "Gujarat VAT", url: "https://commercialtax.gujarat.gov.in/vatwebsite/home/home.jsp" },
        { name: "Haryana VAT", url: "https://haryanatax.gov.in/HEX/appmanager/HexPortal/HaryanaExcise" },
        { name: "Himachal Pradesh VAT", url: "https://www.hptax.gov.in/" },
        { name: "Jammu and Kashmir VAT", url: "https://jkcomtax.gov.in/SROTAXES/Pages/Admin/AdminLogin.aspx" },
        { name: "Jharkhand VAT", url: "https://jharkhand.mygov.in/en/group/department-commercial-taxes" },
        { name: "Karnataka VAT", url: "https://vat.kar.nic.in/vat2/" },
        { name: "Kerala VAT", url: "http://keralataxes.gov.in/" },
        { name: "Lakshadweep VAT", url: "https://lakshadweep.gov.in/" },
        { name: "Madhya Pradesh VAT", url: "https://mptax.mp.gov.in/mpvatweb/" },
        { name: "Manipur VAT", url: "http://www.manipurvat.gov.in/" },
        { name: "Meghalaya VAT", url: "http://meggst.gov.in/" },
        { name: "Mizoram VAT", url: "http://zotax.nic.in/" },
        { name: "Nagaland VAT", url: "http://nagalandtax.nic.in/taxrates.asp" },
        { name: "Orissa VAT", url: "https://odishatax.gov.in/" },
        { name: "Puducherry VAT", url: "https://vat.py.gov.in/e-returns/" },
        { name: "Punjab VAT", url: "https://taxation.punjab.gov.in/vat16_20/users/login" },
        { name: "Rajasthan VAT", url: "http://rajtax.gov.in/vatweb/" },
        { name: "Sikkim VAT", url: "https://sikkim.gov.in/departments/finance-revenue-expenditure-department/commercial-tax-division" },
        { name: "Tamil Nadu VAT", url: "https://ctd.tn.gov.in/Portal/" },
        { name: "Tripura VAT", url: "https://taxes.tripura.gov.in/" },
        { name: "Uttarakhand VAT", url: "http://comtax.uk.gov.in/" },
        { name: "Uttar Pradesh VAT", url: "http://comtax.up.nic.in/" },
        { name: "West Bengal VAT", url: "https://egov.wbcomtax.gov.in/Return_14/index.jsp" }
      ]
    },
    {
      title: "Indian Ministries, Government Departments & Other Statutory Bodies",
      links: [
        { name: "Ministry of Finance", url: "https://financialservices.gov.in/beta/en" },
        { name: "Ministry of Information Technology", url: "https://meity.gov.in/" },
        { name: "Ministry of Law & Justice", url: "http://lawmin.gov.in/" },
        { name: "Ministry of Home Affairs", url: "https://mha.gov.in/" },
        { name: "Central Board of Direct Taxes", url: "http://incometaxindia.gov.in/Pages/default.aspx" },
        { name: "Department of Company Affairs(MCA21)", url: "http://www.mca.gov.in/MCA21/" },
        { name: "Central Board of Excise & Custom", url: "https://en.wikipedia.org/wiki/Board_for_Industrial_and_Financial_Reconstruction" },
        { name: "Board of Industrial & Financial Reconstruction (BIFR)", url: "https://en.wikipedia.org/wiki/Board_for_Industrial_and_Financial_Reconstruction" },
        { name: "Customs, Excise and Service Tax Appellate Tribunal", url: "https://cestat.gov.in/" },
        { name: "Reserve Bank of India (RBI)", url: "https://www.rbi.org.in/" },
        { name: "Securities & Exchange Board of India (SEBI)", url: "http://www.sebi.gov.in/index.html" },
        { name: "National Stock Exchange (NSE)", url: "https://www.nseindia.com/" },
        { name: "Bombay Stock Exchange (BSE)", url: "http://www.bseindia.com/" },
        { name: "National Securities Depositories Ltd. (NSDL)", url: "http://www.nsdl.co.in/" },
        { name: "Central Depository Services (India) Ltd. (CDSL)", url: "http://www.cdslindia.com/" },
        { name: "Comptroller & Auditor General of India", url: "https://cag.gov.in/en" },
        { name: "Controller General of Accounts", url: "https://cga.nic.in/" },
        { name: "Supreme Court of India", url: "http://supremecourtofindia.nic.in/" },
        { name: "High Court, Delhi", url: "http://delhihighcourt.nic.in/" },
        { name: "High Court, Mumbai", url: "http://bombayhighcourt.nic.in/" },
        { name: "Credit Rating Information Services of India Ltd. (CRISIL)", url: "http://www.crisil.com/" },
        { name: "ICRA Ltd. (ICRA)", url: "http://www.icra.in/" },
        { name: "Credit Analysis & Research Ltd. (CARE)", url: "https://www.indiainfoline.com/company/care-ratings-ltd/summary" },
        { name: "Employees State Insurance Corporation", url: "http://esic.nic.in/" },
        { name: "Employee Provident Fund", url: "https://www.esic.gov.in/" },
        { name: "Labour Department", url: "https://labour.gov.in/" },
        { name: "Tax E-Filing", url: "https://www.incometax.gov.in/iec/foportal/" },
        { name: "Automation of Central Excise and Service Tax", url: "https://cbic-gst.gov.in/aces/aces.html" },
        { name: "Service Tax E-Payment", url: "https://cbic-gst.gov.in/aces/aces.html" }
      ]
    },
    {
      title: "Others",
      links: [
        { name: "E-Stamping - Verify Certificate", url: "https://www.shcilestamp.com/eStampIndia/VerifyCertificate.es?rDoAction=VerifyCert" },
        { name: "Property Registration (Delhi)", url: "https://doris.delhigovt.nic.in/" },
        { name: "Appointment for Property Registration (Delhi)", url: "https://dmnorthwest.delhi.gov.in/service/appointment-management-system-for-property-registration/" },
        { name: "Property Registration (Maharastra & Pune)", url: "https://efilingigr.maharashtra.gov.in/ereg/" },
        { name: "Indian Courts", url: "https://ecourts.gov.in/ecourts_home/" },
        { name: "Online Registration Delhi Shops & Establishments", url: "https://labourcis.nic.in/" },
        { name: "E-SLA of Delhi Government", url: "http://esla.delhi.gov.in/" },
        { name: "e-Aadhar", url: "https://eaadhaar.uidai.gov.in/" },
        { name: "E-file of Copyright Application", url: "http://copyright.gov.in/UserRegistration/frmLoginPage.aspx" }
      ]
    }
  ];

  // SVG for the pointing hand icon
  const HandIcon = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      width="16" 
      height="16" 
      fill="none" 
      stroke="#333" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      style={{ marginRight: '10px', flexShrink: 0, marginTop: '2px' }}
    >
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>
      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path>
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>
    </svg>
  );

  const renderLink = (link, index) => (
    <li key={index} style={{ marginBottom: '12px', display: 'flex', alignItems: 'flex-start' }}>
      <HandIcon />
      <div style={{ flex: 1 }}>
        {link.url ? (
          <a 
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              color: '#444', 
              textDecoration: 'none', 
              fontSize: '14px',
              lineHeight: '1.5'
            }}
            onMouseOver={(e) => e.target.style.color = '#1E5894'}
            onMouseOut={(e) => e.target.style.color = '#444'}
          >
            {link.name}
          </a>
        ) : (
          <span style={{ color: '#444', fontSize: '14px', lineHeight: '1.5' }}>
            {link.name}
          </span>
        )}
        
        {/* Render Nested SubLinks if they exist */}
        {link.subLinks && link.subLinks.length > 0 && (
          <ul style={{ listStyle: 'none', paddingLeft: '20px', marginTop: '10px', marginBottom: '0' }}>
            {link.subLinks.map((subLink, subIndex) => renderLink(subLink, subIndex))}
          </ul>
        )}
      </div>
    </li>
  );

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#FFF', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ 
          backgroundColor: '#F2F2F2', 
          border: '1px solid #E0E0E0', 
          padding: '15px', 
          textAlign: 'center',
          marginBottom: '20px'
        }}>
          <h2 style={{ 
            margin: 0, 
            color: '#1E5894', 
            fontSize: '18px', 
            fontWeight: 'normal',
            textTransform: 'uppercase'
          }}>
            EASE OF DOING BUSINESS
          </h2>
        </div>

        {/* Sections */}
        {sections.map((section, idx) => (
          <div key={idx} style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: '#1E5894', 
              fontSize: '16px', 
              borderBottom: '1px solid #CCC', 
              paddingBottom: '5px',
              marginBottom: '15px',
              fontWeight: 'bold'
            }}>
              {section.title}
            </h3>
            
            <ul style={{ 
              listStyle: 'none', 
              padding: 0, 
              margin: 0 
            }}>
              {section.links.map((link, index) => renderLink(link, index))}
            </ul>
          </div>
        ))}

      </div>
    </div>
  );
};

export default EaseOfDoingBusiness;
