let id = 1

function addRecord() {
  let name = document.getElementById("name").value
  let eng = Number(document.getElementById("eng").value)
  let sci = Number(document.getElementById("sci").value)
  let math = Number(document.getElementById("math").value)

  let avg = (eng + sci + math) / 3
  let remark = avg >= 75 ? "Passed" : "Failed"
  let date = new Date().toLocaleDateString()

  let row = `
    <tr>
      <td>${id}</td>
      <td>${name}</td>
      <td>${avg.toFixed(2)}</td>
      <td>${remark}</td>
      <td>${date}</td>
    </tr>
  `

  document.getElementById("tableBody").innerHTML += row
  id++
}
