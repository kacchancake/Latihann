const menuItem = document.querySelector('.has-sub-menu');
  menuItem.addEventListener('click', () => {
    menuItem.classList.toggle('show');
  });

const form = document.getElementById("formData");

        form.addEventListener("submit", function(event) {
            event.preventDefault();
            
            const nohp = document.getElementById("nohp").value.trim();
            const nama = document.getElementById("nama").value.trim();
            const pesan = document.getElementById("pesan");

            if (nohp === "" || nama === "") {
                pesan.textContent = "Kolom harus diisi!";
                pesan.className = "pesan error";
            } else {
                pesan.textContent = "Terima kasih sudah menginput!";
                pesan.className = "pesan sukses";
            }
        });

  
