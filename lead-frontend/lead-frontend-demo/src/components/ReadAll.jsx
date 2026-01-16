import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readAllLeads } from "./LeadService";

export default function ReadAll() {

  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [searchBy, setSearchBy] = useState("name");

   const [nameAscOrder, setNameAscOrder] = useState(true); 
    const [mobileNumberAscOrder, setMobileNumberAscOrder] = useState(true); 
    const [emailAscOrder, setEmailAscOrder] = useState(true); 
    const [statusAscOrder, setStatusAscOrder] = useState(true); 

  // 🔹 Load leads
  useEffect(() => {
    readAllLeads()
      .then(res => {
        console.log("RAW API RESPONSE 👉", res.data);

        let list = [];

        // ✅ Case 1: { leads: [] }
        if (Array.isArray(res.data?.leads)) {
          list = res.data.leads;
        }
        // ✅ Case 2: { leads: {0:{},1:{}} }
        else if (res.data?.leads && typeof res.data.leads === "object") {
          list = Object.values(res.data.leads);
        }
        // ✅ Case 3: [ {...}, {...} ]
        else if (Array.isArray(res.data)) {
          list = res.data;
        }

        console.log("FINAL LIST 👉", list);

        setLeads(list);
        setFilteredLeads(list);
      })
      .catch(err => console.error("API ERROR ❌", err));
  }, []);

  //sort
   const sortByName = () => { 
       var localLeads = [... filteredLeads]; 
       if(nameAscOrder){         
        setFilteredLeads(localLeads.sort((lead1, lead2) => lead1.name?.localeCompare(lead2.name))); 
       } 
       else{      
        setFilteredLeads(localLeads.sort((lead1, lead2) => lead2.name?.localeCompare(lead1.name))); 
       } 
      setNameAscOrder(!nameAscOrder); 
    } 
    const sortByEmail = () => { 
        var localLeads = [... filteredLeads]; 
       if(emailAscOrder){         
        setFilteredLeads(localLeads.sort((lead1, lead2) => lead1.email?.localeCompare(lead2.email))); 
       } 
       else{      
        setFilteredLeads(localLeads.sort((lead1, lead2) => lead2.email?.localeCompare(lead1.email))); 
       } 
      setEmailAscOrder(!emailAscOrder); 
    } 
    const sortByMobileNumber = () => { 
       var localLeads = [... filteredLeads]; 
       if(mobileNumberAscOrder){ 
        setFilteredLeads(localLeads.sort((lead1, lead2) => lead1.mobileNumber - lead2.mobileNumber)); 
       } 
       else{ 
        setFilteredLeads(localLeads.sort((lead2, lead1) => lead1.mobileNumber - lead2.mobileNumber)); 
       } 
      setMobileNumberAscOrder(!mobileNumberAscOrder); 
    } 
    const sortByStatus = () => { 
        var localLeads = [... filteredLeads]; 
       if(statusAscOrder){ 
        setFilteredLeads(localLeads.sort((lead1, lead2) => lead1.status?.localeCompare(lead2.status))); 
       } 
       else{ 
        setFilteredLeads(localLeads.sort((lead2, lead1) => lead1.status?.localeCompare(lead2.status))); 
       } 
      setStatusAscOrder(!statusAscOrder); 
    } 
  // 🔹 Search
  const searchRecords = (value) => {
    const keyword = value.toLowerCase();

    const result = leads.filter(lead => {
      if (searchBy === "name") return lead.name?.toLowerCase().includes(keyword);
      if (searchBy === "mobileNumber") return lead.mobileNumber?.toString().includes(value);
      if (searchBy === "email") return lead.email?.toLowerCase().includes(keyword);
      if (searchBy === "status") return lead.status?.toLowerCase().includes(keyword);
      return false;
    });

    setFilteredLeads(result);
  };

  return (
    <>
      <h2>All Leads</h2>

      <div style={{ marginBottom: "10px" }}>
        Search By:&nbsp;
        <select onChange={e => setSearchBy(e.target.value)}>
          <option value="name">Name</option>
          <option value="mobileNumber">Mobile</option>
          <option value="email">Email</option>
          <option value="status">Status</option>
        </select>
        &nbsp;
        <input
          type="text"
          placeholder="Search..."
          onChange={e => searchRecords(e.target.value)}
        />
      </div>

      <table border="1" width="100%">
        <thead>
          <tr>
            {/* <th>#</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th> */}
                <th>SNO</th> 
                    <th><a href="#" onClick={sortByName}>Name</a></th> 
                    <th><a href="#" onClick={sortByMobileNumber}>Mobile Number</a></th> 
                    <th><a href="#" onClick={sortByEmail}>Email Id</a></th> 
                    <th><a href="#" onClick={sortByStatus}>Status</a></th> 
                    <th>Change Status</th> 
          </tr>
        </thead>

        <tbody>
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead, index) => (
              <tr key={lead.leadId}>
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
              <td colSpan="6" align="center">
                No Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
