window.addEventListener("load", () => {
    document.querySelectorAll(".sec5-card-progress-css .progress-bar").forEach(bar => {
        setTimeout(() => {
        bar.style.width = "100%";
        bar.setAttribute("aria-valuenow", "100");
        }, 100);
    });
});






function bindModal(modalId, badgeId) {
    const modal = document.getElementById(modalId);
    const badge = document.getElementById(badgeId);

    modal.addEventListener('show.bs.modal', () => {
        badge.classList.remove('d-none');
        badge.classList.add('d-block');
    });

modal.addEventListener('hidden.bs.modal', () => {
        badge.classList.add('d-none');
    });
}

bindModal('Modal1', 'badge1');
bindModal('Modal2', 'badge2');
bindModal('Modal3', 'badge3');