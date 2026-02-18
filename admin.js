import { db, collection, getDocs } from "./firebase-config.js";

document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#results-table tbody');
    const noDataMsg = document.getElementById('no-data');
    const exportBtn = document.getElementById('export-btn');
    const clearBtn = document.getElementById('clear-btn');

    // Store results globally for export
    let allResults = [];

    // Load Data
    const loadData = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "results"));
            allResults = [];

            querySnapshot.forEach((doc) => {
                allResults.push({ id: doc.id, ...doc.data() });
            });

            tableBody.innerHTML = '';

            if (allResults.length === 0) {
                noDataMsg.classList.remove('hidden');
                return;
            } else {
                noDataMsg.classList.add('hidden');
            }

            // Sort by date desc (newest first)
            // Note: date string comparison might be tricky, best to store timestamp
            // For now, simple reverse assuming insertion order or basic string sort
            allResults.sort((a, b) => new Date(b.date) - new Date(a.date));

            allResults.forEach(row => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${row.date}</td>
                    <td>${row.name}</td>
                    <td>${row.email}</td>
                    <td>${row.college}</td>
                    <td>${row.mobile}</td>
                    <td>${row.year} Year</td>
                    <td><span class="badge">${row.score}/${row.total}</span></td>
                    <td>${row.percentage}%</td>
                `;
                tableBody.appendChild(tr);
            });
        } catch (error) {
            console.error("Error getting documents: ", error);
            noDataMsg.textContent = "Error loading data. Check console.";
            noDataMsg.classList.remove('hidden');
        }
    };

    // Export to CSV
    const exportToCSV = () => {
        if (allResults.length === 0) {
            alert("No data to export!");
            return;
        }

        const headers = ["Date", "Name", "Email", "College", "Mobile", "Year", "Score", "Total", "Percentage"];
        const csvRows = [headers.join(',')];

        allResults.forEach(row => {
            const values = [
                `"${row.date}"`,
                `"${row.name}"`,
                `"${row.email}"`,
                `"${row.college}"`,
                `"${row.mobile}"`,
                `"${row.year}"`,
                row.score,
                row.total,
                `${row.percentage}%`
            ];
            csvRows.push(values.join(','));
        });

        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', 'mcq_results.csv');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    // Clear Data (Not implemented for Firestore due to security/complexity)
    const clearData = () => {
        alert("Deleting data from Firestore via Client is restricted for security. Please delete the collection from Firebase Console.");
    };

    exportBtn.addEventListener('click', exportToCSV);
    clearBtn.addEventListener('click', clearData);

    loadData();
});
