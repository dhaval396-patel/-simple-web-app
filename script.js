document.getElementById("submitBtn").addEventListener("click", function() {
  let input = document.getElementById("messageInput");
  let output = document.getElementById("output");

  if (input.value.trim() !== "") {
    output.textContent = input.value;
    input.value = "";
  } else {
    alert("Message is empty.");
    output.textContent = "";
  }
});
