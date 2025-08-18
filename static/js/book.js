function book_room(roomId) {
    $room_id = roomId;
    const button = document.querySelector('#order_btn');
//    button.disabled = true;
    if (!confirm("Are you sure?")) {
        return false;
    }

    $.ajax({
        url: "u_action.php",
        type: "post",
        dataType: 'json',
        data: {"room_id": $room_id, "command": "bookRoom"},

        success: function (data, textStatus, jqXHR) {

            if (data.success) {
                alert(data.body);
                location.reload();
                window.location = 'my_booking.php';
            } else {
                alert(data.error);
            }

        },

        error: function (jqXHR, textStatus, errorThrown) {
            alert(errorThrown);
        }
    });
}

function loadOrderModal(productId, quantity) {

    if (productId && quantity) {

        $('#product_id').val(productId);
        $('#available_quantity').val(quantity);
        $('#orderModal').modal('show');

    }

}
function pay_product(orderId) {
    $orderId = orderId;
    const button = document.querySelector('#pay_btn');
//    button.disabled = true;
    if (!confirm("Are you sure?")) {
        return false;
    }

    $.ajax({
        url: "u_action.php",
        type: "post",
        dataType: 'json',
        data: {"order_id": $orderId, "command": "payProduct"},

        success: function (data, textStatus, jqXHR) {

            if (data.success) {
                alert(data.body);
                location.reload();
                window.location = 'my_order.php';
            } else {
                alert(data.error);
            }

        },

        error: function (jqXHR, textStatus, errorThrown) {
            alert(errorThrown);
        }
    });
}