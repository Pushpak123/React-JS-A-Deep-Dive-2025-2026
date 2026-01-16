import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readAllLeads } from './LeadService';

export default function ReadAll() {

  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);

  const [searchBy, setSearchBy] = useState('name');
  const [nameAscOrder, setNameAscOrder] = useState(true);
  const [mobileAscOrder, setMobileAscOrder] = useState(true);
  const [emailAscOrder, setEmailAscOrder] = useState(true);
  const [statusAscOrder, setStatusAscOrder] = useState(true);

  // 🔹 Load all leads
  useEffect(() => {
    readAllLeads()
      .then(res => {
        setLeads(res.data);            // ✅ FIXED
        setFilteredLeads(res.data);    // ✅ FIXED
      })
      .catch(console.log);
  }, []);

  // 🔹 Sorting helpers
  const sortByName = () => {
    const list = [...filteredLeads];
    list.sort((a, b) =>
      nameAscOrder
        ? a.name?.localeCompare(b.name)
        : b.name?.localeCompare(a.name)
    );
    setNameAscOrder(!nameAscOrder);
    setFilteredLeads(list);
  };

  const sortByMobile = () => {
    const list = [...filteredLeads];
    list.sort((a, b) =>
      mobileAscOrder
        ? a.mobileNumber - b.mobileNumber
        : b.mobileNumber - a.mobileNumber
    );
    setMobileAscOrder(!mobileAscOrder);
    setFilteredLeads(list);
  };

  const sortByEmail = () => {
    const list = [...filteredLeads];
    list.sort((a, b) =>
      emailAscOrder
        ? a.email?.localeCompare(b.email)
        : b.email?.localeCompare(a.email)
    );
    setEmailAscOrder(!emailAscOrder);
    setFilteredLeads(list);
  };

  const sortByStatus = () => {
    const list = [...filteredLeads];
    list.sort((a, b) =>
      statusAscOrder
        ? a.status?.localeCompare(b.status)
        : b.status?.localeCompare(a.status)
    );
    setStatusAscOrder(!statusAscOrder);
    setFilteredLeads(list);
  };

  // 🔹 Search logic
  const searchRecords = (text) => {
    const keyword = text.toLowerCase();
    const list = leads.filter(lead => {
      if (searchBy === 'name')
        return lead.name?.toLowerCase().includes(keyword);

      if (searchBy === 'mobileNumber')
        return lead.mobileNumber?.toString().includes(text);

      if (searchBy === 'email')
        return lead.email?.toLowerCase().includes(keyword);

      if (searchBy === 'status')
        return lead.status?.toLowerCase().includes(keyword);

      return false;
    });

    setFilteredLeads(list);
  };

  return (
    <>
      <h2>All Leads</h2>

      Search By:&nbsp;
      <select onChange={e => setSearchBy(e.target.value)}>
        <option value="name">Name</option>
        <option value="mobileNumber">Mobile Number</option>
        <option value="email">Email</option>
        <option value="status">Status</option>
      </select>
      &nbsp;
      <input
        type="text"
        placeholder="Search..."
        onChange={e => searchRecords(e.target.value)}
      />

      <br /><br />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>#</th>
            <th><a href="#" onClick={sortByName}>Name</a></th>
            <th><a href="#" onClick={sortByMobile}>Mobile</a></th>
            <th><a href="#" onClick={sortByEmail}>Email</a></th>
            <th><a href="#" onClick={sortByStatus}>Status</a></th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead, index) => (
              <tr key={lead.leadId}> {/* ✅ FIXED */}
                <td>{index + 1}</td>
                <td>{lead.name}</td>
                <td>{lead.mobileNumber}</td>
                <td>{lead.email}</td>
                <td>{lead.status}</td>
                <td>
                  <Link to={`/changeStatus/${lead.leadId}`}>
                    Change Status
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" align="center">No Records Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
