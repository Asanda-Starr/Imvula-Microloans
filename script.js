// Modal handling
const modal = document.getElementById("loanModal");
const applyBtn = document.getElementById("applyBtn");
const closeBtn = document.querySelector(".close");

applyBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

// Loan form submit
document.getElementById("loanForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);

  try {
    const res = await fetch("http://localhost:5000/apply", {
      method: "POST",
      body: formData
    });
    const data = await res.json();
    alert(data.message);
    modal.style.display = "none";
  } catch (err) {
    alert("Error submitting loan application");
  }
});

// Sign Up (demo only)
document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Sign up successful! (demo only)");
});
