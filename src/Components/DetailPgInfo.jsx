import { useState } from "react";
import "../Styles/detailPginfo.css";

export default function DetailPgInfo() {


  const [pgData, setPgData] = useState([
  { id: "P101", name: "Rahul Sharma", room: "101", sharing: "1", rent: "8000", ac: "Yes", status: "Occupied" },
  { id: "P102", name: "Anjali Verma", room: "102", sharing: "2", rent: "6000", ac: "No", status: "Occupied" },
  { id: "P103", name: "Kiran Reddy", room: "103", sharing: "3", rent: "5000", ac: "No", status: "Vacating in 10 days" },
  { id: "P104", name: "Priya Nair", room: "104", sharing: "2", rent: "6500", ac: "Yes", status: "Occupied" },
  { id: "P105", name: "Arjun Patel", room: "105", sharing: "1", rent: "8500", ac: "Yes", status: "Available" },
  { id: "P106", name: "Sneha Kapoor", room: "201", sharing: "2", rent: "7000", ac: "Yes", status: "Occupied" },
  { id: "P107", name: "Vikram Singh", room: "202", sharing: "4", rent: "4500", ac: "No", status: "Occupied" },
  { id: "P108", name: "Meera Iyer", room: "203", sharing: "1", rent: "9000", ac: "Yes", status: "Available" },
  { id: "P109", name: "Rohit Gupta", room: "204", sharing: "3", rent: "5500", ac: "No", status: "Occupied" },
  { id: "P110", name: "Divya Rao", room: "205", sharing: "2", rent: "6200", ac: "Yes", status: "Vacating in 5 days" }
]);

  const [editIndex, setEditIndex] = useState(null);
  const [showNewMemberForm, setShowNewMemberForm] = useState(false);

  const [newMember, setNewMember] = useState({
    id: "",
    name: "",
    room: "",
    sharing: "1",
    rent: "",
    ac: "Yes",
    status: ""
  });

  // Edit row handler
  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const updatedData = [...pgData];
    updatedData[index][name] = value;
    setPgData(updatedData);
  };

  const handleUpdateClick = (index) => {
    setEditIndex(editIndex === index ? null : index);
  };

  // New member form change
  const handleNewMemberChange = (e) => {
    const { name, value } = e.target;
    setNewMember({ ...newMember, [name]: value });
  };

  // Submit new member
  const handleSubmit = (e) => {
    e.preventDefault();
    setPgData([...pgData, newMember]);
    setShowNewMemberForm(false);

    // Reset form
    setNewMember({
      id: "",
      name: "",
      room: "",
      sharing: "1",
      rent: "",
      ac: "Yes",
      status: ""
    });
  };

  return (
    <div className="detail-pg-info">

      <div className="button-add-container">
        <button className="add-btn" onClick={() => setShowNewMemberForm(true)}>
          + Add New Member
        </button>
      </div>

      {/* Modal */}
      {showNewMemberForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add New Member</h3>

            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="ID" name="id"
                value={newMember.id} onChange={handleNewMemberChange} required />

              <input type="text" placeholder="Name" name="name"
                value={newMember.name} onChange={handleNewMemberChange} required />

              <input type="text" placeholder="Room" name="room"
                value={newMember.room} onChange={handleNewMemberChange} required />

              <select name="sharing"
                value={newMember.sharing}
                onChange={handleNewMemberChange}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>

              <input type="text" placeholder="Rent" name="rent"
                value={newMember.rent} onChange={handleNewMemberChange} required />

              <select name="ac"
                value={newMember.ac}
                onChange={handleNewMemberChange}>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>

              <input type="text" placeholder="Status" name="status"
                value={newMember.status} onChange={handleNewMemberChange} required />

              <div className="edit-buttons">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setShowNewMemberForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>ID</th>
              <th>Room</th>
              <th>Sharing</th>
              <th>Rent</th>
              <th>A/C</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {pgData.map((pg, index) => (
              <tr key={pg.id}>
                <td>
                  {editIndex === index ? (
                    <input
                      name="name"
                      value={pg.name}
                      onChange={(e) => handleChange(e, index)}
                    />
                  ) : pg.name}
                </td>

                <td>{pg.id}</td>

                <td>
                  {editIndex === index ? (
                    <input
                      name="room"
                      value={pg.room}
                      onChange={(e) => handleChange(e, index)}
                    />
                  ) : pg.room}
                </td>

                <td>
                  {editIndex === index ? (
                    <select
                      name="sharing"
                      value={pg.sharing}
                      onChange={(e) => handleChange(e, index)}
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  ) : pg.sharing}
                </td>

                <td>
                  {editIndex === index ? (
                    <input
                      name="rent"
                      value={pg.rent}
                      onChange={(e) => handleChange(e, index)}
                    />
                  ) : `₹${pg.rent}`}
                </td>

                <td>
                  {editIndex === index ? (
                    <select
                      name="ac"
                      value={pg.ac}
                      onChange={(e) => handleChange(e, index)}
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  ) : pg.ac}
                </td>

                <td>{pg.status}</td>

                <td>
                  <button
                    className="update-btn"
                    onClick={() => handleUpdateClick(index)}
                  >
                    {editIndex === index ? "Save" : "Edit"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}