(function () {
  "use strict";

  var PRODUCTS = [
    { name: "Hat", img: "images/hat.png" },
    { name: "Laptop", img: "images/laptop.png" },
    { name: "Phone", img: "images/phone.png" },
    { name: "Bag", img: "images/bag.png" },
    { name: "Headset", img: "images/headset.png" },
    { name: "Mouse", img: "images/mouse.png" },
    { name: "Clock", img: "images/clock.png" },
    { name: "T-shirt", img: "images/tshirt.png" },
    { name: "Monitor", img: "images/monitor.png" },
    { name: "Keyboard", img: "images/keyboard.png" }
  ];

  var SEED = [
    ["#20462", "Hat", "Matt Dickerson", "2026-12-14", 41.5, "Bank transfer", "Delivered"],
    ["#18933", "Laptop", "Wiktoria", "2026-12-12", 8.95, "Cash on delivery", "Delivered"],
    ["#45169", "Phone", "Trixie Byrd", "2026-12-10", 1149.95, "Cash on delivery", "Process"],
    ["#34304", "Bag", "Brad Mason", "2026-12-09", 899.95, "Bank transfer", "Process"],
    ["#17188", "Headset", "Sanderson", "2026-12-07", 22.95, "Cash on delivery", "Canceled"],
    ["#73003", "Mouse", "Jun Redfern", "2026-12-04", 54.95, "Bank transfer", "Delivered"],
    ["#58825", "Clock", "Miriam Kidd", "2026-12-02", 174.95, "Card", "Delivered"],
    ["#44122", "T-shirt", "Dominic", "2026-11-30", 249.95, "Cash on delivery", "Delivered"],
    ["#89094", "Monitor", "Shanice", "2026-11-27", 899.95, "Bank transfer", "Canceled"],
    ["#85252", "Keyboard", "Poppy-Rose", "2026-11-25", 6.95, "Bank transfer", "Process"],
    ["#90117", "Laptop", "Owen Marsh", "2026-11-22", 1249.0, "Card", "Delivered"],
    ["#90234", "Headset", "Adaeze Nwosu", "2026-11-20", 89.5, "Bank transfer", "Process"],
    ["#90348", "Bag", "Lena Fischer", "2026-11-18", 320.0, "Card", "Delivered"],
    ["#90451", "Phone", "Ines Duarte", "2026-11-16", 679.95, "Cash on delivery", "Delivered"],
    ["#90562", "Clock", "Tunde Bakare", "2026-11-14", 95.0, "Bank transfer", "Canceled"],
    ["#90677", "Monitor", "Grace Okafor", "2026-11-12", 540.0, "Card", "Process"],
    ["#90788", "Mouse", "Hugo Lindqvist", "2026-11-11", 34.5, "Bank transfer", "Delivered"],
    ["#90899", "T-shirt", "Nadia Haddad", "2026-11-09", 78.25, "Cash on delivery", "Delivered"],
    ["#91002", "Keyboard", "Ravi Menon", "2026-11-07", 149.99, "Card", "Delivered"],
    ["#91113", "Hat", "Amara Eze", "2026-11-05", 29.0, "Bank transfer", "Process"],
    ["#91224", "Laptop", "Lucas Pereira", "2026-11-03", 1099.0, "Bank transfer", "Delivered"],
    ["#91335", "Phone", "Fatima Bello", "2026-11-01", 449.0, "Card", "Delivered"],
    ["#91446", "Headset", "Ethan Cole", "2026-10-30", 129.0, "Cash on delivery", "Canceled"],
    ["#91557", "Bag", "Chiara Rossi", "2026-10-28", 260.0, "Card", "Delivered"],
    ["#91668", "Phone", "Samuel Adeyemi", "2026-10-25", 720.5, "Bank transfer", "Process"],
    ["#91779", "Clock", "Ingrid Solberg", "2026-10-23", 138.0, "Card", "Delivered"],
    ["#91880", "Monitor", "Kojo Mensah", "2026-10-21", 615.0, "Bank transfer", "Delivered"],
    ["#91991", "T-shirt", "Maya Lindgren", "2026-10-19", 64.0, "Cash on delivery", "Delivered"],
    ["#92002", "Mouse", "Diego Alvarez", "2026-10-17", 42.0, "Card", "Process"],
    ["#92113", "Keyboard", "Hana Sato", "2026-10-15", 189.0, "Bank transfer", "Delivered"],
    ["#92224", "Hat", "Noah Bennett", "2026-10-13", 26.5, "Cash on delivery", "Delivered"],
    ["#92335", "Laptop", "Zineb Amrani", "2026-10-11", 999.0, "Card", "Canceled"],
    ["#92446", "Headset", "Peter Novak", "2026-10-08", 74.0, "Bank transfer", "Delivered"],
    ["#92557", "Bag", "Ayoola Bankole", "2026-10-06", 410.0, "Card", "Delivered"]
  ];

  var state = {
    q: "",
    status: "all",
    sortKey: "date",
    sortDir: "desc",
    page: 1,
    perPage: 10
  };

  var uid = 0;
  var customers = SEED.map(function (row) {
    uid += 1;
    return {
      uid: "c" + uid,
      id: row[0],
      product: row[1],
      customer: row[2],
      date: row[3],
      amount: row[4],
      payment: row[5],
      status: row[6]
    };
  });

  var pendingDelete = null;
  var toastTimer = null;

  var el = {
    tbody: document.getElementById("rows"),
    q: document.getElementById("q"),
    status: document.getElementById("status-filter"),
    perPage: document.getElementById("per-page"),
    reset: document.getElementById("reset-filters"),
    result: document.getElementById("result-line"),
    range: document.getElementById("pager-range"),
    pages: document.getElementById("pages"),
    prev: document.getElementById("prev"),
    next: document.getElementById("next"),
    total: document.getElementById("total-count"),
    add: document.getElementById("add-customer"),
    dialog: document.getElementById("customer-dialog"),
    title: document.getElementById("dialog-title"),
    form: document.getElementById("customer-form"),
    save: document.getElementById("save-customer"),
    delDialog: document.getElementById("delete-dialog"),
    delBody: document.getElementById("delete-body"),
    confirmDelete: document.getElementById("confirm-delete"),
    toast: document.getElementById("toast")
  };

  var fields = {
    customer: document.getElementById("f-customer"),
    product: document.getElementById("f-product"),
    amount: document.getElementById("f-amount"),
    date: document.getElementById("f-date"),
    payment: document.getElementById("f-payment"),
    status: document.getElementById("f-status")
  };

  var editingUid = null;

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function money(value) {
    return "$" + value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function dateLabel(iso) {
    var parts = iso.split("-");
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return parts[2] + " " + months[Number(parts[1]) - 1] + " " + parts[0];
  }

  function productImage(name) {
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (PRODUCTS[i].name === name) return PRODUCTS[i].img;
    }
    return PRODUCTS[0].img;
  }

  function highlight(text) {
    var q = state.q.trim();
    if (!q) return esc(text);
    var lower = text.toLowerCase();
    var needle = q.toLowerCase();
    var at = lower.indexOf(needle);
    if (at === -1) return esc(text);
    return (
      esc(text.slice(0, at)) +
      "<mark>" +
      esc(text.slice(at, at + needle.length)) +
      "</mark>" +
      esc(text.slice(at + needle.length))
    );
  }

  function compare(a, b) {
    var key = state.sortKey;
    var dir = state.sortDir === "asc" ? 1 : -1;
    if (key === "amount") return (a.amount - b.amount) * dir;
    if (key === "id") return (Number(a.id.slice(1)) - Number(b.id.slice(1))) * dir;
    if (key === "date") return (a.date < b.date ? -1 : a.date > b.date ? 1 : 0) * dir;
    return String(a[key]).localeCompare(String(b[key])) * dir;
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var rows = customers.filter(function (row) {
      if (state.status !== "all" && row.status !== state.status) return false;
      if (!q) return true;
      return (
        row.id.toLowerCase().indexOf(q) > -1 ||
        row.product.toLowerCase().indexOf(q) > -1 ||
        row.customer.toLowerCase().indexOf(q) > -1
      );
    });
    rows.sort(compare);
    return rows;
  }

  function rowMarkup(row) {
    var img = productImage(row.product);
    return (
      '<tr data-uid="' + row.uid + '">' +
      '<td class="cell-id" data-label="Tracking ID">' + highlight(row.id) + "</td>" +
      '<td class="cell-product" data-label="Product">' +
      '<img src="' + img + '" alt="" width="24" height="24" loading="lazy" decoding="async" />' +
      '<span>' + highlight(row.product) + "</span></td>" +
      '<td class="cell-customer" data-label="Customer">' + highlight(row.customer) + "</td>" +
      '<td class="cell-date" data-label="Date">' + highlight(dateLabel(row.date)) + "</td>" +
      '<td class="cell-amount" data-label="Amount">' + money(row.amount) + "</td>" +
      '<td class="cell-payment" data-label="Payment">' + esc(row.payment) + "</td>" +
      '<td class="cell-status" data-label="Status"><span class="status status-' + row.status.toLowerCase() + '">' +
      esc(row.status) + "</span></td>" +
      '<td class="col-actions" data-label="">' +
      '<div class="row-actions">' +
      '<button class="icon-btn edit" type="button" data-edit="' + row.uid + '" aria-label="Edit order ' + esc(row.id) + '">' +
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 15h3l8-8-3-3-8 8z"/><path d="M12 3l3 3"/></svg>' +
      "</button>" +
      '<button class="icon-btn delete" type="button" data-delete="' + row.uid + '" aria-label="Delete order ' + esc(row.id) + '">' +
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12"/><path d="M8 6V4h4v2"/><path d="M6 6l1 10h6l1-10"/></svg>' +
      "</button></div></td></tr>"
    );
  }

  function emptyMarkup() {
    var q = state.q.trim();
    var message = q
      ? 'No customers match <strong>“' + esc(q) + '”</strong>.'
      : "No customers have that status right now.";
    return (
      '<tr><td colspan="8" class="empty-cell">' +
      '<div class="empty"><p>' + message + "</p>" +
      '<button class="btn btn-quiet" type="button" data-clear>Clear search and filters</button>' +
      "</div></td></tr>"
    );
  }

  function pageList(totalPages) {
    var current = state.page;
    if (totalPages <= 7) {
      var all = [];
      for (var i = 1; i <= totalPages; i += 1) all.push(i);
      return all;
    }
    var set = { 1: true, 2: true };
    set[totalPages] = true;
    set[totalPages - 1] = true;
    set[current] = true;
    set[current - 1] = true;
    set[current + 1] = true;
    var list = Object.keys(set)
      .map(Number)
      .filter(function (n) {
        return n >= 1 && n <= totalPages;
      })
      .sort(function (a, b) {
        return a - b;
      });
    var out = [];
    list.forEach(function (n, index) {
      if (index > 0 && n - list[index - 1] > 1) out.push("gap");
      out.push(n);
    });
    return out;
  }

  function render() {
    var rows = filtered();
    var total = rows.length;
    var pages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > pages) state.page = pages;
    var start = (state.page - 1) * state.perPage;
    var pageRows = rows.slice(start, start + state.perPage);

    el.tbody.innerHTML = pageRows.length ? pageRows.map(rowMarkup).join("") : emptyMarkup();

    var filteredNow = state.q.trim() !== "" || state.status !== "all";
    if (filteredNow) {
      el.result.innerHTML =
        "<strong>" + total + "</strong> of " + customers.length + " customers match this view";
    } else {
      el.result.innerHTML = "Showing " + total + " customers";
    }

    el.range.textContent = total
      ? start + 1 + "–" + Math.min(start + state.perPage, total) + " of " + total
      : "0 of 0";

    el.pages.innerHTML = total
      ? pageList(pages)
          .map(function (item) {
            if (item === "gap") return '<span class="page-gap" aria-hidden="true">…</span>';
            var current = item === state.page;
            return (
              '<button class="page-btn" type="button" data-page="' + item + '"' +
              (current ? ' aria-current="page"' : "") +
              ">" + item + "</button>"
            );
          })
          .join("")
      : "";

    el.prev.disabled = state.page <= 1 || !total;
    el.next.disabled = state.page >= pages || !total;

    el.total.textContent = customers.length;

    Array.prototype.forEach.call(document.querySelectorAll("th[data-key]"), function (th) {
      var isSorted = th.getAttribute("data-key") === state.sortKey;
      th.setAttribute("aria-sort", isSorted ? (state.sortDir === "asc" ? "ascending" : "descending") : "none");
      var button = th.querySelector(".sort");
      button.classList.toggle("is-sorted", isSorted);
    });
  }

  function toast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    requestAnimationFrame(function () {
      el.toast.classList.add("is-visible");
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.remove("is-visible");
      setTimeout(function () {
        el.toast.hidden = true;
      }, 200);
    }, 3200);
  }

  function setError(name, message) {
    var input = fields[name];
    var field = input.closest(".field");
    var error = document.getElementById("err-" + name);
    error.textContent = message || "";
    field.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  function validateField(name) {
    var value = fields[name].value;
    if (name === "customer") {
      if (value.trim().length < 2) return setError(name, "Enter the customer’s name.");
      return setError(name, "");
    }
    if (name === "product") {
      if (!value) return setError(name, "Choose a product.");
      return setError(name, "");
    }
    if (name === "amount") {
      var amount = Number(value);
      if (!value || isNaN(amount) || amount <= 0) return setError(name, "Enter an amount above zero.");
      return setError(name, "");
    }
    if (name === "date") {
      if (!value) return setError(name, "Choose the order date.");
      return setError(name, "");
    }
    return setError(name, "");
  }

  function clearErrors() {
    Object.keys(fields).forEach(function (name) {
      setError(name, "");
    });
  }

  function openForm(mode, row) {
    editingUid = mode === "edit" ? row.uid : null;
    el.title.textContent = mode === "edit" ? "Edit customer" : "Add customer";
    el.save.textContent = mode === "edit" ? "Save changes" : "Save customer";
    clearErrors();

    fields.customer.value = row ? row.customer : "";
    fields.product.value = row ? row.product : PRODUCTS[0].name;
    fields.amount.value = row ? row.amount.toFixed(2) : "";
    fields.date.value = row ? row.date : new Date().toISOString().slice(0, 10);
    fields.payment.value = row ? row.payment : "Bank transfer";
    fields.status.value = row ? row.status : "Delivered";

    el.dialog.showModal();
    fields.customer.focus();
  }

  function nextId() {
    var max = 0;
    customers.forEach(function (row) {
      var n = Number(row.id.replace("#", ""));
      if (n > max) max = n;
    });
    return "#" + (max + 1);
  }

  el.form.addEventListener("submit", function (event) {
    event.preventDefault();
    var valid = ["customer", "product", "amount", "date"].map(validateField).every(Boolean);
    if (!valid) {
      var firstBad = el.form.querySelector(".field.has-error input, .field.has-error select");
      if (firstBad) firstBad.focus();
      return;
    }

    var payload = {
      customer: fields.customer.value.trim(),
      product: fields.product.value,
      amount: Number(Number(fields.amount.value).toFixed(2)),
      date: fields.date.value,
      payment: fields.payment.value,
      status: fields.status.value
    };

    el.save.disabled = true;
    var label = el.save.textContent;
    el.save.textContent = "Saving…";

    setTimeout(function () {
      if (editingUid) {
        customers.forEach(function (row) {
          if (row.uid === editingUid) {
            row.customer = payload.customer;
            row.product = payload.product;
            row.amount = payload.amount;
            row.date = payload.date;
            row.payment = payload.payment;
            row.status = payload.status;
          }
        });
        toast("Customer updated");
      } else {
        uid += 1;
        customers.unshift({
          uid: "c" + uid,
          id: nextId(),
          customer: payload.customer,
          product: payload.product,
          amount: payload.amount,
          date: payload.date,
          payment: payload.payment,
          status: payload.status
        });
        state.sortKey = "date";
        state.sortDir = "desc";
        state.page = 1;
        toast("Customer added");
      }
      el.save.disabled = false;
      el.save.textContent = label;
      el.dialog.close();
      render();
    }, 320);
  });

  Object.keys(fields).forEach(function (name) {
    fields[name].addEventListener("blur", function () {
      validateField(name);
    });
  });

  el.add.addEventListener("click", function () {
    openForm("add");
  });

  el.q.addEventListener("input", function () {
    state.q = el.q.value;
    state.page = 1;
    render();
  });

  el.status.addEventListener("change", function () {
    state.status = el.status.value;
    state.page = 1;
    render();
  });

  el.perPage.addEventListener("change", function () {
    state.perPage = Number(el.perPage.value);
    state.page = 1;
    render();
  });

  el.reset.addEventListener("click", function () {
    state.q = "";
    state.status = "all";
    state.page = 1;
    el.q.value = "";
    el.status.value = "all";
    render();
  });

  document.addEventListener("click", function (event) {
    var sort = event.target.closest("[data-sort]");
    if (sort) {
      var key = sort.getAttribute("data-sort");
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = key === "date" || key === "amount" ? "desc" : "asc";
      }
      render();
      return;
    }

    var page = event.target.closest("[data-page]");
    if (page) {
      state.page = Number(page.getAttribute("data-page"));
      render();
      return;
    }

    var edit = event.target.closest("[data-edit]");
    if (edit) {
      var editUid = edit.getAttribute("data-edit");
      customers.forEach(function (row) {
        if (row.uid === editUid) openForm("edit", row);
      });
      return;
    }

    var del = event.target.closest("[data-delete]");
    if (del) {
      pendingDelete = del.getAttribute("data-delete");
      customers.forEach(function (row) {
        if (row.uid === pendingDelete) {
          el.delBody.textContent =
            row.customer + " (" + row.id + ") will leave the table. This cannot be undone.";
        }
      });
      el.delDialog.showModal();
      el.confirmDelete.focus();
      return;
    }

    if (event.target.closest("[data-clear]")) {
      state.q = "";
      state.status = "all";
      state.page = 1;
      el.q.value = "";
      el.status.value = "all";
      render();
    }
  });

  el.prev.addEventListener("click", function () {
    if (state.page > 1) {
      state.page -= 1;
      render();
    }
  });

  el.next.addEventListener("click", function () {
    state.page += 1;
    render();
  });

  el.confirmDelete.addEventListener("click", function () {
    if (!pendingDelete) return;
    customers = customers.filter(function (row) {
      return row.uid !== pendingDelete;
    });
    pendingDelete = null;
    el.delDialog.close();
    toast("Customer deleted");
    render();
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-close]"), function (button) {
    button.addEventListener("click", function () {
      var dialog = button.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  el.dialog.addEventListener("close", function () {
    editingUid = null;
    el.save.disabled = false;
  });

  el.delDialog.addEventListener("close", function () {
    pendingDelete = null;
  });

  var select = fields.product;
  PRODUCTS.forEach(function (product) {
    var option = document.createElement("option");
    option.value = product.name;
    option.textContent = product.name;
    select.appendChild(option);
  });

  render();
})();
