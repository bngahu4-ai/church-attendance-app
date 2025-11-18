// ===== Church Attendance Script (Stage 6 - Filter by Group) =====
window.onload = function() {
  const attendanceList = document.getElementById("attendanceList");
  const saveBtn = document.getElementById("saveAttendanceBtn");
  const filterGroup = document.getElementById("filterGroup");

  const members = JSON.parse(localStorage.getItem("members")) || [];

  function displayMembers(group) {
    let filteredMembers = members;
    if (group !== "All") {
      filteredMembers = members.filter(m => m.group === group);
    }

    if (filteredMembers.length === 0) {
      attendanceList.innerHTML = `<p>No members found for ${group} group.</p>`;
      return;
    }

    attendanceList.innerHTML = `
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Group</th>
          <th>Role</th>
          <th>Present</th>
        </tr>
        ${filteredMembers
          .map(
            (m, i) => `
          <tr style="border-bottom:1px solid #eee;">
            <td>${i + 1}</td>
            <td>${m.name}</td>
            <td>${m.group}</td>
            <td>${m.role}</td>
            <td><input type="checkbox" id="attend-${i}" data-name="${m.name}"></td>
          </tr>
        `
          )
          .join("")}
      </table>
    `;
  }

  // Initial display
  displayMembers("All");

  // Change group filter
  filterGroup.addEventListener("change", () => {
    displayMembers(filterGroup.value);
  });

  // Save attendance
  saveBtn.addEventListener("click", function() {
    const date = document.getElementById("attendanceDate").value;
    if (!date) {
      alert("Please select the date of the service.");
      return;
    }

    const currentGroup = filterGroup.value;
    const displayedCheckboxes = document.querySelectorAll("#attendanceList input[type='checkbox']");
    const attendanceRecords = Array.from(displayedCheckboxes).map(cb => ({
      name: cb.dataset.name,
      group: currentGroup === "All" ? members.find(m => m.name === cb.dataset.name).group : currentGroup,
      present: cb.checked
    }));

    const allAttendance = JSON.parse(localStorage.getItem("attendanceRecords")) || [];

    const newRecord = {
      date: date,
      group: currentGroup,
      total: attendanceRecords.length,
      presentCount: attendanceRecords.filter(r => r.present).length,
      records: attendanceRecords
    };

    allAttendance.push(newRecord);
    localStorage.setItem("attendanceRecords", JSON.stringify(allAttendance));

    alert(`✅ Attendance saved for ${date} (${currentGroup} Group)
Present: ${newRecord.presentCount} / ${newRecord.total}`);
  });
};
