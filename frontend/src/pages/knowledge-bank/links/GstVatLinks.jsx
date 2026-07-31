import React from 'react';
import { Link } from 'react-router-dom';

const GstVatLinks = () => {
  const tableData = [
    { no: "01.", state: "Andaman and Nicobar Islands", url: "https://andaman.nic.in/", label: "www.andaman.nic.in" },
    { no: "02.", state: "Andhra Pradesh", url: "https://apct.gov.in/GSTPortal/Ap_index.aspx", label: "www.apct.gov.in" },
    { no: "03.", state: "Arunachal Pradesh", url: "https://aruntax.nic.in/gst_notification_ar.html", label: "www.aruntax.nic.in" },
    { no: "04.", state: "Assam", url: "https://comtax.assam.gov.in/information-services/gst", label: "www.tax.assam.gov.in" },
    { no: "05.", state: "Bihar", url: "https://state.bihar.gov.in/", label: "www.biharcommercialtax.gov.in" },
    { no: "06.", state: "Chandigarh", url: "http://etdut.gov.in/ExciseOnline/index.html", label: "www.etdut.gov.in" },
    { no: "07.", state: "Chhattisgarh", url: "https://gstcouncil.gov.in/node/3694", label: "www.comtax.cg.nic.in" },
    { no: "08.", state: "Dadra and Nagar Haveli", url: "https://swp.dddgov.in/vat-and-gst-dnhdd", label: "www.dnhctd.gov.in" },
    { no: "09.", state: "Daman and Diu", url: "https://swp.dddgov.in/vat-and-gst-dnhdd", label: "https://swp.dddgov.in/vat-and-gst-dnhdd" },
    { no: "10.", state: "Delhi", url: "http://www.dvat.gov.in/", label: "www.dvat.gov.in" },
    { no: "11.", state: "Goa", url: "https://goagst.gov.in/", label: "www.goagst.gov.in/comtax_start.html" },
    { no: "12.", state: "Gujarat", url: "https://commercialtax.gujarat.gov.in/vatwebsite/home/home.jsp", label: "www.commercialtax.gujarat.gov.in" },
    { no: "13.", state: "Haryana", url: "https://haryanatax.gov.in/HEX/appmanager/HexPortal/HaryanaExcise", label: "www.haryanatax.com" },
    { no: "14.", state: "Himachal Pradesh", url: "https://www.hptax.gov.in/", label: "https://www.hptax.gov.in" },
    { no: "15.", state: "Jammu and Kashmir", url: "https://jkcomtax.gov.in/gst.html", label: "www.jkcomtax.gov.in" },
    { no: "16.", state: "Jharkhand", url: "https://ctax.jharkhand.gov.in/gst", label: "www.jharkhandcomtax.gov.in" },
    { no: "17.", state: "Karnataka", url: "https://gstcouncil.gov.in/node/3793", label: "www.ctax.kar.nic.in" },
    { no: "18.", state: "Kerala", url: "https://gstcouncil.gov.in/", label: "www.keralataxes.gov.in" },
    { no: "19.", state: "Lakshadweep", url: "https://lakshadweep.gov.in/", label: "www.lakshadweep.nic.in" },
    { no: "20.", state: "Madhya Pradesh", url: "https://dsel.education.gov.in/node/2917", label: "www.gstcouncil.gov.in/states/madhya-pradesh" },
    { no: "21.", state: "Maharashtra", url: "https://mahagst.gov.in/en/log-e-services", label: "www.mahavat.gov.in" },
    { no: "22.", state: "Manipur", url: "https://manipurvat.gov.in/", label: "www.manipurvat.gov.in" },
    { no: "23.", state: "Meghalaya", url: "http://meggst.gov.in/", label: "www.megvat.gov.in" },
    { no: "24.", state: "Mizoram", url: "http://zotax.nic.in/", label: "www.zotax.nic.in" },
    { no: "25.", state: "Nagaland", url: "http://nagalandtax.nic.in/taxrates.asp", label: "www.nagalandtax.nic.in" },
    { no: "26.", state: "Orissa", url: "https://odishatax.gov.in/", label: "www.odishatax.gov.in" },
    { no: "27.", state: "Puducherry", url: "https://vat.py.gov.in/e-returns/", label: "www.gst.puducherry.gov.in" },
    { no: "28.", state: "Punjab", url: "https://taxation.punjab.gov.in/", label: "www.pextax.com" },
    { no: "29.", state: "Rajasthan", url: "http://rajtax.gov.in/", label: "www.rajtax.gov.in" },
    { no: "30.", state: "Sikkim", url: "https://sikkim.gov.in/departments/finance-revenue-expenditure-department/commercial-tax-division", label: "www.sikkimtax.gov.in" },
    { no: "31.", state: "Tamil Nadu", url: "https://tnvat.tn.gov.in/ctdportal//gstservices.jsp", label: "www.tnvat.gov.in" },
    { no: "32.", state: "Tripura", url: "https://gstcouncil.gov.in/hi/node/3751", label: "www.tripurataxes.nic.in" },
    { no: "33.", state: "Telangana", url: "https://www.tgct.gov.in/tgportal/", label: "www.tgct.gov.in/tgportal/" },
    { no: "34.", state: "Uttarakhand", url: "http://comtax.uk.gov.in/", label: "www.comtax.uk.gov.in" },
    { no: "35.", state: "Uttar Pradesh", url: "http://comtax.up.nic.in/", label: "www.comtax.up.nic.in" },
    { no: "36.", state: "West Bengal", url: "https://comtax.wb.gov.in/", label: "www.wbcomtax.nic.in" },
  ];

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
            GST/VAT LINKS
          </h2>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse', 
            border: '1px solid #DEE2E6',
            fontSize: '14px'
          }}>
            <thead>
              <tr>
                <th style={{ padding: '12px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA', textAlign: 'left', width: '80px' }}>
                  <strong>S. No.</strong>
                </th>
                <th style={{ padding: '12px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA', textAlign: 'left' }}>
                  <strong>State</strong>
                </th>
                <th style={{ padding: '12px', border: '1px solid #DEE2E6', backgroundColor: '#F8F9FA', textAlign: 'left' }}>
                  <strong>Website</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index} style={{ backgroundColor: '#FFF', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#F5F5F5'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#FFF'}>
                  <td style={{ padding: '12px', border: '1px solid #DEE2E6', color: '#444' }}>
                    {row.no}
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #DEE2E6', color: '#444' }}>
                    {row.state}
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #DEE2E6' }}>
                    <a 
                      href={row.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: '#1E5894', textDecoration: 'none' }}
                      onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
                      onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                    >
                      {row.label}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default GstVatLinks;
