function insert_Row() {
    //Write your code here
	const table= document.getElementById("sampleTable");
	const newRow = table.insertRow(0);
	const cell1 = newRow.insertCell(0);
	const cell2 = newRow.insertCell(1);

	const leftCell = newRow.insertCell(0);
	leftCell.innerHTML = "New Cell1";

	const leftCell = newRow.insertCell(1);
	leftCell.innerHTML = "New Cell2";

	// cell1.insertHTML = "New Cell1";
	// cell2.insertHTML = "New Cell2";
}
