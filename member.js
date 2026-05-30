function joinMember(plan) {
  alert("You selected " + plan + ". Please create your member account below.");
}

document.getElementById("memberForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;

  document.getElementById("message").innerText =
    "Welcome, " + name + "! Your member account has been created.";

  this.reset();
});