import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { readOneRead, updateLead } from './LeadService';

export default function ChangeStatus() {

  const { id } = useParams();         // ✅ FIXED
  const navigate = useNavigate();

  const [lead, setLead] = useState({
    name: '',
    mobileNumber: '',
    email: '',
    status: '',
    interactions: []
  });

  const [newInteraction, setNewInteraction] = useState({
    date: '',
    message: ''
  });

  useEffect(() => {
    readOneRead(id)                  // ✅ FIXED
      .then(res => setLead(res.data))
      .catch(console.log);
  }, [id]);

  const addNewInteraction = () => {
    setLead(prev => ({
      ...prev,
      interactions: [
        ...(prev.interactions || []),
        {
          message: newInteraction.message,
          date: newInteraction.date
        }
      ]
    }));

    setNewInteraction({ date: '', message: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedLead = {
      ...lead,
      interactions: lead.interactions.map(i => ({
        ...i,
        date: new Date(i.date)
      }))
    };

    updateLead(id, updatedLead)
      .then(() => navigate('/readAll'))
      .catch(console.log);
  };

  return (
    <>
      <h1>Change Status</h1>

      Name: {lead.name}<br />
      Mobile: {lead.mobileNumber}<br />
      Email: {lead.email}<br /><br />

      {lead.interactions?.length > 0 && (
        <>
          <h3>All Interactions</h3>
          <table border="1">
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {lead.interactions.map((i, idx) => (
                <tr key={idx}>
                  <td>{idx + 1}</td>
                  <td>{new Date(i.date).toLocaleString()}</td>
                  <td>{i.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <h4>Add Interaction</h4>
      Date:
      <input
        type="date"
        value={newInteraction.date}
        onChange={e => setNewInteraction({ ...newInteraction, date: e.target.value })}
      /><br />

      Message:
      <input
        value={newInteraction.message}
        onChange={e => setNewInteraction({ ...newInteraction, message: e.target.value })}
      /><br />

      <button onClick={addNewInteraction}>Add Interaction</button>
      <br /><br />

      Status:
      <select
        value={lead.status}
        onChange={e => setLead({ ...lead, status: e.target.value })}
      >
        <option value="NEW">New</option>
        <option value="PROCESSING">Processing</option>
        <option value="CLOSED">Closed</option>
        <option value="REJECTED">Rejected</option>
      </select>

      <br /><br />
      <button onClick={handleSubmit}>Update</button><br />
      <Link to="/readAll">Back</Link>
    </>
  );
}
