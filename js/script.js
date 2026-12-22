(() => {
  "use strict";

  const ORDERS = [
    {
      orderId: "78369274",
      orderDate: "30-08-2017",
      orderTime: "03:29:17",
      paymentMethod: "cod",
      buyer: {
        name: "dummy",
        state: "Delhi",
        email: "dummy@test.com",
        phone: "9876543210"
      },
      total: 799,
      product: {
        name: "Blue Vivo Mobile Phone",
        model: "Y11",
        price: 799,
        date: "30-08-2017",
        time: "03:29:17",
        discount: 0,
        qty: 1,
        deliveryCharges: 0,
        status: "fulfilled",
        image: "assets/vivo-y11-blue.jpg",
        imageAlt: "Blue Vivo Y11 Mobile Phone"
      },
      tracking: {
        courier: "Delhivery Express",
        awb: "DLV78369274IN",
        currentStep: 3,
        steps: [
          { label: "Order Confirmed", date: "30-08-2017 03:35" },
          { label: "Packed at Warehouse", date: "30-08-2017 11:20" },
          { label: "Shipped via Delhivery", date: "31-08-2017 09:05" },
          { label: "Delivered", date: "02-09-2017 14:40" }
        ]
      }
    },
    {
      orderId: "88451236",
      orderDate: "15-01-2024",
      orderTime: "11:45:32",
      paymentMethod: "Credit Card",
      buyer: {
        name: "jainendra",
        state: "M.P.",
        email: "jainendra@123",
        phone: "9826012345"
      },
      total: 2568,
      product: {
        name: "Black Wireless Bluetooth Earbuds",
        model: "TW-200",
        price: 2499,
        date: "15-01-2024",
        time: "11:45:32",
        discount: 0,
        qty: 1,
        deliveryCharges: 69,
        status: "shipped",
        image: "assets/wireless-earbuds.jpg",
        imageAlt: "Black Wireless Bluetooth Earbuds"
      },
      tracking: {
        courier: "BlueDart Air",
        awb: "BD88451236MP",
        currentStep: 2,
        steps: [
          { label: "Order Confirmed", date: "15-01-2024 11:50" },
          { label: "Packed at Warehouse", date: "15-01-2024 17:15" },
          { label: "In Transit to Indore Hub", date: "16-01-2024 08:30" },
          { label: "Out for Delivery", date: "Pending" }
        ]
      }
    },
    {
      orderId: "91247850",
      orderDate: "22-09-2024",
      orderTime: "16:12:08",
      paymentMethod: "cod",
      buyer: {
        name: "rohan",
        state: "Maharashtra",
        email: "rohan.k@test.com",
        phone: "9920456781"
      },
      total: 3499,
      product: {
        name: "Black Rectangular Smart Watch",
        model: "SW-Pro",
        price: 3799,
        date: "22-09-2024",
        time: "16:12:08",
        discount: 300,
        qty: 1,
        deliveryCharges: 0,
        status: "fulfilled",
        image: "assets/smartwatch-black.jpg",
        imageAlt: "Black Rectangular Smart Watch"
      },
      tracking: {
        courier: "Ecom Express",
        awb: "EC91247850MH",
        currentStep: 3,
        steps: [
          { label: "Order Confirmed", date: "22-09-2024 16:20" },
          { label: "Packed at Warehouse", date: "23-09-2024 10:00" },
          { label: "Shipped via Ecom Express", date: "23-09-2024 18:45" },
          { label: "Delivered", date: "25-09-2024 12:10" }
        ]
      }
    }
  ];

  const ordersList = document.getElementById("ordersList");
  const searchForm = document.getElementById("searchOrderForm");
  const searchInput = document.getElementById("searchQuery");
  const searchStatus = document.getElementById("searchStatus");
  const trackModalEl = document.getElementById("trackModal");
  const trackModalBody = document.getElementById("trackModalBody");
  const invoiceModalEl = document.getElementById("invoiceModal");
  const invoiceModalBody = document.getElementById("invoiceModalBody");
  const printInvoiceBtn = document.getElementById("printInvoiceBtn");
  const logoutLink = document.getElementById("logoutLink");

  const trackModal = new bootstrap.Modal(trackModalEl);
  const invoiceModal = new bootstrap.Modal(invoiceModalEl);

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createOrderCardHtml(order) {
    const isWideBadge = order.paymentMethod.length > 6;
    const badgeClass = isWideBadge ? "payment-badge payment-badge--wide" : "payment-badge";
    const p = order.product;

    return `
      <article class="order-card" data-order-id="${escapeHtml(order.orderId)}">
        <div class="order-header-grid">
          <div class="order-col-date">
            <span class="order-label-strong">Order Date</span>
            <span class="order-date-value">${escapeHtml(order.orderDate)} ${escapeHtml(order.orderTime)}</span>
          </div>

          <div class="order-col-id">
            <a href="#order-${escapeHtml(order.orderId)}" class="order-id-text" data-action="invoice" data-order-id="${escapeHtml(order.orderId)}">${escapeHtml(order.orderId)}</a>
            <span class="${badgeClass}">${escapeHtml(order.paymentMethod)}</span>
          </div>

          <div class="order-col-buyer">
            <p class="order-buyer-title">Buyer Details:</p>
            <p class="order-buyer-line"><strong>Name:</strong>${escapeHtml(order.buyer.name)}</p>
            <p class="order-buyer-line"><strong>State:</strong>${escapeHtml(order.buyer.state)}</p>
            <p class="order-buyer-line"><strong>Email:</strong>${escapeHtml(order.buyer.email)}</p>
            <p class="order-buyer-line"><strong>Phone:</strong>${escapeHtml(order.buyer.phone)}</p>
          </div>

          <div class="order-col-total">
            <strong>Total:</strong>${escapeHtml(order.total)}
          </div>

          <div class="order-col-track">
            <button type="button" class="btn-track" data-action="track" data-order-id="${escapeHtml(order.orderId)}">TRACK</button>
          </div>

          <div class="order-col-invoice">
            <button type="button" class="invoice-link" data-action="invoice" data-order-id="${escapeHtml(order.orderId)}">Generate Invoice</button>
          </div>
        </div>

        <div class="order-product-box">
          <div class="product-thumb-wrap">
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(p.imageAlt)}"
              class="product-thumb"
              width="58"
              height="76"
            >
          </div>

          <div class="product-info-left">
            <a href="#product-${escapeHtml(p.model)}" class="product-title-link" data-action="track" data-order-id="${escapeHtml(order.orderId)}">${escapeHtml(p.name)}</a>
            <p class="product-meta-line"><strong>Model:</strong>${escapeHtml(p.model)}</p>
            <p class="product-meta-line"><strong>Price:</strong>${escapeHtml(p.price)}</p>
            <p class="product-meta-line"><strong>Date:</strong>${escapeHtml(p.date)}<br>${escapeHtml(p.time)}</p>
            <p class="product-meta-line"><strong>Discount:</strong>${escapeHtml(p.discount)}</p>
          </div>

          <div class="product-info-right">
            <p class="product-meta-line"><strong>Qty:</strong>${escapeHtml(p.qty)}</p>
            <p class="product-meta-line"><strong>Delivery<br>Charges:</strong>${escapeHtml(p.deliveryCharges)}</p>
            <p class="product-meta-line"><strong>Status:</strong>${escapeHtml(p.status)}</p>
          </div>
        </div>
      </article>
    `;
  }

  function renderOrders(list, query = "", field = "") {
    if (!list.length) {
      ordersList.innerHTML = `
        <div class="empty-state-card">
          No orders matched <strong>${escapeHtml(query)}</strong> under <strong>${escapeHtml(field)}</strong>.
          <button type="button" class="btn btn-sm btn-outline-secondary ms-2" id="clearEmptyBtn">Show All Orders</button>
        </div>
      `;
      const clearEmptyBtn = document.getElementById("clearEmptyBtn");
      if (clearEmptyBtn) {
        clearEmptyBtn.addEventListener("click", resetSearch);
      }
      return;
    }

    ordersList.innerHTML = list.map(createOrderCardHtml).join("");
  }

  function updateStatus(count, query, fieldLabel) {
    if (!query) {
      searchStatus.className = "vplak-search-status visually-hidden";
      searchStatus.textContent = `Showing all ${count} orders.`;
      return;
    }

    searchStatus.className = "vplak-search-status";
    searchStatus.innerHTML = `Showing ${count} result${count === 1 ? "" : "s"} for "${escapeHtml(query)}" by ${escapeHtml(fieldLabel)}. <button type="button" class="vplak-reset-link" id="resetSearchBtn">Reset</button>`;
    const resetBtn = document.getElementById("resetSearchBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetSearch);
    }
  }

  function resetSearch() {
    searchInput.value = "";
    renderOrders(ORDERS);
    updateStatus(ORDERS.length, "", "");
    searchInput.focus();
  }

  function getSelectedSearchField() {
    const selected = searchForm.querySelector('input[name="searchBy"]:checked');
    return selected ? selected.value : "orderId";
  }

  function getFieldLabel(field) {
    const labels = {
      orderId: "OrderId",
      mobile: "Mobile",
      name: "Name",
      email: "Email"
    };
    return labels[field] || "OrderId";
  }

  function handleSearch(event) {
    event.preventDefault();
    const field = getSelectedSearchField();
    const query = searchInput.value.trim();

    if (!query) {
      renderOrders(ORDERS);
      updateStatus(ORDERS.length, "", "");
      return;
    }

    const q = query.toLowerCase();
    const filtered = ORDERS.filter((order) => {
      if (field === "orderId") return order.orderId.toLowerCase().includes(q);
      if (field === "mobile") return order.buyer.phone.toLowerCase().includes(q);
      if (field === "name") return order.buyer.name.toLowerCase().includes(q);
      if (field === "email") return order.buyer.email.toLowerCase().includes(q);
      return false;
    });

    const label = getFieldLabel(field);
    renderOrders(filtered, query, label);
    updateStatus(filtered.length, query, label);
  }

  function openTrackModal(orderId) {
    const order = ORDERS.find((item) => item.orderId === orderId);
    if (!order) return;

    const stepsHtml = order.tracking.steps
      .map((step, index) => {
        const done = index <= order.tracking.currentStep;
        return `
          <li class="list-group-item d-flex justify-content-between align-items-center py-2">
            <span>
              <i class="bi ${done ? "bi-check-circle-fill text-success" : "bi-circle text-secondary"} me-2" aria-hidden="true"></i>
              <span class="${done ? "fw-semibold" : "text-muted"}">${escapeHtml(step.label)}</span>
            </span>
            <small class="text-muted">${escapeHtml(step.date)}</small>
          </li>
        `;
      })
      .join("");

    trackModalBody.innerHTML = `
      <div class="mb-3 small">
        <div><strong>Order ID:</strong> ${escapeHtml(order.orderId)}</div>
        <div><strong>Product:</strong> ${escapeHtml(order.product.name)} (${escapeHtml(order.product.model)})</div>
        <div><strong>Courier:</strong> ${escapeHtml(order.tracking.courier)}</div>
        <div><strong>AWB Number:</strong> ${escapeHtml(order.tracking.awb)}</div>
        <div><strong>Current Status:</strong> <span class="text-uppercase fw-bold">${escapeHtml(order.product.status)}</span></div>
      </div>
      <ul class="list-group list-group-flush border rounded">${stepsHtml}</ul>
    `;

    trackModal.show();
  }

  function openInvoiceModal(orderId) {
    const order = ORDERS.find((item) => item.orderId === orderId);
    if (!order) return;

    const p = order.product;
    invoiceModalBody.innerHTML = `
      <div class="border p-3 small">
        <div class="d-flex justify-content-between align-items-start border-bottom pb-2 mb-3">
          <div>
            <div class="fw-bold fs-5">VPLAK</div>
            <div class="text-muted">Order Management Invoice (Demo)</div>
          </div>
          <div class="text-end">
            <div><strong>Invoice #:</strong> INV-${escapeHtml(order.orderId)}</div>
            <div><strong>Date:</strong> ${escapeHtml(order.orderDate)} ${escapeHtml(order.orderTime)}</div>
            <div><strong>Payment:</strong> ${escapeHtml(order.paymentMethod)}</div>
          </div>
        </div>

        <div class="mb-3">
          <div class="fw-bold mb-1">Bill To:</div>
          <div>${escapeHtml(order.buyer.name)}</div>
          <div>State: ${escapeHtml(order.buyer.state)}</div>
          <div>Email: ${escapeHtml(order.buyer.email)}</div>
          <div>Phone: ${escapeHtml(order.buyer.phone)}</div>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-sm mb-2">
            <thead class="table-light">
              <tr>
                <th>Product</th>
                <th>Model</th>
                <th class="text-end">Price</th>
                <th class="text-end">Qty</th>
                <th class="text-end">Discount</th>
                <th class="text-end">Delivery</th>
                <th class="text-end">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${escapeHtml(p.name)}</td>
                <td>${escapeHtml(p.model)}</td>
                <td class="text-end">${escapeHtml(p.price)}</td>
                <td class="text-end">${escapeHtml(p.qty)}</td>
                <td class="text-end">${escapeHtml(p.discount)}</td>
                <td class="text-end">${escapeHtml(p.deliveryCharges)}</td>
                <td class="text-end fw-bold">${escapeHtml(order.total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="text-end fw-bold fs-6">Grand Total: ${escapeHtml(order.total)}</div>
      </div>
    `;

    invoiceModal.show();
  }

  ordersList.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;

    event.preventDefault();
    const action = trigger.getAttribute("data-action");
    const orderId = trigger.getAttribute("data-order-id");

    if (action === "track") {
      openTrackModal(orderId);
    } else if (action === "invoice") {
      openInvoiceModal(orderId);
    }
  });

  searchForm.addEventListener("submit", handleSearch);

  searchInput.addEventListener("search", () => {
    if (!searchInput.value.trim()) {
      renderOrders(ORDERS);
      updateStatus(ORDERS.length, "", "");
    }
  });

  printInvoiceBtn.addEventListener("click", () => {
    window.print();
  });

  logoutLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.alert("Demo mode: Logout is disabled in this frontend-only preview.");
  });

  // Initial render
  renderOrders(ORDERS);
})();
