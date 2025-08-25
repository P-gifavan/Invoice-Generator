const { jsPDF } = window.jspdf;

const addItemBtn = document.getElementById("addItemBtn");
const itemsTableBody = document.querySelector("#itemsTable tbody");
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");
const printBtn = document.getElementById("generateInvoiceBtn");
const downloadBtn = document.getElementById("downloadInvoiceBtn");
const invoiceContainer = document.getElementById("invoiceContainer");

function updateTotals() {
  let subtotal = 0;
  document.querySelectorAll(".item-row").forEach(row => {
    const qty = parseFloat(row.querySelector(".qty").value) || 0;
    const price = parseFloat(row.querySelector(".price").value) || 0;
    const total = qty * price;
    row.querySelector(".total").textContent = total.toFixed(2);
    subtotal += total;
  });

  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  subtotalEl.textContent = subtotal.toFixed(2);
  taxEl.textContent = tax.toFixed(2);
  totalEl.textContent = total.toFixed(2);
}

function addItemRow() {
  const row = document.createElement("tr");
  row.classList.add("item-row");
  row.innerHTML = `
    <td><input type="text" class="desc" placeholder="Description"></td>
    <td><input type="number" class="qty" value="1" min="1"></td>
    <td><input type="number" class="price" value="0" min="0"></td>
    <td class="total">0.00</td>
    <td><button class="removeBtn">Remove</button></td>
  `;
  itemsTableBody.appendChild(row);

  row.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", updateTotals);
  });

  row.querySelector(".removeBtn").addEventListener("click", () => {
    row.remove();
    updateTotals();
  });

  updateTotals();
}

addItemBtn.addEventListener("click", addItemRow);
addItemRow(); // initial row

// Print invoice
printBtn.addEventListener("click", () => {
  window.print();
});

// Download as PDF
downloadBtn.addEventListener("click", () => {
  const doc = new jsPDF();

  doc.html(invoiceContainer, {
    callback: function (doc) {
      doc.save(`Invoice_${document.getElementById("invoiceNumber").value || '001'}.pdf`);
    },
    x: 10,
    y: 10,
    width: 190,
    windowWidth: 800
  });
});
