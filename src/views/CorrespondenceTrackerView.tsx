/*
### Anchor Definition
**Authoritative Source**: U.S. Constitution (Due Process Clauses); Black's Law Dictionary
**Definition**: Legal Notice is a formal notification required by law or contract that informs a party of a fact, demand, or legal proceeding, thereby providing them an opportunity to respond.

### Strategic Commentary
This component provides a view for tracking all formal correspondence. It creates a chronological record of all notices sent and received, providing a clear timeline of communication. This is critical for proving that notice was given or received, and for rebutting claims of procedural defects in communication.

### Ethos Integration
Archived as a sovereign act of diligence. This is a ceremonial act of tracking one's own affairs, ensuring remedy flows from a well-documented and orderly process.
*/
import React, { useState, useEffect } from 'react';
import { CORRESPONDENCE_ITEMS } from '../data/correspondence';
import { CorrespondenceItem } from '../types';

const CorrespondenceTrackerView: React.FC = () => {
  const [items, setItems] = useState<CorrespondenceItem[]>(CORRESPONDENCE_ITEMS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CorrespondenceItem | null>(null);
  const [formData, setFormData] = useState<Omit<CorrespondenceItem, 'id'>>({
    date: '',
    agency: '',
    agent: '',
    contactMethod: 'Phone',
    requestSummary: '',
    responseSummary: '',
    citedPolicies: '',
    status: 'Open',
  });

  useEffect(() => {
    if (editingItem) {
      setFormData(editingItem);
    } else {
      setFormData({
        date: '',
        agency: '',
        agent: '',
        contactMethod: 'Phone',
        requestSummary: '',
        responseSummary: '',
        citedPolicies: '',
        status: 'Open',
      });
    }
  }, [editingItem]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleOpenModalForAdd = () => {
    setEditingItem(null);
    setFormData({
      date: '',
      agency: '',
      agent: '',
      contactMethod: 'Phone',
      requestSummary: '',
      responseSummary: '',
      citedPolicies: '',
      status: 'Open',
    });
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (item: CorrespondenceItem) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };
  
  const handleSave = () => {
    if (editingItem) {
      // Update existing item
      setItems(items.map(item => (item.id === editingItem.id ? { ...formData, id: editingItem.id } : item)));
    } else {
      // Add new item
      const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
      setItems([...items, { ...formData, id: newId }]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Correspondence Tracker</h1>
        <button
          onClick={handleOpenModalForAdd}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          New Entry
        </button>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Table head */}
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agency</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Response</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          {/* Table body */}
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.agency}</td>
                <td className="px-6 py-4 whitespace-pre-wrap text-sm text-gray-500">{item.requestSummary}</td>
                <td className="px-6 py-4 whitespace-pre-wrap text-sm text-gray-500">{item.responseSummary}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    item.status === 'Open' ? 'bg-yellow-100 text-yellow-800' :
                    item.status === 'Closed' ? 'bg-red-100 text-red-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleOpenModalForEdit(item)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900 ml-4">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                  {editingItem ? 'Edit Correspondence Entry' : 'New Correspondence Entry'}
                </h3>
                <div className="mt-4 space-y-4">
                  <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full p-2 border rounded" />
                  <input type="text" name="agency" placeholder="Agency" value={formData.agency} onChange={handleInputChange} className="w-full p-2 border rounded" />
                  <input type="text" name="agent" placeholder="Agent Name/ID" value={formData.agent} onChange={handleInputChange} className="w-full p-2 border rounded" />
                  <select name="contactMethod" value={formData.contactMethod} onChange={handleInputChange} className="w-full p-2 border rounded">
                    <option value="Phone">Phone</option>
                    <option value="Certified Mail">Certified Mail</option>
                    <option value="In-Person">In-Person</option>
                  </select>
                  <textarea name="requestSummary" placeholder="Request Summary" value={formData.requestSummary} onChange={handleInputChange} className="w-full p-2 border rounded"></textarea>
                  <textarea name="responseSummary" placeholder="Response Summary" value={formData.responseSummary} onChange={handleInputChange} className="w-full p-2 border rounded"></textarea>
                  <input type="text" name="citedPolicies" placeholder="Cited Policies/Statutes" value={formData.citedPolicies} onChange={handleInputChange} className="w-full p-2 border rounded" />
                   <select name="status" value={formData.status} onChange={handleInputChange} className="w-full p-2 border rounded">
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                    <option value="Appealed">Appealed</option>
                  </select>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button onClick={handleSave} type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 sm:ml-3 sm:w-auto sm:text-sm">
                  Save
                </button>
                <button onClick={() => setIsModalOpen(false)} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorrespondenceTrackerView;
