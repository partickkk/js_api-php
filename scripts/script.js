async function purchaseItem(event) {
	event.preventDefault();
	const formData = Object.fromEntries(new FormData(event.target).entries());
	formData.snackPrice = parseInt(formData.snackPrice);
	formData.itemQuantity = parseInt(formData.itemQuantity);
	formData.cashAmount = parseInt(formData.cashAmount);

	if (!formData.itemQuantity || formData.itemQuantity <= 0){
        return;
	}

	try {
		const response = await fetch("scripts/snack_api.php", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(formData),
		});

		const result = await response.json();

		if (response.ok) {
			Swal.fire({
				title: "Purchase Complete!",
				html: `
					<div style="font-family: monospace;" class="text-left">
						<div class="flex justify-between">
							<span><b>Snack:</b> ${result.data.snackName} x ${result.data.itemQuantity}</span>
							<span>₱${result.data.totalAmount}</span>
						</div>

						<hr class="my-2">

						<div class="flex justify-between">
							<span>Cash</span>
							<span>₱${result.data.cashAmount}</span>
						</div>

						<div class="flex justify-between">
							<span>Change</span>
							<span>₱${result.data.change}</span>
						</div>
					</div>
				`,
				icon: "success",
				confirmButtonColor: "#14b8a6",
			});
		} else {
			Swal.fire({
				title: "Purchase Failed",
				text: result.error || "Something else went wrong!",
				icon: "error",
				confirmButtonColor: "#ef4444",
			});
		}
	} catch (error) {
		Swal.fire({
			title: "Error!",
			text: error || "Something else went wrong!",
			icon: "error",
			confirmButtonColor: "#ef4444",
		});
	}
}