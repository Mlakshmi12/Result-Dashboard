function calculate() {
  let name = document.getElementById("name").value;

  let marks = [
    m1.value, m2.value, m3.value, m4.value, m5.value
  ].map(Number);

  if (marks.some(m => m < 0 || m > 100 || isNaN(m))) {
    alert("Enter valid marks (0–100)");
    return;
  }

  let total = marks.reduce((a, b) => a + b, 0);
  let percentage = (total / 500) * 100;

  let grade =
    percentage >= 80 ? "A" :
    percentage >= 60 ? "B" :
    percentage >= 40 ? "C" : "Fail";

  document.getElementById("result").innerHTML = `
    <p>Name: ${name}</p>
    <p>Total: ${total} / 500</p>
    <p>Percentage: ${percentage.toFixed(2)}%</p>
    <p>Grade: ${grade}</p>
  `;
}
