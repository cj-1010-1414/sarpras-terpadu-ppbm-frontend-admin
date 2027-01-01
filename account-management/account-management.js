import showToast from "../src/js-module/showToast.js";

function initDeleteUserModal() {
  const dialog = document.getElementById("modal-delete-user");
  const form = document.getElementById("delete-user-form");
  const idInput = document.getElementById("delete-user-id");
  const nameEl = document.getElementById("delete-user-name");

  if (
    !(dialog instanceof HTMLDialogElement) ||
    !(form instanceof HTMLFormElement)
  ) {
    return;
  }

  document.querySelectorAll("[data-delete-user]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const userId = btn.getAttribute("data-user-id") || "";
      const userName = btn.getAttribute("data-user-name") || "akun ini";

      if (idInput instanceof HTMLInputElement) idInput.value = userId;
      if (nameEl) nameEl.textContent = userName;

      dialog.showModal();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // hapus di-backend
    const label = nameEl?.textContent || "akun ini";
    dialog.close();
    showToast(`Permintaan hapus untuk ${label} dikirim.`, "info");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initDeleteUserModal();
});
